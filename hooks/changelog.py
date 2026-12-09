"""更新日志（changelog）：把 docs/changelog.yml 渲染成与研究线路同一套「地铁」样式。

页面 front matter 写 `changelog: True`，正文用 `{{ placeholder }}` 占位。
HTML 结构完全复用 stylesheets/research-line.css 的 `.rl-*`，所以外观与研究线路一致：

  · 没有 idea 始发站（Idea 属于研究线路，不是更新日志）；
  · 终点站固定是 state=open 的「进行中」，表示还在持续更新；
  · 节点按时间正序输出，靠 `.rl { flex-direction: column-reverse }` 让最新的排在最上面。

docs/changelog.yml 的结构（顶层是列表，每个元素只含一个 placeholder 键）：

    - "placeholder":
      - "2026/12/9":
        - "function": 改了某某功能
        - "newpage": 新开了某个页面

变更类型的标签在 TYPES 里映射成中文，没列出的类型原样显示。
"""

import html
import logging
import os
import re

import yaml

logger = logging.getLogger("mkdocs.hooks.changelog")
logger.info("hook - changelog is loaded")

PLACEHOLDER = re.compile(r"\{\{\s*placeholder\s*\}\}", re.I)
DATE = re.compile(r"^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$")

# 变更类型 → 标签文案（未列出的类型原样输出）
TYPES = {
    "newpage": "新页面",
    "function": "功能",
    "pageupdate": "页面更新",
}

# 终点站图标（与 research.py 里 state=open 用的是同一枚箭头）
UP = '<svg viewBox="0 0 24 24"><path d="M12 4 4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12z"/></svg>'


def _bi(zh, en):
    return f'<span class="i18n-zh">{zh}</span><span class="i18n-en">{en}</span>'


def _norm_date(text):
    m = DATE.match(str(text).strip())
    if not m:
        return None
    y, mo, d = m.groups()
    return f"{y}-{int(mo):02d}-{int(d):02d}"


def _entries(raw):
    """changelog.yml → [(date, [(type, text), ...]), ...]，按时间正序。"""
    out = []
    for part in raw or []:
        if not isinstance(part, dict) or not part:
            continue
        content = part[list(part.keys())[0]]
        for item in content or []:
            if not isinstance(item, dict) or not item:
                continue
            day = list(item.keys())[0]
            rows = []
            for change in item[day] or []:
                if isinstance(change, dict):
                    for kind, text in change.items():
                        rows.append((str(kind), str(text)))
                else:
                    rows.append(("", str(change)))
            out.append((_norm_date(day) or str(day), rows))
    out.sort(key=lambda x: x[0])
    return out


def _card(rows):
    lines = []
    for kind, text in rows:
        if kind:
            label = TYPES.get(kind, kind)
            tag = (
                f'<span class="rl-tag rl-tag--{html.escape(kind)}">'
                f'{html.escape(label)}</span>'
            )
            lines.append(f"{tag} {text}")
        else:
            lines.append(text)
    # markdown="1" + 空行：让每行成为一段，行内的 span/链接照常解析
    return '<div class="rl-card" markdown="1">\n' + "\n\n".join(lines) + "\n\n</div>"


def _render(entries):
    out = ['<div class="rl-wrap" data-state="open" markdown="1">', '<div class="rl" markdown="1">']

    for date, rows in entries:
        out.append('<div class="rl-item" markdown="1">')
        out.append(f'<div class="rl-meta"><span class="rl-date">{html.escape(date)}</span></div>')
        out.append('<div class="rl-axis"><span class="rl-mark"><i class="rl-dot"></i></span></div>')
        out.append(_card(rows))
        out.append("</div>")

    # 终点站：开放状态（进行中）。column-reverse 之后它排在最上面。
    out.append('<div class="rl-item rl-end" markdown="1">')
    out.append(f'<div class="rl-meta"><span class="rl-lbl">{_bi("进行中", "Ongoing")}</span></div>')
    out.append(f'<div class="rl-axis"><span class="rl-mark">{UP}</span></div>')
    out.append('<div class="rl-card rl-empty" markdown="1">')
    out.append(_bi("持续推进中", "In progress"))
    out.append("</div>")
    out.append("</div>")

    out.append("</div>")
    out.append("</div>")
    return "\n\n" + "\n".join(out) + "\n\n"


def on_page_markdown(markdown, page, config, files, **kwargs):
    if not page.meta.get("changelog"):
        return markdown

    path = os.path.join(config["docs_dir"], "changelog.yml")
    if not os.path.exists(path):
        logger.warning("changelog: 找不到 %s，页面保持原样", path)
        return markdown

    with open(path, encoding="utf-8") as fh:
        raw = yaml.load(fh, Loader=yaml.FullLoader)

    entries = _entries(raw)
    if not entries:
        logger.warning("changelog: %s 里没有可渲染的条目", path)
        return markdown

    return PLACEHOLDER.sub(lambda _m: _render(entries), markdown)
