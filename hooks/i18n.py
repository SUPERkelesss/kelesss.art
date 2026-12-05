"""站点外壳（页眉 / 页脚 / 导航 / 侧栏 / 搜索框）的英文文案。

中文是构建语言，英文取自 i18n/en.yml：
  nav    —— mkdocs.yml 里的导航标题 → 英文（页签、抽屉、面包屑、上下页共用）
  ui     —— material 的 language key → 英文（正文之外的界面文案）
  config —— material 运行时字符串（搜索、代码块…）的英文，注入 #__config

模板通过 overrides/partials/i18n.html 的宏输出双语标记，前端只切
html[data-lang]，两边显示哪一边由 stylesheets/i18n.css 决定。页面正文不翻译。
"""

import logging
import os
import re

import yaml

logger = logging.getLogger("mkdocs.hooks.i18n")

HOOKS_DIR = os.path.dirname(os.path.realpath(__file__))
DATA_FILE = os.path.normpath(os.path.join(HOOKS_DIR, "..", "i18n", "en.yml"))

# 只对含汉字的标题提示缺译文；纯拉丁标题（Vol1、Krystals…）本来就不用翻
CJK = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff]")


def _load():
    empty = {"nav": {}, "ui": {}, "config": {}}
    if not os.path.exists(DATA_FILE):
        logger.warning("i18n: 找不到 %s，界面文案保持中文", DATA_FILE)
        return empty
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        data = yaml.safe_load(file) or {}
    for key in empty:
        value = data.get(key)
        empty[key] = value if isinstance(value, dict) else {}
    return empty


I18N = _load()
logger.info(
    "hook - i18n is loaded (nav=%d, ui=%d, config=%d)",
    len(I18N["nav"]),
    len(I18N["ui"]),
    len(I18N["config"]),
)


def nav_title(title):
    """导航标题 → 英文；没有译文时原样返回。"""
    if title is None:
        return ""
    text = str(title)
    return I18N["nav"].get(text, text)


def ui_text(key):
    """material language key → 英文；没有译文时回退到 key。"""
    return I18N["ui"].get(key, key)


def on_env(env, config, files, **kwargs):
    """把译文和查询函数暴露给所有模板。"""
    env.globals["i18n_nav"] = nav_title
    env.globals["i18n_ui"] = ui_text
    env.globals["i18n_client"] = {"ui": I18N["ui"], "config": I18N["config"]}
    return env


def on_nav(nav, config, files, **kwargs):
    """构建时体检：导航里出现没写译文的汉字标题就报 warning。"""
    missing = []

    def walk(items):
        for item in items:
            title = getattr(item, "title", None)
            if title and CJK.search(str(title)) and str(title) not in I18N["nav"]:
                missing.append(str(title))
            children = getattr(item, "children", None)
            if children:
                walk(children)

    walk(nav.items)
    if missing:
        logger.warning(
            "i18n: 以下导航标题缺少英文译文（i18n/en.yml → nav）: %s",
            "、".join(sorted(set(missing))),
        )
    return nav
