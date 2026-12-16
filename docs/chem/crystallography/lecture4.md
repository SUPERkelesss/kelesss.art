# Lecture 4: 晶体与光电磁

石英受压时为什么能在表面产生电荷？同样含铬的红宝石和祖母绿，为什么颜色不同？这一讲从对称性、原子位移和电子能级出发，讨论晶体的电学、磁学和光学性质。

## 4.1 晶体的电属性

### 4.1.1 压电效应

**压电效应**（piezoelectric effect）：对没有对称中心的晶体施加机械压力，原子发生位移、偶极矩改变，某些表面就会产生电荷。

对压电晶体施加电场还能引起机械形变，这叫**逆压电效应**。压电点火器利用受力产生电荷的正效应，石英振荡器则利用电信号与机械振动之间的双向转换。

!!! abstract "判据"
    产生压电效应的前提是**没有对称中心**。不过有一个例外：点群 $O$（$432$）没有对称中心，但它的高对称性使压电效应为零。所以准确的判据是：**无对称中心的点群几乎都有压电效应，除了 $O$-$432$**。

### 4.1.2 热释电效应

极性晶体的自发极化随温度变化，表面的束缚电荷也会改变。升温或降温时，若补偿电荷来不及重新分布，就能测到电流。这是**热释电效应**（pyroelectric effect）。

!!! note "热释电和温差发电有什么区别？"
    对均匀升温的单畴薄片，短路热释电流近似为 $I=A(\mathrm dP_s/\mathrm dT)(\mathrm dT/\mathrm dt)$，其中 $A$ 为垂直于极化方向的电极面积。停止升温后，这一项消失。Seebeck 效应则可以在两端温差恒定时维持电压。

### 4.1.3 铁电效应

如果晶体的自发极化能在外电场作用下翻转，就称为**铁电体**（ferroelectric）。

- 名字里的“铁”不是因为含铁，而是类比**铁磁体**：铁电体有**电滞回线**（极化 $P$ 不随电场 $E$ 线性变化，而是“绕圈”）；
- 典型铁电体存在**居里温度** $T_C$：超过 $T_C$，自发极化消失，变成普通顺电体。

三种介电响应的极化与电场关系：

| 类型 | $P$ 与 $E$ 的关系 | 特征 |
| :--: | :--: | :-- |
| 一般晶体 | $P \propto E$（线性） | 无记忆 |
| 非线性电介质（无滞后） | $P$ 随 $E$ 非线性变化 | 可逆 |
| 铁电体 | 电滞回线 | 有记忆、可翻转 |

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/pe-loops-1.svg"><img src="figures/sources/pe-loops-1.svg" alt="线性介电响应" width="160" height="161" loading="lazy" decoding="async"></a>
    <figcaption>线性介电响应 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/pe-loops-2.svg"><img src="figures/sources/pe-loops-2.svg" alt="非线性介电响应" width="160" height="161" loading="lazy" decoding="async"></a>
    <figcaption>非线性介电响应 <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/pe-loops-3.svg"><img src="figures/sources/pe-loops-3.svg" alt="铁电电滞回线" width="160" height="161" loading="lazy" decoding="async"></a>
    <figcaption>铁电电滞回线 <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
</div>

!!! Tip "[**钛酸钡 BaTiO3**](https://next-gen.materialsproject.org/materials/mp-5986)"
    <div class="crystal-models">
      <figure><a href="figures/BaTiO3-1.webp"><img src="figures/BaTiO3-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="钛酸钡 BaTiO3 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/BaTiO3-2.webp"><img src="figures/BaTiO3-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="钛酸钡 BaTiO3 · TiO₆ 八面体"></a><figcaption>TiO₆ 八面体</figcaption></figure>
    </div>

    四方晶系 · 空间群 **P4mm**（No. 99）<br>
    晶胞参数（CIF）：a = b = 4.004 Å，c = 4.201 Å

    [Materials Project · mp-5986](https://next-gen.materialsproject.org/materials/mp-5986) · [CIF 下载](cifs/BaTiO3.cif)

!!! example "铁电体是怎么产生极化的？"
    在四方相 $\ce{BaTiO3}$ 中，钛离子相对于周围氧八面体的中心发生偏移。即使没有外场，每个铁电畴也已有自发极化。外场可以改变畴的取向和体积分数，撤场后仍可能保留宏观极化。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/tio-displacement-1.png"><img src="figures/sources/tio-displacement-1.png" alt="钙钛矿晶胞的四方畸变与极化方向" width="534" height="298" loading="lazy" decoding="async"></a>
    <figcaption>钙钛矿晶胞的四方畸变与极化方向 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

!!! note "氢键铁电体 KDP"
    磷酸二氢钾（$\ce{KH2PO4}$，简称 KDP）中，氢键上的质子有多个可选位置。降温发生铁电相变时，质子有序化与晶格位移相互耦合，产生沿极轴的自发极化。

## 4.2 晶体的磁属性

### 4.2.1 磁响应与自旋排列

按磁矩的排列方式，晶体磁性分为以下几种：

- **抗磁性**（diamagnetic）：在磁场中产生相反的感应磁场，磁化率为负（所有物质都有，只是常被掩盖）；
- **顺磁性**（paramagnetic）：产生与磁场同方向的磁化，但不会保留磁化（撤场即失）；
- **铁磁性**（ferromagnetic）：铁磁耦合使磁矩指向同一方向，产生**磁滞回线**——磁矩排布取决于过去的物理状态，有记忆；
- **反铁磁性**（antiferromagnetic）：反铁磁耦合使相邻磁矩**相反**，净磁矩为零；
- **亚铁磁性**（ferrimagnetic）：磁矩翻转后，由于原子性质不同，仍有**净磁矩**（铁氧体磁铁就是这类）；
- **自旋玻璃**（spin glass）：相邻耦合混乱，导致无序的自旋结构。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/magnetism-types-1.svg"><img src="figures/sources/magnetism-types-1.svg" alt="铁磁有序" width="443" height="213" loading="lazy" decoding="async"></a>
    <figcaption>铁磁有序 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/magnetism-types-2.svg"><img src="figures/sources/magnetism-types-2.svg" alt="反铁磁有序" width="443" height="213" loading="lazy" decoding="async"></a>
    <figcaption>反铁磁有序 <a class="plate-credit" href="#plate-6" aria-label="配图来源 6">[6]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/magnetism-types-3.svg"><img src="figures/sources/magnetism-types-3.svg" alt="亚铁磁有序" width="443" height="213" loading="lazy" decoding="async"></a>
    <figcaption>亚铁磁有序 <a class="plate-credit" href="#plate-7" aria-label="配图来源 7">[7]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/magnetism-types-4.svg"><img src="figures/sources/magnetism-types-4.svg" alt="自旋玻璃（上）与铁磁有序（下）" width="350" height="460" loading="lazy" decoding="async"></a>
    <figcaption>自旋玻璃（上）与铁磁有序（下） <a class="plate-credit" href="#plate-8" aria-label="配图来源 8">[8]</a></figcaption>
  </figure>
</div>

!!! note "磁补偿点"
    亚铁磁体中，当两套磁矩的大小在某温度恰好相等时，净磁矩为零，这个温度叫**磁补偿点**（magnetic compensation point）——注意它和居里温度不是一回事。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/compensation-point-1.svg"><img src="figures/sources/compensation-point-1.svg" alt="两个子晶格的磁矩随温度变化，在补偿温度处相互抵消" width="185" height="137" loading="lazy" decoding="async"></a>
    <figcaption>两个子晶格的磁矩随温度变化，在补偿温度处相互抵消 <a class="plate-credit" href="#plate-9" aria-label="配图来源 9">[9]</a></figcaption>
  </figure>
</div>

!!! abstract "如何区分磁性转变温度？"
    铁磁体和亚铁磁体失去长程磁序的温度称为居里温度 $T_C$，反铁磁体的相应温度称为 Néel 温度 $T_N$。自旋玻璃没有这种周期性的长程磁序，通常讨论自旋冻结温度 $T_f$。

!!! Tip "[**铁 Fe**](https://next-gen.materialsproject.org/materials/mp-13)"
    <div class="crystal-models">
      <figure><a href="figures/Fe-1.webp"><img src="figures/Fe-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="铁 Fe · 体心立方晶胞"></a><figcaption>体心立方晶胞</figcaption></figure>
      <figure><a href="figures/Fe-2.webp"><img src="figures/Fe-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="铁 Fe · 铁磁有序示意"></a><figcaption>铁磁有序示意</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Im-3m**（No. 229）<br>
    晶胞参数（CIF）：a = b = c = 2.840 Å

    [Materials Project · mp-13](https://next-gen.materialsproject.org/materials/mp-13) · [CIF 下载](cifs/Fe.cif)

## 4.3 晶体的导电性

比较导电机制时，先问哪些带电粒子能迁移，再问晶体结构如何影响它们的浓度和迁移率。

| 导电方式 | 载流子 | 实例 |
| :--: | :--: | :-- |
| 电子迁移（能带） | 电子/空穴 | 绝大部分金属、本征半导体 |
| 离子迁移 | 离子 | $\ce{AgI}$、$\ce{Li3N}$、$\ce{ZrO2 \cdot CaO}$（快离子导体） |
| 金属轨道直接重叠 | 电子 | $\ce{TiO}$ |
| $d$-$p$ $\pi$ | 电子 | $\ce{ReO3}$ |
| 缺陷引起的电子输运 | 空穴 | 缺铁的 $\ce{Fe_{1-x}O}$ |
| 电子化合物（电子充当阴离子） | 电子 | $\ce{Ca2N}$ |

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/conductivity-1.svg"><img src="figures/sources/conductivity-1.svg" alt="能带填充与电子导电性" width="351" height="171" loading="lazy" decoding="async"></a>
    <figcaption>能带填充与电子导电性 <a class="plate-credit" href="#plate-10" aria-label="配图来源 10">[10]</a></figcaption>
  </figure>
</div>

!!! note "温度对导电性的影响"
    升温对不同载流子的效果完全不同：

    - **电子载流子**：晶格振动增强，电子迁移受阻，导电性**下降**（金属）；
    - **离子载流子**：原子迁移加快，导电性**上升**（快离子导体）；
    - **本征半导体**：升温能激发出更多电子和空穴，载流子浓度的增长往往超过迁移率的下降，电导率随之升高。

!!! note "超交换作用"
    超交换是磁性离子通过中间配体发生的间接交换作用。即使电子局域、材料导电性很差，超交换也可以很强。以氧桥为例：

    - 键角接近 $180^\circ$，两个半满轨道与同一个氧轨道重叠时，常有较强的反铁磁耦合。
    - 键角接近 $90^\circ$，两端分别与互相正交的氧轨道重叠时，可能出现铁磁耦合。判断时还要检查轨道占据情况。

    <div class="crystal-plates">
      <figure>
        <a href="figures/sources/superexchange-1.jpg"><img src="figures/sources/superexchange-1.jpg" alt="Mn–O–Mn 直线桥联的反铁磁超交换" width="2245" height="420" loading="lazy" decoding="async"></a>
        <figcaption>Mn–O–Mn 直线桥联的反铁磁超交换 <a class="plate-credit" href="#plate-11" aria-label="配图来源 11">[11]</a></figcaption>
      </figure>
    </div>

!!! Tip "[**氧化钛 TiO**](https://next-gen.materialsproject.org/materials/mp-2664)"
    <div class="crystal-models">
      <figure><a href="figures/TiO-1.webp"><img src="figures/TiO-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氧化钛 TiO · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/TiO-2.webp"><img src="figures/TiO-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氧化钛 TiO · TiO₆ 八面体"></a><figcaption>TiO₆ 八面体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fm-3m**（No. 225）<br>
    晶胞参数（CIF）：a = b = c = 4.289 Å

    [Materials Project · mp-2664](https://next-gen.materialsproject.org/materials/mp-2664) · [CIF 下载](cifs/TiO.cif)

## 4.4 晶体的显色

晶体为什么有颜色？本质是它**吸收了可见光中某些波长的光**。吸收机制主要有四种：

### 4.4.1 d-d 跃迁

配位场使过渡金属离子的 $d$ 轨道分裂。跃迁能量越大，吸收波长越短（$E=hc/\lambda$）。眼睛看到的是剩余的透射光或反射光。把同一种 $\ce{Cr^{3+}}$ 放进不同的晶体，局部配位环境改变，吸收带也会移动。

| 宝石 | 主体晶体 | 含铬样品的典型表现 |
| :-- | :-- | :-- |
| 红宝石 | 刚玉 $\ce{Al2O3}$ | 红色 |
| 变石 | 金绿宝石 $\ce{BeAl2O4}$ | 日光下偏绿，白炽灯下偏红 |
| 祖母绿 | 绿柱石 $\ce{Be3Al2Si6O18}$ | 绿色 |

### 4.4.2 荷移跃迁

电子在不同离子/轨道之间“搬家”时吸收光，分两种：

- **金属间电荷转移（MMCT）**：蓝宝石中相邻的 $\ce{Fe^{2+}}$ 与 $\ce{Ti^{4+}}$ 可通过光激发发生电荷转移，形成 $\ce{Fe^{3+}}$ 与 $\ce{Ti^{3+}}$，选择性吸收使晶体呈蓝色。
- **配体到金属的电荷转移（LMCT）**：高锰酸根中，电子由以氧为主的占据轨道跃迁到以锰为主的空轨道。即使 $\ce{Mn(VII)}$ 为 $d^0$ 构型，高锰酸钾仍呈深紫色。

!!! Tip "[**刚玉 Al2O3（蓝宝石）**](https://next-gen.materialsproject.org/materials/mp-1143)"
    <div class="crystal-models">
      <figure><a href="figures/sapphire-1.webp"><img src="figures/sapphire-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="刚玉 Al2O3（蓝宝石） · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/sapphire-2.webp"><img src="figures/sapphire-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="刚玉 Al2O3（蓝宝石） · AlO₆ 八面体"></a><figcaption>AlO₆ 八面体</figcaption></figure>
    </div>

    三方晶系 · 空间群 **R-3c**（No. 167）<br>
    晶胞参数（CIF）：a = b = 4.805 Å，c = 13.116 Å，γ = 120°

    [Materials Project · mp-1143](https://next-gen.materialsproject.org/materials/mp-1143) · [CIF 下载](cifs/sapphire.cif)

### 4.4.3 能带

半导体的带隙决定吸收边。金刚石掺入不同杂质改变能带结构：

- 掺 **$\ce{B}$**（受主）→ **蓝钻**；
- 掺 **$\ce{N}$**（施主）→ **黄钻**。

### 4.4.4 色心

晶格缺陷（如阴离子空位捕获电子）也会吸收光——Lecture 6 里 $\ce{NaCl}$ 在钠蒸气中加热变黄，就是色心的功劳。

!!! abstract "本讲总结"
    | 性质 | 结构根源 |
    | :--: | :-- |
    | 压电/热释电/铁电 | 对称性允许压电响应、具有温变自发极化、极化可翻转 |
    | 铁磁/反铁磁/亚铁磁 | 磁矩排列方式与超交换 |
    | 导电 | 载流子类型（电子/离子/缺陷） |
    | 显色 | d-d 跃迁、荷移、能带、色心 |

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://commons.wikimedia.org/wiki/File:Dielectric_polarisation.svg">Dielectric polarisation.svg</a> · Bigly at en.wikipedia · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-2"><a href="https://commons.wikimedia.org/wiki/File:Paraelectric_polarisation.svg">Paraelectric polarisation.svg</a> · Bigly at en.wikipedia · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-3"><a href="https://commons.wikimedia.org/wiki/File:Ferroelectric_polarisation.svg">Ferroelectric polarisation.svg</a> · Bigly at en.wikipedia · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-4"><a href="https://chem.libretexts.org/Courses/Iowa_State_University/CHEM-3010%3A_Spring__2026/08%3A_Introduction_to_Solid_State_Chemistry/8.01%3A_The_Nature_of_Crystalline_Solids/8.1.02%3A_Ionic_and_Covalent_Solids_-_Structures/8.1.2.07%3A_Spinel_Perovskite_and_Rutile_Structures">Spinel, Perovskite, and Rutile Structures</a> · Chemistry 310 · Penn State University / LibreTexts · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li>
    <li id="plate-5"><a href="https://commons.wikimedia.org/wiki/File:Ferromagnetic_ordering.svg">Ferromagnetic ordering.svg</a> · Michael Schmid · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
    <li id="plate-6"><a href="https://commons.wikimedia.org/wiki/File:Antiferromagnetic_ordering.svg">Antiferromagnetic ordering.svg</a> · Michael Schmid · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
    <li id="plate-7"><a href="https://commons.wikimedia.org/wiki/File:Ferrimagnetic_ordering.svg">Ferrimagnetic ordering.svg</a> · Michael Schmid · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
    <li id="plate-8"><a href="https://commons.wikimedia.org/wiki/File:Spin_glass_by_Zureks.svg">Spin glass by Zureks.svg</a> · Zureks · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-9"><a href="https://commons.wikimedia.org/wiki/File:Ferrimagnetism_-_magnetic_moment_as_a_function_of_temperature.svg">Ferrimagnetism - magnetic moment as a function of temperature.svg</a> · Petteri Aimonen · Public domain</li>
    <li id="plate-10"><a href="https://commons.wikimedia.org/wiki/File:Band_filling_diagram.svg">Band filling diagram.svg</a> · Nanite · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-11"><a href="https://commons.wikimedia.org/wiki/File:Superexchange_in_MnO.jpg">Superexchange in MnO.jpg</a> · Mooron · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
  </ol>
</details>

---

<center>第四讲 结束</center>
