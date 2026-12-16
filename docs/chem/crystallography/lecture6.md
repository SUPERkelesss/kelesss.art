# Lecture 6: 八面体配位的晶体

本讲从两个问题出发。填满全部八面体空隙时，为什么岩盐和砷化镍的配位环境不同？只填一半时，金红石和氯化镉又如何分别形成三维骨架和层状结构？

## 6.1 ccp：NaCl 型

### 6.1.1 基本结构

氯化钠是堆积语言的第一个标准答案：氯离子做**立方密堆积**（ccp，层序 $ABC$），钠离子填满**全部八面体空隙**。用 Lecture 3 的记号写出来就是：

$$
\ce{NaCl}: \quad 3 \cdot 2PO \qquad (P(A)\,O\,P(B)\,O\,P(C)\,O)
$$

每个密置层原子对应 1 个八面体空隙（3.1.3 的计数规律），全部填满后阳:阴 = 1 : 1，正好是 $\ce{NaCl}$。结构信息汇总如下：

- 晶系/点群：立方晶系，$O_h$；
- 点阵形式：$cF$（面心立方）；
- 空间群：$Fm\overline{3}m$；
- 堆积记号：$3 \cdot 2PO$；
- $\ce{Na}$ 占据 $4a$ 位 $(0,0,0)$，$\ce{Cl}$ 占据 $4b$ 位 $(\frac12,\frac12,\frac12)$（Wyckoff 记号，见 Lecture 1）。

!!! Tip "[**氯化钠 NaCl**](https://next-gen.materialsproject.org/materials/mp-22862)"
    <div class="crystal-models">
      <figure><a href="figures/NaCl-1.webp"><img src="figures/NaCl-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化钠 NaCl · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/NaCl-2.webp"><img src="figures/NaCl-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化钠 NaCl · NaCl₆ 配位八面体"></a><figcaption>NaCl₆ 配位八面体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fm-3m**（No. 225）<br>
    晶胞参数（CIF）：a = b = c = 5.692 Å

    [Materials Project · mp-22862](https://next-gen.materialsproject.org/materials/mp-22862) · [CIF 下载](cifs/NaCl.cif)

!!! note "NaCl 在 Lecture 2 里的伏笔"
    我们在 2.1.3 和 2.2.2 用 $\ce{NaCl}$ 演示过系统消光：$F$ 点阵要求 $h,k,l$ 同奇同偶，所以 $(100)$、$(110)$ 被消光，一级衍射从 $(200)$、$(220)$、$(111)$ 开始。现在看到 $cF$ 就知道这是面心点阵的必然结果，两个 Lecture 在这里闭环了。

### 6.1.2 NaCl 的缺陷化学

完美的 $\ce{NaCl}$ 只是起点，真实晶体总是带着缺陷，而缺陷常常直接改变晶体的颜色和导电性。

**1）色心（F 中心）。** 在钠蒸气中加热 $\ce{NaCl}$ 可形成捕获电子的氯离子空位。电子在空位附近的局域能级之间跃迁，吸收部分可见光，晶体呈黄色。这就是第 4 讲介绍的 F 中心。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/f-center-1.jpg"><img src="figures/sources/f-center-1.jpg" alt="NaCl 晶体中阴离子空位俘获电子形成 F 心" width="1050" height="700" loading="lazy" decoding="async"></a>
    <figcaption>NaCl 晶体中阴离子空位俘获电子形成 F 心 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
</div>

**2）方铁矿中的缺陷簇。** $\ce{Fe_{1-x}O}$ 以岩盐型结构为基础。先忽略间隙铁，每缺少一个 $\ce{Fe^{2+}}$，就需要两个 $\ce{Fe^{2+}}$ 氧化成 $\ce{Fe^{3+}}$ 才能保持电中性。实际晶体中，部分铁还会占据四面体间隙，与附近的八面体位空位组成缺陷簇。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/koch-cluster-1.svg"><img src="figures/sources/koch-cluster-1.svg" alt="方铁矿的平均岩盐结构与 Fe 的八面体配位（未画缺陷）" width="360" height="452" loading="lazy" decoding="async"></a>
    <figcaption>方铁矿的平均岩盐结构与 Fe 的八面体配位（未画缺陷） <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
</div>

!!! note "Koch–Cohen 缺陷簇"
    [查看 Liang 等人的缺陷簇对照图，重点看图 1c](https://www.nature.com/articles/s41524-025-01527-3/figures/1)。[论文](https://www.nature.com/articles/s41524-025-01527-3)将 Koch–Cohen 模型记作 13∶4，即 13 个铁空位与 4 个四面体间隙铁。

**3）NbO 结构（$3 \cdot 2P_{3/4}O_{3/4}$）。** 如果阳离子自己很想成键，情况会更极端。$\ce{NbO}$ 可以看成“挖掉一部分原子”的 $\ce{NaCl}$：堆积记号为 $3 \cdot 2P_{3/4}O_{3/4}$，即密置层和八面体空隙都只填充 $3/4$。剩下 $\ce{Nb}$ 之间强烈的金属-金属成键形成了**$\ce{Nb6}$ 原子簇**——注意此时每个 $\ce{Nb}$ 的配位数高达 12。其他铌化合物（如 $\ce{Nb2F5}$）里也常见 $\ce{Nb6}$ 簇。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/nbo-structure-1.png"><img src="figures/sources/nbo-structure-1.png" alt="NbO 晶胞中的有序空位与 Nb 原子排列" width="1094" height="1100" loading="lazy" decoding="async"></a>
    <figcaption>NbO 晶胞中的有序空位与 Nb 原子排列 <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
</div>

!!! note "Mg3NF3"
    $\ce{Mg3NF3}$ 可以看作 $\ce{NaCl}$ 型框架中，八面体空隙的中心由 $\ce{N^{3-}}$ 占据的特殊情形——同样是八面体配位，但中心离子换成了阴离子，结构依然稳定。

### 6.1.3 NaCl 的变种

从岩盐结构出发，改变占位、引入原子团或调整局部配位，可以联系起下面几类结构。

**1）$\ce{CaC2}$ / $\ce{BaO2}$ 型。** 把 $\ce{NaCl}$ 里的一个阴离子换成哑铃形的 $\ce{C2^{2-}}$ 或 $\ce{O2^{2-}}$。如果所有哑铃都朝同一个方向，立方对称性被破坏，晶系降为**四方**。

**2）黄铁矿型。** $\ce{FeS2}$ 中的 $\ce{S2^{2-}}$ 哑铃沿不同的体对角线方向有序排列，整体仍保持立方对称性。黄铁矿型 $\ce{PtN2}$ 中相应的位置由氮原子对占据。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/nacl-variants-1.png"><img src="figures/sources/nacl-variants-1.png" alt="黄铁矿中的 S₂ 哑铃沿不同方向排列" width="928" height="814" loading="lazy" decoding="async"></a>
    <figcaption>黄铁矿中的 S₂ 哑铃沿不同方向排列 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

**3）混合堆积：$\ce{NaFeO2}$、$\ce{AgBiSe2}$ 等。** 当阳离子不止一种，密置层和八面体填充层可以交替“混搭”，例如 $3 \cdot 4POPO$ 形式——$P$ 层和 $O$ 填充层交错出现，相当于把多个 $\ce{NaCl}$ 层“剪辑”拼在一起。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/nafeo2-1.png"><img src="figures/sources/nafeo2-1.png" alt="α-NaFeO₂ 型层状结构示例 LiCoO₂｜碱金属层与共棱八面体层相间" width="1100" height="866" loading="lazy" decoding="async"></a>
    <figcaption>α-NaFeO₂ 型层状结构示例 LiCoO₂｜碱金属层与共棱八面体层相间 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
  </figure>
</div>

**4）方解石 $\ce{CaCO3}$。** 可将平面三角形的碳酸根看作一个结构单元。相邻碳酸根层的取向交替变化，结构属三方晶系。另一种晶型霰石见 6.2.2。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/calcite-1.png"><img src="figures/sources/calcite-1.png" alt="方解石的晶胞与碳酸根排列" width="426" height="562" loading="lazy" decoding="async"></a>
    <figcaption>方解石的晶胞与碳酸根排列 <a class="plate-credit" href="#plate-6" aria-label="配图来源 6">[6]</a></figcaption>
  </figure>
</div>

**5）锐钛矿 $\ce{TiO2}$（$3 \cdot 4PO_{2/3}PO_{1/3}$）。** 把 $\ce{NaCl}$ 的八面体空隙按 $2/3 : 1/3$ 交替填充，可以看作“去原子的 $\ce{NaCl}$”——它和 6.4.1 的金红石同为 $\ce{TiO2}$，但堆积方式完全不同。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/anatase-1.png"><img src="figures/sources/anatase-1.png" alt="锐钛矿的四方晶胞" width="650" height="1180" loading="lazy" decoding="async"></a>
    <figcaption>锐钛矿的四方晶胞 <a class="plate-credit" href="#plate-7" aria-label="配图来源 7">[7]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/anatase-2.png"><img src="figures/sources/anatase-2.png" alt="锐钛矿中 Ti 与 O 的连接方式" width="1304" height="682" loading="lazy" decoding="async"></a>
    <figcaption>锐钛矿中 Ti 与 O 的连接方式 <a class="plate-credit" href="#plate-8" aria-label="配图来源 8">[8]</a></figcaption>
  </figure>
</div>

!!! abstract "NaCl 家族速查"
    | 变种 | 堆积记号 | 关键改动 |
    | :--: | :--: | :-- |
    | $\ce{NaCl}$ | $3 \cdot 2PO$ | 标准型 |
    | $\ce{NbO}$ | $3 \cdot 2P_{3/4}O_{3/4}$ | 原子空缺 + $\ce{Nb6}$ 簇 |
    | $\ce{CaC2}$ | $3 \cdot 2PO$ | 阴离子换哑铃，四方 |
    | $\ce{FeS2}$ | $3 \cdot 2PO$ | 哑铃交错，仍立方 |
    | $\ce{NaFeO2}$ | $3 \cdot 4POPO$ | 混合堆积 |
    | $\ce{CaCO3}$（方解石） | 三方化 | $\ce{CO3^{2-}}$ 取向 |
    | $\ce{TiO2}$（锐钛矿） | $3 \cdot 4PO_{2/3}PO_{1/3}$ | 空隙部分填充 |

## 6.2 hcp：NiAs 型

### 6.2.1 基本结构

把阴离子堆积从 ccp 换成 hcp（层序 $AB$），八面体空隙全部填满，就得到 $\ce{NiAs}$ 型结构：

$$
\ce{NiAs}: \quad 2 \cdot 2PO
$$

结构信息：

- 晶系/点群：六方晶系，$D_{6h}$；
- 点阵形式：$hP$；
- 空间群：$P6_3/mmc$；
- 堆积记号：$2 \cdot 2PO$。

!!! Tip "[**砷化镍 NiAs**](https://next-gen.materialsproject.org/materials/mp-590)"
    <div class="crystal-models">
      <figure><a href="figures/NiAs-1.webp"><img src="figures/NiAs-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="砷化镍 NiAs · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/NiAs-2.webp"><img src="figures/NiAs-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="砷化镍 NiAs · NiAs₆ 八面体"></a><figcaption>NiAs₆ 八面体</figcaption></figure>
    </div>

    六方晶系 · 空间群 **P6₃/mmc**（No. 194）<br>
    晶胞参数（CIF）：a = b = 3.646 Å，c = 5.045 Å，γ = 120°

    [Materials Project · mp-590](https://next-gen.materialsproject.org/materials/mp-590) · [CIF 下载](cifs/NiAs.cif)

$\ce{NiAs}$ 有两点特别值得注意：

- **两种六配位**：每个 Ni 周围的 6 个 As 构成八面体，每个 As 周围的 6 个 Ni 构成三棱柱。沿 $c$ 轴，相邻的 $\ce{NiAs6}$ 八面体共用三角形面。
- **沿 $c$ 轴的 $\ce{Ni}$ 链**：$\ce{Ni}$ 原子在 $c$ 方向连成直线，金属-金属接触使 $\ce{NiAs}$ 具有良好的导电性。

![沿三重轴看六配位的两种构型，八面体的三角形交错，三棱柱的三角形重合](figures/sixfold.svg)

沿 $c$ 轴看，上排的两个多面体就投影成了下排的图形。墨色实线连接上层三个近邻，金色虚线连接下层三个近邻。

左图以 Ni 为中心，上下两组三个 As 构成的三角形相错 $60^\circ$，投影中能数出六个顶点。右图以 As 为中心，上下两组三个 Ni 恰好重合，所以每个顶点都代表前后两个 Ni。两边都是六配位，差别在于上下两层的相对取向。

*配位多面体与投影参照 Woodward 等图 1.26–1.27 重绘。*

!!! question "同样填满八面体空隙，为什么 NaCl 的两种离子都是八面体配位？"
    在岩盐中，两套子晶格都是 fcc，交换观察中心后，六个近邻的几何关系不变。在 NiAs 中，As 按 $AB$ 堆积，相邻层间的八面体空隙上下对齐。从 As 看出去，上下两组三个 Ni 恰好重合。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/nias-trigonal-prism-1.png"><img src="figures/sources/nias-trigonal-prism-1.png" alt="NiAs 晶胞｜沿 c 轴排列的 Ni 原子与 As 周围的三棱柱" width="1100" height="1075" loading="lazy" decoding="async"></a>
    <figcaption>NiAs 晶胞｜沿 c 轴排列的 Ni 原子与 As 周围的三棱柱 <a class="plate-credit" href="#plate-9" aria-label="配图来源 9">[9]</a></figcaption>
  </figure>
</div>

### 6.2.2 NiAs 的变式

**1）$\ce{ZnWO4}$：$2 \cdot 2PO_{1/2}(\ce{Zn})PO_{1/2}(\ce{W})$。** 把两种阳离子分开放进两套八面体空隙，各填一半。为了容纳两种不同大小的阳离子，晶系畸变为（近乎正交的）**单斜**。作为对比，$\ce{CaWO4}$（白钨矿）反而更接近锐钛矿，我们 Lecture 7 讲萤石时再提。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/znwo4-1.png"><img src="figures/sources/znwo4-1.png" alt="单斜 ZnWO₄ 的晶胞与金属氧八面体" width="1931" height="2348" loading="lazy" decoding="async"></a>
    <figcaption>单斜 ZnWO₄ 的晶胞与金属氧八面体 <a class="plate-credit" href="#plate-10" aria-label="配图来源 10">[10]</a></figcaption>
  </figure>
</div>

**2）霰石 $\ce{CaCO3}$。** 霰石属正交晶系，钙周围有 9 个氧近邻。方解石中钙为 6 配位。比较这两个同质多晶体时，可以先找到平面三角形碳酸根，再从钙出发数氧近邻。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/aragonite-1.png"><img src="figures/sources/aragonite-1.png" alt="碳酸盐的晶胞对比｜方解石（a）和霰石（d）具有相同的化学组成" width="3395" height="3710" loading="lazy" decoding="async"></a>
    <figcaption>碳酸盐的晶胞对比｜方解石（a）和霰石（d）具有相同的化学组成 <a class="plate-credit" href="#plate-11" aria-label="配图来源 11">[11]</a></figcaption>
  </figure>
</div>

**3）$\ce{InNi2}$：填隙的 $\ce{NiAs}$。** 在 $\ce{NiAs}$ 的基础上，把额外的 $\ce{In}$ 填进剩余的空隙，就得到 $\ce{InNi2}$——结构的主干仍然是 $\ce{NiAs}$ 型的 hcp 骨架。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/inni2-1.png"><img src="figures/sources/inni2-1.png" alt="InNi₂ 填隙型结构的不同投影" width="983" height="774" loading="lazy" decoding="async"></a>
    <figcaption>InNi₂ 填隙型结构的不同投影 <a class="plate-credit" href="#plate-12" aria-label="配图来源 12">[12]</a></figcaption>
  </figure>
</div>

## 6.3 钙钛矿 CaTiO₃：部分填充的 PO

### 6.3.1 堆积描述

钙钛矿（perovskite）是材料科学里最著名的结构家族，但它的堆积描述其实很朴素——**部分填充的 $PO$**：

$$
\ce{CaTiO3}: \quad 3 \cdot 2P_{1/4\,3/4}O_{1/4}
$$

理想立方钙钛矿中，Ca 和 O 按 $1:3$ 共同组成密置层，Ti 只占据由 6 个 O 围成的那四分之一八面体空隙。下框给出的是立方模型。常温下 $\ce{CaTiO3}$ 的八面体发生倾转，晶体属正交晶系。

!!! Tip "[**钛酸钙 CaTiO3**](https://next-gen.materialsproject.org/materials/mp-5827)"
    <div class="crystal-models">
      <figure><a href="figures/CaTiO3-1.webp"><img src="figures/CaTiO3-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="钛酸钙 CaTiO3 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/CaTiO3-2.webp"><img src="figures/CaTiO3-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="钛酸钙 CaTiO3 · TiO₆ 八面体"></a><figcaption>TiO₆ 八面体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Pm-3m**（No. 221）<br>
    晶胞参数（CIF）：a = b = c = 3.889 Å

    [Materials Project · mp-5827](https://next-gen.materialsproject.org/materials/mp-5827) · [CIF 下载](cifs/CaTiO3.cif)

!!! note "为什么钙钛矿这么出名？"
    共顶点的 $\ce{BO6}$ 八面体可以协同倾转，改变 A 位空腔的形状和大小。A、B 位离子尺寸与价态的选择会影响结构稳定性。第 4 讲中的 $\ce{BaTiO3}$ 就是这一家族的铁电体。

### 6.3.2 钙钛矿的变形

**1）$\ce{BaTiO3}$ 的温度相变。** 常压下从低温升至居里温度以上，钙钛矿型 $\ce{BaTiO3}$ 依次经历[菱方相 → 正交相 → 四方相 → 立方相](https://pubs.aip.org/aip/apr/article/4/4/041305/123894/BaTiO3-based-piezoelectrics-Fundamentals-current)。前三相的自发极化方向用赝立方轴表示，分别属于 $\langle111\rangle$、$\langle110\rangle$、$\langle100\rangle$，立方相为顺电相。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/batio3-phases-1.jpg"><img src="figures/sources/batio3-phases-1.jpg" alt="立方相 BaTiO₃" width="3116" height="2848" loading="lazy" decoding="async"></a>
    <figcaption>立方相 BaTiO₃ <a class="plate-credit" href="#plate-13" aria-label="配图来源 13">[13]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/tio-displacement-1.png"><img src="figures/sources/tio-displacement-1.png" alt="铁电相的四方畸变" width="534" height="298" loading="lazy" decoding="async"></a>
    <figcaption>铁电相的四方畸变 <a class="plate-credit" href="#plate-14" aria-label="配图来源 14">[14]</a></figcaption>
  </figure>
</div>

**2）铜基超导体。** $\ce{YBa2Cu3O_{7-\delta}}$ 可以从缺氧的层状钙钛矿衍生结构来理解。接近满氧时，链层中的氧有序排列形成 Cu–O 链，晶体属正交晶系。进一步失氧会破坏链的有序性，结构可转为四方相。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/ybco-1.png"><img src="figures/sources/ybco-1.png" alt="YBa₂Cu₃O₇₋δ 晶胞" width="1087" height="2285" loading="lazy" decoding="async"></a>
    <figcaption>YBa₂Cu₃O₇₋δ 晶胞 <a class="plate-credit" href="#plate-15" aria-label="配图来源 15">[15]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/ybco-2.png"><img src="figures/sources/ybco-2.png" alt="晶体中的 CuO₂ 层" width="3000" height="1888" loading="lazy" decoding="async"></a>
    <figcaption>晶体中的 CuO₂ 层 <a class="plate-credit" href="#plate-16" aria-label="配图来源 16">[16]</a></figcaption>
  </figure>
</div>

**3）$\ce{ReO3}$ / $\ce{WO3}$：$3 \cdot 2P_{3/4}O_{1/4}$。** 把钙钛矿的 A 位阳离子全部拿走，只剩下 $\ce{BO6}$ 八面体共顶点网络，就是 $\ce{ReO3}$ 型。它的空隙很大，**可以再填入原子**——填入钠就生成“钨青铜”（$\ce{Na_xWO3}$），颜色从金黄到深蓝随 $x$ 变化。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/reo3-1.png"><img src="figures/sources/reo3-1.png" alt="ReO₃ 的共顶点八面体" width="1050" height="801" loading="lazy" decoding="async"></a>
    <figcaption>ReO₃ 的共顶点八面体 <a class="plate-credit" href="#plate-17" aria-label="配图来源 17">[17]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/reo3-2.png"><img src="figures/sources/reo3-2.png" alt="三斜 WO₃ 的畸变骨架" width="1002" height="1236" loading="lazy" decoding="async"></a>
    <figcaption>三斜 WO₃ 的畸变骨架 <a class="plate-credit" href="#plate-18" aria-label="配图来源 18">[18]</a></figcaption>
  </figure>
</div>

**4）Ruddlesden–Popper 相（R-P 相）。** 多层钙钛矿的叠加可以写成统一公式：

$$
A_{n+1}B_nX_{3n+1}
$$

$n = 1$ 时就是单层钙钛矿，$n$ 增大时相当于在每两层钙钛矿之间插入一层岩盐型 $\ce{AX}$ 层。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/rp-phase-1.png"><img src="figures/sources/rp-phase-1.png" alt="Ruddlesden–Popper 相的单层与双层钙钛矿片层" width="1250" height="676" loading="lazy" decoding="async"></a>
    <figcaption>Ruddlesden–Popper 相的单层与双层钙钛矿片层 <a class="plate-credit" href="#plate-19" aria-label="配图来源 19">[19]</a></figcaption>
  </figure>
</div>

**5）$\ce{CsAuCl3}$ 及各种畸变。** 金、卤素等替换后仍保持钙钛矿框架，但通常伴随四方/正交畸变——钙钛矿家族的“变装”数不胜数。

## 6.4 部分填充的 hcp

### 6.4.1 填充 1/2：金红石 TiO₂

金红石是“部分填充 hcp”最著名的代表：氧做 hcp，钛填**一半**八面体空隙：

$$
\ce{TiO2}: \quad 2 \cdot 2PO_{1/2}
$$

结构信息：

- 晶系/点群：四方晶系，$D_{4h}$；
- 点阵形式：$tP$；
- 空间群：$P4_2/mnm$（特征对称元素是 $4_2$ 螺旋轴）；
- 堆积记号：近似的 $2 \cdot 2PO_{1/2}$。

一个很好记的视角：**金红石可以看作“去除一半填隙原子”的 $\ce{NiAs}$**——把 $\ce{NiAs}$ 里一半的八面体空隙留空，剩下的一半按规则排列，就是金红石。

!!! Tip "[**金红石 TiO2**](https://next-gen.materialsproject.org/materials/mp-2657)"
    <div class="crystal-models">
      <figure><a href="figures/TiO2_rutile-1.webp"><img src="figures/TiO2_rutile-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="金红石 TiO2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/TiO2_rutile-2.webp"><img src="figures/TiO2_rutile-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="金红石 TiO2 · TiO₆ 八面体"></a><figcaption>TiO₆ 八面体</figcaption></figure>
    </div>

    四方晶系 · 空间群 **P4₂/mnm**（No. 136）<br>
    晶胞参数（CIF）：a = b = 4.653 Å，c = 2.969 Å

    [Materials Project · mp-2657](https://next-gen.materialsproject.org/materials/mp-2657) · [CIF 下载](cifs/TiO2_rutile.cif)

金红石的变式：

- **白铁矿 $\ce{FeS2}$**：金红石的“硫版”——$\ce{S}$ 相互连接成 $\ce{S2^{2-}}$ 哑铃，畸变为**正交**晶系；
- **双金红石链**：多条金红石链并排连接，形成更宽的链状骨架；
- **$\ce{ZnSb2O6}$**：多个金红石单元叠加在一起。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/rutile-variants-1.png"><img src="figures/sources/rutile-variants-1.png" alt="白铁矿型 FeS₂ 的正交晶胞" width="751" height="756" loading="lazy" decoding="async"></a>
    <figcaption>白铁矿型 FeS₂ 的正交晶胞 <a class="plate-credit" href="#plate-20" aria-label="配图来源 20">[20]</a></figcaption>
  </figure>
</div>

### 6.4.2 填充 2/3：刚玉 Al₂O₃

氧做 hcp，铝填**三分之二**的八面体空隙，就是刚玉：

$$
\ce{Al2O3}: \quad 2 \cdot 6PO_{2/3}
$$

其中 $2/3$ 填充层由三种不同排布的 $2/3$ 层交替形成。刚玉家族也有一串变式：

- **$\alpha$-$\ce{Fe2O3}$**（赤铁矿）：$2 \cdot 2PO_{2/3}$，此时 $2/3$ 层**分裂为两层**；
- **$\ce{VF3}$**：$2 \cdot 2PO_{1/3}$，把 $2/3$ 换成 $1/3$；
- **$\beta$-$\ce{TiCl3}$**：另一种 $2 \cdot 2PO_{1/3}$，但由于 $\ce{Ti^{3+}}$ 的单电子有强烈的成键倾向，钛都填充在一侧，形成**链状结构**；这种效应在更高周期的 $\ce{ZrCl3}$ 中更加明显。

!!! Tip "[**刚玉 Al2O3**](https://next-gen.materialsproject.org/materials/mp-1143)"
    <div class="crystal-models">
      <figure><a href="figures/Al2O3-1.webp"><img src="figures/Al2O3-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="刚玉 Al2O3 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/Al2O3-2.webp"><img src="figures/Al2O3-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="刚玉 Al2O3 · AlO₆ 八面体"></a><figcaption>AlO₆ 八面体</figcaption></figure>
    </div>

    三方晶系 · 空间群 **R-3c**（No. 167）<br>
    晶胞参数（CIF）：a = b = 4.805 Å，c = 13.116 Å，γ = 120°

    [Materials Project · mp-1143](https://next-gen.materialsproject.org/materials/mp-1143) · [CIF 下载](cifs/Al2O3.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/corundum-variants-1.jpg"><img src="figures/sources/corundum-variants-1.jpg" alt="刚玉型 α-Fe₂O₃" width="995" height="634" loading="lazy" decoding="async"></a>
    <figcaption>刚玉型 α-Fe₂O₃ <a class="plate-credit" href="#plate-21" aria-label="配图来源 21">[21]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/corundum-variants-2.png"><img src="figures/sources/corundum-variants-2.png" alt="β-TiCl₃ 中的链状单元" width="1000" height="298" loading="lazy" decoding="async"></a>
    <figcaption>β-TiCl₃ 中的链状单元 <a class="plate-credit" href="#plate-22" aria-label="配图来源 22">[22]</a></figcaption>
  </figure>
</div>

### 6.4.3 填充 1/4：六方 BaTiO₃

六方 $\ce{BaTiO3}$ 是另一种堆积变体。混合密置层按六层周期 $ABCACB$ 排列，部分 $\ce{TiO6}$ 八面体共面成对，其余通过顶点连接。它与 6.3.2 中只改变极化方向和畸变程度的相变序列要分开讨论。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/hex-batio3-1.png"><img src="figures/sources/hex-batio3-1.png" alt="3C 与 6H 型钛酸钡的八面体连接方式" width="1518" height="943" loading="lazy" decoding="async"></a>
    <figcaption>3C 与 6H 型钛酸钡的八面体连接方式 <a class="plate-credit" href="#plate-23" aria-label="配图来源 23">[23]</a></figcaption>
  </figure>
</div>

## 6.5 层状结构：CdCl₂ 型

### 6.5.1 基本结构

如果八面体空隙按**层**填充，且填充层之间隔着空的密置层，结构就“摊开”成二维的层状：

$$
\ce{CdCl2}: \quad 3 \cdot 3POP
$$

即 $P$（密置层）— $O$（八面体填充层）— $P$（密置层）的夹心结构。$\ce{CdCl2}$ 中氯做 ccp，镉填在交替的八面体空隙层里，层与层之间只有范德华力，所以它像石墨一样容易解理。

!!! Tip "[**氯化镉 CdCl2**](https://next-gen.materialsproject.org/materials/mp-22881)"
    <div class="crystal-models">
      <figure><a href="figures/CdCl2-1.webp"><img src="figures/CdCl2-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化镉 CdCl2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/CdCl2-2.webp"><img src="figures/CdCl2-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化镉 CdCl2 · CdCl₆ 八面体层"></a><figcaption>CdCl₆ 八面体层</figcaption></figure>
    </div>

    三方晶系 · 空间群 **R-3m**（No. 166）<br>
    晶胞参数（CIF）：a = b = 3.926 Å，c = 18.947 Å，γ = 120°

    [Materials Project · mp-22881](https://next-gen.materialsproject.org/materials/mp-22881) · [CIF 下载](cifs/CdCl2.cif)

### 6.5.2 CdCl₂ 的变式

**1）改变 $O$ 的填充：**

- $\ce{CrCl3}$：在交替出现的有铬层中，八面体位占据率为 $2/3$。把空层也计入，平均占据率为 $1/3$。
- $\ce{Fe4N}$：在理想 fcc 铁骨架中，氮只占四分之一的八面体位。常规晶胞含 4 个 Fe，体心有 1 个 N。

**2）改变堆积方式：**

- $\ce{CdI2}$ / $\ce{Mg(OH)2}$：$2 \cdot 3/2\,POP$，从 ccp 换成 hcp 的夹心结构；
- $\ce{CuCl2}$：在 $\ce{CdI2}$ 型基础上发生**姜-泰勒畸变**（Jahn–Teller effect），八面体被拉长，层内结构进一步变形。

**3）改变密置层数：**

- $\ce{La2O3}$：$3 \cdot 5/3\,POPOP$，密置层数增加的同时也增强了层间相互作用；
- $\ce{Ba5Ta4O15}$：$5 \cdot 9/5\,PO_{1/4}PO_{1/4}P$，更复杂的多层夹心。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/cdcl2-variants-1.png"><img src="figures/sources/cdcl2-variants-1.png" alt="单斜 CrCl₃ 的层堆积" width="1100" height="837" loading="lazy" decoding="async"></a>
    <figcaption>单斜 CrCl₃ 的层堆积 <a class="plate-credit" href="#plate-24" aria-label="配图来源 24">[24]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/cdcl2-variants-2.png"><img src="figures/sources/cdcl2-variants-2.png" alt="CdI₂ 的层堆积" width="751" height="1100" loading="lazy" decoding="async"></a>
    <figcaption>CdI₂ 的层堆积 <a class="plate-credit" href="#plate-25" aria-label="配图来源 25">[25]</a></figcaption>
  </figure>
</div>

!!! abstract "本讲总结"
    八面体配位的全部套路都可以用一句话概括：**先选密堆积（ccp/hcp），再决定八面体空隙填多少、怎么填**。

    | 结构 | 堆积记号 | 空隙填充 |
    | :--: | :--: | :--: |
    | $\ce{NaCl}$（ccp） | $3 \cdot 2PO$ | 全部 |
    | $\ce{NiAs}$（hcp） | $2 \cdot 2PO$ | 全部 |
    | $\ce{CaTiO3}$（钙钛矿） | $3 \cdot 2P_{1/4\,3/4}O_{1/4}$ | 部分 |
    | $\ce{TiO2}$（金红石） | $2 \cdot 2PO_{1/2}$ | 一半 |
    | $\ce{Al2O3}$（刚玉） | $2 \cdot 6PO_{2/3}$ | $2/3$ |
    | $\ce{CdCl2}$（层状） | $3 \cdot 3POP$ | 层状填充 |

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://commons.wikimedia.org/wiki/File:NaCl_-_F-center.jpg">NaCl - F-center.jpg</a> · VladVD · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-2"><a href="https://commons.wikimedia.org/wiki/File:FeO_krystalova_struktura.svg">FeO krystalova struktura.svg</a> · Roman Fanta · <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></li>
    <li id="plate-3"><a href="https://commons.wikimedia.org/wiki/File:NbO-unit-cell-3D-balls.png">NbO-unit-cell-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-4"><a href="https://commons.wikimedia.org/wiki/File:Pyrite_crystal_structure_(Bayliss_1977)_along_a_axis.png">Pyrite crystal structure (Bayliss 1977) along a axis.png</a> · Ra&#x27;ike (Wikipedia) · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-5"><a href="https://commons.wikimedia.org/wiki/File:Lithium-cobalt-oxide-3D-polyhedra.png">Lithium-cobalt-oxide-3D-polyhedra.png</a> · Ben Mills · Public domain</li>
    <li id="plate-6"><a href="https://commons.wikimedia.org/wiki/File:Crystal_Structure_of_Calcite.png">Crystal Structure of Calcite.png</a> · I think I&#x27;m a banana tree · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-7"><a href="https://commons.wikimedia.org/wiki/File:Anatas.png">Anatas.png</a> · Krizu · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-8"><a href="https://commons.wikimedia.org/wiki/File:Anatase-3D-sticks.png">Anatase-3D-sticks.png</a> · Cyclone in the world · <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a></li>
    <li id="plate-9"><a href="https://commons.wikimedia.org/wiki/File:Nickel-arsenide-3D-unit-cell.png">Nickel-arsenide-3D-unit-cell.png</a> · Ben Mills · Public domain</li>
    <li id="plate-10"><a href="https://www.mdpi.com/2079-4991/9/1/99#fig2">Intrinsic Defect Engineering in Eu3 Doped ZnWO4 for Annealing Temperature Tunable Photoluminescence+ · Fig. 2</a> · Bao-gai Zhai、Long Yang、Yuan Ming Huang · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
    <li id="plate-11"><a href="https://www.mdpi.com/2079-4991/10/11/2275#fig1">Comprehensive Density Functional Theory Studies of Vibrational Spectra of Carbonates · Fig. 1</a> · Yurii N. Zhuravlev、Victor V. Atuchin · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
    <li id="plate-12"><a href="https://www.atomic-scale-physics.de/lattice/struk/b8_2.html">The InNi_2 (B8_2) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-13"><a href="https://commons.wikimedia.org/wiki/File:Unit_cell_of_BaTiO3.jpg">Unit cell of BaTiO3.jpg</a> · Deen winchester · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-14"><a href="https://chem.libretexts.org/Courses/Iowa_State_University/CHEM-3010%3A_Spring__2026/08%3A_Introduction_to_Solid_State_Chemistry/8.01%3A_The_Nature_of_Crystalline_Solids/8.1.02%3A_Ionic_and_Covalent_Solids_-_Structures/8.1.2.07%3A_Spinel_Perovskite_and_Rutile_Structures">Spinel, Perovskite, and Rutile Structures</a> · Chemistry 310 · Penn State University / LibreTexts · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li>
    <li id="plate-15"><a href="https://commons.wikimedia.org/wiki/File:YBCO-xtal-unit-cell-3D-bs-17-atoms-labelled.png">YBCO-xtal-unit-cell-3D-bs-17-atoms-labelled.png</a> · Ben Mills · Public domain</li>
    <li id="plate-16"><a href="https://commons.wikimedia.org/wiki/File:YBCO-xtal-puckered-Cu2-plane-3D-bs-17.png">YBCO-xtal-puckered-Cu2-plane-3D-bs-17.png</a> · Ben Mills · Public domain</li>
    <li id="plate-17"><a href="https://commons.wikimedia.org/wiki/File:Rhenium_trioxide_polyhedra.png">Rhenium trioxide polyhedra.png</a> · Axiosaurus · Public domain</li>
    <li id="plate-18"><a href="https://commons.wikimedia.org/wiki/File:WO3_triclinic_structure.png">WO3 triclinic structure.png</a> · Kparkerr · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-19"><a href="https://commons.wikimedia.org/wiki/File:Ruddlesden-popper_phase_1.png">Ruddlesden-popper phase 1.png</a> · Jasongoh · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-20"><a href="https://www.atomic-scale-physics.de/lattice/struk/c18.html">The Marcasite (C18) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-21"><a href="https://commons.wikimedia.org/wiki/File:Hematite_structure.jpg">Hematite structure.jpg</a> · Own work · <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></li>
    <li id="plate-22"><a href="https://commons.wikimedia.org/wiki/File:Beta-TiCl3-chain-from-xtal-3D-balls.png">Beta-TiCl3-chain-from-xtal-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-23"><a href="https://www.mdpi.com/2304-6740/10/6/73#fig1">Kinetic Control of Anion Stoichiometry in Hexagonal BaTiO3 · Fig. 1</a> · Keisuke Kageyama、Yang Yang、Toki Kageyama、Kantaro Murayama、Kazuki Shitara、Takashi Saito、Hiroki Ubukata、Cédric Tassel、Akihide Kuwabara、Hiroshi Kageyama · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
    <li id="plate-24"><a href="https://commons.wikimedia.org/wiki/File:Chromium(III)-chloride-layers-stacking-from-monoclinic-xtal-3D-balls.png">Chromium(III)-chloride-layers-stacking-from-monoclinic-xtal-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-25"><a href="https://commons.wikimedia.org/wiki/File:Cadmium-iodide-3D-layers.png">Cadmium-iodide-3D-layers.png</a> · Ben Mills · Public domain</li>
  </ol>
</details>

---

<center>第六讲 结束</center>
