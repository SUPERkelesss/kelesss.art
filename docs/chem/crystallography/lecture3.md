# Lecture 3: 堆积、多面体与晶体构造

怎样从几层等径球出发，搭出岩盐、闪锌矿和萤石三种结构？先排好一套原子，再看另一套原子占了哪些空隙。这个模型能帮助我们数原子、认配位，也能比较看起来很不一样的晶胞。

## 3.1 密堆积

### 3.1.1 堆积记号

!!! quote "Douglas 与 Ho 的 PTOT 记号"
    先选定堆积方向，再逐层读出占位情况。

    - $P$（Pack）：**密置层**；
    - $T$（tetrahedral）：**四面体空隙**；
    - $O$（Octahedral）：**八面体空隙**。

    记号 $a\cdot b$ 中，$a$ 通常表示母体层序的周期，乘积 $ab$ 给出所选重复单元中计入的总层数，包括被占据的空隙层。例如：

    - $\ce{NaCl}$：$3 \cdot 2PO$（$P(A)OP(B)OP(C)O$）
    - $\ce{ZnO}$（纤锌矿型）：$2 \cdot 2PT$（$P(A)TP(B)T$）
    - $\ce{CaF2}$：$3 \cdot 3PTT$
    - $\ce{TiO2}$：$2 \cdot 2PO_{1/2}$

以 $\ce{NaCl}$ 的 $3\cdot2PO$ 为例。氯离子按 $ABC$ 堆积，每相邻两层之间有一层钠离子，包括 $C$ 与下一个 $A$ 之间。因此一个周期有 **3 个 $P$ 层和 3 个 $O$ 层**，共 6 层。下标表示该层位点的占据比例，例如金红石中的 $O_{1/2}$。

![相邻密置层之间的两组四面体位和一组八面体位，以及三种晶体的占位对照](figures/ptot.svg)

从下往上读图，把相邻两个密置层的高度分别记为 $z=0$ 和 $z=1$。在理想等径球模型中，两组四面体位分别在 $1/4$ 和 $3/4$ 高度，八面体位恰好在中间。带斜线的圆表示已占据的位点，小空圈表示空位。

横向比较三列，NaCl 只填中间的八面体位，闪锌矿 ZnS 只填一组四面体位，萤石 $\ce{CaF2}$ 则把两组四面体位都填满了。读层序时，最上面的 $P$ 已经是下一段的起点，无须重复计数。

*层位示意据 Douglas 与 Ho 第 3 章重绘。*

!!! note "这套记号能干什么？"
    这套记号便于比较堆积和占位。若只知道一层填了一半，还要追问填的是哪些位点。不同的有序排列可能给出不同的晶体结构。

### 3.1.2 两种基本密堆积

等径球在三维空间的密堆积有两种基本方式：

- **立方密堆积**（ccp，cubic close packing）：层序 $ABCABC\cdots$，堆积周期为 3 层；
- **六方密堆积**（hcp，hexagonal close packing）：层序 $ABAB\cdots$，堆积周期为 2 层。

!!! note "沿哪个方向看 ABC？"
    在面心立方晶胞中，沿 $[111]$ 观察，垂直于视线的密置层依次为 $A,B,C$。换用菱方原胞描述同一点阵，不会改变它的立方对称性。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/close-packing-1.png"><img src="figures/sources/close-packing-1.png" alt="第三层的两种位置决定 ABC 与 ABA 层序" width="1102" height="598" loading="lazy" decoding="async"></a>
    <figcaption>第三层的两种位置决定 ABC 与 ABA 层序 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
</div>

把视线集中在连续三层上，就能判断中间层的局部环境。

!!! abstract "h/c 判据"
    **比较中间层两侧的邻层**。在 $ABA$ 中，上下两层都在 $A$ 位，中间的 $B$ 记为 $h$。在 $ABC$ 中，上下两层错开，中间的 $B$ 记为 $c$。判断周期首尾时要把相邻周期接上。

还有许多更长的层序。下表中每一串字母都要周期重复。

| 周期层数 | 层序 | 对称性 | 实例 |
| :------: | :--: | :----: | :--: |
| 2 | $AB$ | 六方（$h$） | hcp 金属（$\ce{Mg}$、$\ce{Zn}$ 等） |
| 3 | $ABC$ | 立方（$c$） | ccp 金属（$\ce{Cu}$、$\ce{Al}$ 等） |
| 4 | $ABAC$ | 六方（双六方密堆积） | $\ce{La}$ |
| 6 | $ABCACB$ | 六方 | 六方相 $\ce{BaTiO3}$ |
| 9 | $ABACACBCB$ | 三方（菱方） | $\ce{Sm}$ |

!!! example "试着给 ABAC 标上 h 和 c"
    把前一周期的末层和后一周期的首层补上，得到 $C|ABAC|A$。依次检查四个中心层，两侧分别是 $CB$、$AA$、$BC$、$AA$，所以一个周期写成 $chch$。

!!! question "为什么会有多层堆积？"
    单从堆积本身来看，$AB$ 和 $ABC$ 已经达到了最密（堆积系数都是 $74\%$）。选择更长的周期往往是为了**匹配原子之间的化学作用**（如 $d$ 轨道方向性、异种原子混排），或者满足特定的对称性要求——例如六方相 $\ce{BaTiO3}$ 需要 6 层堆积才能容纳它的离子排布。这一点我们在 Lecture 6 的钙钛矿家族里还会再见到。

### 3.1.3 空隙与配位

密堆积中原子之间留有空隙，空隙有两种：

- **四面体空隙（$T$）**：由上下两层共 4 个原子围成的空隙，配位数为 4；
- **八面体空隙（$O$）**：由上下两层共 6 个原子围成的空隙，配位数为 6。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/interstitial-sites-1.svg"><img src="figures/sources/interstitial-sites-1.svg" alt="面心立方晶胞内的四面体与八面体空隙" width="120" height="125" loading="lazy" decoding="async"></a>
    <figcaption>面心立方晶胞内的四面体与八面体空隙 <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/interstitial-sites-2.svg"><img src="figures/sources/interstitial-sites-2.svg" alt="相邻密置层之间的两类空隙" width="116" height="100" loading="lazy" decoding="async"></a>
    <figcaption>相邻密置层之间的两类空隙 <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
</div>

!!! abstract "每个堆积球对应 2 个 T 位和 1 个 O 位"
    取每层含 $N$ 个球的周期性区域。相邻两层之间有 $N$ 个尖端朝上的四面体空隙、$N$ 个尖端朝下的四面体空隙和 $N$ 个八面体空隙。按周期边界计数，层间区的数目恰好等于球层数。

这里有两个细节需要注意：

- **两种取向的 T**。四面体空隙有尖端朝上（$\uparrow$）和尖端朝下（$\downarrow$）两种取向。填充不同取向的 T，会得到不同的结构——例如同为 $PT$ 型的闪锌矿（ccp）与纤锌矿（hcp），差别就在于四面体的取向和连接方式。
- **看投影找空隙**。下层三个球围成一个三角形。若三角形中心正对上层一个球，这四个球围成 $T$ 位。若正对上层一个反向三角形的中心，两组三角形则围成 $O$ 位。

**半径比规则。** 空隙能容纳多大的阳离子？这由几何关系决定。设阴离子半径为 $r_-$，阳离子半径为 $r_+$，以“阳离子恰好与周围所有阴离子相切”（临界接触）为判据，可以得到各空隙的临界半径比：

| 空隙 | 配位数 | 临界半径比 $r_+/r_-$ |
| :--: | :----: | :------------------: |
| 四面体 | 4 | 0.225 |
| 八面体 | 6 | 0.414 |
| 立方体 | 8 | 0.732 |

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/radius-ratio-1.png"><img src="figures/sources/radius-ratio-1.png" alt="半径比与接触条件｜中图为临界接触" width="840" height="467" loading="lazy" decoding="async"></a>
    <figcaption>半径比与接触条件｜中图为临界接触 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

!!! example "八面体空隙临界半径比的推导"
    正八面体空隙中，6 个阴离子彼此相切（密堆积），八面体的边长即 $2r_-$。阳离子填入中心后与上下两个阴离子相切，于是八面体的体对角线：

    $$
    2(r_+ + r_-) = \sqrt 2 \cdot 2r_-
    $$

    解得 $r_+/r_- = \sqrt 2 - 1 \approx 0.414$。四面体空隙（$(\sqrt 6 - 2)/2 \approx 0.225$）与立方体空隙（$\sqrt 3 - 1 \approx 0.732$）的推导同理，读者可以自行验证。

!!! example "用半径比判断配位数"
    已知 $r(\ce{Ca^{2+}}) = 100\ \text{pm}$，$r(\ce{F^-}) = 133\ \text{pm}$，判断萤石 $\ce{CaF2}$ 中 $\ce{Ca^{2+}}$ 的配位数。

    ??? success "答案"
        $r_+/r_- = 100/133 \approx 0.75 > 0.732$，应取 8 配位（立方体空隙）。这与萤石的实际结构一致：$\ce{Ca^{2+}}$ 位于立方体空隙中（8 配位），$\ce{F^-}$ 4 配位，见 3.2.1 的 $PTT$ 型。

## 3.2 晶体结构的堆积描述

### 3.2.1 基本堆积类型

下面比较四种典型的占位方式。先认清哪种原子组成 $P$ 层。

| 类型 | 实例 | 空隙填充情况 |
| :--: | :--: | :--: |
| $PT$ | $\ce{ZnS}$（闪锌矿）、$\ce{ZnO}$（纤锌矿） | 四面体空隙填一半 |
| $PO$ | $\ce{NaCl}$ | 八面体空隙全部填满 |
| $PTT$ | $\ce{CaF2}$ | 钙作 ccp，氟填满两组四面体空隙 |
| $PTOT$ | $\ce{CsCl}$ | 用全部层位描述两套交错的简单立方子晶格，见第 8 讲 |

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/packing-types-1.png"><img src="figures/sources/packing-types-1.png" alt="从面心立方堆积出发，比较萤石、闪锌矿和岩盐的填隙方式" width="697" height="502" loading="lazy" decoding="async"></a>
    <figcaption>从面心立方堆积出发，比较萤石、闪锌矿和岩盐的填隙方式 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
  </figure>
</div>

!!! note "化学计量比从哪来？"
    回顾 3.1.3 的计数规律：每个密置层原子对应 2 个 $T$ 和 1 个 $O$ 空隙。所以：

    - 全填 $O$ → 阳:阴 = 1:1（$PO$，$\ce{NaCl}$）；
    - 全填 $T$ → 填隙粒子与堆积粒子之比为 2∶1。萤石中填隙的是氟，故 $\ce{Ca}:\ce{F}=1:2$。
    - 填一半 $T$ → 阳:阴 = 1:1（$PT$，$\ce{ZnS}$）。

    堆积记号里的比例不是凭空来的，而是空隙计数的必然结果。反过来，知道了化学式，也能大致猜出它采用了哪种堆积。

!!! example "堆积记号练习"
    写出以下结构的堆积记号：（1）金红石 $\ce{TiO2}$（氧作 hcp，钛填一半八面体空隙）；（2）$\ce{NaCl}$（氯作 ccp，钠填全部八面体空隙）。

    ??? success "答案"
        （1）$\ce{TiO2}$：$2\cdot2PO_{1/2}$，两个 $P$ 层和两个半占据的 $O$ 层。

        （2）$\ce{NaCl}$：$3\cdot2PO$，层序为 $P(A)OP(B)OP(C)O$，三个 $O$ 层全部占满。

### 3.2.2 部分填充的密置层

除了填充空隙，**密置层本身**也可以被“挖掉”一部分原子（部分填充），形成各种有趣的超结构：

- **填充 $1/3$ 或 $2/3$**：由六方密置层衍生。石墨的层内蜂窝结构就是典型的 $2/3$ 填充——把六方密置层中每 3 个位点留下 2 个，恰好得到石墨的蜂窝层。
- **填充 $1/4$ 与 $3/4$**：存在两种排布（六方/正交）。六方的 $3/4$ 填充会形成神秘的**六芒星结构**（即 Kagomé 晶格），出现在 Laves 相和 $\ce{LaNi5}$ 等结构中。
- **填充 $1/2$**：存在两种排布方式。
- **填充 $1/6$**：形成孤立六边形排布（$\ce{KOsF6}$）。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/partial-filling-1.svg"><img src="figures/sources/partial-filling-1.svg" alt="密置层中保留四分之三格点形成的 Kagomé 网" width="640" height="480" loading="lazy" decoding="async"></a>
    <figcaption>密置层中保留四分之三格点形成的 Kagomé 网 <a class="plate-credit" href="#plate-6" aria-label="配图来源 6">[6]</a></figcaption>
  </figure>
</div>

!!! note "从面积推算超胞边长"
    若二维超胞与原胞相似，且面积为原胞的 $N$ 倍，边长就是 $\sqrt N\,a$。这里数的是原胞数，存在空位时尤其要注意。

    | 原胞数 $N$ | 超晶胞边长 | 超晶胞类型 |
    | :--: | :--: | :--: |
    | 1 | $1a$ | $1 \times 1$ |
    | 3 | $\sqrt 3\, a$ | $\sqrt 3 \times \sqrt 3$ |
    | 4 | $2a$ | $2 \times 2$ |
    | 7 | $\sqrt 7\, a$ | $\sqrt 7 \times \sqrt 7$ |

    例如 $\sqrt3\times\sqrt3$ 超胞含 3 个母格位点。每个超胞若只保留 2 个原子，占据率就是 $2/3$。

## 3.3 鲍林规则

鲍林（Linus Pauling）在 1920 年代总结出了**离子晶体结构的五条规则**，用于判断一个离子晶体结构是否稳定、以及预测未知化合物的结构。虽然它们只是经验规则，但在结构化学中极其好用。

### 3.3.1 五条规则

1. **配位多面体规则**：围绕每个阳离子，阴离子构成一个配位多面体；阳-阴距离等于离子半径之和，配位数由半径比决定——这正是 3.1.3 的内容。
2. **电价规则**（静电价规则）：在稳定结构中，每个阴离子的电价（绝对值）**等于或近似等于**与其相连的各阳离子**静电键强度**之和。静电键强度定义为 $s = z_+/n$，其中 $z_+$ 是阳离子电价，$n$ 是阳离子配位数。
3. **多面体共顶点、共棱、共面规则**：配位多面体**共棱**特别是**共面**，会使阳离子之间的距离急剧缩短、静电排斥增大，从而降低结构稳定性。高电价、低配位的阳离子尤其忌讳共面和共棱。
4. **不同多面体连接规则**：含有高电价、低配位阳离子的多面体，倾向于**不共用边和面**（尽量只共顶点）。
5. **吝啬规则**（parsimony rule）：晶体中不同种类（化学环境）的组分数目**趋于最少**。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/pauling-rules-1.png"><img src="figures/sources/pauling-rules-1.png" alt="鲍林规则中的共顶点四面体" width="1811" height="1022" loading="lazy" decoding="async"></a>
    <figcaption>鲍林规则中的共顶点四面体 <a class="plate-credit" href="#plate-7" aria-label="配图来源 7">[7]</a></figcaption>
  </figure>
</div>

!!! example "电价规则的验证：金红石"
    金红石 $\ce{TiO2}$ 中 $\ce{Ti^{4+}}$ 为 6 配位，每个 $\ce{O^{2-}}$ 同时被 3 个 $\ce{Ti}$ 八面体共用。验证电价规则：

    $$
    s = \frac{4}{6} = \frac{2}{3}, \qquad \sum s = 3 \times \frac{2}{3} = 2
    $$

    总和与氧离子电荷的绝对值相符。这是一项局部合理性检查，不能单凭它断定整个结构稳定。

!!! note "桥氧的键强为什么不同？"
    焦磷酸根 $\ce{P2O7^{4-}}$ 由两个四面体共用一个氧组成。若把每条 $\ce{P-O}$ 键的强度都估成 $5/4$，桥氧就得到 $2\times5/4=2.5$，偏离预期的 2。问题出在等强近似。桥键与端键的键长和键强可以不同，不能据此否定这种离子的存在。

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://commons.wikimedia.org/wiki/File:Cubic_Closest_Packing_(CCP)_and_Hexagonal_Closet_Packing_(HCP).png">Cubic Closest Packing (CCP) and Hexagonal Closet Packing (HCP).png</a> · Yc794 · <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></li>
    <li id="plate-2"><a href="https://commons.wikimedia.org/wiki/File:Sites_interstitiels_cubique_a_faces_centrees.svg">Sites interstitiels cubique a faces centrees.svg</a> · Christophe Dang Ngoc Chan ( cdang ) · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
    <li id="plate-3"><a href="https://commons.wikimedia.org/wiki/File:Sites_interstitiels_empilement_compact.svg">Sites interstitiels empilement compact.svg</a> · Christophe Dang Ngoc Chan ( cdang ) · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></li>
    <li id="plate-4"><a href="https://commons.wikimedia.org/wiki/File:Criticalradiusratio.png">Criticalradiusratio.png</a> · Matthew Rollings · Public domain</li>
    <li id="plate-5"><a href="https://chem.libretexts.org/Courses/CSU_San_Bernardino/CHEM_4300%3A_Inorganic_Chemistry_%28Mink%29/09%3A_Ionic_and_Covalent_Solids_-_Structures/9.02%3A_Close-packing_and_Interstitial_Sites">Close-packing and Interstitial Sites</a> · LibreTexts · <a href="https://creativecommons.org/licenses/by-sa/">CC BY-SA</a></li>
    <li id="plate-6"><a href="https://commons.wikimedia.org/wiki/File:Kagome_lattice_blue.svg">Kagome lattice blue.svg</a> · N.Mori · Public domain</li>
    <li id="plate-7"><a href="https://commons.wikimedia.org/wiki/File:Pauling%27s_second_rule.png">Pauling&#x27;s second rule.png</a> · AshwinDahal41 · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
  </ol>
</details>

---

<center>第三讲 结束</center>
