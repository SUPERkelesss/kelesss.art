# Lecture 7: 四面体配位的晶体

若从同一套立方密堆积出发，只填一组四面体位，可以得到闪锌矿。把两组四面体位都填满，则得到萤石型排列。本讲要同时追踪两个量：填隙原子与堆积原子的数目比，以及两种原子各自的配位数。

## 7.1 ccp：ZnS 闪锌矿

### 7.1.1 基本结构

硫做**立方密堆积**，锌填**一半**四面体空隙（注意是 $T$ 的一半，不是 $O$ 的一半），就得到闪锌矿（sphalerite）：

$$
\ce{ZnS}\ (\text{闪锌矿}): \quad 3 \cdot 2PT
$$

结构信息：

- 晶系/点群：立方晶系，$T_d$（金刚石若是 $O_h$，闪锌矿因两种原子不同降为 $T_d$）；
- 点阵形式：$cF$；
- 空间群：$F\overline{4}3m$；
- 堆积记号：$3 \cdot 2PT$。

!!! Tip "[**闪锌矿 ZnS**](https://next-gen.materialsproject.org/materials/mp-10695)"
    <div class="crystal-models">
      <figure><a href="figures/ZnS_sphalerite-1.webp"><img src="figures/ZnS_sphalerite-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="闪锌矿 ZnS · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/ZnS_sphalerite-2.webp"><img src="figures/ZnS_sphalerite-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="闪锌矿 ZnS · ZnS₄ 四面体"></a><figcaption>ZnS₄ 四面体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **F-43m**（No. 216）<br>
    晶胞参数（CIF）：a = b = c = 5.450 Å

    [Materials Project · mp-10695](https://next-gen.materialsproject.org/materials/mp-10695) · [CIF 下载](cifs/ZnS_sphalerite.cif)

闪锌矿和金刚石是同构的：把金刚石的两套 $cF$ 骨架分别换成 $\ce{Zn}$ 和 $\ce{S}$ 就是闪锌矿。Lecture 5 讲单质晶体时还会用金刚石 $3 \cdot 2PT$ 的写法。

!!! note "在闪锌矿中寻找四重反轴"
    以 Zn 为原点，沿立方晶胞的一条棱看周围四个 S。先绕这条轴转 $90^\circ$，再关于 Zn 反演，四个 S 就回到原来的位置集合。这给出了 $F\overline{4}3m$ 中的 $\overline{4}$ 操作。

### 7.1.2 闪锌矿的变形

**1）立方冰 $\mathrm{I_c}$。** 只看氧原子的位置，立方冰具有金刚石型骨架。每个氧通过氢键与四个相邻的水分子相连。可把它想象成将闪锌矿的两种位点都换成氧，再在相邻氧之间安排氢。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/ic-ice-1.png"><img src="figures/sources/ic-ice-1.png" alt="立方冰 Ic 的氧子晶格与金刚石同构（图示金刚石骨架，未画氢）" width="953" height="820" loading="lazy" decoding="async"></a>
    <figcaption>立方冰 Ic 的氧子晶格与金刚石同构（图示金刚石骨架，未画氢） <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
</div>

**2）$\ce{Ag2HgI4}$。** 把闪锌矿的阳离子位点按一定比例混入 $\ce{Ag}$ 和 $\ce{Hg}$，高温下两种阳离子**无序分布**（像“汤里的饺子”到处乱跑），成为快离子导体的候选材料。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/ag2hgi4-1.png"><img src="figures/sources/ag2hgi4-1.png" alt="Ag₂HgI₄ 样品" width="628" height="278" loading="lazy" decoding="async"></a>
    <figcaption>Ag₂HgI₄ 样品 <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/ag2hgi4-2.png"><img src="figures/sources/ag2hgi4-2.png" alt="闪锌矿型四面体位点示意（图为 ZnS，未表示高温占位无序）" width="1417" height="945" loading="lazy" decoding="async"></a>
    <figcaption>闪锌矿型四面体位点示意（图为 ZnS，未表示高温占位无序） <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
</div>

**3）缺位拓展：$3 \cdot 4PT$ 型。** 把多个闪锌矿“叠加”并挖掉部分原子，可以构造出更复杂的骨架（如硫银锗矿家族）。核心思想还是那句：**缺位结构 = 完美结构 - 部分原子**。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/zns-superlattice-1.png"><img src="figures/sources/zns-superlattice-1.png" alt="硫银锗矿型材料 Li₆PS₅Cl 的 (001) 表面结构" width="1937" height="1141" loading="lazy" decoding="async"></a>
    <figcaption>硫银锗矿型材料 Li₆PS₅Cl 的 (001) 表面结构 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

## 7.2 hcp：ZnS 纤锌矿 / ZnO

### 7.2.1 基本结构

把阴离子堆积换成 hcp，四面体空隙填一半，就得到纤锌矿（wurtzite）：

$$
\ce{ZnS}\ (\text{纤锌矿}): \quad 2 \cdot 2PT
$$

结构信息：

- 晶系/点群：六方晶系，$C_{6v}$；
- 点阵形式：$hP$；
- 空间群：$P6_3mc$；
- 堆积记号：$2 \cdot 2PT$。

!!! Tip "[**氧化锌 ZnO**](https://next-gen.materialsproject.org/materials/mp-2133)"
    <div class="crystal-models">
      <figure><a href="figures/ZnO-1.webp"><img src="figures/ZnO-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氧化锌 ZnO · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/ZnO-2.webp"><img src="figures/ZnO-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氧化锌 ZnO · ZnO₄ 四面体"></a><figcaption>ZnO₄ 四面体</figcaption></figure>
    </div>

    六方晶系 · 空间群 **P6₃mc**（No. 186）<br>
    晶胞参数（CIF）：a = b = 3.289 Å，c = 5.307 Å，γ = 120°

    [Materials Project · mp-2133](https://next-gen.materialsproject.org/materials/mp-2133) · [CIF 下载](cifs/ZnO.cif)

!!! note "怎样区分纤锌矿与闪锌矿？"
    两种结构的第一配位层都是四面体，只数最近邻无法区分。沿纤锌矿的 $[0001]$ 或闪锌矿的 $[111]$ 看同一类原子的连续三层，前者是 $ABA$，后者是 $ABC$。常压下的 ZnO 通常采用纤锌矿结构。

### 7.2.2 纤锌矿的变形

**1）六方冰 $\mathrm{I_h}$。** 六方冰的氧骨架与六方金刚石相同。它和立方冰的局部四面体环境很相似，差别要从连续几层氧原子的排列中辨认。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/ih-ice-1.png"><img src="figures/sources/ih-ice-1.png" alt="六方冰 Ih 的晶格与六元环" width="3113" height="2027" loading="lazy" decoding="async"></a>
    <figcaption>六方冰 Ih 的晶格与六元环 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
  </figure>
</div>

**2）缺位拓展：$\ce{GeS2}$。** 四面体空隙只填一半中的一半：$2 \cdot 2PT_{1/2}$，得到由 $\ce{GeS4}$ 四面体链/骨架组成的 $\ce{GeS2}$。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/ges2-1.png"><img src="figures/sources/ges2-1.png" alt="GeS₂ 的四面体连接方式" width="853" height="782" loading="lazy" decoding="async"></a>
    <figcaption>GeS₂ 的四面体连接方式 <a class="plate-credit" href="#plate-6" aria-label="配图来源 6">[6]</a></figcaption>
  </figure>
</div>

**3）硫砷铜矿 $\ce{Cu3AsS4}$：$2 \cdot 2P_{1/4\,3/4}T$。** 部分填充的密置层 + 全填的四面体空隙，把纤锌矿骨架“打孔”后填入不同阳离子。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/enargite-1.png"><img src="figures/sources/enargite-1.png" alt="硫砷铜矿 Cu₃AsS₄ 的晶胞投影" width="743" height="707" loading="lazy" decoding="async"></a>
    <figcaption>硫砷铜矿 Cu₃AsS₄ 的晶胞投影 <a class="plate-credit" href="#plate-7" aria-label="配图来源 7">[7]</a></figcaption>
  </figure>
</div>

## 7.3 PTT 结构：萤石

### 7.3.1 ccp：CaF₂ 萤石与 Li₂O 反萤石

四面体空隙**全部填满**，就是萤石：

$$
\ce{CaF2}: \quad 3 \cdot 3PTT
$$

结构信息：

- 晶系/点群：立方晶系，$O_h$；
- 点阵形式：$cF$；
- 空间群：$Fm\overline{3}m$；
- 堆积记号：$3 \cdot 3PTT$。

!!! Tip "[**萤石 CaF2**](https://next-gen.materialsproject.org/materials/mp-2741)"
    <div class="crystal-models">
      <figure><a href="figures/CaF2-1.webp"><img src="figures/CaF2-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="萤石 CaF2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/CaF2-2.webp"><img src="figures/CaF2-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="萤石 CaF2 · CaF₈ 立方体"></a><figcaption>CaF₈ 立方体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fm-3m**（No. 225）<br>
    晶胞参数（CIF）：a = b = c = 5.516 Å

    [Materials Project · mp-2741](https://next-gen.materialsproject.org/materials/mp-2741) · [CIF 下载](cifs/CaF2.cif)

如果阳离子和阴离子互换角色——$\ce{Li2O}$ 中 $\ce{O^{2-}}$ 做 ccp、$\ce{Li^+}$ 填全部四面体空隙——就得到**反萤石**（antifluorite）结构。萤石家族的变化都围绕两件事：**替换**（原子或原子簇）和**缺位**。

!!! example "用半径比验证萤石的配位数"
    已知 $r(\ce{Ca^{2+}}) = 100\ \text{pm}$，$r(\ce{F^-}) = 133\ \text{pm}$，验证萤石中 $\ce{Ca^{2+}}$ 为 8 配位。

    ??? success "答案"
        $r_+/r_- = 100/133 \approx 0.75 > 0.732$，按半径比规则应取立方体空隙（8 配位）。注意萤石中 $\ce{Ca^{2+}}$ 的 8 配位是“立方体”，而堆积记号 $PTT$ 说的是氟的四面体空隙——两者描述的是不同离子的配位环境，不要搞混。

### 7.3.2 萤石的变形

**1）原子替换：$\ce{MgAgAs}$。** 把 $\ce{Ca}$ 位和 $\ce{F}$ 位分别换成不同原子，得到多种“填隙/替换”化合物。

**2）配离子替换：$\ce{K2PtCl6}$。** 将每个 $\ce{[PtCl6]^{2-}}$ 八面体视作一个整体。配阴离子中心排成 fcc，钾离子占据两组四面体位，与反萤石结构相对应。

**3）层间连接：$\ce{CaSi2}$。** “就近原则”：硅原子之间直接成键，把萤石骨架的层间“焊”起来。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/fluorite-variants-1.png"><img src="figures/sources/fluorite-variants-1.png" alt="半赫斯勒结构 MgAgAs" width="900" height="854" loading="lazy" decoding="async"></a>
    <figcaption>半赫斯勒结构 MgAgAs <a class="plate-credit" href="#plate-8" aria-label="配图来源 8">[8]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/fluorite-variants-2.png"><img src="figures/sources/fluorite-variants-2.png" alt="CaSi₂ 的层状结构" width="1184" height="975" loading="lazy" decoding="async"></a>
    <figcaption>CaSi₂ 的层状结构 <a class="plate-credit" href="#plate-9" aria-label="配图来源 9">[9]</a></figcaption>
  </figure>
</div>

**4）缺位：$3 \cdot 3PT_{1/2}T_{1/2}$。** 两套四面体空隙各填一半：

- **$\ce{PtS}$**：以 Pt 为中心看，四个 S 构成平面正方形。改以 S 为中心，四个 Pt 则近似呈四面体排列。
- **$\ce{PbO}$**：四面体填充成**层状**结构，取向**垂直**。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/pts-pbo-1.png"><img src="figures/sources/pts-pbo-1.png" alt="PtS 的配位结构" width="2100" height="1600" loading="lazy" decoding="async"></a>
    <figcaption>PtS 的配位结构 <a class="plate-credit" href="#plate-10" aria-label="配图来源 10">[10]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/pts-pbo-2.png"><img src="figures/sources/pts-pbo-2.png" alt="四方 PbO 的层状结构" width="1813" height="2190" loading="lazy" decoding="async"></a>
    <figcaption>四方 PbO 的层状结构 <a class="plate-credit" href="#plate-11" aria-label="配图来源 11">[11]</a></figcaption>
  </figure>
</div>

**5）极致的几何：$\ce{Tl2O3}$ / $\ce{Y2O3}$：$3 \cdot 3PT_{3/4}T_{3/4}$。** 两套四面体空隙各填 $3/4$，仔细观察缺位的位置正好和前面的 $3/4$ 空缺相吻合。这种结构的 $\ce{C3}$ 轴沿体对角线方向，但**互不相交**——对称元素“擦肩而过”的典型例子。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/tl2o3-1.svg"><img src="figures/sources/tl2o3-1.svg" alt="Tl₂O₃ 的缺位萤石型结构" width="294" height="435" loading="lazy" decoding="async"></a>
    <figcaption>Tl₂O₃ 的缺位萤石型结构 <a class="plate-credit" href="#plate-12" aria-label="配图来源 12">[12]</a></figcaption>
  </figure>
</div>

**6）赤铜矿 $\ce{Cu2O}$。** 每个氧由 4 个铜四面体配位，每个铜与 2 个氧直线配位。沿 O–Cu–O 追踪连接关系，能分辨出两套互相穿插的金刚石型网络。两套网络都含有 Cu 和 O。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/cu2o-1.png"><img src="figures/sources/cu2o-1.png" alt="赤铜矿的晶胞" width="1100" height="1071" loading="lazy" decoding="async"></a>
    <figcaption>赤铜矿的晶胞 <a class="plate-credit" href="#plate-13" aria-label="配图来源 13">[13]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/cu2o-2.png"><img src="figures/sources/cu2o-2.png" alt="Cu₂O 中彼此穿插的骨架" width="2081" height="2318" loading="lazy" decoding="async"></a>
    <figcaption>Cu₂O 中彼此穿插的骨架 <a class="plate-credit" href="#plate-14" aria-label="配图来源 14">[14]</a></figcaption>
  </figure>
</div>

**7）$\ce{SnI4}$。** 每个 Sn 被四个 I 包围，形成离散的四面体分子。可与第 9 讲的四氯化锡对照。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/sni4-1.png"><img src="figures/sources/sni4-1.png" alt="晶态 SnI₄ 中的四面体分子" width="1100" height="957" loading="lazy" decoding="async"></a>
    <figcaption>晶态 SnI₄ 中的四面体分子 <a class="plate-credit" href="#plate-15" aria-label="配图来源 15">[15]</a></figcaption>
  </figure>
</div>

**8）白钨矿 $\ce{CaWO4}$。** W 为四面体配位，Ca 为八配位。可以先标出孤立的 $\ce{WO4^{2-}}$ 四面体，再观察这些四面体如何围绕 Ca 排列。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/scheelite-1.png"><img src="figures/sources/scheelite-1.png" alt="白钨矿 CaWO₄ 的晶体结构" width="577" height="394" loading="lazy" decoding="async"></a>
    <figcaption>白钨矿 CaWO₄ 的晶体结构 <a class="plate-credit" href="#plate-16" aria-label="配图来源 16">[16]</a></figcaption>
  </figure>
</div>

### 7.3.3 为什么 hcp 很少填满两组四面体位？

在 $ABA$ 三层中，上、下两个 $A$ 层的球彼此对齐。以中间 $B$ 层的同一个三角形为底，可以在两侧各构造一个四面体。若把这两个共面四面体的中心都填上，填隙粒子就会靠得很近。比较以下层状结构时，要先辨认实际的成键和配位。

- **$\ce{MoS2}$**：常见的 2H 相中，每个 Mo 被 6 个 S 围成的三棱柱包围。S–Mo–S 三层组成一个结构单元，相邻单元之间作用较弱，容易相对滑移。
- **$\ce{ReB2}$**：硼原子之间形成共价键，构成起伏的六角网层。
- **$\ce{GaS}$**：每个层单元按 S–Ga–Ga–S 排列，中间有 Ga–Ga 键。

!!! Tip "[**二硫化钼 MoS2**](https://next-gen.materialsproject.org/materials/mp-2815)"
    <div class="crystal-models">
      <figure><a href="figures/MoS2-1.webp"><img src="figures/MoS2-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二硫化钼 MoS2 · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/MoS2-2.webp"><img src="figures/MoS2-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="二硫化钼 MoS2 · MoS₆ 三棱柱"></a><figcaption>MoS₆ 三棱柱</figcaption></figure>
    </div>

    六方晶系 · 空间群 **P6₃/mmc**（No. 194）<br>
    晶胞参数（CIF）：a = b = 3.190 Å，c = 14.879 Å，γ = 120°

    [Materials Project · mp-2815](https://next-gen.materialsproject.org/materials/mp-2815) · [CIF 下载](cifs/MoS2.cif)

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/hcp-ptt-1.svg"><img src="figures/sources/hcp-ptt-1.svg" alt="MoS₂ 中硫层与钼层的排列" width="602" height="390" loading="lazy" decoding="async"></a>
    <figcaption>MoS₂ 中硫层与钼层的排列 <a class="plate-credit" href="#plate-17" aria-label="配图来源 17">[17]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/hcp-ptt-2.jpg"><img src="figures/sources/hcp-ptt-2.jpg" alt="GaS 的层状结构" width="600" height="376" loading="lazy" decoding="async"></a>
    <figcaption>GaS 的层状结构 <a class="plate-credit" href="#plate-18" aria-label="配图来源 18">[18]</a></figcaption>
  </figure>
</div>

!!! abstract "本讲总结"
    四面体配位的结构谱系：

    | 堆积记号 | 结构 | 关键点 |
    | :--: | :--: | :-- |
    | $3 \cdot 2PT$ | 闪锌矿（ccp） | 填一半 $T$，$F\overline{4}3m$ |
    | $2 \cdot 2PT$ | 纤锌矿（hcp） | 填一半 $T$，$P6_3mc$ |
    | $3 \cdot 3PTT$ | 萤石（ccp） | 填满 $T$，$Fm\overline{3}m$ |
    | $2\cdot3TPT$ | 2H-$\ce{MoS2}$ | Mo 为三棱柱配位，层间作用较弱 |

    第 8 讲将以 $\ce{CsCl}$ 为例，区分参考层位和实际配位数。

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://www.atomic-scale-physics.de/lattice/struk/a4.html">The Diamond (A4) Crystal Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-2"><a href="https://commons.wikimedia.org/wiki/File:Ag2HgI4.png">Ag2HgI4.png</a> · Ondřej Mangl · Public domain</li>
    <li id="plate-3"><a href="https://commons.wikimedia.org/wiki/File:Sphalerite_polyhedra.png">Sphalerite polyhedra.png</a> · Solid State · Public domain</li>
    <li id="plate-4"><a href="https://www.mdpi.com/2313-0105/10/10/351#fig1">On the Stability of the Interface between Li2TiS3 Cathode and Li6PS5Cl Solid State Electrolytes for Battery Applications: A DFT Study · Fig. 1</a> · Riccardo Rocca、Naiara Leticia Marana、Fabrizio Silveri、Maddalena D’Amore、Eleonora Ascrizzi、Mauro Francesco Sgroi、Nello Li Pira、Anna Maria Ferrari · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
    <li id="plate-5"><a href="https://commons.wikimedia.org/wiki/File:Ice_Ih_Crystal_Lattice.png">Ice Ih Crystal Lattice.png</a> · Psiĥedelisto , based on version by Dbuckingham42 · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-6"><a href="https://www.atomic-scale-physics.de/lattice/struk/GeS2.html">The GeS_2 (C44) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-7"><a href="https://www.atomic-scale-physics.de/lattice/struk/h2_5.html">The As Cu_3 S_4 (Enargite, H2_5) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-8"><a href="https://www.atomic-scale-physics.de/lattice/struk/c1_b.html">The half-Heusler (C1_b) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-9"><a href="https://commons.wikimedia.org/wiki/File:CaSi2.png">CaSi2.png</a> · Andif1 · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-10"><a href="https://commons.wikimedia.org/wiki/File:Kristallstruktur_Platinsulfid.png">Kristallstruktur Platinsulfid.png</a> · Orci · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-11"><a href="https://commons.wikimedia.org/wiki/File:PbO-litharge-xtal-3x3x3-3D-bs-17.png">PbO-litharge-xtal-3x3x3-3D-bs-17.png</a> · Ben Mills · Public domain</li>
    <li id="plate-12"><a href="https://commons.wikimedia.org/wiki/File:Tl2O3_krystalova_struktura.svg">Tl2O3 krystalova struktura.svg</a> · Roman Fanta · <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a></li>
    <li id="plate-13"><a href="https://commons.wikimedia.org/wiki/File:Copper(I)-oxide-unit-cell-A-3D-balls.png">Copper(I)-oxide-unit-cell-A-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-14"><a href="https://commons.wikimedia.org/wiki/File:Copper(I)-oxide-xtal-3x3x3-3D-bs-17.png">Copper(I)-oxide-xtal-3x3x3-3D-bs-17.png</a> · Ben Mills · Public domain</li>
    <li id="plate-15"><a href="https://commons.wikimedia.org/wiki/File:Tin-tetraiodide-unit-cell-3D-balls.png">Tin-tetraiodide-unit-cell-3D-balls.png</a> · Ben Mills · Public domain</li>
    <li id="plate-16"><a href="https://commons.wikimedia.org/wiki/File:CaWO4.tif">CaWO4.tif</a> · Smokefoot · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a> · TIFF 转 PNG</li>
    <li id="plate-17"><a href="https://commons.wikimedia.org/wiki/File:Balls_and_sticks_model_of_crystal_of_molybdenum_disulfide_with_close-packed_sulfur_atoms.svg">Balls and sticks model of crystal of molybdenum disulfide with close-packed sulfur atoms.svg</a> · Jozef Sivek · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-18"><a href="https://commons.wikimedia.org/wiki/File:GaSstructure.jpg">GaSstructure.jpg</a> · Materialscientist at English Wikipedia · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
  </ol>
</details>

---

<center>第七讲 结束</center>
