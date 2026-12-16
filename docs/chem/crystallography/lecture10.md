# Lecture 10: 晶体中的数学推导

第 2 讲用晶面间距计算衍射角，第 1 讲则讨论了晶体外形。这一讲回到两个几何问题：给定晶胞参数和 Miller 指数，如何算出相邻平面的距离？沿不同方向切开同一晶体，每单位面积切断的键一样多吗？

## 10.1 晶面间距的计算

### 10.1.1 正交晶系

在三个晶轴彼此正交时，以沿轴的单位矢量为基底，晶面族中的平行面可写成 $hx/a+ky/b+lz/c=m$，其中 $m$ 取整数。令 $m=1$，非零指数对应的截距为

$$
\frac{a}{h},\ \frac{b}{k},\ \frac{c}{l}
$$

晶面 $(hkl)$ 的法向量方向可以用“截距倒数”构造：与三个轴相交于 $a/h,\ b/k,\ c/l$ 的平面，其法向量为

$$
\vec n = \frac{h}{a}\hat a + \frac{k}{b}\hat b + \frac{l}{c}\hat c
$$

对相邻两个平面，方程右端相差 1。沿单位法向移动距离 $d$，左端增加 $d|\vec n|$，所以 $d|\vec n|=1$。若某个指数为零，该平面就与对应的轴平行。

$$
\frac{1}{d} = |\vec n|
$$

对正交晶系，三个轴互相垂直，交叉项全部消失：

$$
\frac{1}{d^2} = \left|\frac{h}{a}\hat a + \frac{k}{b}\hat b + \frac{l}{c}\hat c\right|^2
= \frac{h^2}{a^2} + \frac{k^2}{b^2} + \frac{l^2}{c^2}
$$

这就是 Lecture 2 里直接给出的正交晶系公式。立方晶系（$a = b = c$）退化为：

$$
\frac{1}{d^2} = \frac{h^2 + k^2 + l^2}{a^2}
$$

!!! example "验证一下"
    用上面的公式验证 Lecture 2 用过的三组间距：$d_{100} = a$，$d_{110} = a/\sqrt 2$，$d_{111} = a/\sqrt 3$。

    ??? success "答案"
        对立方晶系：

        $$
        d_{100} = \frac{a}{\sqrt{1}} = a, \qquad
        d_{110} = \frac{a}{\sqrt{2}} = \frac{a}{\sqrt 2}, \qquad
        d_{111} = \frac{a}{\sqrt{3}} = \frac{a}{\sqrt 3}
        $$

        对同一波长，若两个一级反射都允许出现，间距较小的 $(110)$ 对应更大的 $2\theta$。在 $\ce{NaCl}$ 中这两个反射都因面心平移而消光，应比较 $(200)$ 和 $(220)$。

### 10.1.2 六方晶系

六方晶系中，$\mathbf a$ 和 $\mathbf b$ 的夹角为 $120^\circ$。要构造晶面法向，先找垂直于其余两轴的**倒格矢**。这里采用不含 $2\pi$ 的约定，即 $\mathbf a^*\cdot\mathbf a=1$、$\mathbf a^*\cdot\mathbf b=\mathbf a^*\cdot\mathbf c=0$，另外两轴同理。

![六方基面中的正格基矢与倒格基矢，夹角分别为一百二十度和六十度](figures/hex-dual.svg)

比较左图的正格基矢和右图的倒格基矢。先看方向，$\mathbf a^*$ 垂直于 $\mathbf b$，$\mathbf b^*$ 垂直于 $\mathbf a$，因此右图两箭头的夹角是 $60^\circ$。两图各自取了方便作图的比例尺，倒格矢的长度还要由点积条件求出。

取 $\mathbf a=(a,0,0)$、$\mathbf b=(-a/2,\sqrt3\,a/2,0)$、$\mathbf c=(0,0,c)$，由点积条件解得

$$
\mathbf a^*=\left(\frac1a,\frac{1}{\sqrt3\,a},0\right),\qquad
\mathbf b^*=\left(0,\frac{2}{\sqrt3\,a},0\right),\qquad
\mathbf c^*=\left(0,0,\frac1c\right).
$$

前两个倒格矢的长度都是 $2/(\sqrt3\,a)$，夹角为 $60^\circ$。因此

$$
\begin{aligned}
\frac{1}{d_{hkl}^2}
&=|h\mathbf a^*+k\mathbf b^*+l\mathbf c^*|^2\\
&=\frac{4}{3a^2}(h^2+2hk\cos60^\circ+k^2)+\frac{l^2}{c^2}\\
&=\frac{4(h^2+hk+k^2)}{3a^2}+\frac{l^2}{c^2}.
\end{aligned}
$$

!!! example "用两个反射检查交叉项的正负"
    代入 $(100)$ 和 $(110)$，得到 $d_{100}=\sqrt3\,a/2$、$d_{110}=a/2$。若错误地用了 $120^\circ$，就会得到两个间距相等的结果。

## 10.2 晶面能的估算

### 10.2.1 表面能与断键

沿面积为 $A$ 的截面解理晶体，会产生两个新表面。假定两面等价，忽略弛豫、重构和熵变，每切断一根最近邻键需要能量 $u$。若穿过截面的键共有 $N$ 根，单个表面的单位面积能量估计为

$$
\gamma\simeq\frac{Nu}{2A}.
$$

下面选用**单原子 fcc 晶体**。最近邻沿面对角线接触，所以 $a=2\sqrt2\,r$。先看下方岩盐模型，若只保留其中一种离子，就能认出 fcc 点阵。实际岩盐还要考虑两种离子之间的长程静电作用。

!!! Tip "[**氯化钠 NaCl**](https://next-gen.materialsproject.org/materials/mp-22862)"
    <div class="crystal-models">
      <figure><a href="figures/NaCl-1.webp"><img src="figures/NaCl-1.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化钠 NaCl · 球棍模型"></a><figcaption>球棍模型</figcaption></figure>
      <figure><a href="figures/NaCl-2.webp"><img src="figures/NaCl-2.webp" width="2310" height="1782" loading="lazy" decoding="async" alt="氯化钠 NaCl · NaCl₆ 配位八面体"></a><figcaption>NaCl₆ 配位八面体</figcaption></figure>
    </div>

    立方晶系 · 空间群 **Fm-3m**（No. 225）<br>
    晶胞参数（CIF）：a = b = c = 5.692 Å

    [Materials Project · mp-22862](https://next-gen.materialsproject.org/materials/mp-22862) · [CIF 下载](cifs/NaCl.cif)

### 10.2.2 $(100)$ 面

取面积 $a^2$ 的表面方格，四个角点和一个面心合计 $4\times1/4+1=2$ 个原子。每个原子的 12 个最近邻中，4 个在面内，4 个在上层，4 个在下层。只从切口一侧数向外的键，每个原子贡献 4 根。

$$
\gamma_{100}=\frac{2\times4u}{2a^2}=\frac{4u}{a^2}=\frac{u}{2r^2}.
$$

### 10.2.3 $(110)$ 面

取沿 $[1\overline{1}0]$ 和 $[001]$ 的矩形表面原胞，边长为 $a/\sqrt2$ 和 $a$，面积为 $a^2/\sqrt2$。每层每个原胞有一个原子。这次不能只数最外层。

- 最外层原子有 4 根键通向切口另一侧的第一层，另有 1 根沿 $[110]$ 跨过一层，共 5 根。
- 次表层原子也有 1 根沿 $[110]$ 的键跨过最外层，穿过切口。

$$
\gamma_{110}=\frac{(5+1)u}{2a^2/\sqrt2}
=\frac{3\sqrt2\,u}{a^2}=\frac{3u}{4\sqrt2\,r^2}.
$$

于是 $\gamma_{110}/\gamma_{100}=3\sqrt2/4\approx1.061$。这个模型中 $(110)$ 面的表面能比 $(100)$ 面高约 6%。只比较这两个面还不能确定平衡晶形，更不能据此直接预言岩盐的生长形貌。

下图用更简单的**简单立方点阵**示意各切面上的原子密度。上面的 fcc 计算还要计入面心原子及跨层断键。

<div class="crystal-plates">
  <figure>
    <a href="figures/sources/surface-energy-1.svg"><img src="figures/sources/surface-energy-1.svg" alt="简单立方点阵的 (100)、(110) 和 (210) 面｜比较表面原子密度" width="212" height="201" loading="lazy" decoding="async"></a>
    <figcaption>简单立方点阵的 (100)、(110) 和 (210) 面｜比较表面原子密度 <a class="plate-credit" href="#plate-1" aria-label="配图来源 1">[1]</a></figcaption>
  </figure>
</div>

!!! abstract "把数学还给晶体"
    整门课出现过的推导，现在可以串成一张清单：

    | 推导 | 出处 | 核心手法 |
    | :--: | :--: | :-- |
    | 晶体学限制定理 $2\cos(2\pi/n)\in\mathbb Z$ | Lecture 1 | 平移对称性与矢量相加 |
    | Bragg 方程 $2d\sin\theta = n\lambda$ | Lecture 2 | 光程差 = 整数倍波长 |
    | 晶面间距公式 | 本讲 10.1 | 法向量取模 |
    | Scherrer 公式 $D = K\lambda/(\beta\cos\theta)$ | Lecture 2 | 有限层数干涉函数 |
    | 半径比规则（0.225 / 0.414 / 0.732） | Lecture 3 | 临界接触几何 |
    | 晶面能估算 | 本讲 10.2 | 断键数 ÷ 新增表面积 |

    做完推导，先检查量纲，再代入熟悉的特例。例如晶面间距应有长度量纲，表面能应有能量除以面积的量纲。

<details class="crystal-credits">
  <summary>配图来源与授权</summary>
  <ol>
    <li id="plate-1"><a href="https://commons.wikimedia.org/wiki/File:Cristal_densite_surface.svg">Cristal densite surface.svg</a> · Cdang · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></li>
  </ol>
</details>

---

<center>第十讲 结束</center>
