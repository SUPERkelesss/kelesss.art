"""研究线路（research line）：把一页 markdown 渲染成“地铁线路”式的竖向时间线。

用法（页面 front matter 里写 research，正文用 {{ BEGIN_RESEARCH }} / {{ END_RESEARCH }} 包住节点）：

    ---
    research:
      state: open          # open 进行中 / published 已发表 / closed 结题（无论文）
      paper:               # 仅 state: published 时使用，字段都可省
        title: Paper Title
        authors: "**Kelesss**, A. Author"     # 支持 markdown
        venue: J. Phys. Chem. Lett.           # 期刊 / 会议，斜体显示
        detail: "2026, 17, 1234–1240"         # 年卷期页
        doi: 10.1021/xxxx                     # 自动拼成 https://doi.org/...
        pdf: https://...
        bibtex: https://...
        note: ../chem/physical/Phase-Diagram.md   # 站内相对链接也可以
    ---

    {{ BEGIN_RESEARCH }}

    @@ 2025-11-21 | idea
    #### 想法的标题
    正文、图片、公式……任意 markdown

    @@ 2025-12-03 | 调研, 实验
    #### 某个节点
    ...

    @@ 2026-11-18 | end
    结题总结 / 论文摘要 / 进行中时的“下一步”（可省略这一节）

    {{ END_RESEARCH }}

节点按时间正序写（Idea 最先）。显示时最新的在最上面，Idea 永远在最底下，
并且滚动时以一条胶囊吸在屏幕底部（见 javascripts/research-line.js）。
`@@` 行的 `|` 后面：idea / end 是特殊节点，其他内容按逗号拆成标签。
"""

import html
import logging
import re

logger = logging.getLogger("mkdocs.hooks.research")
logger.info("hook - research line is loaded")

BLOCK = re.compile(r"\{\{\s*BEGIN_RESEARCH\s*\}\}(.*?)\{\{\s*END_RESEARCH\s*\}\}", re.S)
NODE = re.compile(r"^@@[ \t]*(.*?)[ \t]*$", re.M)
DATE = re.compile(r"^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$")

SVG = {
    "bulb": '<svg viewBox="0 0 24 24"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg>',
    "paper": '<svg viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>',
    "flag": '<svg viewBox="0 0 24 24"><path d="M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z"/></svg>',
    "up": '<svg viewBox="0 0 24 24"><path d="M12 4 4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12z"/></svg>',
    "down": '<svg viewBox="0 0 24 24"><path d="M12 20l8-8-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12z"/></svg>',
}

STATES = {
    # state: (终点图标, 中文标签, 英文标签)
    "open": ("up", "进行中", "Ongoing"),
    "published": ("paper", "已发表", "Published"),
    "closed": ("flag", "结题", "Concluded"),
}


def _bi(zh, en):
    return f'<span class="i18n-zh">{zh}</span><span class="i18n-en">{en}</span>'


def _norm_date(text):
    m = DATE.match(text.strip())
    if not m:
        return None
    y, mo, d = m.groups()
    return f"{y}-{int(mo):02d}-{int(d):02d}"


def _parse(body, page):
    """把块内文本切成节点列表。"""
    parts = NODE.split(body)
    if parts[0].strip():
        logger.warning("research: %s 中第一个 @@ 之前的内容被忽略", page.file.src_uri)
    nodes = []
    for i in range(1, len(parts), 2):
        head, content = parts[i], parts[i + 1].strip("\n")
        left, _, right = head.partition("|")
        left, right = left.strip(), right.strip()
        kind, tags = "node", []
        if right.lower() in ("idea", "end"):
            kind = right.lower()
        elif left.lower() == "end" and not right:
            kind, left = "end", ""
        elif right:
            tags = [t.strip() for t in re.split(r"[,，、]", right) if t.strip()]
        date = _norm_date(left) if left else None
        if left and not date:
            logger.warning("research: %s 的日期无法识别：%r", page.file.src_uri, left)
            date = left
        nodes.append({"kind": kind, "date": date, "tags": tags, "md": content})
    return nodes


def _meta(date, label_html="", cls=""):
    d = f'<span class="rl-date">{html.escape(date)}</span>' if date else ""
    lbl = f'<span class="rl-lbl">{label_html}</span>' if label_html else ""
    return f'<div class="rl-meta{cls}">{d}{lbl}</div>'


def _card(md, extra_cls="", prefix=""):
    # md_in_html：markdown 属性让卡片内部按正常 markdown 解析；前后空行不能省
    return f'<div class="rl-card{extra_cls}" markdown="1">\n{prefix}\n{md}\n\n</div>'


def _paper(paper):
    if not isinstance(paper, dict) or not paper:
        return ""
    out = [f'<div class="rl-paper" markdown="1">',
           f'<div class="rl-badge-row"><span class="rl-badge">{SVG["paper"]} PUBLISHED{_bi(" · 已发表", "")}</span></div>']
    if paper.get("title"):
        out.append(f'<div class="rl-ptitle">{html.escape(str(paper["title"]))}</div>')
    if paper.get("authors"):
        out.append(f'<div class="rl-authors" markdown="span">{paper["authors"]}</div>')
    venue = " ".join(
        x for x in (f'*{paper["venue"]}*' if paper.get("venue") else "", str(paper.get("detail", "") or "")) if x
    )
    if venue:
        out.append(f'<div class="rl-venue" markdown="span">{venue}</div>')
    links = []
    if paper.get("doi"):
        doi = str(paper["doi"])
        url = doi if doi.startswith("http") else f"https://doi.org/{doi}"
        links.append(f"[DOI]({url}){{ .rl-main }}")
    for key, name in (("pdf", "PDF"), ("bibtex", "BibTeX"), ("note", "笔记")):
        if paper.get(key):
            links.append(f"[{name}]({paper[key]})")
    if links:
        out.append(f'<div class="rl-links" markdown="span">{" ".join(links)}</div>')
    out.append("</div>")
    return "\n".join(out) + "\n"


def _first_title(md):
    for line in md.splitlines():
        s = line.strip()
        if s:
            return re.sub(r"^#+\s*", "", s)
    return "Idea"


def _render(nodes, cfg, page):
    state = str(cfg.get("state", "open")).lower()
    if state not in STATES:
        logger.warning("research: %s 的 state=%r 无效，按 open 处理", page.file.src_uri, state)
        state = "open"

    idea = next((n for n in nodes if n["kind"] == "idea"), None)
    end = next((n for n in nodes if n["kind"] == "end"), None)
    mids = sorted((n for n in nodes if n["kind"] == "node"), key=lambda n: n["date"] or "")
    if idea is None:
        logger.warning("research: %s 没有 idea 节点（@@ 日期 | idea）", page.file.src_uri)

    out = [f'<div class="rl-wrap" data-state="{state}" markdown="1">', '<div class="rl" markdown="1">']

    if idea:
        out.append('<div class="rl-item rl-idea" markdown="1">')
        out.append(_meta(idea["date"], "IDEA"))
        out.append(f'<div class="rl-axis"><span class="rl-mark rl-bulb">{SVG["bulb"]}</span></div>')
        out.append(_card(idea["md"]))
        out.append("</div>")

    for n in mids:
        tags = ""
        if n["tags"]:
            tags = '<div class="rl-tags">' + "".join(
                f'<span class="rl-tag">{html.escape(t)}</span>' for t in n["tags"]) + "</div>"
        out.append('<div class="rl-item" markdown="1">')
        out.append(_meta(n["date"]))
        out.append('<div class="rl-axis"><span class="rl-mark"><i class="rl-dot"></i></span></div>')
        out.append(_card(n["md"], prefix=tags))
        out.append("</div>")

    icon, zh, en = STATES[state]
    end_md = end["md"] if end else ""
    end_date = end["date"] if end and end["date"] else None
    if state == "open":
        end_date = None
    prefix = _paper(cfg.get("paper")) if state == "published" else ""
    out.append('<div class="rl-item rl-end" markdown="1">')
    out.append(_meta(end_date or "", _bi(zh, en)))
    out.append(f'<div class="rl-axis"><span class="rl-mark">{SVG[icon]}</span></div>')
    if end_md.strip() or prefix:
        out.append(_card(end_md, prefix=prefix))
    else:
        out.append(_card(_bi("持续推进中", "In progress") if state == "open" else "", " rl-empty"))
    out.append("</div>")

    out.append("</div>")  # .rl

    if idea:
        title = html.escape(_first_title(idea["md"]))
        out.append(
            '<div class="rl-dock" aria-hidden="true"><div class="rl-dock-in">'
            + _meta(idea["date"])
            + f'<div class="rl-axis"><span class="rl-mark rl-bulb">{SVG["bulb"]}</span></div>'
            + f'<button class="rl-pill" type="button" tabindex="-1"><b>IDEA</b><span>{title}</span><i>{SVG["down"]}</i></button>'
            + "</div></div>"
        )
    out.append("</div>")  # .rl-wrap
    return "\n\n" + "\n".join(out) + "\n\n"


def on_page_markdown(markdown, page, config, files, **kwargs):
    if "BEGIN_RESEARCH" not in markdown:
        return markdown
    cfg = page.meta.get("research", {})
    if isinstance(cfg, str):
        cfg = {"state": cfg}
    elif not isinstance(cfg, dict):
        cfg = {}

    def repl(m):
        return _render(_parse(m.group(1), page), cfg, page)

    return BLOCK.sub(repl, markdown)
