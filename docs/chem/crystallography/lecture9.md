# Lecture 9: 分子晶体及其他

同样由四面体构成，为什么有的物质形成独立分子，有的连成一维链，还有的形成三维骨架？这一讲先从配位多面体的连接方式入手，再讨论包合物、合金、尖晶石和硅酸盐。

## 9.1 成键与晶体构造：分子晶体的成因

### 9.1.1 四卤化锡中的端基与桥联

先看一个经典的问题。同样是 $\ce{SnX4}$ 的组成，锡和卤素的比例都是 1 : 4，晶体结构却截然不同：

- $\ce{SnCl4}$ 是**分子晶体**，形成孤立的 $\ce{SnCl4}$ 四面体分子，熔点很低（约 $-33\ ^\circ\text{C}$），常温下是液体；
- 固态 $\ce{SnF4}$ 中，Sn 为六配位。每个 $\ce{SnF6}$ 八面体有 4 个桥联 F 和 2 个端基 F，八面体共顶点连成层。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/snx4-structures-1.png"><img src="figures/sources/snx4-structures-1.png" alt="SnCl₄ 的独立四面体" width="2150" height="1620" loading="lazy" decoding="async"></a>
    <figcaption>SnCl₄ 的独立四面体 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/snx4-structures-2.jpg"><img src="figures/sources/snx4-structures-2.jpg" alt="SnF₄ 的桥联骨架" width="600" height="288" loading="lazy" decoding="async"></a>
    <figcaption>SnF₄ 的桥联骨架 <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
</div>

同样是四卤化锡，为什么一个有独立分子，另一个却连成了层？先数一数真正归属于每个 Sn 的卤素数。

!!! example "配位数为 6，化学式为什么仍是 SnF₄？"
    端基 F 只与一个 Sn 相连，桥联 F 由两个 Sn 共享。因此每个 Sn 分到 $2+4/2=4$ 个 F。孤立的 $\ce{SnCl4}$ 分子则有 4 个端基 Cl。化学式相似，配位数和连接方式却都不同。

Cl 比 F 大，也更易极化。比较这两种化合物时，需要同时考虑配体间的空间排斥、键的方向性和形成延展结构的能量变化。

从堆积的角度看，非分子晶体（如 $\ce{SnF4}$）的卤原子往往采取**密堆积**，阳离子坐在空隙里，靠静电作用把整个骨架“焊”在一起；而分子晶体的阴离子只包围在单个阳离子周围，分子与分子之间只剩下微弱的范德华力。下图分别以碘化镉和四碘化锡为例，比较连续配位层与独立分子的排列。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/cdcl2-variants-2.png"><img src="figures/sources/cdcl2-variants-2.png" alt="CdI₂ 的连续配位层" width="751" height="1100" loading="lazy" decoding="async"></a>
    <figcaption>CdI₂ 的连续配位层 <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/sni4-1.png"><img src="figures/sources/sni4-1.png" alt="SnI₄ 的独立分子" width="1100" height="957" loading="lazy" decoding="async"></a>
    <figcaption>SnI₄ 的独立分子 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

!!! warning "配位数与化学计量比"
    仅凭化学式 $\ce{MX4}$ 无法判断 M 的配位数。若已知配位数，则可以用端基和桥联原子的计数约束可能的连接方式。

### 9.1.2 离子键与共价键的过渡

**极化**可以帮助我们理解键的共价成分。小而带高电荷的阳离子往往有较强的极化能力，容易使相邻阴离子的电子云变形。

- **极化率大**（如 $\ce{S^{2-}}$、$\ce{I^-}$、$\ce{Cl^-}$）：电子云松软，容易变形，共价成分增大；
- **极化率小**（如 $\ce{F^-}$、$\ce{O^{2-}}$）：电子云紧致，变形困难，保持离子性。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/bond-continuum-1.svg"><img src="figures/sources/bond-continuum-1.svg" alt="范阿克尔–凯特拉三角形｜离子键、共价键与金属键的连续过渡" width="637" height="385" loading="lazy" decoding="async"></a>
    <figcaption>范阿克尔–凯特拉三角形｜离子键、共价键与金属键的连续过渡 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
  </figure>
</div>

键型的不同直接反映在晶体结构上：

| 主导因素 | 键的特点 | 结构倾向 | 实例 |
| :--: | :--: | :--: | :-- |
| 离子键成分大 | 静电作用、无方向性 | **高配位数**、多面体共棱共面 | $\ce{NaCl}$（6 配位，Lecture 6）、$\ce{CsCl}$（8 配位，Lecture 8） |
| 共价成分较大 | 键的方向性较强 | 可形成四面体链或骨架 | $\ce{SiS2}$、$\ce{ZnS}$ |

金红石型 $\ce{GeO2}$ 中 Ge 为六配位，石英型 $\ce{GeO2}$ 中则为四配位。下图的链状 $\ce{SiS2}$ 由**共棱**的 $\ce{SiS4}$ 四面体组成。每个四面体用一对相对的棱分别接上前后两个四面体。

!!! Tip "[**二硫化硅 SiS2**](https://next-gen.materialsproject.org/materials/mp-1602)"
    <div class="crystal-models">
      <figure><a href="figures/SiS2-1.webp"><img src="figures/SiS2-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二硫化硅 SiS2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/SiS2-2.webp"><img src="figures/SiS2-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二硫化硅 SiS2 · SiS₄ 四面体链"></a><figcaption>SiS₄ 四面体链</figcaption></figure>
    </div>

    正交晶系 · 空间群 **Ibam**（No. 72）<br>
    晶胞参数（CIF）：a = 6.214 Å，b = 10.927 Å，c = 5.585 Å

    [Materials Project · mp-1602](https://next-gen.materialsproject.org/materials/mp-1602) · [CIF 下载](cifs/SiS2.cif)

!!! question "共棱和共顶点能给出相同的化学计量比吗？"
    比较链状 $\ce{SiS2}$ 和石英中的 $\ce{SiO2}$。

    ??? success "答案"
        两者的 Si 都有 4 个近邻，每个 S 或 O 都被两个 Si 共享，因此都是 $1:2$。前者每个四面体与两个邻居各共一条棱，后者与四个邻居各共一个顶点，形成三维网络。

## 9.2 部分分子晶体

### 9.2.1 氢键结构

- **尿素**：分子间 $\ce{N-H \cdots O}$ 氢键连成锯齿链/平面层；
- **乌洛托品**（六亚甲基四胺）：靠 $\ce{C-H \cdots N}$ 氢键连接。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/h-bond-molecules-1.png"><img src="figures/sources/h-bond-molecules-1.png" alt="尿素晶体中相邻分子的氢键" width="960" height="540" loading="lazy" decoding="async"></a>
    <figcaption>尿素晶体中相邻分子的氢键 <a class="plate-credit" href="#plate-6" aria-label="配图来源 6">[6]</a></figcaption>
  </figure>
</div>

### 9.2.2 配位结构

- **四聚甲基锂 $\ce{[LiCH3]4}$**：四个锂和四个甲基交替围成**立方体**（四面体配位），是有机锂试剂的经典结构。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/methyllithium-1.png"><img src="figures/sources/methyllithium-1.png" alt="四聚甲基锂的立方烷型骨架" width="1086" height="1100" loading="lazy" decoding="async"></a>
    <figcaption>四聚甲基锂的立方烷型骨架 <a class="plate-credit" href="#plate-7" aria-label="配图来源 7">[7]</a></figcaption>
  </figure>
</div>

### 9.2.3 包合物

- **可燃冰（甲烷水合物）**：I 型结构每个晶胞含 46 个水分子，围成 2 个小笼和 6 个大笼。每笼恰有一个甲烷分子时，组成为 $8\ce{CH4}\cdot46\ce{H2O}$。实际笼占据率可能低于 1。
- **Hofmann 包合物** $\ce{Ni(NH3)2Ni(CN)4 . 2C6H6}$：氰基桥联两种配位环境的镍，形成层状网络。氨配体伸向层间，苯分子作为客体进入空隙。

!!! Tip "[**甲烷水合物（可燃冰）**](https://www.crystallography.net/cod/4112809.html)"
    <div class="crystal-models">
      <figure><a href="figures/methane_hydrate-1.webp"><img src="figures/methane_hydrate-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="甲烷水合物（可燃冰） · 水氧骨架与甲烷碳位（省略氢）"></a><figcaption>水氧骨架与甲烷碳位（省略氢）</figcaption></figure>
      <figure><a href="figures/methane_hydrate-2.webp"><img src="figures/methane_hydrate-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="甲烷水合物（可燃冰） · 十二面体水笼与甲烷碳位（省略氢）"></a><figcaption>十二面体水笼与甲烷碳位（省略氢）</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Pm-3n**（No. 223）<br>
    晶胞参数（CIF）：a = b = c = 11.877(3) Å

    [COD 4112809](https://www.crystallography.net/cod/4112809.html) · [CIF 下载](cifs/methane_hydrate.cif)

### 9.2.4 夹心化合物：石墨夹层

把金属“塞”进石墨层间就是**石墨夹层化合物 $\ce{KC_x}$**。插入钾后：

- 石墨层**没有发生明显滑移**；
- 经典的 $\ce{KC8}$ 中，石墨的六方堆积**变成正交**（层间原子有序排列）。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/graphite-intercalation-1.png"><img src="figures/sources/graphite-intercalation-1.png" alt="钾原子层与石墨层交替排列" width="922" height="1100" loading="lazy" decoding="async"></a>
    <figcaption>钾原子层与石墨层交替排列 <a class="plate-credit" href="#plate-8" aria-label="配图来源 8">[8]</a></figcaption>
  </figure>
</div>

## 9.3 多层合并结构

把密置层和填充层“合并”成双层/三层单元，就得到一系列与石墨层类似的结构：

### 9.3.1 双层（石墨层）结构

- **$\ce{MgB2}$：$2PIP$**。$\ce{Mg}$ 层与 $\ce{B}$ 蜂窝层交替，是著名的 39 K 超导体——这里 $I$ 代表**层间**（interlayer）记号；
- **硼酸盐 $\ce{Y(BO3)}$**：类 $\ce{CaCO3}$ 的平面基团层（Lecture 6 方解石）；
- **$\ce{Na3As}$：$2 \cdot 3IPTT$**；
- **$\ce{Y(OH)3}$：$2IP_{1/4\,1/4}$**（$(\ce{OH})_3$ 作为一个整体单元）；
- **$\ce{N2O5}$**：$\ce{NO2^+}$ 与 $\ce{NO3^-}$ 组成的层状结构；
- **$\ce{CuS}$：$8P_{1/4}T_{1/4}IP_{1/4\,1/4}T_{1/4}$**，化学式拆开看是 $(\ce{Cu^+})_3(\ce{S^{2-}})(\ce{S2^-})$。

!!! Tip "[**二硼化镁 MgB2**](https://next-gen.materialsproject.org/materials/mp-763)"
    <div class="crystal-models">
      <figure><a href="figures/MgB2-1.webp"><img src="figures/MgB2-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二硼化镁 MgB2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/MgB2-2.webp"><img src="figures/MgB2-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二硼化镁 MgB2 · 镁层与硼层交替堆积"></a><figcaption>镁层与硼层交替堆积</figcaption></figure>
    </div>

    六方晶系 · 空间群 **P6/mmm**（No. 191）<br>
    晶胞参数（CIF）：a = b = 3.074 Å，c = 3.534 Å，γ = 120°

    [Materials Project · mp-763](https://next-gen.materialsproject.org/materials/mp-763) · [CIF 下载](cifs/MgB2.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/double-layer-1.png"><img src="figures/sources/double-layer-1.png" alt="Na₃As 的晶胞投影" width="966" height="816" loading="lazy" decoding="async"></a>
    <figcaption>Na₃As 的晶胞投影 <a class="plate-credit" href="#plate-9" aria-label="配图来源 9">[9]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/double-layer-2.png"><img src="figures/sources/double-layer-2.png" alt="铜蓝 CuS 的层状结构" width="1100" height="970" loading="lazy" decoding="async"></a>
    <figcaption>铜蓝 CuS 的层状结构 <a class="plate-credit" href="#plate-10" aria-label="配图来源 10">[10]</a></figcaption>
  </figure>
</div>

### 9.3.2 三层结构：BiI₃

三层合并结构的代表是 $\ce{BiI3}$：$\ce{Bi}$ 层夹在两层碘之间，形成“三明治”，层间靠范德华力结合。它也是 Lecture 6 层状结构（$\ce{CdCl2}$ 家族）向“更厚夹心”方向的发展。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/bii3-1.png"><img src="figures/sources/bii3-1.png" alt="BiI₃ 晶体中 I–Bi–I 三层单元的堆叠" width="1100" height="603" loading="lazy" decoding="async"></a>
    <figcaption>BiI₃ 晶体中 I–Bi–I 三层单元的堆叠 <a class="plate-credit" href="#plate-11" aria-label="配图来源 11">[11]</a></figcaption>
  </figure>
</div>

## 9.4 拾遗：五、八、九配位结构

下面按中心原子的近邻数，比较几种常见配位多面体。

### 9.4.1 五配位

- **四方锥**：$\ce{V2O5}$、$\ce{K2Ti2O5}$——锥顶不共用，锥底一个锥共用 $2$ 个、三个锥共用 $3$ 个；
- **三角双锥**：$\ce{LaF3}$。

### 9.4.2 八配位

- **六角双锥**：$\ce{UO2F2}$、$\ce{Li3N}$（Lecture 4 提过 $\ce{Li3N}$ 是快离子导体，这里看它的配位几何）；
- **四方反棱柱**：$\ce{PbClF}$ / $\ce{BiOCl}$ / $\ce{LaOCl}$（氟氯铅矿族）。

### 9.4.3 九配位

- **三帽三棱柱**：$\ce{UCl3}$——三棱柱的三个矩形面上各扣一个原子。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/high-coordination-1.png"><img src="figures/sources/high-coordination-1.png" alt="五配位三角双锥" width="968" height="1100" loading="lazy" decoding="async"></a>
    <figcaption>五配位三角双锥 <a class="plate-credit" href="#plate-12" aria-label="配图来源 12">[12]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/high-coordination-2.png"><img src="figures/sources/high-coordination-2.png" alt="八配位四方反棱柱" width="2000" height="1769" loading="lazy" decoding="async"></a>
    <figcaption>八配位四方反棱柱 <a class="plate-credit" href="#plate-13" aria-label="配图来源 13">[13]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/high-coordination-3.png"><img src="figures/sources/high-coordination-3.png" alt="九配位三帽三棱柱" width="1865" height="2000" loading="lazy" decoding="async"></a>
    <figcaption>九配位三帽三棱柱 <a class="plate-credit" href="#plate-14" aria-label="配图来源 14">[14]</a></figcaption>
  </figure>
</div>

## 9.5 合金与复杂堆积

### 9.5.1 储氢合金：CaCu₅ 家族

$\ce{CaCu5}$ 型是储氢合金的祖师爷，代表是 **$\ce{LaNi5}$**（以及永磁材料 $\ce{SmCo5}$）：

- 一个晶胞内有 **6 个四面体空隙**和 **3 个八面体空隙**，理论上都可以填入氢；
- 但实际上**一般只有四面体空隙可以填充**，于是形成 $\ce{LaNi5H6}$——氢原子钻进四面体空隙，就像“海绵吸水”；
- 这种可逆吸放氢的性质，使 $\ce{LaNi5}$ 成为镍氢电池负极的活性材料。

!!! Tip "[**五镍化镧 LaNi5**](https://next-gen.materialsproject.org/materials/mp-2317)"
    <div class="crystal-models">
      <figure><a href="figures/LaNi5-1.webp"><img src="figures/LaNi5-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="五镍化镧 LaNi5 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/LaNi5-2.webp"><img src="figures/LaNi5-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="五镍化镧 LaNi5 · La₂Ni₂ 四面体空隙"></a><figcaption>La₂Ni₂ 四面体空隙</figcaption></figure>
    </div>

    六方晶系 · 空间群 **P6/mmm**（No. 191）<br>
    晶胞参数（CIF）：a = b = 4.999 Å，c = 3.956 Å，γ = 120°

    [Materials Project · mp-2317](https://next-gen.materialsproject.org/materials/mp-2317) · [CIF 下载](cifs/LaNi5.cif)

$\ce{CaCu5}$ 家族的升级路线：把 $1/3$ 的 $\ce{Co}$ 替换成 $\ce{Sm2}$ 原子团，$\ce{SmCo5}$ → **$\ce{Sm2Co17}$**；再经过**变形 + 填隙**（填入硼），就得到当今最强永磁体 **$\ce{Nd2Fe14B}$**。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/nd2fe14b-1.png"><img src="figures/sources/nd2fe14b-1.png" alt="SmCo₅ 的母型 CaCu₅" width="926" height="785" loading="lazy" decoding="async"></a>
    <figcaption>SmCo₅ 的母型 CaCu₅ <a class="plate-credit" href="#plate-15" aria-label="配图来源 15">[15]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/nd2fe14b-2.jpg"><img src="figures/sources/nd2fe14b-2.jpg" alt="Nd₂Fe₁₄B 的高分辨透射电镜图与结构模型" width="601" height="299" loading="lazy" decoding="async"></a>
    <figcaption>Nd₂Fe₁₄B 的高分辨透射电镜图与结构模型 <a class="plate-credit" href="#plate-16" aria-label="配图来源 16">[16]</a></figcaption>
  </figure>
</div>

### 9.5.2 Nowotny 相与 Zintl 相

- **Nowotny 相**：$\ce{Cr11Ge19}$ 由**串联的半金刚石骨架**组成；
- **Zintl 相**：原子间有明显的金属键合，一般只发生在主族金属。经典例子 **$\ce{NaTl}$**：钠把电子给铊（离子性），铊之间又形成金属键骨架——具体结构是**两套穿插的金刚石骨架**（回忆 Lecture 7 的 $\ce{Cu2O}$ 双金刚石图像）。

!!! Tip "[**铊化钠 NaTl**](https://next-gen.materialsproject.org/materials/mp-1564)"
    <div class="crystal-models">
      <figure><a href="figures/NaTl-1.webp"><img src="figures/NaTl-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="铊化钠 NaTl · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/NaTl-2.webp"><img src="figures/NaTl-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="铊化钠 NaTl · 两套穿插的金刚石型骨架"></a><figcaption>两套穿插的金刚石型骨架</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fd-3m**（No. 227）<br>
    晶胞参数（CIF）：a = b = c = 7.678 Å

    [Materials Project · mp-1564](https://next-gen.materialsproject.org/materials/mp-1564) · [CIF 下载](cifs/NaTl.cif)

### 9.5.3 Frank–Kasper 相：拓扑密堆积

当原子大小悬殊到一定程度，原子会重新排列，让每个原子都尽量被多面体空隙包围——这类结构叫 **Frank–Kasper 相**（拓扑密堆积相），标志是大量**二十面体配位**。

- **A15 相**：$\ce{Nb3Sn}$（超导）和 $\beta$-$\ce{W}$（Lecture 5 见过），可看作**正二十面体密堆积**，稍微移动晶胞就能得到八个立方体的组合；类似结构有 $\ce{CoAs3}$（$\ce{As4}$ 矩形单元）；
- **Laves 相**：切角四面体和四面体密堆积，9.5.5 详讲；
- **others**：各种更复杂的拓扑密堆积变体。

!!! Tip "[**三锡化铌 Nb3Sn**](https://next-gen.materialsproject.org/materials/mp-1326)"
    <div class="crystal-models">
      <figure><a href="figures/Nb3Sn-1.webp"><img src="figures/Nb3Sn-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="三锡化铌 Nb3Sn · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/Nb3Sn-2.webp"><img src="figures/Nb3Sn-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="三锡化铌 Nb3Sn · Sn 周围的 12 个 Nb 原子"></a><figcaption>Sn 周围的 12 个 Nb 原子</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Pm-3n**（No. 223）<br>
    晶胞参数（CIF）：a = b = c = 5.335 Å

    [Materials Project · mp-1326](https://next-gen.materialsproject.org/materials/mp-1326) · [CIF 下载](cifs/Nb3Sn.cif)

### 9.5.4 复杂合金与固溶体

- **Bergman 簇**：$\ce{Mg32(Al,Zn)49}$ 由一层套一层的多面体壳堆成（像俄罗斯套娃），是复杂金属间化合物和准晶的共同语言；
- **固溶体与碳化物**：少量碳占据铁晶格的间隙位时，可以形成间隙固溶体。渗碳体 $\ce{Fe3C}$ 则是具有独立晶体结构的碳化物，碳处在铁原子围成的畸变三棱柱中。钢中渗碳体的尺寸和分布会影响硬度。

!!! Tip "[**渗碳体 Fe3C**](https://next-gen.materialsproject.org/materials/mp-510623)"
    <div class="crystal-models">
      <figure><a href="figures/Fe3C-1.webp"><img src="figures/Fe3C-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="渗碳体 Fe3C · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/Fe3C-2.webp"><img src="figures/Fe3C-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="渗碳体 Fe3C · 碳占据 Fe₆ 三棱柱空隙"></a><figcaption>碳占据 Fe₆ 三棱柱空隙</figcaption></figure>
    </div>

    正交晶系 · 空间群 **Pnma**（No. 62）<br>
    晶胞参数（CIF）：a = 5.030 Å，b = 6.739 Å，c = 4.491 Å

    [Materials Project · mp-510623](https://next-gen.materialsproject.org/materials/mp-510623) · [CIF 下载](cifs/Fe3C.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/solid-solutions-1.png"><img src="figures/sources/solid-solutions-1.png" alt="α-WC 的配位多面体" width="600" height="350" loading="lazy" decoding="async"></a>
    <figcaption>α-WC 的配位多面体 <a class="plate-credit" href="#plate-17" aria-label="配图来源 17">[17]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/solid-solutions-2.png"><img src="figures/sources/solid-solutions-2.png" alt="渗碳体 Fe₃C" width="1158" height="1134" loading="lazy" decoding="async"></a>
    <figcaption>渗碳体 Fe₃C <a class="plate-credit" href="#plate-18" aria-label="配图来源 18">[18]</a></figcaption>
  </figure>
</div>

### 9.5.5 Laves 相详解

Laves 相是“大原子 + 小原子”按 1 : 2 组成的拓扑密堆积相，口诀：**切角四面体和四面体密堆积**。三种变体：

- **$\ce{MgCu2}$**（立方 $C15$）：$\ce{Mg}$ 形成金刚石状四面体骨架，$\ce{Cu}$ 填在四面体空隙里；填隙（$\ce{Be}$ 填入另外的四面体空隙）得 **$\ce{AuBe5}$**；
- **$\ce{MgZn2}$**（六方 $C14$），填隙后得 **$\ce{LuMn5}$**；
- **$\ce{MgNi2}$**（三方 $C36$）。

!!! Tip "[**二铜化镁 MgCu2**](https://next-gen.materialsproject.org/materials/mp-1038)"
    <div class="crystal-models">
      <figure><a href="figures/MgCu2-1.webp"><img src="figures/MgCu2-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二铜化镁 MgCu2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/MgCu2-2.webp"><img src="figures/MgCu2-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二铜化镁 MgCu2 · 共顶点的 Cu₄ 四面体"></a><figcaption>共顶点的 Cu₄ 四面体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fd-3m**（No. 227）<br>
    晶胞参数（CIF）：a = b = c = 7.019 Å

    [Materials Project · mp-1038](https://next-gen.materialsproject.org/materials/mp-1038) · [CIF 下载](cifs/MgCu2.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/laves-phases-1.png"><img src="figures/sources/laves-phases-1.png" alt="MgCu₂（C15）" width="633" height="609" loading="lazy" decoding="async"></a>
    <figcaption>MgCu₂（C15） <a class="plate-credit" href="#plate-19" aria-label="配图来源 19">[19]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/laves-phases-2.png"><img src="figures/sources/laves-phases-2.png" alt="MgZn₂（C14）" width="775" height="741" loading="lazy" decoding="async"></a>
    <figcaption>MgZn₂（C14） <a class="plate-credit" href="#plate-20" aria-label="配图来源 20">[20]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/laves-phases-3.png"><img src="figures/sources/laves-phases-3.png" alt="MgNi₂（C36）" width="790" height="774" loading="lazy" decoding="async"></a>
    <figcaption>MgNi₂（C36） <a class="plate-credit" href="#plate-21" aria-label="配图来源 21">[21]</a></figcaption>
  </figure>
</div>

### 9.5.6 尖晶石 MgAl₂O₄

立方尖晶石 $\ce{MgAl2O4}$ 和金刚石同属 $Fd\overline{3}m$，占据的 Wyckoff 位置却不同。可把氧近似看作立方密堆积，再分别数两种空隙。

!!! example "尖晶石究竟填了多少空隙？"
    每个化学式单位含 4 个 O，对应 8 个四面体空隙和 4 个八面体空隙。理想正尖晶石中，1 个 Mg 占四面体位，2 个 Al 占八面体位。因此全部 $T$ 位的占据率为 **1/8**，全部 $O$ 位的占据率为 **1/2**。

    常规晶胞含 8 个化学式单位。打开下方 CIF，可以核对 Mg、Al、O 的重数分别为 8、16、32。

!!! Tip "[**尖晶石 MgAl2O4**](https://next-gen.materialsproject.org/materials/mp-3536)"
    <div class="crystal-models">
      <figure><a href="figures/MgAl2O4-1.webp"><img src="figures/MgAl2O4-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="尖晶石 MgAl2O4 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/MgAl2O4-2.webp"><img src="figures/MgAl2O4-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="尖晶石 MgAl2O4 · MgO₄ 四面体与 AlO₆ 八面体"></a><figcaption>MgO₄ 四面体与 AlO₆ 八面体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fd-3m**（No. 227）<br>
    晶胞参数（CIF）：a = b = c = 8.171 Å

    [Materials Project · mp-3536](https://next-gen.materialsproject.org/materials/mp-3536) · [CIF 下载](cifs/MgAl2O4.cif)

对于 $\mathrm{A}^{2+}\mathrm{B}^{3+}_2\mathrm{O}_4$ 型尖晶石，用圆括号表示四面体位，方括号表示八面体位。两个理想端元分别是

- **正尖晶石** $(A)[B_2]\mathrm O_4$，例如理想有序的 $(\mathrm{Mg})[\mathrm{Al}_2]\mathrm O_4$。
- **反尖晶石** $(B)[AB]\mathrm O_4$，例如[磁铁矿](https://doi.org/10.1088/2053-1591/ad2a84) $(\mathrm{Fe}^{3+})[\mathrm{Fe}^{2+}\mathrm{Fe}^{3+}]\mathrm O_4$。

实际样品还可以部分反位，写作 $(A_{1-x}B_x)[A_xB_{2-x}]\mathrm O_4$。磁铁矿中的高自旋 $\ce{Fe^{2+}}$ 在八面体场中的组态为 $t_{2g}^4e_g^2$，比高自旋 $d^5$ 的 $\ce{Fe^{3+}}$ 更偏好八面体位。除晶体场稳定化能外，还要考虑离子大小、共价性和温度。

**比较金绿宝石** $\ce{BeAl2O4}$。它也有四配位的 Be 和六配位的 Al，但氧的堆积方式不同，晶体属正交晶系。仅凭通式和配位数还不能认定一种结构属于尖晶石型。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/spinel-variants-1.png"><img src="figures/sources/spinel-variants-1.png" alt="金绿宝石 BeAl₂O₄ 中的配位多面体" width="1152" height="713" loading="lazy" decoding="async"></a>
    <figcaption>金绿宝石 BeAl₂O₄ 中的配位多面体 <a class="plate-credit" href="#plate-22" aria-label="配图来源 22">[22]</a></figcaption>
  </figure>
</div>

## 9.6 硅酸盐与沸石

### 9.6.1 SiO₂ 的堆积描述

常压下常见的石英、鳞石英和方石英都由共顶点的 $\ce{SiO4}$ 四面体构成。比较它们时要看骨架如何连接和扭转。高压下形成的斯石英则具有金红石型结构。

| 变体 | 堆积记号 | 说明 |
| :--: | :--: | :-- |
| $\beta$-鳞石英 | $4 \cdot 2\,P_{3/4}T_{1/4}P_{1/4}T_{1/4}$ | 六方骨架 |
| $\beta$-方石英 | $3 \cdot 4\,P_{3/4}T_{1/4}P_{1/4}T_{1/4}$ | 立方骨架 |
| $\beta$-石英 | $3 \cdot 2\,P_{2/4}T_{1/4}$ | 六方晶系，低温 $\alpha$ 相为三方晶系 |
| 斯石英 | $2 \cdot 2\,PO_{1/2}(t)$ | 氧近似六方密堆积，硅占一半八面体位 |

!!! Tip "[**方石英 SiO2**](https://next-gen.materialsproject.org/materials/mp-8352)"
    <div class="crystal-models">
      <figure><a href="figures/SiO2_cristobalite-1.webp"><img src="figures/SiO2_cristobalite-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="方石英 SiO2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/SiO2_cristobalite-2.webp"><img src="figures/SiO2_cristobalite-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="方石英 SiO2 · SiO₄ 四面体骨架"></a><figcaption>SiO₄ 四面体骨架</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fd-3m**（No. 227）<br>
    晶胞参数（CIF）：a = b = c = 7.461 Å

    [Materials Project · mp-8352](https://next-gen.materialsproject.org/materials/mp-8352) · [CIF 下载](cifs/SiO2_cristobalite.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/sio2-variants-1.svg"><img src="figures/sources/sio2-variants-1.svg" alt="高温鳞石英" width="845" height="575" loading="lazy" decoding="async"></a>
    <figcaption>高温鳞石英 <a class="plate-credit" href="#plate-23" aria-label="配图来源 23">[23]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/sio2-variants-2.svg"><img src="figures/sources/sio2-variants-2.svg" alt="β-方石英" width="996" height="932" loading="lazy" decoding="async"></a>
    <figcaption>β-方石英 <a class="plate-credit" href="#plate-24" aria-label="配图来源 24">[24]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/sio2-variants-3.svg"><img src="figures/sources/sio2-variants-3.svg" alt="α-石英" width="852" height="812" loading="lazy" decoding="async"></a>
    <figcaption>α-石英 <a class="plate-credit" href="#plate-25" aria-label="配图来源 25">[25]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/sio2-variants-4.png"><img src="figures/sources/sio2-variants-4.png" alt="斯石英" width="1080" height="1080" loading="lazy" decoding="async"></a>
    <figcaption>斯石英 <a class="plate-credit" href="#plate-26" aria-label="配图来源 26">[26]</a></figcaption>
  </figure>
</div>

### 9.6.2 硅酸盐的四大类

硅酸盐按 $\ce{SiO4}$ 四面体的连接方式分类：

**1）小阴离子：**

- **岛状** $\ce{SiO4^{4-}}$：四面体孤立存在，例如镁橄榄石 $\ce{Mg2SiO4}$。
- **双四面体** $\ce{Si2O7^{6-}}$：两个四面体共顶点。
- **环状 $\ce{Si6O18}$**：绿柱石 $\ce{Be3Al2Si6O18}$——$\ce{Be}$ 在四面体配位、$\ce{Al}$ 在八面体配位，环中心的大通道可以容纳水或杂质离子（海蓝宝石的颜色来自 $\ce{Fe(II)/Fe(III)}$ 掺杂，见 Lecture 4）。

!!! Tip "[**绿柱石 Be3Al2Si6O18**](https://next-gen.materialsproject.org/materials/mp-6030)"
    <div class="crystal-models">
      <figure><a href="figures/beryl-1.webp"><img src="figures/beryl-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="绿柱石 Be3Al2Si6O18 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/beryl-2.webp"><img src="figures/beryl-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="绿柱石 Be3Al2Si6O18 · Si₆O₁₈ 六元环"></a><figcaption>Si₆O₁₈ 六元环</figcaption></figure>
    </div>

    六方晶系 · 空间群 **P6/mcc**（No. 192）<br>
    晶胞参数（CIF）：a = b = 9.303 Å，c = 9.278 Å，γ = 120°

    [Materials Project · mp-6030](https://next-gen.materialsproject.org/materials/mp-6030) · [CIF 下载](cifs/beryl.cif)

**2）链状阴离子。** 四面体沿一个方向延伸。单链中每个四面体共用两个顶点，重复单元可写成 $\ce{[SiO3]^{2-}}$。双链中部分四面体还与相邻链共用顶点，常见重复单元为 $\ce{[Si4O11]^{6-}}$。辉石和角闪石分别是这两类的代表。

**3）层状阴离子。** 每个四面体与邻居共用三个顶点，形成二维网，组成可写成 $\ce{[Si2O5]^{2-}}$。蛇纹石、云母和滑石的结构中都能找到这样的四面体层。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/serpentine-1.jpg"><img src="figures/sources/serpentine-1.jpg" alt="叶蛇纹石的弯曲层片" width="868" height="481" loading="lazy" decoding="async"></a>
    <figcaption>叶蛇纹石的弯曲层片 <a class="plate-credit" href="#plate-27" aria-label="配图来源 27">[27]</a></figcaption>
  </figure>
</div>

**4）架状硅酸盐。** 每个四面体共用全部四个顶点，纯硅氧骨架的组成为 $\ce{SiO2}$，整体电中性。若用一个 Al 替代一个 Si，骨架就多出一个单位负电荷，需要额外的阳离子补偿。沸石的开放骨架中有规则的笼和孔道，可以按分子大小进行筛分。

| 代号 | 名称 | 笼的组合 | 组成示例 |
| :--: | :--: | :--: | :--: |
| SOD | 方钠石 | $\beta$ 笼 | $\ce{Na8[Al6Si6O24]Cl2}$，群青的蓝色与笼中的 $\ce{S3^-}$ 自由基阴离子有关 |
| LTA | A 型分子筛 | $\beta$ 笼 + $\alpha$ 笼 + 立方体笼 | $\ce{Na12[(AlO2)12(SiO2)12]}$ |
| FAU | 八面沸石（X/Y 型） | $\beta$ 笼 + 立方体笼 + 八面沸石笼 | X/Y 型分子筛 |
| EMT | — | 六方对称的 FAU 变体 | — |
| PAU | — | $\gamma$ 笼 + $\alpha$ 笼 + 八角柱笼 | — |

!!! Tip "[**方钠石 Na8Al6Si6O24Cl2**](https://next-gen.materialsproject.org/materials/mp-23145)"
    <div class="crystal-models">
      <figure><a href="figures/sodalite-1.webp"><img src="figures/sodalite-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="方钠石 Na8Al6Si6O24Cl2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/sodalite-2.webp"><img src="figures/sodalite-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="方钠石 Na8Al6Si6O24Cl2 · β 笼骨架（仅示 Si、Al 位）"></a><figcaption>β 笼骨架（仅示 Si、Al 位）</figcaption></figure>
    </div>

    立方晶系 · 空间群 **P-43n**（No. 218）<br>
    晶胞参数（CIF）：a = b = c = 8.971 Å

    [Materials Project · mp-23145](https://next-gen.materialsproject.org/materials/mp-23145) · [CIF 下载](cifs/sodalite.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/zeolites-1.png"><img src="figures/sources/zeolites-1.png" alt="沿 [111] 方向观察方钠石笼" width="3200" height="3200" loading="lazy" decoding="async"></a>
    <figcaption>沿 [111] 方向观察方钠石笼 <a class="plate-credit" href="#plate-28" aria-label="配图来源 28">[28]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/zeolites-2.png"><img src="figures/sources/zeolites-2.png" alt="LTA 与 FAU 中方钠石笼的连接方式" width="3375" height="1551" loading="lazy" decoding="async"></a>
    <figcaption>LTA 与 FAU 中方钠石笼的连接方式 <a class="plate-credit" href="#plate-29" aria-label="配图来源 29">[29]</a></figcaption>
  </figure>
</div>

!!! note "为什么沸石这么有用？"
    沸石的孔道尺寸从几埃到十几埃，恰好卡在分子尺度上：能吸水分子的叫干燥剂，能筛碳氢化合物的叫分子筛，能装金属/有机客体的叫主-客体材料。结构化学给工业催化（石油裂化）送上了“纳米容器”。

!!! abstract "本讲总结"
    比较两种结构时，可以依次问下面几个问题。

    - **配位与桥联**：同样的化学计量比如何对应不同的配位数？比较 $\ce{SnCl4}$ 和 $\ce{SnF4}$。
    - **分子作单元**时，堆积语言依然管用（氢键、配位、包合、夹层）；
    - **合金/复杂堆积**靠多面体配位（二十面体、切角四面体、尖晶石）各得其所；
    - **硅酸盐/沸石**用“四面体积木”搭出岛、链、层、网与纳米笼。

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://commons.wikimedia.org/wiki/File:SnCl4-xtal-down-b-axis-2005-CM-3D-polyhedra.png">SnCl4-xtal-down-b-axis-2005-CM-3D-polyhedra.png</a> · Ben Mills · Public domain</li>
    <li id="plate-2"><a href="https://commons.wikimedia.org/wiki/File:SnF4structure.jpg">SnF4structure.jpg</a> · Materialscientist at en.wikipedia · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-3"><a href="https://commons.wikimedia.org/wiki/File:Cadmium-iodide-3D-layers.png">Cadmium-iodide-3D-layers.png</a> · Ben Mills · Public domain</li>
    <li id="plate-4"><a href="https://commons.wikimedia.org/wiki/File:Tin-tetraiodide-unit-cell-3D-balls.png">Tin-tetraiodide-unit-cell-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-5"><a href="https://commons.wikimedia.org/wiki/File:Van_Arkel-Ketelaar_triangle.svg">Van Arkel-Ketelaar triangle.svg</a> · Ingoolemo · Public domain</li>
    <li id="plate-6"><a href="https://commons.wikimedia.org/wiki/File:Kristallstruktur_Harnstoff.png">Kristallstruktur Harnstoff.png</a> · Orci · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-7"><a href="https://commons.wikimedia.org/wiki/File:Methyllithium-tetramer-1-3D-balls.png">Methyllithium-tetramer-1-3D-balls.png</a> · Benjah-bmm27 · Public domain</li>
    <li id="plate-8"><a href="https://commons.wikimedia.org/wiki/File:Potassium-graphite-xtal-3D-SF-A.png">Potassium-graphite-xtal-3D-SF-A.png</a> · Ben Mills · Public domain</li>
    <li id="plate-9"><a href="https://www.atomic-scale-physics.de/lattice/struk/d0_18.html">The Na_3 As (D0_18) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-10"><a href="https://commons.wikimedia.org/wiki/File:Covellite-xtal-CM-3D-balls.png">Covellite-xtal-CM-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-11"><a href="https://commons.wikimedia.org/wiki/File:Bismuth-triiodide-layers-stacking-3D-balls.png">Bismuth-triiodide-layers-stacking-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-12"><a href="https://commons.wikimedia.org/wiki/File:Trigonal-bipyramidal-3D-balls.png">Trigonal-bipyramidal-3D-balls.png</a> · Public domain</li>
    <li id="plate-13"><a href="https://commons.wikimedia.org/wiki/File:Square-antiprismatic-3D-balls.png">Square-antiprismatic-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-14"><a href="https://commons.wikimedia.org/wiki/File:AX9E0-3D-balls.png">AX9E0-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-15"><a href="https://www.atomic-scale-physics.de/lattice/struk/d2_d.html">The CaCu_5 (D2_d) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-16"><a href="https://commons.wikimedia.org/wiki/File:Neodymium_Crystal_Structure_Nd2Fe14B.jpg">Neodymium Crystal Structure Nd2Fe14B.jpg</a> · FrozenMan · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-17"><a href="https://commons.wikimedia.org/wiki/File:%CE%91-WC-polyhedral.png">Α-WC-polyhedral.png</a> · Ktlabe · Public domain</li>
    <li id="plate-18"><a href="https://commons.wikimedia.org/wiki/File:Kristallstruktur_Zementit.png">Kristallstruktur Zementit.png</a> · Orci · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-19"><a href="https://www.atomic-scale-physics.de/lattice/struk/c15.html">The Cu_2Mg Cubic Laves Structure (C15)</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-20"><a href="https://www.atomic-scale-physics.de/lattice/struk/c14.html">The MgZn_2 Hexagonal Laves Structure (C14)</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-21"><a href="https://www.atomic-scale-physics.de/lattice/struk/c36.html">The MgNi_2 Hexagonal Laves Structure (C36)</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-22"><a href="https://commons.wikimedia.org/wiki/File:Alexandrite_structure.png">Alexandrite structure.png</a> · Perditax · Public domain</li>
    <li id="plate-23"><a href="https://commons.wikimedia.org/wiki/File:HP-Tridymite.svg">HP-Tridymite.svg</a> · Andel · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-24"><a href="https://commons.wikimedia.org/wiki/File:%CE%92-Cristobalite.svg">Β-Cristobalite.svg</a> · Andel · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-25"><a href="https://commons.wikimedia.org/wiki/File:%CE%91-Quartz.svg">Α-Quartz.svg</a> · Andel · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-26"><a href="https://commons.wikimedia.org/wiki/File:Stishovite-structure-polyhedrons.png">Stishovite-structure-polyhedrons.png</a> · BattlePeasant · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-27"><a href="https://commons.wikimedia.org/wiki/File:Simple_Antigorite_Structure.jpg">Simple Antigorite Structure.jpg</a> · Rhurlow · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-28"><a href="https://commons.wikimedia.org/wiki/File:Sodalite-cage.along111.png">Sodalite-cage.along111.png</a> · Bubenik · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-29"><a href="https://commons.wikimedia.org/wiki/File:FAU_and_LTA.png">FAU and LTA.png</a> · Nao1958 · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
  </ol>
</details>

---

<center>第九讲 结束</center>
