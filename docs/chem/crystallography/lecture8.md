# Lecture 8: 体心立方排列与 CsCl 型结构

在立方体的顶点和体心各放一个原子，得到的一定是体心立方点阵吗？把顶点和体心分别放上 Fe 和 Fe，再换成 Cl 和 Cs，试着沿体对角线平移半个周期。两种结构的差别就在这一步。

## 8.1 CsCl 型结构

### 8.1.1 基本结构

$$
\ce{CsCl}: \quad 3 \cdot 2PTOT
$$

结构信息：

- 晶系/点群：立方晶系，$O_h$；
- 点阵形式：$cP$（注意是简单立方，不是带心！）；
- 空间群：$Pm\overline{3}m$；
- 堆积记号：$3\cdot2PTOT$。在这种描述中，$P$ 与 $O$ 属于同一种离子，两组 $T$ 属于另一种离子。

!!! Tip "[**氯化铯 CsCl**](https://next-gen.materialsproject.org/materials/mp-22865)"
    <div class="crystal-models">
      <figure><a href="figures/CsCl-1.webp"><img src="figures/CsCl-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化铯 CsCl · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/CsCl-2.webp"><img src="figures/CsCl-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化铯 CsCl · Cs 位于 Cl 构成的立方体中心"></a><figcaption>Cs 位于 Cl 构成的立方体中心</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Pm-3m**（No. 221）<br>
    晶胞参数（CIF）：a = b = c = 4.209 Å

    [Materials Project · mp-22865](https://next-gen.materialsproject.org/materials/mp-22865) · [CIF 下载](cifs/CsCl.cif)

!!! warning "CsCl 不是体心立方点阵"
    $\ce{CsCl}$ 常被误认为 $cI$。实际上两种离子不同，$\ce{Cs}$ 和 $\ce{Cl}$ 各自形成一套简单立方点阵（$cP$），空间群是 $Pm\overline{3}m$。真正体心立方点阵（$cI$）的典型例子是金属钨（Lecture 5）。

!!! note "为什么叫 PTOT？"
    沿 $[111]$ 观察，把 Cl 放在立方体顶点，Cs 放在体心。相邻的两层 Cl 之间总有一层 Cs。依次标为 $P(\mathrm{Cl})$、$T(\mathrm{Cs})$、$O(\mathrm{Cl})$、$T(\mathrm{Cs})$，就得到交替的层序。这里的字母指参考层位，实际的 Cs 和 Cl 都是八配位。

### 8.1.2 CsCl 的变式

下面比较几种改变离子取向、占位或结构单元的情形。先看一个同样涉及体心立方排列的离子导体。

**1）高温 $\alpha$-AgI 的离子导电。** 碘离子构成体心立方骨架，银离子分布在多个间隙位之间，可以快速迁移。这里的体心立方排列指碘离子骨架。

**2）$\ce{CN^-}$ 畸变：$\ce{CsCN}$、$\ce{NH4CN}$。** $\ce{CN^-}$ 是哑铃形，低温下旋转受阻，$\ce{CsCN}$ 畸变为**三方**晶系；$\ce{NH4CN}$ 则存在两种取向的 $\ce{CN}$。

**3）氢键畸变：$\ce{NH4Cl}$。** 低温时静电作用占主导，采取 $\ce{CsCl}$ 结构；高温时热运动破坏有序，变成 $\ce{NaCl}$ 结构。$\ce{NH4HF2}$ 也是氢键畸变的同类。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/cscl-variants1-1.png"><img src="figures/sources/cscl-variants1-1.png" alt="NH₄Cl 晶胞中 NH₄⁺ 的一种取向" width="549" height="549" loading="lazy" decoding="async"></a>
    <figcaption>NH₄Cl 晶胞中 NH₄⁺ 的一种取向 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
</div>

**4）$\ce{Cr2Al}$：多层堆积。** 把 $\ce{CsCl}$ 的“单层”叠加成多层结构。

**5）原子替换：**

- $\ce{XeF2}$ 与 $\ce{Hg2Cl2}$：替换后畸变为**体心四方**（哑铃形分子平行排列）；
- $\ce{Pd4Se}$：把某个位置替换为**四面体**（$\ce{Pd4}$ 簇）；
- $\ce{CaB6}$：把 $\ce{B}$ 连成**八面体原子簇**再按 $\ce{CsCl}$ 排列。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/cscl-variants2-1.png"><img src="figures/sources/cscl-variants2-1.png" alt="固态 XeF₂ 的分子排列" width="1463" height="1000" loading="lazy" decoding="async"></a>
    <figcaption>固态 XeF₂ 的分子排列 <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/cscl-variants2-2.png"><img src="figures/sources/cscl-variants2-2.png" alt="CaB₆ 中的 B₆ 八面体" width="692" height="617" loading="lazy" decoding="async"></a>
    <figcaption>CaB₆ 中的 B₆ 八面体 <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
</div>

**6）八倍晶胞的原子替换：** $\ce{BiF3}$ 和 $\ce{K3C60}$ 都在八倍大小的 $\ce{CsCl}$ 晶胞里做文章——$\ce{C60^{3-}}$ 球取代了氯的位置，钾填在空隙里。十二水合硫酸铝钾（明矾）$\ce{K(H2O)6Al(H2O)6(SO4)2}$ 也是这类“八倍晶胞”的经典。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/cscl-variants3-1.png"><img src="figures/sources/cscl-variants3-1.png" alt="钾明矾的空间填充模型" width="1342" height="1040" loading="lazy" decoding="async"></a>
    <figcaption>钾明矾的空间填充模型 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

**7）$\ce{TlSe}$：$\ce{Tl(I)(Tl(III)Se2)^-}$。** 由 $\ce{TlSe2^-}$ 长链和 $\ce{Tl^+}$ 组成，整体是**畸变的 $\ce{CsCl}$**——“一根链 + 一个阳离子”也可以搭出氯化铯。

**8）部分填充：$\ce{K2PtCl4}$：$3 \cdot 2P_{1/2}TO_{1/2}T$。** 空隙只填一半，$\ce{CsCl}$ 骨架“镂空”后由 $\ce{PtCl4^{2-}}$ 平面四方单元填充。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/cscl-variants4-1.png"><img src="figures/sources/cscl-variants4-1.png" alt="TlSe 的晶胞投影" width="693" height="636" loading="lazy" decoding="async"></a>
    <figcaption>TlSe 的晶胞投影 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/cscl-variants4-2.png"><img src="figures/sources/cscl-variants4-2.png" alt="K₂PtCl₄ 中的平面四边形配离子" width="1100" height="1099" loading="lazy" decoding="async"></a>
    <figcaption>K₂PtCl₄ 中的平面四边形配离子 <a class="plate-credit" href="#plate-6" aria-label="配图来源 6">[6]</a></figcaption>
  </figure>
</div>

## 8.2 六方堆积与历史上的 ReB₃ 模型

将 $PTOT$ 层序移到六方密堆积中，会遇到第 7 讲讨论过的共面四面体问题。若结构模型预言两个原子距离异常短，应先检查占位率，再看衍射数据能否区分候选模型。

!!! note "ReB₃ 的历史结构模型"
    [查看 AFLOW 多视角结构图](https://aflow.org/p/A3B_hP8_194_af_c-001/composite.png) · [结构参数与文献](https://aflow.org/p/A3B_hP8_194_af_c-001/)

    AFLOW 收录了早期归为 ReB₃ 的模型，同时注明后续中子衍射研究将该结构重新归为 ReB₂。阅读上文时，请区分历史模型与后来的结构归属。

!!! abstract "本讲总结"
    | 堆积记号 | 结构 | 关键点 |
    | :--: | :--: | :-- |
    | $3 \cdot 2PTOT$ | $\ce{CsCl}$（$cP$） | 两套简单立方子晶格，$Pm\overline{3}m$ |
    | $3 \cdot 2P_{1/2}TO_{1/2}T$ | $\ce{K2PtCl4}$ | 部分填充 |

    判断点阵时，平移必须让每一种原子都回到同类原子的位置。判断配位时，则要回到实际距离，数清最近邻。

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://commons.wikimedia.org/wiki/File:NH4Cl.png">NH4Cl.png</a> · GarciaGerry · Public domain</li>
    <li id="plate-2"><a href="https://commons.wikimedia.org/wiki/File:Xenon-difluoride-xtal-3D-vdW.png">Xenon-difluoride-xtal-3D-vdW.png</a> · CCoil ( talk ) · <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a></li>
    <li id="plate-3"><a href="https://commons.wikimedia.org/wiki/File:Kristallstruktur-Calciumhexaborid.png">Kristallstruktur-Calciumhexaborid.png</a> · Orci · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-4"><a href="https://commons.wikimedia.org/wiki/File:Potassium-alum-3D-vdW.png">Potassium-alum-3D-vdW.png</a> · Public domain</li>
    <li id="plate-5"><a href="https://www.atomic-scale-physics.de/lattice/struk/b37.html">The SeTl (B37) Structure</a> · Naval Research Laboratory · Crystal Lattice Structures · <a href="https://www.atomic-scale-physics.de/lattice/faq.html">Public domain</a></li>
    <li id="plate-6"><a href="https://commons.wikimedia.org/wiki/File:Potassium-tetrachloroplatinate-xtal-1990-C-3D-balls.png">Potassium-tetrachloroplatinate-xtal-1990-C-3D-balls.png</a> · Ben Mills · Public domain</li>
  </ol>
</details>

---

<center>第八讲 结束</center>
