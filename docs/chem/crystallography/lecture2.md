# Lecture 2: 晶体的表征：X 射线衍射

**怎样确定晶体中原子的位置？** X 射线会被电子散射。晶体中的电子密度具有三维周期性，来自不同晶胞的散射波会在某些方向上相互加强，在另一些方向上相互抵消。我们可以把晶体想象成一块三维衍射光栅。

可见光的波长有几百纳米，远大于典型的晶面间距。实验室常用的铜靶 $K_\alpha$ 射线波长约为 $0.154\ \mathrm{nm}$，与原子间距相当，可以用来探测原子尺度的周期结构。

## 2.1 Bragg 方程

### 2.1.0 预备知识：特征 X 射线

> 本节图源：<https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Solid_State_Chemistry>

实验室里如何获得波长已知的 X 射线？

光子的能量与波长满足 $E=hc/\lambda$。利用原子内层电子能级之间的跃迁，可以获得与靶材元素有关的特征谱线。

![Diagram illustrating an electrical circuit with an anode and target material, showing electron movement and vacuum environment.](lecture2.assets/Screen-Shot-2022-08-29-at-10.47.31-PM.png)

以铜靶为例。高速电子轰击靶材，在原子的 $K$ 层留下空位。$L$ 层电子填补空位时可发出 $K_\alpha$ 射线（约 8.04 keV，1.54 Å），$M$ 层电子填补时可发出 $K_\beta$ 射线（约 8.90 keV，1.39 Å）。

<img src="lecture2.assets/Screen-Shot-2022-08-29-at-10.50.56-PM.png" alt="Spectrum of neodymium with detailed energy transitions, wave numbers, and corresponding quantum states illustrated." style="zoom:50%;" />

!!! quote "更精细的理论"
    自旋–轨道耦合使 $2p$ 能级分裂，因而可分辨出 $K_{\alpha 1}$ 和 $K_{\alpha 2}$ 两条谱线。参见 [Physics Letters A 426 (2022), 127900](https://doi.org/10.1016/j.physleta.2021.127900)。

听起来很美好，但是往往有一个问题：$\ce{ Cu}$ 的 $K_\alpha$ 射线和 $K_\beta$ 射线往往会同时产生。此时我们会用到**镍滤光片**：因为 $\ce{ Ni}$ 的K电子吸收在 $\pu{ 1.488 \AA}$，正好卡在$K_\alpha$ 射线和 $K_\beta$ 射线中间。这样就能大幅滤掉波长较短的 $K_{\beta}$ 设备了。

### 2.1.1 衍射条件与 Bragg 方程

**Bragg 方程的推导。** 考虑一束波长为 $\lambda$ 的平行 X 射线，以**掠射角** $\theta$（与晶面的夹角，而非与法线的夹角）入射到一组间距为 $d$ 的平行晶面上：

<img src="lecture2.assets/image-20260813181604847.png" alt="image-20260813181604847" style="zoom:50%;" />

相邻两个晶面反射的 X 射线之间存在光程差。从几何关系可以看出，光程差恰好等于 $2d\sin\theta$：入射束在到达第二个晶面前多走的路程与反射后多走的路程之和，正是两条直角边，各长 $d\sin\theta$。

根据干涉原理，只有当这个光程差是波长的**整数倍**时，反射线才能相互叠加、相干加强（衍射），否则将相互抵消。现在我们只观察衍射强度最强的角度，也就是峰值处的 $\theta$，其满足 **Bragg 方程**：

$$
2d\sin\theta = n\lambda
$$

其中 $n$ 称为衍射级数，取正整数。它的具体意义我们之后会谈到。

!!! note "Bragg 的原式推导"
    Bragg 原式文章中使用了这样一张图，可能更符合原教旨主义上的衍射计算：

    ![image-20260814002208595](lecture2.assets/image-20260814002208595.png)

    同样计算光程差：

    $$
    \Delta = AB+BC-AC' = \frac{2d}{\sin\theta} - \frac{2d}{\sin\theta}\cdot \cos ^{2}\theta = 2d \sin\theta
    $$

    得到的结果相同。

!!! warning "关于测量角度"
    Bragg 反射的几何关系很像镜面反射，但衍射峰来自许多原子散射波的相干叠加。图中的 $\theta$ 是入射束与晶面的夹角。

    ![image-20260813182147951](lecture2.assets/image-20260813182147951.png)

    单个原子会向多个方向散射 X 射线。许多原子的散射波只在特定方向相长干涉。下图中，探测器转到相应角度时，就能记录到衍射峰。

    <img src="lecture2.assets/image-20260813182416730.png" alt="image-20260813182416730" style="zoom: 67%;" />

    入射束与衍射束的夹角是 **$2\theta$**，这也是粉末衍射图常用的横坐标。粉末含有大量取向各异的微晶，同一组晶面在部分微晶中恰好满足衍射条件。

    单晶衍射可以记录下图这样的二维斑点。斑点的位置反映晶胞参数和取向，强度则与晶胞内的原子排列有关。矢量形式的衍射条件见[固体物理笔记](../../maphy/thermo-phys/Solid-State-Physics.md)中的 Laue 方程。

    ![img](lecture2.assets/250px-X-ray-diffraction-pattern-3clpro.jpgutm-source=en.wikipedia.jpeg)

!!! note "关于峰宽"
    在理想情况下，一个无限大的完美晶体给出的衍射峰应当是一条无限窄的“线”。但实际测量中衍射峰总有一定的宽度，一个重要来源就是**晶粒（crystallite）尺寸不够大**：衍射的相干加强需要足够多的晶面参与干涉，晶粒越小，参与干涉的晶面数越少，不完全相消的部分就越多，峰也就越宽。你可以类比窄缝衍射：当峰的数量越多时，观察到的衍射条纹也越密集，这是由于有更多条光线参与衍射的结果。

	这给了我们一个有趣的机会——**峰的位置告诉我们晶面间距，峰的宽度告诉我们晶粒大小**。1918 年 Scherrer 把晶粒尺寸与峰宽定量地联系起来，得到 **Scherrer 公式**（谢乐公式）：

	$$
	D = \frac{K\lambda}{\beta \cos\theta}
	$$

	其中各量的含义是：

	- $D$：晶粒在垂直于该组衍射面方向上的**平均尺寸**（注意不是宏观颗粒的大小！）；
	- $K$：形状因子，与晶粒形状有关，球形微晶通常取 $K \approx 0.9$（有的书也写 $0.89$ 或 $0.94$）；
	- $\lambda$：X 射线波长；
	- $\beta$：衍射峰的**半高宽**（FWHM，即峰值一半高度处的宽度），必须换算成**弧度**代入；
	- $\theta$：Bragg 角（不是仪器上直接读的 $2\theta$！）。

	**Scherrer 公式的推导。** 考虑一列由 $N$ 个等间距晶面组成的“小晶体”，晶面间距 $d$，总厚度 $D = Nd$。相邻晶面散射波的相位差为

	$$
	\varphi = \frac{4\pi d\sin\theta}{\lambda}
	$$

	（光程差 $2d\sin\theta$ 对应的相位就是 $2\pi \times \dfrac{2d\sin\theta}{\lambda}$）。于是 $N$ 个晶面的散射振幅构成一个等比级数：

	$$
	A = f\sum_{j=0}^{N-1} e^{ij\varphi}
	  = f\, e^{i(N-1)\varphi/2}\frac{\sin(N\varphi/2)}{\sin(\varphi/2)}
	$$

	衍射强度 $I \propto |A|^2$。在 Bragg 角处 $\varphi_0 = 2\pi n$，各晶面的散射波相位相同，强度取极大；偏离 Bragg 条件一个 $\delta\varphi$ 后，当 $N\delta\varphi/2 = \pm\pi$ 时分子第一次取零，即

	$$
	\delta\varphi = \frac{2\pi}{N}
	$$

	这就是峰的“天然宽度”：**晶粒越小（$N$ 越小），峰越宽**，与我们的直觉一致。

	再把相位差换算成角度，由 $\delta\varphi = \dfrac{4\pi d\cos\theta}{\lambda}\,\delta\theta$ 得峰顶到第一个零点的半宽：

	$$
	\Delta\theta = \frac{\lambda}{2Nd\cos\theta} = \frac{\lambda}{2D\cos\theta}
	$$

	零到零的宽度在 $2\theta$ 尺度上约为 $2\lambda/(D\cos\theta)$。衍射峰近似为 $\mathrm{sinc}^2$ 线形，其半高宽约为零点间距的 $0.44$ 倍（令 $\mathrm{sinc}^2 x = 1/2$ 即得 $x \approx 1.39$），代入即得

	$$
	\beta \approx \frac{0.89\lambda}{D\cos\theta}
	\quad\Longrightarrow\quad
	D = \frac{0.89\lambda}{\beta\cos\theta}
	$$

!!! example "计算衍射角"
    已知一组晶面间距 $d = 200\ \text{pm}$，X 射线波长 $\lambda = 150\ \text{pm}$，求该组晶面的（1）一级衍射角；（2）二级衍射角。

    ??? success "答案"
        由 $2d\sin\theta = n\lambda$：

        (1) $n=1$：$\sin\theta = \dfrac{\lambda}{2d} = \dfrac{150}{400} = 0.375$，解得 $\theta \approx 22.0^\circ$；

        (2) $n=2$：$\sin\theta = \dfrac{2\lambda}{2d} = \dfrac{300}{400} = 0.75$，解得 $\theta \approx 48.6^\circ$。

**指标化的约定。** 为了明确说明“晶面间距指的是哪一个晶面的间距”，我们会用到**衍射指标**来规定晶面的方向，记作 $hkl$ （注意没有括号！）。

这会带来一个问题：光程差只要是相差整数个 $\lambda$ 就能发生衍射，但是只规定方向无法确定到底相差多少个。为了解决这个问题，我们引入**衍射级数** $n$ 。也就是对于同一个晶面，随着 $n$ 不同，会产生不同的衍射角峰值。

<img src="lecture2.assets/Screen-Shot-2022-08-29-at-11.38.38-PM.png" alt="Diagram illustrating x-ray diffraction, showing Kα radiation, a specimen in powder form, and resulting diffraction cones and x-rays." style="zoom:50%;" />

将 $(hkl)$ 的 $n$ 级衍射写成 $(nh,nk,nl)$ 的一级衍射，等效间距为 $d_{hkl}/n$。例如 $(001)$ 的二级衍射记为 $(002)$。这只是在改写衍射条件，无须假设每个几何平面上都有原子。

---

### 2.1.2 晶面间距公式

要应用 Bragg 方程，首先要知道各组晶面的间距 $d$ 与晶胞参数的关系。对于正交晶系，晶面间距公式为：

$$
\frac{1}{d^2} = \frac{h^2}{a^2} + \frac{k^2}{b^2} + \frac{l^2}{c^2}
$$

!!! note "推导思路"
    在正交单位基下，令 $\vec n=(h/a,k/b,l/c)$，则 $|\vec n|=1/d_{hkl}$。取模平方就得到上式，推导见[第 10 讲](lecture10.md)。

作为特例，立方晶系（$a = b = c$）退化为：

$$
\frac{1}{d^2} = \frac{h^2 + k^2 + l^2}{a^2}
$$

而六方晶系要计入 $120^\circ$ 的夹角，公式为：

$$
\frac{1}{d^2} = \frac{4}{3}\frac{h^2 + hk + k^2}{a^2} + \frac{l^2}{c^2}
$$

!!! question "如何快速记住这几个公式？"
    正交晶系的三项可独立相加。六方晶系的两个基面倒格矢夹角为 $60^\circ$，因此有正的交叉项 $hk$。系数 $4/3$ 来自倒格矢长度的平方。

---

### 2.1.3 NaCl 单晶的 Bragg 衍射

以 $\ce{NaCl}$ 的常规立方晶胞为例，取 $a=564\ \mathrm{pm}$。比较沿 $(100)$、$(110)$、$(111)$ 三组晶面法向测得的衍射峰。

![NaCl_Bragg_first4_100_110_111](lecture2.assets/NaCl-Bragg-first4-100-110-111.png)

为什么有些预期的峰没有出现？先把三组晶面的间距代入 Bragg 方程。

$$
\begin{aligned}
(100): &\quad 2a\sin\theta_1 = n_1\lambda \\
(110): &\quad 2\cdot\frac{a}{\sqrt 2}\sin\theta_2 = n_2\lambda \\
(111): &\quad 2\cdot\frac{a}{\sqrt 3}\sin\theta_3 = n_3\lambda
\end{aligned}
$$

其中用到了立方晶系的晶面间距：$d_{100} = a$，$d_{110} = a/\sqrt 2$，$d_{111} = a/\sqrt 3$。把测得的掠射角代入联立求解，得到 $n_1 = n_2 = 2$、$n_3 = 1$：

- $(100)$、$(110)$ 的衍射从**二级**开始出现，一级衍射消失了；
- $(111)$ 的一级衍射则正常出现。

由此，我们就可以用晶胞参数反推出所用的 X 射线的波长。读者不妨尝试一下问题：

!!! example "用 NaCl 测定 X 射线波长"
    已知 $\ce{NaCl}$ 晶胞参数 $a = 564\ \text{pm}$，测得 $(200)$ 衍射的 $2\theta = 31.8^\circ$。求所用 X 射线的波长。

    ??? success "答案"
        $d_{200}=a/2=282\ \mathrm{pm}$，按一级衍射处理（$n=1$）：

        $$
        \lambda = 2d_{200}\sin\theta = 2 \times 282\ \text{pm} \times \sin 15.9^\circ \approx 154\ \text{pm}
        $$

        结果与铜靶的 $\mathrm{Cu}\ K_{\alpha 1}$ 波长（约 $154.06\ \mathrm{pm}$）相符。

---

## 2.2 结构因子与系统消光

### 2.2.1 散射因子与结构因子

**为什么有的衍射强、有的衍射弱、有的直接消失？** 一个晶胞里往往不止一个原子，每个原子散射 X 射线的能力不一样，散射波之间的相位差也不一样。把所有原子的贡献按相位叠加，就能判断某个衍射是否出现、强度如何。为此定义两个量：

- **散射因子**（atomic scattering factor）$f$：表征单个原子散射 X 射线的振幅能力。粗略地说，$f$ 正比于原子的电子数——所以重原子散射强、轻原子散射弱；更精细地说，由于电子云在空间上有一定的延展，$f$ 还会随散射角增大而减小。
- **结构因子**（structure factor）$F$：把晶胞内所有原子的散射波按相位相加：

$$
F(hkl) = \sum_j f_j \exp\left[2\pi i (hx_j + ky_j + lz_j)\right]
$$

其中 $(x_j, y_j, z_j)$ 是第 $j$ 个原子的**分数坐标**，$f_j$ 是其散射因子。结构因子决定了衍射是否出现：**$F = 0$ 时该衍射消失**。

在运动学近似下，扣除几何等因素后，衍射强度与结构因子的模平方成正比：

$$
I \propto |F(hkl)|^2
$$

!!! note "Friedel 定律比较哪两个反射？"
    忽略反常散射时，各原子散射因子可视为实数。把三个指数同时变号，结构因子变为原来的复共轭，因而 $I(h,k,l)=I(-h,-k,-l)$。即使晶体没有反演中心，这一关系也成立。反常散射显著时，两者的强度可能不同。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/structure-factor-1.jpg"><img src="figures/sources/structure-factor-1.jpg" alt="岩盐型晶体 111 与 222 反射的散射振幅叠加" width="692" height="1119" loading="lazy" decoding="async"></a>
    <figcaption>岩盐型晶体 111 与 222 反射的散射振幅叠加 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
  <figure>
    <a href="figures/sources/structure-factor-2.svg"><img src="figures/sources/structure-factor-2.svg" alt="反常散射下的 Friedel 对与结构因子矢量" width="693" height="693" loading="lazy" decoding="async"></a>
    <figcaption>反常散射下的 Friedel 对与结构因子矢量 <a class="plate-credit" href="#plate-2" aria-label="配图来源 2">[2]</a></figcaption>
  </figure>
</div>

!!! note "用奇偶性判断相位"
    常见的 $I$、$F$、$C$ 心平移分量只有 $0$ 和 $1/2$，相位因子可直接化成 $+1$ 或 $-1$。

### 2.2.2 系统消光

**基本认知。** 对于一个体心立方点阵来说，$(100)$ 面中间插入了一层原子（体心原子正好落在 $(200)$ 的位置上），相当于光栅间距减半，导致其实际衍射峰从 $(200)$ 开始出现。更一般地，某些点阵或对称元素会导致**一部分衍射峰整体消失**，这就是**系统消光**（systematic absences）。

我们利用结构因子推导带心点阵的消光规则。

!!! example "推导体心点阵的消光规则"
    体心点阵每个晶胞有两个点阵点，坐标 $(0,0,0)$ 和 $(\frac12,\frac12,\frac12)$。设每个点阵点贡献一个散射因子 $f$，则：

    $$
    F = f\left[1 + \exp(\pi i (h + k + l))\right]
    $$

    - $h + k + l$ 为偶数：$e^{\pi i \cdot 偶} = 1$，$F = 2f \neq 0$，衍射保留；
    - $h + k + l$ 为奇数：$e^{\pi i \cdot 奇} = -1$，$F = 0$，**消光**。

    这就是“体心点阵要求 $h + k + l$ 为偶数”的来源。面心点阵（四个点阵点）与底心点阵（两个点阵点）同理，读者可自行验证下表。

各种带心点阵的消光规则汇总如下：

| 点阵 | 保留条件 | 消光条件 |
| :--: | :------: | :------: |
| $P$ | 全部保留 | 无 |
| $C$（底心） | $\dfrac{h+k}{2}$ 为整数，即 $h + k$ 为偶数 | $h + k$ 为奇数 |
| $I$（体心） | $\dfrac{h+k+l}{2}$ 为整数，即 $h + k + l$ 为偶数 | $h + k + l$ 为奇数 |
| $F$（面心） | $h, k, l$ 同奇同偶（$\frac{h+k}{2},\ \frac{h+l}{2},\ \frac{k+l}{2}$ 均为整数） | $h, k, l$ 奇偶混杂 |

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/systematic-absence-1.jpg"><img src="figures/sources/systematic-absence-1.jpg" alt="面心立方点阵与金刚石的反射序列对比" width="692" height="915" loading="lazy" decoding="async"></a>
    <figcaption>面心立方点阵与金刚石的反射序列对比 <a class="plate-credit" href="#plate-3" aria-label="配图来源 3">[3]</a></figcaption>
  </figure>
</div>

回到 2.1.3 的 $\ce{NaCl}$：面心点阵要求 $h,k,l$ 同奇同偶，$(100)$、$(110)$ 奇偶混杂被消光，所以一级衍射从 $(200)$、$(220)$、$(111)$ 开始——这与实验测得的 $n_1 = n_2 = 2$、$n_3 = 1$ 完全吻合。

**螺旋轴与滑移面的消光。** 若晶体中存在螺旋轴或滑移面，**沿该方向**的部分晶面衍射也会被消光。例如：

- 沿 $c$ 方向的 $2_1$ 螺旋轴：$(00l)$ 中 $l$ 为奇数时消光；
- 垂直于 $b$ 轴的 $c$ 滑移面：$(h0l)$ 中 $l$ 为奇数时消光。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/screw-glide-absence-1.png"><img src="figures/sources/screw-glide-absence-1.png" alt="单斜 ZrO₂ 中的 c 滑移面｜平移分量为 c/2" width="3116" height="2848" loading="lazy" decoding="async"></a>
    <figcaption>单斜 ZrO₂ 中的 c 滑移面｜平移分量为 c/2 <a class="plate-credit" href="#plate-4" aria-label="配图来源 4">[4]</a></figcaption>
  </figure>
</div>

这正是 1.3.4 里说的“区分螺旋轴与旋转轴的手段”：它们宏观上等价，但在衍射图上的消光规律截然不同。

!!! note "假消光"
    以 $\ce{CsCl}$ 型为例，两种原子分别位于 $(0,0,0)$ 和 $(1/2,1/2,1/2)$。当 $h+k+l$ 为奇数时，$F=f_\mathrm{Cs}-f_\mathrm{Cl}$。若换成散射能力接近的两种原子，差值很小，峰可能弱到难以分辨。体心点阵的奇数和反射则因平移对称性而严格消光。

    <div class="crystal-plates">
      <figure>
        <a href="figures/sources/false-absence-1.jpg"><img src="figures/sources/false-absence-1.jpg" alt="岩盐型晶体的衍射示意｜空心圆处的反射随两种离子散射因子的接近而减弱" width="692" height="682" loading="lazy" decoding="async"></a>
        <figcaption>岩盐型晶体的衍射示意｜空心圆处的反射随两种离子散射因子的接近而减弱 <a class="plate-credit" href="#plate-5" aria-label="配图来源 5">[5]</a></figcaption>
      </figure>
    </div>

### 2.2.3 衍射强度的影响因素

实际测得的衍射强度由多个因素共同决定，最主要的三个有：

1. **结构因子模平方** $|F|^2$：先将各原子的复振幅相加，再取模平方。
2. **倍数因子**（multiplicity factor）：该晶面族 $\{hkl\}$ 中**等效晶面的数目**。等效晶面越多，衍射越强——例如立方晶系的 $\{100\}$ 有 6 个等效晶面，衍射强度就会放大 6 倍；
3. **偏振因子**：对未偏振的入射 X 射线，常用的偏振因子为 $(1+\cos^2 2\theta)/2$，在 $2\theta=90^\circ$ 时最小。

!!! note "完整的衍射强度公式"
    实际上还有洛伦兹因子、吸收因子、温度因子等修正，粉末衍射法还要计入样品中晶粒取向的统计分布。这些超出了本课程的范围，我们只需知道：**只要结构因子 $F$ 为零，其他任何因素都救不了这个衍射峰**——这就是系统消光如此可靠的原因。

---

## 2.3 X 射线衍射分析

### 2.3.1 立方晶系的指标化

现在我们来处理实际问题。先从对称性最高的立方晶系说起，拿到一张粉末衍射图，我们的目标是回答三个问题：这是什么**点阵**？晶胞参数多大？原子的位置在哪？

第一步是**指标化**（indexing）——从一系列 $2\theta$ 值反推出每个峰对应的衍射指数 $(hkl)$。

对于立方晶系，把 Bragg 方程与晶面间距公式合并：

$$
\sin^2\theta = \frac{\lambda^2}{4a^2}(h^2 + k^2 + l^2)
$$

于是各个衍射峰的 $\sin^2\theta$ 之比，就是 $(h^2+k^2+l^2)$ 之比。而三个平方数之和只能取特定的值：$1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16, \dots$（注意 $7$ 和 $15$ 取不到，因为 $7 = 1+1+5$ 不存在、$15$ 无法表示为三平方和）。

<img src="lecture2.assets/image-20260814005000378.png" alt="image-20260814005000378" style="zoom:50%;" />

按 $\sin^2\theta$ 从小到大排列各峰，比较它们的比值与下表各行的整数比。若有弱峰漏检或额外消光，应保留多种候选点阵，再用更多衍射峰核对。

| 点阵 | 允许的整数序列（$h^2+k^2+l^2$ 的前几项） | 特征 |
| :--: | :--: | :--: |
| $P$ | $1, 2, 3, 4, 5, 6, 8, \dots$ | **不规律**的条状（中间缺 $7$、$15$） |
| $I$ | $2, 4, 6, 8, 10, \dots$ | $h+k+l$ 为偶数 |
| $F$ | $3, 4, 8, 11, 12, 16, \dots$ | $h,k,l$ 同奇或同偶 |
| 金刚石 | $3, 8, 11, 16, 19, \dots$ | 同种原子的基元还会引起相消 |

!!! note "金刚石的序列为什么这样？"
    将理想金刚石看作面心点阵加上 $(0,0,0)$ 与 $(1/4,1/4,1/4)$ 两个相同的球形原子。基元因子为 $f[1+\exp(\pi i(h+k+l)/2)]$。对全偶反射，若 $h+k+l\equiv2\pmod4$，两项相消，例如 $(200)$ 和 $(222)$。闪锌矿的两个原子不同，相应的差值通常不为零。

**求晶胞参数。** 对已指标化的峰分别计算 $a=\lambda\sqrt{h^2+k^2+l^2}/(2\sin\theta)$。相同角度误差对高角峰的相对影响较小，实际分析宜综合多个峰并校正系统误差。

### 2.3.2 四方晶系的指标化

四方晶系多了一个晶胞参数 $c$，指标化要麻烦得多。关键突破口是：**当 $l = 0$ 时，$(hk0)$ 类衍射的公式仍然是“整数”的样子**：

$$
\sin^2\theta = \frac{\lambda^2}{4a^2}(h^2 + k^2) \qquad (l = 0)
$$

所以先从数据里挑出 $l = 0$ 的峰（它们保持着 $h^2+k^2$ 整数序列的特征），据此求出 $a$。求得 $a$ 之后，把 Bragg 方程移项：

$$
\frac{l^2}{c^2} = \frac{4\sin^2\theta}{\lambda^2} - \frac{h^2 + k^2}{a^2}
$$

对每个峰尝试 $l = 1, 2, 3, \dots$，使得 $l^2/c^2$ 保持恒定的那组 $(hkl)$ 就是正确的指标，进而解出 $c$。

---

### 2.3.3 低对称晶系

对于正交、单斜等低对称晶系，一般难以直接指标化。不过我们可以利用一个直观的现象做初步判断：**线的分裂**（line splitting）。

对称性降低时，原先等价的晶面可能分属不同晶面族。例如立方晶胞沿 $c$ 轴伸长成四方晶胞后，$(200)$ 和 $(020)$ 仍等价，$(002)$ 的间距却变大了。只要分辨率足够，原来的一条峰就会分裂成两条，$(002)$ 在低角侧。

<img src="lecture2.assets/image-20260814005308848.png" alt="image-20260814005308848" style="zoom:50%;" />

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12874239/#fig5">Graphical Fourier-coefficient analysis as a paper-based method for teaching structure factors · Fig. 5</a> · Thomas E. Weirich · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY</a></li>
    <li id="plate-2"><a href="https://commons.wikimedia.org/wiki/File:Anomalous_Friedel_pairs.svg">Anomalous Friedel pairs.svg</a> · XanaG · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
    <li id="plate-3"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12874239/#fig9">Graphical Fourier-coefficient analysis as a paper-based method for teaching structure factors · Fig. 9</a> · Thomas E. Weirich · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY</a></li>
    <li id="plate-4"><a href="https://commons.wikimedia.org/wiki/File:C-glide_plane_in_monoclinic_zirconium_dioxide.png">C-glide plane in monoclinic zirconium dioxide.png</a> · Hpark23 · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.en">CC0</a></li>
    <li id="plate-5"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12874239/#fig6">Graphical Fourier-coefficient analysis as a paper-based method for teaching structure factors · Fig. 6</a> · Thomas E. Weirich · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY</a></li>
  </ol>
</details>

---

<center>第二讲 结束</center>
