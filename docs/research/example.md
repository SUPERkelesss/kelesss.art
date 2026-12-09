---
research:
  state: open        # open 进行中 / published 已发表 / closed 结题（无论文）
  # 改成 published 时，在这里补论文信息（字段都可省）：
  # paper:
  #   title: Paper Title
  #   authors: "**Kelesss**, A. Author"
  #   venue: J. Phys. Chem. Lett.
  #   detail: "2026, 17, 1234–1240"
  #   doi: 10.xxxx/xxxx
  #   pdf: https://...
  #   bibtex: https://...
  #   note: ../chem/physical/Phase-Diagram.md
---

# 研究线路示例

!!! note "研究线路模板"
    这是「研究线路」的模板页：复制本页源码，换掉 front matter 和 `@@` 节点就能开写。完整说明见 `hooks/research.py` 开头。

一句话介绍这条研究线路。

{{ BEGIN_RESEARCH }}

@@ 2026-01-01 | idea

#### 最初的想法

写下这个想法是怎么冒出来的。

@@ 2026-02-01 | 调研

#### 某个阶段

普通 markdown 都可以用：**加粗**、`代码`、公式 $E = mc^2$、列表、图片……

![示意图](../chem/physical/Phase-Diagram.assets/image-20251121160027643.png){ width="300" }

@@ 2026-03-01 | 实验, 里程碑

#### 另一个阶段

一个节点可以有多个标签，用逗号隔开。

@@ end

进行中时写“下一步”；结题时写总结；已发表时写摘要。

{{ END_RESEARCH }}
