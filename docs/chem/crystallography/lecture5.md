# Lecture 5: 单质晶体

前面几讲我们一直在看“两种原子怎么配合”，这一讲换个口味：**只有一种原子时，晶体怎么选结构？** 答案是：先把球堆起来（稀有气体、金属），再让化学键说了算（共价单质）。这一讲你会看到，堆积语言不仅能描述化合物，还能解释“为什么 $\ce{Mg}$ 是 hcp、$\ce{Fe}$ 是 bcc、金刚石是四面体”这类最基础的问题。

## 5.1 稀有气体与金属的密堆积

### 5.1.1 稀有气体的立方密堆积

氖、氩、氪、氙在常压低温下形成的固体通常采用立方密堆积。氦的零点运动很显著，需要加压才能凝固，不能直接套用这条经验。

$$
\ce{Ne},\ \ce{Ar},\ \ce{Kr},\ \ce{Xe}:\quad 3P
$$

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/noble-gas-1.svg"><img src="figures/sources/noble-gas-1.svg" alt="稀有气体晶体常见的面心立方晶胞" width="854" height="782" loading="lazy" decoding="async"></a>
    <figcaption>稀有气体晶体常见的面心立方晶胞 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
</div>

### 5.1.2 金属：三种常见堆积

金属中常见以下三种排列。前两种是等径球的最密堆积，第三种的堆积系数略低。

| 堆积 | 记号 | 实例 |
| :--: | :--: | :-- |
| hcp | $2P$ | $\ce{Mg}$、$\ce{Zn}$ |
| ccp / fcc | $3P$ | $\ce{Cu}$、$\ce{Al}$ |
| bcc | $3 \cdot 2PTOT$ | $\ce{Fe}$（$\alpha$）、$\ce{Na}$、$\ce{W}$ |

其中 bcc 的堆积记号说明它其实可以看作“体心空隙被填满的密堆积”——对 ccp 而言 $P$ 与 $O$ 等价，所以也常写作 $2$。此外还有**双六方密堆积**（dhcp）：层序 $ABAC$，周期 4 层，如 $\ce{La}$ 等稀土金属（$4P$）。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/metal-packings-1.png"><img src="figures/sources/metal-packings-1.png" alt="Mg 的六方密堆积" width="654" height="578" loading="lazy" decoding="async"></a>
    <figcaption>Mg 的六方密堆积 <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/metal-packings-2.png"><img src="figures/sources/metal-packings-2.png" alt="Cu 的立方密堆积" width="746" height="617" loading="lazy" decoding="async"></a>
    <figcaption>Cu 的立方密堆积 <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/metal-packings-3.png"><img src="figures/sources/metal-packings-3.png" alt="体心立方堆积" width="499" height="426" loading="lazy" decoding="async"></a>
    <figcaption>体心立方堆积 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/metal-packings-4.png"><img src="figures/sources/metal-packings-4.png" alt="α-La 的双六方密堆积" width="741" height="572" loading="lazy" decoding="async"></a>
    <figcaption>α-La 的双六方密堆积 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
  </figure>
</div>

!!! note "C 族例外：金刚石"
    共价性较强的碳族元素（$\ce{C}$、$\ce{Si}$、$\ce{Ge}$ 等）放弃密堆积，选择方向性的 $sp^3$ 键，采取**金刚石**结构 $3 \cdot 2PT$（Lecture 7 闪锌矿的“单元素版”）。碳的同素异形体我们 5.6 再细说。

!!! Tip "[**金刚石 C**](https://next-gen.materialsproject.org/materials/mp-66)"
    <div class="crystal-models">
      <figure><a href="figures/diamond-1.webp"><img src="figures/diamond-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="金刚石 C · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/diamond-2.webp"><img src="figures/diamond-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="金刚石 C · 碳的四面体配位"></a><figcaption>碳的四面体配位</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fd-3m**（No. 227）<br>
    晶胞参数（CIF）：a = b = c = 3.574 Å

    [Materials Project · mp-66](https://next-gen.materialsproject.org/materials/mp-66) · [CIF 下载](cifs/diamond.cif)

## 5.2 金属堆积的选择：为什么会有 bcc？

hcp 和 ccp 的理想堆积系数约为 $74\%$，bcc 约为 $68\%$。为什么铁和钨仍能采取 bcc？先区分两个问题：一种结构怎样发生塑性变形，以及它在什么条件下稳定。

### 5.2.1 变形性

金属的塑性变形常由位错滑移实现。滑移系包含一个滑移面和面内的一个滑移方向。

- **fcc**：常见滑移系为 $\{111\}\langle110\rangle$，4 个面取向各有 3 个滑移方向。
- **bcc**：常沿 $\langle111\rangle$ 滑移，可涉及多组晶面。螺位错的运动对温度很敏感。
- **hcp**：镁在室温下容易沿基面滑移，也可通过非基面滑移或孪生变形。

可用滑移系的数量和启动难度都会影响塑性，不能给三类晶体排一个普遍适用的延展性顺序。

### 5.2.2 近邻与成键

bcc 中有 8 个最近邻，距离为 $\sqrt3\,a/2$，还有 6 个次近邻，距离为 $a$。两层相距不远，讨论成键时都可能有贡献。但不能把它们视作 14 个等距近邻。不同金属的电子能带填充情况不同，结构的能量排序也会改变。

### 5.2.3 温度效应

恒温恒压下，稳定相具有最低的吉布斯自由能 $G=H-TS$。升温时，不同结构的振动熵、电子和磁性贡献都可能改变相对稳定性。

!!! example "同一种金属能否两次出现 bcc？"
    常压下，铁从室温升到熔点前，依次经历 $\alpha$-Fe（bcc）、$\gamma$-Fe（fcc）、$\delta$-Fe（bcc）。这个次序不能直接推广到其他金属。

## 5.3 特殊的金属晶体鉴赏

有些金属偏离理想堆积，有些则需要用更长的周期或更大的晶胞来描述。

- **$\ce{Mn}$**：常压下有多种晶型。$\alpha$-Mn 的常规晶胞含 58 个原子，不能用单原子 bcc 模型描述。
- **$\ce{Zn}$ 和 $\ce{Cd}$**：采用六方堆积，但 $c/a$ 明显大于理想值 $\sqrt{8/3}$，层间近邻距离大于层内近邻距离。
- **$\alpha$-Ga**：每个镓原子有一个特别近的邻居，形成明显的原子对，原子对之间还存在较长的接触。
- **$\alpha$-$\ce{As}$、$\ce{Sb}$、$\ce{Bi}$**：层状结构，层间像“手风琴”一样弱结合；
- **$\ce{In}$**：四方畸变的 bcc；
- **$\beta$-$\ce{Sn}$**：四方畸变的金刚石（注意晶胞选取），而 $\alpha$-$\ce{Sn}$ 就是正常的金刚石结构——白锡和灰锡的秘密就在这里；
- **$\ce{Sm}$**：采用第 3 讲中的九层堆积（$ABACACBCB$）。
- **$\beta$-$\ce{W}$**：A15 结构，我们 Lecture 9 讲 Frank–Kasper 相时还会见到。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/special-metals1-1.png"><img src="figures/sources/special-metals1-1.png" alt="α-Mn" width="1292" height="1154" loading="lazy" decoding="async"></a>
    <figcaption>α-Mn <a class="plate-credit" href="#plate-6" aria-label="配图来源 6">[6]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/special-metals1-2.png"><img src="figures/sources/special-metals1-2.png" alt="α-Ga" width="740" height="962" loading="lazy" decoding="async"></a>
    <figcaption>α-Ga <a class="plate-credit" href="#plate-7" aria-label="配图来源 7">[7]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/special-metals1-3.png"><img src="figures/sources/special-metals1-3.png" alt="灰砷的层状结构" width="666" height="585" loading="lazy" decoding="async"></a>
    <figcaption>灰砷的层状结构 <a class="plate-credit" href="#plate-8" aria-label="配图来源 8">[8]</a></figcaption>
  </figure>
</div>

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/special-metals2-1.png"><img src="figures/sources/special-metals2-1.png" alt="In" width="630" height="550" loading="lazy" decoding="async"></a>
    <figcaption>In <a class="plate-credit" href="#plate-9" aria-label="配图来源 9">[9]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/special-metals2-2.png"><img src="figures/sources/special-metals2-2.png" alt="β-Sn" width="889" height="835" loading="lazy" decoding="async"></a>
    <figcaption>β-Sn <a class="plate-credit" href="#plate-10" aria-label="配图来源 10">[10]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/special-metals2-3.png"><img src="figures/sources/special-metals2-3.png" alt="α-Sm" width="753" height="579" loading="lazy" decoding="async"></a>
    <figcaption>α-Sm <a class="plate-credit" href="#plate-11" aria-label="配图来源 11">[11]</a></figcaption>
  </figure>
</div>

## 5.4 fcc 与 bcc 的几何联系

### 5.4.1 从体心四方晶胞看形变

在 fcc 常规晶胞中，沿 $[110]$ 和 $[\overline{1}10]$ 取长度为 $a/\sqrt2$ 的底边，高度沿 $[001]$ 取 $a$，就得到一个 $c'/a'=\sqrt2$ 的体心四方晶胞。保持底边不变，连续缩短高度直到 $c'/a'=1$，便得到 bcc。这一几何路径称为 Bain 路径。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/ccp-to-bcc-1.gif"><img src="figures/sources/ccp-to-bcc-1.gif" alt="Bain 形变｜由面心立方晶胞到体心四方晶胞" width="719" height="959" loading="lazy" decoding="async"></a>
    <figcaption>Bain 形变｜由面心立方晶胞到体心四方晶胞 <a class="plate-credit" href="#plate-12" aria-label="配图来源 12">[12]</a></figcaption>
  </figure>
</div>

### 5.4.2 堆积系数与质量密度

堆积系数是模型中球占空间的比例，质量密度则是晶胞质量除以体积。若原子质量为 $m$，常规立方晶胞边长分别为 $a_\mathrm{bcc}$ 和 $a_\mathrm{fcc}$，就有

$$
\rho_\mathrm{bcc}=\frac{2m}{a_\mathrm{bcc}^3},\qquad
\rho_\mathrm{fcc}=\frac{4m}{a_\mathrm{fcc}^3}.
$$

同一元素改变晶型时，最近邻距离也可能改变。比较实际密度时要代入各相的晶胞参数。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/metal-packings-3.png"><img src="figures/sources/metal-packings-3.png" alt="体心立方晶胞｜中心原子与八个最近邻" width="499" height="426" loading="lazy" decoding="async"></a>
    <figcaption>体心立方晶胞｜中心原子与八个最近邻 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

!!! abstract "小结"
    堆积系数回答几何问题，滑移系帮助解释塑性，相稳定性则要比较相同温度、压强下各相的自由能。

## 5.5 双原子气体与分子晶体

### 5.5.1 氢、氮：分子做球

$\ce{H2}$、$\ce{N2}$ 分子近似看成椭球，晶体采取 hcp/ccp 堆积（分子取向可以忽略）。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/h2-n2-1.png"><img src="figures/sources/h2-n2-1.png" alt="α-N₂ 晶体中双原子分子的取向" width="824" height="784" loading="lazy" decoding="async"></a>
    <figcaption>α-N₂ 晶体中双原子分子的取向 <a class="plate-credit" href="#plate-13" aria-label="配图来源 13">[13]</a></figcaption>
  </figure>
</div>

### 5.5.2 A15 无序：β-F₂、γ-O₂、δ-N₂

$\beta$-$\ce{F2}$、$\gamma$-$\ce{O2}$、$\delta$-$\ce{N2}$ 形成一类有趣的结构：分子在 A15 骨架中**无序排布**，但面上的分子**只能沿某个平面运动**（为保持 $Pm\overline{3}n$ 的晶体对称性）。这就像“分子被关在笼子里，但笼子给它留了一条滑梯”。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/a15-molecules-1.png"><img src="figures/sources/a15-molecules-1.png" alt="A15 型晶胞的空间填充模型（仅示骨架）" width="1273" height="1265" loading="lazy" decoding="async"></a>
    <figcaption>A15 型晶胞的空间填充模型（仅示骨架） <a class="plate-credit" href="#plate-14" aria-label="配图来源 14">[14]</a></figcaption>
  </figure>
</div>

### 5.5.3 氧的高压相与红氧

氧的晶型随温度和压力变化。高压下的 $\varepsilon$ 相呈红色，四个 $\ce{O2}$ 分子组成一个 $\ce{O8}$ 簇。这里仍可辨认出分子内的短键，不能把它画成八条等价键组成的八元环。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/o2-phases-1.svg"><img src="figures/sources/o2-phases-1.svg" alt="固态氧的压温相图" width="630" height="454" loading="lazy" decoding="async"></a>
    <figcaption>固态氧的压温相图 <a class="plate-credit" href="#plate-15" aria-label="配图来源 15">[15]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/o2-phases-2.png"><img src="figures/sources/o2-phases-2.png" alt="ε-O₂ 中 O₈ 簇的排列" width="1100" height="910" loading="lazy" decoding="async"></a>
    <figcaption>ε-O₂ 中 O₈ 簇的排列 <a class="plate-credit" href="#plate-16" aria-label="配图来源 16">[16]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/o2-phases-3.png"><img src="figures/sources/o2-phases-3.png" alt="单个 O₈ 簇" width="1100" height="903" loading="lazy" decoding="async"></a>
    <figcaption>单个 O₈ 簇 <a class="plate-credit" href="#plate-17" aria-label="配图来源 17">[17]</a></figcaption>
  </figure>
</div>

### 5.5.4 卤素晶体

$\alpha$-$\ce{F2}$、$\ce{Cl2}$、$\ce{Br2}$、$\ce{I2}$ 晶体类似，都有**增强的层间相互作用**（分子间作用随卤素原子增大而增强）：除 $\ce{F2}$ 为单斜（$m$）外，其余均为正交（$o$）。$\ce{I2}$ 中明显的分子层就是“层状分子晶体”的教科书案例。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/halogens-1.png"><img src="figures/sources/halogens-1.png" alt="固态氯" width="1100" height="771" loading="lazy" decoding="async"></a>
    <figcaption>固态氯 <a class="plate-credit" href="#plate-18" aria-label="配图来源 18">[18]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/halogens-2.png"><img src="figures/sources/halogens-2.png" alt="固态溴的分子层" width="1100" height="993" loading="lazy" decoding="async"></a>
    <figcaption>固态溴的分子层 <a class="plate-credit" href="#plate-19" aria-label="配图来源 19">[19]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/halogens-3.png"><img src="figures/sources/halogens-3.png" alt="固态碘的晶胞" width="1100" height="927" loading="lazy" decoding="async"></a>
    <figcaption>固态碘的晶胞 <a class="plate-credit" href="#plate-20" aria-label="配图来源 20">[20]</a></figcaption>
  </figure>
</div>

## 5.6 大型离散非金属

### 5.6.1 硼：B₁₂ 簇

硼单质的骨架由 **$\ce{B12}$ 二十面体簇**连接而成。每个簇有 $36$ 个电子，分三笔“账”：

1. $26$ 个电子用于**簇内成键**；
2. 赤道面上的六元环**共用 $4$ 个电子**，形成 $3c2e$（三中心两电子）键；
3. 其余的电子形成普通的 **$\ce{B-B}$ 单键**，把簇与簇连接起来，整体做 $ABCABC$ 近似堆积。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/boron-b12-1.svg"><img src="figures/sources/boron-b12-1.svg" alt="α、β 菱方硼中的 B₁₂ 二十面体" width="650" height="485" loading="lazy" decoding="async"></a>
    <figcaption>α、β 菱方硼中的 B₁₂ 二十面体 <a class="plate-credit" href="#plate-21" aria-label="配图来源 21">[21]</a></figcaption>
  </figure>
</div>

### 5.6.2 硫环与硫链

室温常压下稳定的斜方硫（正交晶系）和较高温度下的单斜硫都由冠状 $\ce{S8}$ 环构成，区别在于分子的排列。另有由 $\ce{S6}$ 环构成的晶型。弹性硫则富含长链，通常为非晶态。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/sulfur-1.png"><img src="figures/sources/sulfur-1.png" alt="S₈ 皇冠环" width="1100" height="804" loading="lazy" decoding="async"></a>
    <figcaption>S₈ 皇冠环 <a class="plate-credit" href="#plate-22" aria-label="配图来源 22">[22]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/sulfur-2.png"><img src="figures/sources/sulfur-2.png" alt="α-硫晶体中的 S₈ 环" width="944" height="818" loading="lazy" decoding="async"></a>
    <figcaption>α-硫晶体中的 S₈ 环 <a class="plate-credit" href="#plate-23" aria-label="配图来源 23">[23]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/sulfur-3.png"><img src="figures/sources/sulfur-3.png" alt="S₆ 环" width="483" height="425" loading="lazy" decoding="async"></a>
    <figcaption>S₆ 环 <a class="plate-credit" href="#plate-24" aria-label="配图来源 24">[24]</a></figcaption>
  </figure>
</div>

### 5.6.3 碳与氮化硼

碳的堆积语言非常丰富：金刚石 $3 \cdot 2PT$、六方金刚石（$2 \cdot 2PT$ 型）、石墨的 $2IP$ 与 $3IP$——其中 $IP$ 指**石墨中相互叠加的密置层**（$\ce{C}$ 蜂窝层）。

!!! Tip "[**石墨 C**](https://next-gen.materialsproject.org/materials/mp-48)"
    <div class="crystal-models">
      <figure><a href="figures/graphite-1.webp"><img src="figures/graphite-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="石墨 C · 单层碳网"></a><figcaption>单层碳网</figcaption></figure>
      <figure><a href="figures/graphite-2.webp"><img src="figures/graphite-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="石墨 C · 石墨层的堆积"></a><figcaption>石墨层的堆积</figcaption></figure>
    </div>

    六方晶系 · 空间群 **P6₃/mmc**（No. 194）<br>
    晶胞参数（CIF）：a = b = 2.468 Å，c = 8.685 Å，γ = 120°

    [Materials Project · mp-48](https://next-gen.materialsproject.org/materials/mp-48) · [CIF 下载](cifs/graphite.cif)

- **金刚石与石墨**：金刚石中每个碳有 4 个近邻，石墨层内每个碳只有 3 个近邻。转变时必须断键和重新成键，单靠压缩晶胞不能实现。
- **六方氮化硼**：B、N 交替组成蜂窝层。它是电绝缘体，层间可以滑移，常用作固体润滑剂。立方氮化硼则有类似闪锌矿的三维骨架，硬度很高。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/c-bn-1.png"><img src="figures/sources/c-bn-1.png" alt="立方氮化硼的金刚石型骨架" width="1100" height="924" loading="lazy" decoding="async"></a>
    <figcaption>立方氮化硼的金刚石型骨架 <a class="plate-credit" href="#plate-25" aria-label="配图来源 25">[25]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/c-bn-2.png"><img src="figures/sources/c-bn-2.png" alt="六方氮化硼的石墨型层状结构" width="1100" height="543" loading="lazy" decoding="async"></a>
    <figcaption>六方氮化硼的石墨型层状结构 <a class="plate-credit" href="#plate-26" aria-label="配图来源 26">[26]</a></figcaption>
  </figure>
</div>

### 5.6.4 磷：四种结构

磷的四种常见形态：

- **白磷（$\ce{P4}$）**：四面体分子，分子晶体；
- **红磷**：常见样品以无定形或微晶形态存在。
- **黑磷**：磷原子以三配位相连，形成起伏的共价层，是一种层状半导体。
- **紫磷**：结构单元为 $\ce{P2 P8 P2 P9}$，其中 $\ce{P9}$ 单元相互连接，两个**管状结构相互交叉**。

!!! Tip "[**白磷 P4**](https://next-gen.materialsproject.org/materials/mp-118)"
    <div class="crystal-models">
      <figure><a href="figures/white_phosphorus-1.webp"><img src="figures/white_phosphorus-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="白磷 P4 · 单个 P₄ 分子"></a><figcaption>单个 P₄ 分子</figcaption></figure>
      <figure><a href="figures/white_phosphorus-2.webp"><img src="figures/white_phosphorus-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="白磷 P4 · P₄ 分子堆积"></a><figcaption>P₄ 分子堆积</figcaption></figure>
    </div>

    三斜晶系 · 空间群 **P-1**（No. 2）<br>
    晶胞参数（CIF）：a = 6.025 Å，b = 11.863 Å，c = 12.019 Å，α = 94.11°，β = 98.73°，γ = 100.19°

    [Materials Project · mp-118](https://next-gen.materialsproject.org/materials/mp-118) · [CIF 下载](cifs/white_phosphorus.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/phosphorus-1.png"><img src="figures/sources/phosphorus-1.png" alt="黑磷的褶皱层" width="2679" height="3102" loading="lazy" decoding="async"></a>
    <figcaption>黑磷的褶皱层 <a class="plate-credit" href="#plate-27" aria-label="配图来源 27">[27]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/phosphorus-2.png"><img src="figures/sources/phosphorus-2.png" alt="紫磷的管状骨架" width="4187" height="3178" loading="lazy" decoding="async"></a>
    <figcaption>紫磷的管状骨架 <a class="plate-credit" href="#plate-28" aria-label="配图来源 28">[28]</a></figcaption>
  </figure>
</div>

### 5.6.5 硒、碲：螺旋轴

$\ce{Se}$、$\ce{Te}$ 的晶体由**螺旋链**组成，链内的共价键沿螺旋轴（Lecture 1 讲过的 $3_1$ 或 $3_2$ 螺旋轴）连接，链间靠范德华力。所以硒碲既是半导体又能解理成纤维状。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/se-te-1.png"><img src="figures/sources/se-te-1.png" alt="灰硒中的螺旋链" width="1000" height="208" loading="lazy" decoding="async"></a>
    <figcaption>灰硒中的螺旋链 <a class="plate-credit" href="#plate-29" aria-label="配图来源 29">[29]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/se-te-2.png"><img src="figures/sources/se-te-2.png" alt="碲晶体中的螺旋链" width="1181" height="945" loading="lazy" decoding="async"></a>
    <figcaption>碲晶体中的螺旋链 <a class="plate-credit" href="#plate-30" aria-label="配图来源 30">[30]</a></figcaption>
  </figure>
</div>

## 5.7 一些分子的结构

最后看两个“分子作单元”的例子：

- **$\ce{CO}$、$\ce{CO2}$**：堆积方式与 $\ce{N2}$ 相同（分子近似椭球，hcp/ccp 堆积）；
- **双苯铬 $\ce{Cr(C6H6)2}$**：两个苯环分别以 $\eta^6$ 方式与铬配位，构成夹心分子。应区分分子内部的配位与整个分子在晶体中的排列。

!!! abstract "本讲总结"
    单质晶体的选择逻辑：

    - 金属常见 fcc、hcp、bcc 三种结构，后者的硬球堆积系数较低。
    - 有方向性作用（共价键）→ 低配位骨架（金刚石 $3 \cdot 2PT$、石墨 $IP$、$\ce{B12}$ 簇、$\ce{P4}$ 分子）；
    - 同一元素可以有多种堆积（碳、硫、磷、氧），结构化学的任务之一就是解释“为什么是这一种”。

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://commons.wikimedia.org/wiki/File:Face-centered_cubic.svg">Face-centered cubic.svg</a> · Derivative work: Kizar · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
    <li id="plate-2"><a href="https://www.atomic-scale-physics.de/lattice/struk/a3.html">The HCP (A3) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-3"><a href="https://www.atomic-scale-physics.de/lattice/struk/a1.html">The Face-Centered Cubic (A1) Lattice</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-4"><a href="https://www.atomic-scale-physics.de/lattice/struk/a2.html">The Body Centered Cubic (A2) Lattice</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-5"><a href="https://www.atomic-scale-physics.de/lattice/struk/a3p.html">The alpha La (A3&#x27;) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-6"><a href="https://commons.wikimedia.org/wiki/File:Alpha-Mn.png">Alpha-Mn.png</a> · Orci · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-7"><a href="https://commons.wikimedia.org/wiki/File:Kristallstruktur_Gallium.png">Kristallstruktur Gallium.png</a> · Orci , data source: B.D. Sharma, J. Donohue: A refinement of the crystal structure of gallium. In: Zeitschrift fiir Kristallographie, Bd. 117, S. 293-300 (1962) · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-8"><a href="https://www.atomic-scale-physics.de/lattice/struk/a7.html">The alpha-As (A7) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-9"><a href="https://www.atomic-scale-physics.de/lattice/struk/a6.html">The A6 Face-Centered Tetragonal Lattice</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-10"><a href="https://www.atomic-scale-physics.de/lattice/struk/a5.html">The Beta Sn (A5) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-11"><a href="https://www.atomic-scale-physics.de/lattice/struk/c19.html">The alpha Sm (C19) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-12"><a href="https://commons.wikimedia.org/wiki/File:Bain%27sches_Modell_der_marten-sitischen_Umwandlung.gif">Bain&#x27;sches Modell der marten-sitischen Umwandlung.gif</a> · Luenibaer · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
    <li id="plate-13"><a href="https://www.atomic-scale-physics.de/lattice/struk/N_2.html">The alpha N_2 Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-14"><a href="https://commons.wikimedia.org/wiki/File:A15_phase.png">A15 phase.png</a> · 1en20040 · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-15"><a href="https://commons.wikimedia.org/wiki/File:Phase_diagram_of_solid_oxygen.svg">Phase diagram of solid oxygen.svg</a> · Kaligula · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-16"><a href="https://commons.wikimedia.org/wiki/File:Epsilon-oxygen-xtal-3D-balls.png">Epsilon-oxygen-xtal-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-17"><a href="https://commons.wikimedia.org/wiki/File:Octaoxygen-from-xtal-3D-balls.png">Octaoxygen-from-xtal-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-18"><a href="https://commons.wikimedia.org/wiki/File:Chlorine-xtal-3D-balls.png">Chlorine-xtal-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-19"><a href="https://commons.wikimedia.org/wiki/File:Bromine-xtal-layers-A-3D-balls.png">Bromine-xtal-layers-A-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-20"><a href="https://commons.wikimedia.org/wiki/File:Iodine-unit-cell-3D-balls-B.png">Iodine-unit-cell-3D-balls-B.png</a> · Ben Mills · Public domain</li>
    <li id="plate-21"><a href="https://commons.wikimedia.org/wiki/File:B_krystalove_struktury.svg">B krystalove struktury.svg</a> · Roman Fanta · <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></li>
    <li id="plate-22"><a href="https://commons.wikimedia.org/wiki/File:Cyclooctasulfur-above-3D-balls.png">Cyclooctasulfur-above-3D-balls.png</a> · Public domain</li>
    <li id="plate-23"><a href="https://www.atomic-scale-physics.de/lattice/struk/a16.html">The alpha-Sulfur (A16) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-24"><a href="https://commons.wikimedia.org/wiki/File:Hexasulfur_3D.png">Hexasulfur 3D.png</a> · Axiosaurus · Public domain</li>
    <li id="plate-25"><a href="https://commons.wikimedia.org/wiki/File:Boron-nitride-(sphalerite)-3D-balls.png">Boron-nitride-(sphalerite)-3D-balls.png</a> · Benjah-bmm27 · Public domain</li>
    <li id="plate-26"><a href="https://commons.wikimedia.org/wiki/File:Boron-nitride-(hexagonal)-side-3D-balls.png">Boron-nitride-(hexagonal)-side-3D-balls.png</a> · Benjah-bmm27 · Public domain</li>
    <li id="plate-27"><a href="https://commons.wikimedia.org/wiki/File:Black_phosphorus.png">Black phosphorus.png</a> · Martin Uhrin · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-28"><a href="https://commons.wikimedia.org/wiki/File:Hittorf%27s_violet_phosphorus.png">Hittorf&#x27;s violet phosphorus.png</a> · Martin Uhrin · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-29"><a href="https://commons.wikimedia.org/wiki/File:Selenium-spiral-3D-balls-H.png">Selenium-spiral-3D-balls-H.png</a> · Ben Mills · Public domain</li>
    <li id="plate-30"><a href="https://commons.wikimedia.org/wiki/File:Te_chains.png">Te chains.png</a> · Solid State · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
  </ol>
</details>

---

<center>第五讲 结束</center>
