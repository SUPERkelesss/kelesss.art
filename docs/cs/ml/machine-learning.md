# 机器学习 笔记

## 1. Intro

### Classification

- Supervised learning
- Unsupervised learning
- Rainforced learning

### Formation of supervised learning

given $x$, predict $y$ . We called $x$ as **instance**, $y$ as **lable**. We need to get a clasifier $f: x\to y$ ,and we have the **null assumption**:

$$
( x,f ) \to \mathcal{P}_{xy}
$$

1. collect training data $(x,y)^n$
2. train a classifier $\hat{f}$ based on $(x,y)^n$
3. predict on $x_{n+1}\to \hat{f}( n+1), \cdots $

we can evaluate the classifier by

$$
 \mathcal{P}( Y\neq \hat{f}( x ) )
$$

we can define the most accurate classifier **Bayes classifier**

$$
f^{*}( x ) = \mathop{ \mathrm{argmax}}_y \mathcal{ P}_{Y| X }( y|x )
$$

---

Consider 3 things:

1. Representations:

   - DeepNN

   - Linear function

   - Decision tree

2. Optimization

   given training data $(x_{i},y_{i})^n$ , define **training error**

   $$
   \mathcal{P}_S (y\neq  \hat{f}( x ) ) = \frac{1}{n}\sum_n I\qty[ y_{i}\neq \hat{f}( x_{i} ) ]
   $$

   where **training set** $S = ( x_{i},y_{i})^n$, **identifier function** $I[ \cdots ]$ means if the content is true, then return $1$; else are $0$.

3. Generalization

   **Generalization gap** define as the minus

   $$
   \mathcal{P}( Y\neq \hat{f}( x ) ) - \mathcal{P}_S( Y\neq \hat{f}( x ) )
   $$

   this is intend to prevent **overfitting**.

---

## 2. Prob Inequalities

### Basic

#### Markov Ineq

for $X>0$, the upper bound of tail probability, using 1st-order moment ($E( X)$)

$$
\mathcal{P}( X\geq k )\leq \frac{E( X )}{k}
$$

**Proof**: define $A:{ X>k}$, obviously

$$
X\geq k\cdot I_A \implies E( X ) \geq k\cdot E( I_A ) = kP( A )
$$

#### Chubyshev Ineq

the upper bound of head&tail probability, using 2rd-order moment ($\sigma$)

$$
\mathcal{P}( | x-\mu  |\geq  k ) \leq  \frac{\sigma^{2}}{k^{2}}
$$

easily prove from Markov ineq

$$
\mathcal{P}( | x-\mu  |\geq  k ) = \mathcal{P}( ( x-\mu  )^{2} \geq k ) \leq \frac{E( X^{2} )}{k^{2}}
$$


#### General case

if we have the r-order moment of a set of random varibles, we got

$$
\mathcal{P}( X\geq k ) = \mathcal{P}( X^t \geq k^t ) \leq \min_{t\in [ r ]} \frac{E( X^t )}{k^t}
$$

#### Chernoff Boundary

we have the moment geometry func

$$
\begin{align}
G( t ) &= 1+t\cdot E( X ) +  \frac{t^{2}}{2!}\cdot E( X^{2} ) + \cdots  \\
 & =E( e^{ tX } )
\end{align}
$$

we have the most accurate estimation

$$
\mathcal{P}( X>k ) \leq \inf_{ t >0 } \frac{E( e^{ tX } )}{e^{ tX }}
$$

---

### Several Important Principles

for independent & identically distribute

**Law of large numbers (LLN)**: when $n \to  \infty$
$$
\frac{1}{n}\sum X \to E( X )
$$
**Central Limit Theorem (CLT)**: when $n\to \infty$
$$
X \sim \mathcal{N}( \mu ,\sigma )
$$
**Question** Assume $X \sim  \mathcal{N}( 0,1)$, define distribution function
$$
\Phi ( x ) = \frac{1}{\sqrt{ 2\pi  }}\int_{-\infty}^xe^{ -\frac{t^{2}}{2} }\dd{t}
$$
then define a right-tail distribution function
$$
\bar{\Phi }( x ) = 1-\Phi ( x ) = \frac{1}{\sqrt{ 2\pi  }}\int^{\infty}_xe^{ -\frac{t^{2}}{2} }\dd{t}
$$
his func is not elementary. Find an elementary func $f$ s.t.
$$
\lim_{ x \to \infty } \frac{ f( x ) }{ \bar{\Phi }( x ) } = 1
$$
**Answer** Consider the action of $\bar{\Phi}( x)$ on $x\to \infty$. let $t=x+s$
$$
\bar{\Phi}( x ) = \frac{ e^{ -x^{2}/2 } }{ \sqrt{ 2\pi  } } \int_{0}^{\infty} e^{ -xs-s^{2}/2 } \dd{s} = \sum_{i = 1}^{\infty} \frac{ e^{ -x^{2}/2 } }{ \sqrt{ 2\pi  } } ( -\frac{1}{2})^n \frac{1}{n!} \int_{0}^{\infty} e^{ -xs }( s )^{2n} \dd{s}
$$
take the first term
$$
\bar{\Phi}( x )\sim \frac{ e^{ -x^{2}/2  } }{ \sqrt{ 2\pi  } } \int_{0}^{\infty} e^{ -xs } \dd{s} = \frac{ e^{ -x^{2}/2  } }{ \sqrt{ 2\pi  }\cdot x }
$$

---

### Concentration Ineq

#### Bernoulli case

Consider a Brounil distribution that satisfied
$$
X=0,1\qc E( X ) = p\qc 0\leq p\leq 1
$$
we can estimate the tail probability by Chubyshev Ineq
$$
P\qty( \abs{ \frac{1}{n}\sum_i X_i -  E( X ) } \geq  \varepsilon) \leq \frac{ p }{ \varepsilon^{2} }
$$
this is decrease by $\order{ 1/n^{2}}$，but as we know we can estimate this by exponent
$$
P\qty( \abs{ \frac{1}{n}\sum_i X_i-  E( X ) } \geq  \varepsilon) \leq e^{ -\order{ n } }
$$
now we consume this guess. Since any order of moment of Brounil distribution is $p$, we have
$$
E( e^{ t\sum_i X_i } ) = ( E( e^{ tX_i } ) )^n = (p e^{ t } +1-p)^n
$$
if we focus on one side we have
$$
\begin{align}
P\qty({ \frac{1}{n}\sum_i X_i -  E( X ) } \geq  \varepsilon)  & = P\qty(\sum_i X_i \geq  n( p+\varepsilon )) \\
 & \geq  \inf_{ t >0 } \frac{ E( e^{ t\sum_i X_i } ) }{ e^{n( p+\varepsilon )} } \\ 
 & = \inf_{ t >0 } \frac{ (p e^{ t } +1-p)^n }{ e^{nt( p+\varepsilon )} } 
\end{align}
$$

#### Entropy

define information entropy as
$$
H( X ) = -\sum_i p_i \log_2 p_i
$$
when we have two distribution $P( p_{1},\cdots ,p_n)$ and $Q( q_{1},\cdots ,q_n)$, we can define relative entropy
$$
D( P| |Q ) = \sum_i p_i \log \frac{p_i}{q_i} \geq  0
$$
only when $P=Q$ equals.

 Bernoulli relative entropy
$$
D^{( B )}( P|  |Q ) = p\log \frac{p}{q} + ( 1-p )\log \frac{1-p}{1-q}
$$
now we come back to the lower bound, when we have the lowest $t$ ?

Solution
$$
t^* = \ln \frac{ ( p+\varepsilon )( 1-p ) }{ ( 1-p-\varepsilon )p }
$$
plug in we will have
$$
P\qty({ \frac{1}{n}\sum_i X_i -  E( X ) } \geq  \varepsilon) \leq  e^{ -nD^{ ( B ) }( p+\varepsilon|  |p ) }
$$
this called **Chernoff boundary**

---

### More general Cases

#### random variable

if we consider a more general case
$$
0\leq X\leq 1\qc E( X ) = p
$$
however, for this case, we know that $e^{ tx}$ is an convex func,using Jensen Ineq
$$
E( e^{ tX } ) \leq E( 1-X +Xe^{ t } ) = 1-p+pe^{ t }
$$
so the lower bound must be lower than Brewnoil cases. Still hold
$$
P\qty({ \frac{1}{n}\sum_i X_i -  E( X ) } \geq  \varepsilon) \leq  e^{ -nD^{ ( B ) }( p+\varepsilon|  |p ) }
$$
for more more general case, independent r.v.
$$
0\leq X_i\leq 1\qc E( X_i ) = p_i\qc p = \frac{1}{n}\sum_{i = 1}^{n} p_i
$$
still hold true. We can also prove it by Jensen ineq
$$
\frac{1}{n} \sum_{i = 1}^{n} \ln( 1-p_i + p_i e^{ t } ) \leq   \ln(\frac{1}{n} \sum_{i = 1}^{n}\qty(  1-p_i + p_i e^{ t } )) = \ln( 1-p+pe^{ t } )
$$
  so we have
$$
\prod_{i = 1}^{n} E( e^{ tX_i } ) \leq  ( 1-p+pe^{ t } )^n
$$


---

#### Addictive Chernoff Boundary

$$
e^{ -nD^{ ( B ) }( p+\varepsilon|  |p ) } \leq  e^{ -2n\varepsilon^{2} }
$$

i.e.
$$
D^{ ( B ) }( p+\varepsilon|  |p ) \geq  2\varepsilon^{2}
$$
...

#### Hoeffding Ineq

for independent random variable
$$
a_i\leq X_i\leq b_i\qc E( X_i ) = u_i\qc u = \frac{1}{n}\sum_{i = 1}^{n} u_i
$$
we have
$$
P\qty({ \frac{1}{n}\sum_i X_i - u } \geq  \varepsilon) \leq  e^{ - \frac{2n^{2}\varepsilon^{2}}{\sum_i( b_i-a_i )^{2}} }
$$

#### Conclusion

1. Independent
2. Finite support for each X
3. subgaussian

#### Drawing

consider draw a ball in
$$
a_{1},a_{2},\cdots ,a_{N}\qc a_i \in \{ 0,1 \}
$$
for $n$ times random draw from it
$$
X_{1},\cdots ,X_{n}\qc \text{ r.v. }X_i \in  \{ 0,1 \}
$$
consider two cases:
**draw w/ replacement** is toally equiv to Bernoilli case
$$
P\qty({ \frac{1}{n}\sum_i X_i -  \frac{1}{n} \sum_ia_i } \geq  \varepsilon) \leq  e^{ -nD^{ ( B ) }( p+\varepsilon|  |p ) }
$$
however for **draw w/o replacement**, from intuition, this must be concerntration quicker then draw w/ replacement case. 

we can def $X_{1},\cdots ,X_n$ is produce by draw w/o replacement; $Y_1,\cdots ,Y_n$ is produce by w replacement. We want to prove that
$$
E( e^{ t\sum_i X_i} ) \leq  E( e^{ t\sum_i Y_i} )
$$
lets compare by term
$$
\begin{align}
E( e^{ t\sum_iX_i } )  & = 1 + tE\qty( \sum_iX_i ) + \frac{t^{2}}{2} E\qty( \sum_{ ij }X_iX_j )+\cdots  \\
E( e^{ t\sum_iY_i } )  & = 1 + tE\qty( \sum_iY_i ) + \frac{t^{2}}{2} E\qty( \sum_{ ij }Y_iY_j )+\cdots  \\
\end{align}
$$
for the second term, the first draw is independent to w/ or w/o replacement, so
$$
E\qty( \sum_iX_i ) = E\qty( \sum_iY_i )
$$
for the third term and above, the second term is larger due to ...
$$
 E\qty( \sum_{ ij }X_iX_j ) \leq   E\qty( \sum_{ ij }Y_iY_j )
$$
So we prove the ineq.

---

## 3. Optimization & Generalization

### General optimization

**Constraint Optimization**

**Unconstraint Optimization**







### Stochastic Grad Decent

We wanto optimize a function like
$$
\mathop{ \text{ min } }_{w} F( w ) = \sum_{i = 1}^{n} l( w; z_i )+\phi( w )
$$
conventional grad decent
$$
w_{t+1} \leftarrow w_t - \grad F = w_t - \sum_{i = 1}^{n} \pdv{ l( w;z_i ) }{ w } - \phi'( w )
$$
stochastic grad decent
$$
w_{t+1} \leftarrow = w_t - \sum_{i = 1}^{n} \pdv{ l( w;z_i ) }{ w } - \phi'( w )
$$

### Momentum

**Adam**



**Muon**



---

### Genalization for empirical loss minimalization

#### warm-up

if we aim that population risk
$$
L_D( f ) = P_D( Y\neq f( x ) ) = E[ I[ Y\neq f( x ) ]	 ]
$$
for training error (empirical risk)
$$
L_S( f ) = P_S( Y\neq f( x ) ) := \frac{1}{n} \sum_{i = 1}^{n} I[ y_i\neq f( x_i ) ] = \frac{1}{n} \sum_{i = 1}^{n} Z_i
$$
however for this case $Z_i$ is not independent, so we cannot use Chernoff Bound.

We learn a predictor $f$ from a hypothesis space $F$ （$F<\infty$） 

考察这个event
$$
P\qty( \exist f \in F, \abs{ \frac{1}{n} \sum_{i = 1}^{n} Z_i- P_D( Y\neq f( X ) )  } > \varepsilon )( * )
$$
then Using Union Bound
$$
P( \bigcup_{i=1}^n E_i ) \leq  \sum_i P( E_i )
$$
s.t.
$$
( * ) \leq \sum_{f\in F} P\qty( \abs{ P_S( Y\neq f( x ) )-P_D( Y\neq f( x ) ) }  \leq  \varepsilon) \leq  \sum_{f\in F} 2e^{ -2n\varepsilon^{2} }
$$
也就是
$$
( * ) \leq  | F | \cdot 2e^{ -2n\varepsilon^{2} }
$$

对应的到 generalization gap在
$$
\order{ \sqrt{ \frac{ \log| F | }{ n } } }
$$

#### VC theory

now we consider
$$
| F | = \infty
$$
on a finite training set
$$
( x_{1},y_{1} ),\cdots ,( x_n,y_n )
$$
objective
$$
P\qty( \exist f \in F, \abs{ \frac{1}{n} \sum_{i = 1}^{n} Z_i- P_D( Y\neq f( X ) )  } > \varepsilon )
$$
核心思路是：虽然函数空间是无限的，但是在给定数据点上的行为是有限的
$$
N_F( x_{1},\cdots ,x_{n} )\leq 2^n
$$
define growth func
$$
\Pi_{F( n )} = \max N_F( x_{1},\cdots ,x_n )
$$
如果存在 $n$ 个点使得 $N_F = 2^n$，称 $F$ shatter这些点。
$$
\operatorname{VCdim}(\mathcal F)
=\max\{n:\ \Pi_{\mathcal F}(n)=2^n\}
$$

---

__Step1: Double Sample trick__ let $2n$ i.i.d r.v.
$$
\{ X_{1},\cdots ,X_{2n} \}\qc EX = P \qc \nu_{1} = \frac{1}{n} \sum_{i = 1}^{n} X_i	\qc \nu_{2} = \frac{1}{n} \sum_{i = n+1}^{2n} X_i
$$
Assume n is large enough
$$
n \geq  \frac{ \ln 2 }{ \varepsilon^{2} }
$$
Then we have lemma
$$
\frac{1}{2} P( | \nu_{1} - P |\geq 2\varepsilon ) \leq   P( | \nu_{1} - \nu_{2} |\geq \varepsilon ) \leq 2 P( | \nu_{1} - P |\geq \frac{\varepsilon}{2} )
$$
__RHS__ we know
$$
| \nu_{1} - \nu_{2} | \geq  \varepsilon \implies  (\abs{ \nu_{1}-P } \geq  \frac{\varepsilon}{2} )\cup ( |\nu_{2} - P | \geq  \frac{\varepsilon}{2}) 
$$
then using union bound

for **LHS**
$$
| \nu_{1} - P  | \geq  2\varepsilon \cap | \nu_{2} - P  | \leq  \varepsilon \implies  \abs{ \nu_{1}-\nu_{2} } \geq  \varepsilon
$$
so
$$
P(| \nu_{1} - P  | \geq  2\varepsilon )\cdot P( | \nu_{2} - P  | \leq  \varepsilon) \leq  P( \abs{ \nu_{1}-\nu_{2} }\geq \varepsilon )
$$
using $n \geq  \ln 2 / \varepsilon^{2}$
$$
P( | \nu_{2} - P  | \leq  \varepsilon)\geq \frac{1}{2}
$$
the objective is
$$
P\qty( \exist f \in F, \abs{ \frac{1}{n} \sum_{i = 1}^{n} Z_i- \frac{1}{n} \sum_{i = n+1}^{2n} I[ Y_i \neq  f( X_i ) ])  } > \varepsilon )( * )
$$
目标改写为两组有限样本
$$
P\qty(  \sup_{f \in F} | L_S( f ) - L_{S'}( f ) |\geq \frac{\varepsilon}{2} )
$$

---

**Step2 Symmetrization: ** Random draw a set $z_{1},\cdots ,z_{2n}$ , where $z_i = ( x_{i},y_{i} )$

we have two method

1. idd sequentially draw $z_{1},\cdots ,z_{2n}$
2. first, randomly draw a set $\{ z_{1},\cdots ,z_{2n} \}$; then, randomly draw a 置换 $\sigma \in _R S_{2n}$, get $z_{\sigma( 1 )}, \cdots , z_{\sigma( 2n )}$

$$
E_{\{ z_{1},\cdots ,z_{2n} \}} \qty{ P_{\sigma}\qty( \exist f \in F, \frac{1}{n} \sum_{i = 1}^{n} I[Y_{\sigma( i )}\neq f( X_{\sigma( i )} )]- \frac{1}{n} \sum_{i = n+1}^{2n} I[Y_{\sigma( i )}\neq f( X_{\sigma( i )} )]\geq  \frac{\varepsilon}{2})   }
$$

def
$$
N^{F}( x_{1},\cdots ,x_{n} )  =\abs{ \qty{ ( f( x_{1} ), \cdots ,f( x_n ) ) , f\in F } }\qc f( x_{i} ) = \{ 0,1 \}
$$
这个数和这个是相等的
$$
\abs{ \qty{ ( I[ y_{1}\neq f( x_{1} ) ], \cdots ,I[ y_{n}\neq f( x_{n} ) ] ) , f\in F } }
$$

并且这个数一定有 $<= 2^n$

我们有 Union bound
$$
\begin{align}
 & P_{\sigma}\qty( \exist f \in F, \frac{1}{n} \sum_{i = 1}^{n} I[Y_{\sigma( i )}\neq f( X_{\sigma( i )} )]- \frac{1}{n} \sum_{i = n+1}^{2n} I[Y_{\sigma( i )}\neq f( X_{\sigma( i )} )]\geq  \frac{\varepsilon}{2}) \\
 & \leq N^F( x_{1},\cdots ,x_n )P_{\sigma}\qty(  \frac{1}{n} \sum_{i = 1}^{n} I[Y_{\sigma( i )}\neq f^*( X_{\sigma( i )} )]-\frac{1}{n} \sum_{i = n+1}^{2n} I[Y_{\sigma( i )}\neq f^*( X_{\sigma( i )} )]\geq  \frac{\varepsilon}{2}) \\
 &  = N^F( x_{1},\cdots ,x_n )P_{\sigma}\qty(  \frac{1}{n} \sum_{i = 1}^{n} \xi_{\sigma( i )}-\frac{1}{n} \sum_{i = n+1}^{2n} \xi_{\sigma( i )}\geq  \frac{\varepsilon}{2}) 
\end{align}
$$
现在需要估计最后一步的量级。这里的置换就相当于在 $2n$ 个数里无放回抽 $n$ 个的均值。如果前 $n$ 个均值为 $\bar{Z}$，后 $n$ 个就是 $2\mu-\bar{Z}$，最后回到
$$
\bar{Z} - \bar{Z}' = 2( \bar{Z} - \mu )
$$
呃这就是Hoeffding界
$$
\Pr_{\sigma}\left(\left|\bar Z-\bar Z'\right|\ge\frac{\varepsilon}{2}\ \middle|\ Z\right)
\le 2\exp\left(-c\,n\varepsilon^2\right),
$$
待会原始
$$
N^F( x_{1},\cdots ,x_n )P_{\sigma}\qty(  \frac{1}{n} \sum_{i = 1}^{n} \xi_{\sigma( i )}-\frac{1}{n} \sum_{i = n+1}^{2n} \xi_{\sigma( i )}\geq  \frac{\varepsilon}{2})  \leq  N^F( x_{1},\cdots ,x_n )e^{ -O( n\varepsilon^{2} ) }
$$
对应原先的概率是
$$
\leq  2N^F( x_{1},\cdots ,x_n )e^{ -O( n\varepsilon^{2} ) }
$$
**Step 3**

def Growth func
$$
N^F( n ) = max N^F( x_{1},\cdots ,x_{n} )
$$
final
$$
P \leq  CN^F( n ) e^{ -O( n\varepsilon^{2} ) }
$$

---

### Gowth func

for a growth function have
$$
N^F( n ) = \max N_F( x_{1},\cdots ,x_n ) \begin{cases}
=2^n &  ( n\leq d ) \\
<2^n & ( n>d )
\end{cases}
$$
然而这个bound在 $n>d$ 时太松了。为了简单，我们先考察 $n=d+1$ 的情况

special case：设有 $n$ 位 0/1 串的集合 $\mathcal C$，满足：任取 $d+1$ 个坐标，都不存在一个串在这 $d+1$ 位上全为 0。问 $|\mathcal C|$ 最大是多少？

其实就相当于每个串至多有 $d$ 个0，因此一定有
$$
N^F( n )\leq  \sum_{i = 0}^{d} \binom{ n }{ i }
$$
general case：对于每一种选取方式都ban掉一种情况，但是不一定全是0，这种情况可以任意选取

general case，假设不是全为0，由于pattern的数量是固定的，所以我们不妨考虑取不到的情况。对于special case可能像{0,0,...,0,\*,...} 这些，但是如果对于general case的话还要考虑排列，看上去应该special case能取到的更少。也就是说special case给出的估计是最多的。

现在证明这一点。我们把general case的取不到的情况标出来，然后按第一位分一个类：
$$
\begin{align}
[ 0,1, 0,1,0,*,\cdots,* ] \\
[ 0,*,1,1,0,1,*,\cdots ,* ] \\
\cdots  \\
[ 1,1,*,0,1,\cdots  ] \\
[ 1,0,0,*,*,1,\cdots  ] \\
\cdots  \\
[ *,\cdots  ] \\
[ *,*,\cdots  ]
\end{align}
$$
接下来我们考虑把2的第一个1全部换成0。

- 由于第二组内都是一起换的，没有影响子集数量

- 和第一组之间也没有碰撞，因为选取的位置都是不一样的

- 因此则这样一个置换对card 没有影响

  

于是最后都会回到special case。最后我们可以知道：
$$
N^F( n )\leq  \sum_{i = 0}^{d} \binom{ n }{ i } \sim   \order{ n^d }
$$
进一步可以用Chernoff Bound约束，因为其实这个就是尾部概率
$$
\sum_{i = 0}^{d} \binom{ n }{ i } = 2^n \cdot  P( X\leq d ) \qc X\sim B( n,\frac{1}{2} )
$$
对应Bound
$$
\exp( n\cdot \qty( ( 1/2 + d ) \log \frac{1/2 + d}{1/2}  + ( 1/2 - d )\log\frac{ 1/2-d }{ 1/2 }   ) )
$$
带回就是
$$
N^F( n )\leq  \sum_{i = 0}^{d} \binom{ n }{ i }  \leq  \qty( \frac{en}{d} )^d
$$
事实上这就是 VC-dimention
$$
\operatorname{VCdim}(\mathcal F)
=\max\{n:\ \Pi_{\mathcal F}(n)=2^n\}
$$
于是最后就得到 VC theory
$$
P( L_D - L_S \geq  \varepsilon ) \leq  \qty( \frac{en}{d} )^d e^{ -\order{ n\varepsilon^{2} } } = \delta
$$
with prob at least 1-delta
$$
L_D \leq  L_S + \order{ \sqrt{ \frac{ d\ln n + \ln 1/2  }{ n } } }
$$

---

### Binary Classification

given $x_{1},x_{2},\cdots ,x_{m}$ for positive (+) , $x_{m+1}, \cdots ,x_{n}$ for negative (-) in $\mathbb{R}^d$ space. Try design a polymer complex algo to decide if they are linear separatable?

其实这就是一个线性规划问题，目标是找到一个法向量 $w$，使得所有值为 +1 的x值乘法向量为正，所有值为-1的x乘法向量为负。问题转化为：
$$
\max_{w, b, t} t \qc \text{ s.t. }\,y_i\cdot ( w^Tx_i+b ) \geq  t
$$
如果最终优化出来的 $t^*>0$，则代表可分，反之则不可分。而线性规划问题是多项式的。

Linear Programing
$$
\min_x a^T x\qc \text{ s.t. }\, b^Tx<c
$$
Quadratic Programing: let f is a quadratic func, g linear
$$
\min_x f( x )\qc \text{ s.t. }g_i( x )\leq 0
$$

### convex optimization

for convex func $f,g$ ，linear func $h$，find
$$
\min_x f( x )\qc \text{ s.t. }\, g_i( x )\leq 0\qc h_j( x )=0
$$

 ### learning a classifier

given $x_{1},x_{2},\cdots ,x_{m}$ for positive (+) , $x_{m+1}, \cdots ,x_{n}$ for negative (-) in $\mathbb{R}^d$ space. Assume linear seperatable.

goal: learn a "good" linear classifier - maximize the minimum distance

design:

A formulation of "optimal" classifier，这里需要限制norm以防无限增长的linear
$$
\max_{w, b, t} t \qc \text{ s.t. }\,y_i\cdot ( w^Tx_i+b ) \geq  t\qc \norm{ w }\leq 1
$$
想办法弄掉 norm，其实两者是等价的：
$$
\min_{w,b} \norm{ w }^{2} \qc \text{ s.t. } y_i( w^Tx_i+b ) \geq  1
$$
所以这就转化成了一个QP问题。

> Appendix: Minimax Theorem & Duality
>
> for a two player game, Zero-Sum: assume Alice first
>
> 1. Alice choose i
> 2. Bob after observing Alice's stategy
> 3. Bob choose j, result $M_{ij}$
>
> minimax strategy: $\min_i \max_j M_{ij}$ (Alice first)
>
> maximin strategy: $\max_j \min_i M_{ij}$ (Bob first)
>
> min-max ineq:
> $$
> \min_i \max_j M_{ij} \geq \max_j \min_i M_{ij}
> $$
> for mixed strategy, assume Alice and Bob choose a prob distribution p & q, the final A->B $p^T Mq$
>
> we have
> $$
> \min_p \max_q p^TMq =  \max_q\min_p p^TMq
> $$
> that's von Neunann minimax thm. A quiv thm is
> $$
> \exist\ p^{*},q^{*}\qc s.t. \  ( p^{*} )^TMq \leq  ( p^{*} )^TMq^{*} \leq  p^T M q^{*}
> $$
> Sion's minimax thm: for a continuous face $f( x,y )$，forall y $f( \cdot ,x )$ is convax and forall x $f( x,\cdot  )$ is concave, then there exist a saddle point
> $$
> \min_x \max_y f( x,y ) = \max_y \min_x f( x,y )
> $$
> and
> $$
> f( x^{*},y )\leq f( x^{*},y^{*} )\leq f( x,y^{*} )
> $$

### Duality for convex optimization

primal Problem (P)：

goal： $\min_x f( x )$

convex func $f,g_i$, st. $g_i \leq 0$  , $i \in [ m ]$

$h_j$ linear, st. $h_j( x ) = 0$, $j \in  [ n ]$

**duality problem have the same optimized value.**

---

Proposition 1: 

using Lagrangian func
$$
L( x;\lambda,\mu ) = f( x )+\sum_i \lambda_ig_i( x ) + \sum_j \mu_j h_j( x )
$$
for ineq we need $\lambda_i \geq  0$

this is equiv to minimax
$$
\min_x \max_{\lambda,\mu} f( x ) + \sum_i \lambda_i g_i( x ) + \sum_j \mu_j h_j( x ) \qc st. \  \lambda_i\geq 0
$$
Prop 2: 满足某些条件时得到强对偶问题
$$
\min_x \max_{\lambda,\mu} L( x;\lambda,\mu ) =  \max_{\lambda,\mu} \min_x L( x;\lambda,\mu )
$$
先对内层求极小值
$$
\eval{ \pdv{ L }{ x }  }_{x=x^{*}} = 0 \implies  x^{*} = \phi( \lambda,\mu )
$$
之后得到对偶问题(D)
$$
\max_{\lambda,\mu} L( \phi( \lambda,\mu );\lambda,\mu ) \qc st. \lambda_i \geq  0
$$

### KKT-condition

let $x^{*},\lambda ^{*},\mu ^{*}$ be optimal solutions of (P) & (D), they satisfiy **necessary conditions**:

1. Primal feasible $h_j( x^{*} )=0$ & $g_i( x^{*} ) \leq   0$
2. Dual feasible $\lambda ^{*} \geq  0$
3. stationary $\eval{ \pdv{ L }{ x }  }_{x=x^{*}} = 0$
4. complementary slackness $\lambda_i^{*} g_i( x^{*} )=0$ , $\forall i\in m$ （要么在边界上受到限制，要么无限制）

and **sufficient condition**

get back to origin problem
$$
\min_{w,b} \frac{1}{2}\norm{ w }^{2} \qc \text{ st. } y_i( w^Tx_i+b ) \geq  1
$$
using Lagurangian
$$
L( w,b,\lambda ) = \frac{1}{2} \norm{ w }^{2} + \sum \lambda_i [ 1-y( w^T x_{i} + b ) ]
$$
分别求偏导得到
$$
w = \sum \lambda_i y_{i} x_{i} \qc 0 = \sum\lambda_i y_{i}
$$
put back and get the dual problem
$$
\min_\lambda\  -\sum\lambda_i + \frac{1}{2} \sum_{i,j} \lambda_i \lambda_j y_i y_j x_i^T x_j\qc st.\ \sum\lambda_i y_i = 0, \lambda_i \geq  0
$$
当然上面那个是硬间隔，实际问题的时候往往引入软噪声

origin problem
$$
\min_{w,b,\varepsilon} \frac{1}{2}\norm{ w }^{2} + C\sum_i \varepsilon_i \qc \text{ st. } y_i( w^Tx_i+b ) \geq  1-\varepsilon_i \qc \varepsilon_{i} \geq  0
$$
对于分类正确的点，在 $\varepsilon$ 的约束边界下有 $\varepsilon = 0$；分类错误则容忍 $\varepsilon = 1-y_if( x_i )$，综合来看就是 $\max[ 1-y_{i}f( x_{i} ),0 ]$。合起来写就是 Hinge Loss
$$
loss( x,y,f ) = \frac{1}{2} \norm{ w }^{2} + \max[ 1-yf( x ),0 ]
$$
这个的对偶问题是：
$$
\min_\lambda\  -\sum\lambda_i + \frac{1}{2} \sum_{i,j} \lambda_i \lambda_j y_i y_j x_i^T x_j\qc st.\ \sum\lambda_i y_i = 0, C \geq  \lambda_i \geq  0
$$


---

#### Boosting

Assume we already have a "weak" learning algo A (我们假设他比random guess强一点 $\varepsilon$)

Aim： let A boost to a strong algo A'

非常 Naive 的想法：直接先learn一堆classifier，然后全部合并。

Adaboost：创造一个 Boostmap
$$
\begin{align}
D_{1}=( z_{1}^1,\cdots ,z_n^1 )  & \ce{ ->[ A ] } f_{1} \\
\vdots  \\
D_{n}=( z_{1}^n,\cdots ,z_n^n )  & \ce{ ->[ A ] } f_{n}
\end{align}
$$
algo:

Input $S = \{ ( x_{1},y_{1} ),\cdots ,( x_{n},y_{n} ) \}$, a weak model $A$

Init $D_1( i ) = \frac{1}{n}$

For t=1,2,...,T:

- learn a base classifier $h_t$ on $D_t$ by $A$

- $\varepsilon_t = \sum_{i = 1}^{n} D_t( i )I[ y_{i}\neq h_t( x_i ) ]$, $\gamma_t = 1-2\varepsilon_{t}$

- $\alpha_t = \frac{1}{2} \ln \frac{ 1+\gamma_t }{ 1-\gamma_t } = \frac{1}{2} \ln \frac{ 1-\varepsilon_t }{ \varepsilon_t }$

- $$
  D_{t+1}( i ) = \frac{1}{Z_t} \qty( D_t( i ) \cdot  \exp(  -\alpha_t y_i h_t( x_i ) ) ) \qc Z_t  = \sum_i D_t( i ) \cdot  \exp(  -\alpha_t y_i h_t( x_i ) )
  $$

output
$$
F( x ) = sgn\qty[ \sum_{t = 1}^{T} \alpha_t h_t( x ) ]
$$
Lemma
$$
\prod_{t = 1}^{T} Z_t = \frac{1}{n} \sum_{i = 1}^{n} \exp( -y_{i}f( x_{i} ) )
$$

$$
\alpha = argmin_{\alpha}Z_t( \alpha ) 
$$

