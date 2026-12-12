# 6. Single-Photon Wavepackets, Entanglement, Ionization & the TDSE Solver

Three key physics and numerical ideas behind `electron_orbitals.html` deserve closer inspection:
1. Why does **Single photon** mode use a photon whose wave grows exponentially and then stops abruptly?
2. Why does the animation always show the photon being absorbed, while the note reports odds that can be well below 100%?
3. Why does the readout sometimes report **`continuum / higher n`** in strong pulses? And how does the app follow the electron's motion as it happens? It solves the **time-dependent Schrödinger equation (TDSE)** of [Chapter 1](tut:01), the equation that tells how the electron's wave changes in time.

> **In a Nutshell:**
> - A real atom absorbs a single photon perfectly only if the photon's shape is the **time-reverse of spontaneous emission**: a pulse that rises exponentially and then stops.
> - Real photons from atoms last millions to hundreds of millions of optical cycles. The app squeezes them into 24 cycles so you can watch, while still printing the true lifetime.
> - The **Single photon** animation shows only the case in which the photon is absorbed (this is called **post-selection**). The real odds, limited by the branching ratio (about 12% for `2s → 3p`, for example), are printed in the note below the controls.
> - **Coherent EM wave** mode is different: it is not post-selected, so it shows every outcome. At Power ≤ 1 (and with the **1π** button) its pulse is ionization-safe; Power above 1 can ionize the electron.
> - A strong enough laser field can pull the electron right out of the atom (**field ionization**). The threshold field drops steeply for larger orbitals, as 1/*n*⁴ (a classical estimate).
>
> **First read:** §6.1, §6.2, the first parts of §6.3 (what the animation shows versus the odds, and what **Branch match** means), the main text of §6.4 and the demos. The entanglement part of §6.3 and §6.5 (how the solvers work) are optional: read them if you are curious about quantum optics or numerical methods.

---

## 6.1 Time-Reversed Spontaneous Emission (*e*<sup>+Γ*t*/2</sup>)

When an excited hydrogen atom undergoes **spontaneous emission** in free space, the probability that it is still excited falls exponentially, as *e*<sup>−Γ*t*</sup>. Here Γ is the **spontaneous decay rate** of [§4.2](tut:04#einstein-coefficients) (Γ = *A*<sub>21</sub>, lifetime τ = 1/Γ). The emitted photon spreads out in all directions, in the pattern of an oscillating dipole. Its field amplitude starts with a sharp front at *t* = 0 and then fades as *e*<sup>−Γ*t*/2</sup>. That is half the rate, because probability goes as amplitude squared. Such a finite burst of light is a **wavepacket**, and the slowly changing outline of its wave is its **envelope** ([Chapter 3, §3.4](tut:03)).

The laws behind this, Maxwell's equations and the Schrödinger equation, are **time-reversal symmetric**: a movie of the process run backwards obeys the same laws. (If a magnetic field is present, it has to be reversed too.) Running the emission movie backwards answers a subtle question in quantum optics: *what single-photon pulse shape is absorbed best by a free-space atom?*

The answer is the **time-reversed replica** of spontaneous emission. It is an incoming dipole wave that converges on the atom from all directions. Its envelope **grows exponentially**, as *e*<sup>+Γ(*t*−*T*)/2</sup> from *t* = 0 to *t* = *T*, and then **cuts off abruptly** at *t* = *T*. Run forwards, emission turns an excited atom into a ground-state atom plus an outgoing photon, with certainty. Run backwards, the converging photon turns a ground-state atom into an excited one. In the app this is the Single photon envelope ℰ₀ *e*<sup>+Γ<sub>sim</sub>(*t*−*T*)/2</sup> (the pulse-shape table in [Pulse Shapes and the Detuning Control](tut:05#ch5-detuning-control)). Its rate Γ<sub>sim</sub> is enlarged so that the animation is watchable; it is *not* the physical Γ of the transition ([§6.2](tut:06#time-compression); the numbers are in [Wavepacket, Duration and Power controls (app details)](tut:05#box-app-controls)).

Why is this the best shape? While the photon arrives, the atom also radiates a wave of its own. For the time-reversed shape, this re-radiated wave cancels the rest of the photon's wave by **destructive interference**. So almost no light passes by, and almost the whole photon is taken up. The cancellation is perfect only for an infinitely long rising tail. A photon of finite duration *T* leaves a small leftover; its size is worked out below.

A single photon carries exactly one quantum, so there is no pulse area to tune (unlike the classical pulses of [Chapter 5](tut:05)). How much of it can the atom absorb? The answer comes from the **cascaded model** of quantum optics, also called input–output theory. It treats the photon as an *input* that pours into the atom's upper level, and the atom's own emission as *outputs* that drain it. The photon feeds the upper level through one input channel, while the upper level leaks back out through all of its decay channels. A **channel** is one way the level can decay: one lower level plus one photon pattern (direction and polarization).

An example shows the result in words. The 3p level can decay to 1s or to 2s. A photon coming from 1s can fill 3p only through the 1s channel, while 3p drains through both. So at best the photon is absorbed with the fraction of 3p's decays that go to 1s, about 88%. This fraction is the **branching ratio** of [§4.2](tut:04#einstein-coefficients).

The model is quoted here, not derived; quantum-optics textbooks derive it from the atom's coupling to light. It is written for a resonant photon and leaves out the fast optical oscillation, as the rotating-wave approximation of [Chapter 5](tut:05#rwa) does. It gives the upper-level amplitude *c*<sub>*e*</sub> directly. In words: *c*<sub>*e*</sub> leaks away at a rate set by the level's decay (first term on the right) and is fed by the photon (second term).

> *dc*<sub>*e*</sub>/*dt* = −(Γ<sub>tot</sub>/2) *c*<sub>*e*</sub> − √Γ<sub>*b*</sub> ξ(*t*), &nbsp;&nbsp; *c*<sub>*e*</sub>(0) = 0 &nbsp;&nbsp; (SI)

The symbols, in the order they appear:
- *c*<sub>*e*</sub>(*t*) is the complex amplitude of the upper (excited) level, so \|*c*<sub>*e*</sub>\|² is the probability that the atom is excited.
- ξ(*t*) is the photon's envelope. It is scaled so that \|ξ(*t*)\|² is the photon's arrival rate: the probability per second that it arrives at time *t*. Over all times this adds up to 1 (exactly one photon).
- *T* is the photon's duration.
- Γ<sub>tot</sub> is the upper level's **total** decay rate (it leaks out through every channel while it fills).
- Γ<sub>*b*</sub> is the upper level's decay rate back through the photon's own channel: down to the initial level, emitting into the photon's pattern and polarization.
- Their ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> is the branching ratio met above: the fraction of the upper level's decays that go back through that channel.

The ideal photon is the time-reverse of the upper level's emission, so its envelope rises at the upper level's total rate, as *e*<sup>+Γ<sub>tot</sub>*t*/2</sup>. Then:
- For a **two-level atom**, absorption reaches 1 − *e*<sup>−Γ*T*</sup>. Here Γ<sub>*b*</sub> = Γ<sub>tot</sub> = Γ, as for `1s → 2p`, because 2p can decay only to 1s. The app's photon lasts five lifetimes, Γ*T* = 5 (see [§6.2](tut:06#time-compression)), which gives 99.3%. A photon with a longer rising tail gets ever closer to 100%.
- Any other photon shape is absorbed less, and so is a photon whose upper level has several decay channels. Absorption can never exceed the branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub>, because the photon can fill the level only through its own channel while the level drains through all of them. Values are in the table under "Conditioned on Absorption" in [§6.3](tut:06#conditioned-on-absorption); the reasoning is in [Integrating factor and the branching-ratio bound](tut:06#box-cascade-key).

For contrast, take a symmetric bell-shaped single-photon pulse (a Gaussian or sin² envelope). Part of it is scattered back out instead of absorbed, and a two-level atom absorbs at most about 80% of it. This is a numerical result, quoted here without derivation. Compare 99.3% for the time-reversed photon at Γ*T* = 5.

The model assumes perfect **mode matching**: the photon arrives in exactly the pattern the atom would emit into, the full converging dipole wave. The app makes the same assumption. A real beam aimed at the atom from one side overlaps only part of that pattern, so it is absorbed less.

<details>
<summary>Level 1 · Picture: a leaky bucket filled by a hose</summary>

Think of the upper level as a **bucket with a hole in the bottom**:
- The **hose** is the incoming photon. It pours in at a rate set by the photon's shape and by how strongly the photon's channel couples to the atom.
- The **hole** is spontaneous emission. The fuller the bucket, the faster it leaks out.

Turn the hose off and only the hole acts: the bucket drains, quickly at first and then ever more slowly. That is spontaneous emission, the excited level emptying exponentially (first figure).

```figure
{"kind": "leaky-bucket", "mode": "decay", "caption": "A bucket with a hole and no hose drains: the amount N(t) falls as e^(−Γt), steeply at first and then more slowly, and after a time 1/Γ only 36.8% is left. Spontaneous emission empties an excited level in the same way. The slider sets the leak rate Γ."}
```

With a **steady** hose the level instead rises and then flattens where outflow balances inflow (second figure).

```figure
{"kind": "leaky-bucket", "mode": "fill", "caption": "A steady hose fills a leaky bucket: the level climbs quickly at first, then levels off at fill rate divided by leak rate, reaching 99.33% of that after a time 5/Γ."}
```

The time-reversed photon is a clever hose schedule. It starts as a gentle trickle and ramps up faster and faster toward the end. So most of the water arrives when there is almost no time left to leak out. Then the hose shuts off at the exact moment the bucket is fullest. Any other schedule wastes some water through the hole.

The figures show the draining bucket and the steady hose; the time-reversed hose schedule is only described in words here.

*(This picture is an analogy: in the quantum equation the "water level" is the excited-state amplitude, whose squared size gives the excited-state probability.)*

<details>
<summary>Level 2 · Key idea: integrating factor and the branching-ratio bound {#box-cascade-key}</summary>

Perfect mode matching makes the problem effectively one-dimensional, the same as for an atom that emits only into a single one-dimensional waveguide. That is why one input channel and one amplitude are enough.

In the bucket picture, the hose is the photon's feed −√Γ<sub>*b*</sub> ξ(*t*) and the hole is the leak term −(Γ<sub>tot</sub>/2)*c*<sub>*e*</sub>, "leak rate × current level". Write the cascade equation as *dc*<sub>*e*</sub>/*dt* + (Γ<sub>tot</sub>/2)*c*<sub>*e*</sub> = −√Γ<sub>*b*</sub> ξ(*t*). Multiplying it by the **integrating factor** *e*<sup>Γ<sub>tot</sub>*t*/2</sup> collapses the left side into the single derivative *d*(*c*<sub>*e*</sub> *e*<sup>Γ<sub>tot</sub>*t*/2</sup>)/*dt*, and integrating from 0 to *T* (with *c*<sub>*e*</sub>(0) = 0) gives the excited amplitude when the photon has fully arrived:

> *c*<sub>*e*</sub>(*T*) = −√Γ<sub>*b*</sub> ∫₀<sup>*T*</sup> *f*(*t*) ξ(*t*) *dt*, &nbsp;&nbsp; *f*(*t*) = *e*<sup>−Γ<sub>tot</sub>(*T*−*t*)/2</sup> &nbsp;&nbsp; (★) &nbsp;&nbsp; (SI)

Here *f*(*t*) is the atom's **listening weight**: the fraction of the amplitude delivered at time *t* that has not leaked out by the end. The absorption probability is *P*<sub>abs</sub> = \|*c*<sub>*e*</sub>(*T*)\|². To bound it, treat each function as a vector with one component per instant *t*, so that ∫*f*ξ *dt* is their dot product. A dot product is at most the product of the two lengths (because cos θ ≤ 1), with equality only for parallel vectors; for functions this is the **Cauchy–Schwarz inequality** \|∫*f*ξ *dt*\|² ≤ ∫*f*² *dt* · ∫\|ξ\|² *dt*. With ∫\|ξ\|² *dt* = 1 (one photon) and ∫₀<sup>*T*</sup> *f*² *dt* = (1 − *e*<sup>−Γ<sub>tot</sub>*T*</sup>)/Γ<sub>tot</sub>, it bounds the absorption for **any** photon shape:

> *P*<sub>abs</sub> ≤ (Γ<sub>*b*</sub>/Γ<sub>tot</sub>)(1 − *e*<sup>−Γ<sub>tot</sub>*T*</sup>) < Γ<sub>*b*</sub>/Γ<sub>tot</sub> &nbsp;&nbsp; (SI)

Equality needs ξ to have the same shape as *f*. That is the time-reversed photon, whose constant *C* is fixed by "one photon in total":

> ξ(*t*) = *C e*<sup>+Γ<sub>tot</sub>(*t*−*T*)/2</sup> &nbsp;(0 < *t* < *T*), &nbsp;&nbsp; *C*² = Γ<sub>tot</sub> / (1 − *e*<sup>−Γ<sub>tot</sub>*T*</sup>) &nbsp;&nbsp; (SI)

For a two-level atom (Γ<sub>*b*</sub> = Γ<sub>tot</sub> = Γ) the bound is reached exactly:

> *P*<sub>abs</sub> = 1 − *e*<sup>−Γ*T*</sup> &nbsp;&nbsp; (SI)

which is 1 − *e*<sup>−5</sup> = **99.33%** at the app's Γ*T* = 5. Full algebra: [From the leaky bucket to the photon](tut:06#box-cascade-photon).

<details>
<summary>Level 3 · Full derivation: from the leaky bucket to the photon {#box-cascade-photon}</summary>

**You need:** [T3 · First-order linear ODEs](tut:08#T3) (the integrating factor: multiplying *dy*/*dt* + *ky* = *g*(*t*) by *e*<sup>*kt*</sup> gives *d*(*y e*<sup>*kt*</sup>)/*dt* = *g*(*t*) *e*<sup>*kt*</sup>, so *y*(*t*) = *e*<sup>−*kt*</sup> [ *y*(0) + ∫₀<sup>*t*</sup> *e*<sup>*kt*′</sup> *g*(*t*′) *dt*′ ]; it works for complex *k* too) and [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (the inner product ⟨*f*\|*g*⟩ = ∫*f*<sup>∗</sup>*g* *dt* and the **Cauchy–Schwarz inequality** \|∫*f*<sup>∗</sup>*g* *dt*\|² ≤ ∫\|*f*\|² *dt* · ∫\|*g*\|² *dt*, with equality only when *f* ∝ *g*; Step 9 states and proves it for real functions, so this box stands on its own), plus the cascade equation of §6.1, which is quoted from input–output theory and not derived here.

**Step 1 — Warm-up: the bucket equation.** Let *N*(*t*) be the water level, *R* the constant fill rate and Γ the leak rate, with an empty bucket at the start, *N*(0) = 0:

> *dN*/*dt* = *R* − Γ*N*

Move the *N* term to the left: *dN*/*dt* + Γ*N* = *R*.

**Step 2 — Multiply by the integrating factor.** Multiply both sides by *e*<sup>Γ*t*</sup>: *e*<sup>Γ*t*</sup> *dN*/*dt* + Γ*e*<sup>Γ*t*</sup> *N* = *R e*<sup>Γ*t*</sup>.

**Step 3 — Recognize the product rule.** *d*(*N e*<sup>Γ*t*</sup>)/*dt* = *e*<sup>Γ*t*</sup> *dN*/*dt* + *N* Γ*e*<sup>Γ*t*</sup>, which is exactly the left side. So *d*(*N e*<sup>Γ*t*</sup>)/*dt* = *R e*<sup>Γ*t*</sup>.

**Step 4 — Integrate and solve.** Integrate from 0 to *t* (the antiderivative of *e*<sup>Γ*t*</sup> is *e*<sup>Γ*t*</sup>/Γ): *N*(*t*) *e*<sup>Γ*t*</sup> − *N*(0) = (*R*/Γ)(*e*<sup>Γ*t*</sup> − 1). Use *N*(0) = 0 and divide by *e*<sup>Γ*t*</sup>:

> *N*(*t*) = (*R*/Γ)(1 − *e*<sup>−Γ*t*</sup>)

At Γ*t* = 5: *e*<sup>−5</sup> ≈ 0.00674, so *N* ≈ 0.99326 × *R*/Γ, i.e. **99.33%** of the final level.

**Step 5 — The photon: equation and normalization.** Now do the same with the cascade equation for a two-level atom (Γ<sub>*b*</sub> = Γ<sub>tot</sub> = Γ):

> *dc*<sub>*e*</sub>/*dt* + (Γ/2) *c*<sub>*e*</sub> = −√Γ ξ(*t*) &nbsp;&nbsp; (SI)

The amplitude *c*<sub>*e*</sub> leaks at the rate Γ/2, so the probability \|*c*<sub>*e*</sub>\|² leaks at Γ. The time-reversed photon is ξ(*t*) = *C* *e*<sup>Γ(*t*−*T*)/2</sup> for 0 < *t* < *T* (and zero otherwise). Its constant *C* follows from "one photon in total":

> ∫₀<sup>*T*</sup> ξ² *dt* = *C*² ∫₀<sup>*T*</sup> *e*<sup>Γ(*t*−*T*)</sup> *dt* = *C*² (1 − *e*<sup>−Γ*T*</sup>)/Γ = 1 &nbsp;&nbsp; ⇒ &nbsp;&nbsp; *C*² = Γ / (1 − *e*<sup>−Γ*T*</sup>) &nbsp;&nbsp; (SI)

(The antiderivative of *e*<sup>Γ(*t*−*T*)</sup> is *e*<sup>Γ(*t*−*T*)</sup>/Γ, which is 1/Γ at *t* = *T* and *e*<sup>−Γ*T*</sup>/Γ at *t* = 0.)

**Step 6 — Same integrating factor for the amplitude.** The leak coefficient is now Γ/2, so the integrating factor is *e*<sup>Γ*t*/2</sup>. Exactly as in Steps 2–3: *d*(*c*<sub>*e*</sub> *e*<sup>Γ*t*/2</sup>)/*dt* = −√Γ ξ(*t*) *e*<sup>Γ*t*/2</sup>. Integrate from 0 to *T* with *c*<sub>*e*</sub>(0) = 0, then multiply by *e*<sup>−Γ*T*/2</sup>:

> *c*<sub>*e*</sub>(*T*) = −√Γ ∫₀<sup>*T*</sup> *e*<sup>−Γ(*T*−*t*)/2</sup> ξ(*t*) *dt* &nbsp;&nbsp; (★) &nbsp;&nbsp; (SI)

Read (★) as: photon arriving at time *t* counts with the weight *e*<sup>−Γ(*T*−*t*)/2</sup>, the fraction of it that has not yet leaked out by the end.

**Step 7 — Insert the time-reversed photon.** The two exponentials combine: *e*<sup>−Γ(*T*−*t*)/2</sup> · *e*<sup>Γ(*t*−*T*)/2</sup> = *e*<sup>−Γ(*T*−*t*)</sup>, and ∫₀<sup>*T*</sup> *e*<sup>−Γ(*T*−*t*)</sup> *dt* = (1 − *e*<sup>−Γ*T*</sup>)/Γ (the same integral as in Step 5). So *c*<sub>*e*</sub>(*T*) = −√Γ *C* (1 − *e*<sup>−Γ*T*</sup>)/Γ.

**Step 8 — Square.** Insert *C*²: \|*c*<sub>*e*</sub>(*T*)\|² = Γ *C*² (1 − *e*<sup>−Γ*T*</sup>)²/Γ² = (1 − *e*<sup>−Γ*T*</sup>)²/(1 − *e*<sup>−Γ*T*</sup>), which gives

> *P*<sub>abs</sub> = \|*c*<sub>*e*</sub>(*T*)\|² = 1 − *e*<sup>−Γ*T*</sup> &nbsp;&nbsp; (SI)

With the app's Γ*T* = 5 this is again **99.33%** (the same *e*<sup>−5</sup> as the bucket). As *T* → ∞ (a photon with an endlessly long rising tail) it approaches 100%. The minus sign in *c*<sub>*e*</sub> is only an overall phase.

**Step 9 — The Cauchy–Schwarz inequality.** *Intuition:* for ordinary vectors, **a**·**b** = \|**a**\|\|**b**\| cos θ ≤ \|**a**\|\|**b**\|, because cos θ ≤ 1, with equality only when the vectors are parallel. A function is a vector with one component for every instant *t*, and ∫*f*<sup>∗</sup>*g* *dt* is its dot product, so the same bound holds for functions. *Proof for real functions:* for every number λ,

> 0 ≤ ∫(*f* − λ*g*)² *dt* = ∫*f*² *dt* − 2λ ∫*fg* *dt* + λ² ∫*g*² *dt*

A quadratic in λ that is never negative cannot have two different real roots, so its discriminant is ≤ 0: (2∫*fg* *dt*)² − 4 ∫*f*² *dt* · ∫*g*² *dt* ≤ 0, i.e. (∫*fg* *dt*)² ≤ ∫*f*² *dt* · ∫*g*² *dt*. Equality means a double root λ₀ with ∫(*f* − λ₀*g*)² *dt* = 0, so *f* = λ₀*g*: the two functions have the same shape.

**Step 10 — No photon beats the branching ratio.** For a general atom the same steps (leak coefficient Γ<sub>tot</sub>/2, feed −√Γ<sub>*b*</sub> ξ) turn (★) into *c*<sub>*e*</sub>(*T*) = −√Γ<sub>*b*</sub> ∫₀<sup>*T*</sup> *f*(*t*) ξ(*t*) *dt* with the atom's "listening" weight *f*(*t*) = *e*<sup>−Γ<sub>tot</sub>(*T*−*t*)/2</sup>. A photon envelope may be complex, so first note that *f* > 0 and that adding complex numbers with different phases can only shorten the sum: \|∫*f*ξ *dt*\| ≤ ∫*f* \|ξ\| *dt*. Then apply Step 9 to the real functions *f* and \|ξ\|, with ∫\|ξ\|² *dt* = 1 and ∫₀<sup>*T*</sup> *f*² *dt* = (1 − *e*<sup>−Γ<sub>tot</sub>*T*</sup>)/Γ<sub>tot</sub> (the Step 5 integral with Γ → Γ<sub>tot</sub>):

> *P*<sub>abs</sub> ≤ Γ<sub>*b*</sub> · (1 − *e*<sup>−Γ<sub>tot</sub>*T*</sup>)/Γ<sub>tot</sub> · 1 = (Γ<sub>*b*</sub>/Γ<sub>tot</sub>)(1 − *e*<sup>−Γ<sub>tot</sub>*T*</sup>) < Γ<sub>*b*</sub>/Γ<sub>tot</sub> &nbsp;&nbsp; (SI)

Equality holds only when ξ has the same shape as *f* (and one constant phase), i.e. for the time-reversed photon.

**Check:** at Γ<sub>tot</sub>*T* = 5 the bound gives 99.33% for a two-level line, and, with 3p's branching ratios (computed with the nucleus held fixed) Γ<sub>3p→1s</sub>/Γ<sub>tot</sub> = 1.6734/1.8980 = 88.17% and Γ<sub>3p→2s</sub>/Γ<sub>tot</sub> = 0.2246/1.8980 = 11.83% (rates in 10⁸ s⁻¹), 88.17% × 0.9933 ≈ 87.6% for `1s → 3p` and 11.83% × 0.9933 ≈ 11.75% (shown as 11.8%) for `2s → 3p`, matching the note. ✓

</details>

</details>

</details>

---

## 6.2 Time Compression (10⁶–10⁹ Cycles vs. 24 Simulated Cycles) & Lorentzian Lineshape {#time-compression}

Electromagnetic coupling is weak: its strength is set by the fine-structure constant α ≈ 1/137 of [Chapter 3](tut:03). So an excited atom rings for a very long time before it has emitted its photon, and real atomic photons last millions of optical cycles or more. The photon's duration is set by the **lifetime** of the upper level of the transition, not by the photon's energy. The number of optical cycles in one lifetime is *N* = ω₀/(2πΓ<sub>tot</sub>). It is the number of cycles per second (the transition frequency ω₀/2π) times the lifetime 1/Γ<sub>tot</sub>, where Γ<sub>tot</sub> is the upper level's total decay rate.

A worked example is **Lyman-α**, the `1s → 2p` line (the first line of the ultraviolet Lyman series). Its upper level lives τ = 1.595 ns, which spans *N* ≈ **3.94 × 10⁶ cycles**. **H<sub>α</sub>** is the red *n* = 2 ↔ 3 line (the first line of the Balmer series). Two transitions at the H<sub>α</sub> energy give very different photon durations, because they have different upper levels:

| Transition | Upper level and its lifetime | Cycles *N* |
| :--- | :--- | :--- |
| `1s → 2p` (Lyman-α) | 2p, τ = 1.595 ns | ≈ 3.94 × 10⁶ |
| `2p → 3s` (H<sub>α</sub> energy) | 3s, τ(3s) = 158.3 ns | ~7.23 × 10⁷ |
| `2s → 3p` (H<sub>α</sub> energy) | 3p, τ(3p) = 5.27 ns | ~2.41 × 10⁶ |

3p empties mostly into 1s, which is why its lifetime is short. Across all the optical lines the app offers (shells *n* = 1 to 7), *N* runs from about 1.6 × 10⁶ (e.g. `6s → 7p`) to about 6 × 10⁸ (`2p → 7s`, whose 7s upper level lives about 0.8 μs).

Simulating millions of cycles cycle-by-cycle in real time would take hours. To keep individual light oscillations and Bohmian trajectories clearly visible, `electron_orbitals.html`:
1. Computes and reports the **exact decay-based quantities** of the upper level (the theory behind them is due to Weisskopf and Wigner): total rate Γ<sub>tot</sub> (in s⁻¹), linewidth Γ<sub>tot</sub>/2π (in Hz), lifetime τ = 1/Γ<sub>tot</sub> (in ns, which sets the photon's real duration), and natural cycles *N*, plus the branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub>.
2. Renders the pulse **time-compressed**: the same shape, but with the decay rate raised to Γ<sub>sim</sub> = 5/*T*, so that the photon lasts five simulated lifetimes in *N*<sub>sim</sub> = 24 cycles. At *t* = 0 the envelope starts at *e*<sup>−2.5</sup> ≈ 8.2% of its peak field ℰ₀ (the pulse's largest electric-field strength). It surges in the final quarter and snaps off at *t* = *T*.

### Natural Lorentzian Lineshape & Spectroscopy Broadening
A wave that fades as *e*<sup>−Γ*t*/2</sup> has a **Lorentzian** spectrum ([Chapter 3, §3.4](tut:03)): a sharp peak with long wings, whose full width at half maximum is Γ. The atom's own absorption line has exactly this shape and width, its **natural linewidth**. The matched single photon has the same spectrum, because it is the atom's emission run backwards.

Now detune the photon: its carrier frequency ω<sub>L</sub> differs from the atom's transition frequency ω₀ by the **detuning** Δω = ω<sub>L</sub> − ω₀. The photon is **red-detuned** when its frequency lies below the atom's (Δω < 0) and blue-detuned when it lies above (Δω > 0).

The app's **Detuning** setting `det` (slider range −2.5 to +2.5) measures Δω in units of Γ<sub>tot</sub>/2, half the natural linewidth: `det = 1` means the photon is detuned by Γ<sub>tot</sub>/2. (In the compressed animation the unit is Γ<sub>sim</sub>/2, because the animated photon has the decay rate Γ<sub>sim</sub> instead of Γ<sub>tot</sub>.)

Solving the cascade equation for a detuned photon gives the absorption probability. It again falls off as a Lorentzian in Δω, but twice as wide as the natural line. It drops to half at Δω = ±Γ<sub>tot</sub> (half-width Γ<sub>tot</sub>), so its full width at half maximum is 2Γ<sub>tot</sub>. The reason is that the photon's width and the atom's width add. In the app's units:

> *P*<sub>abs</sub>(Δω) = (Γ<sub>*b*</sub>/Γ<sub>tot</sub>) / [ 1 + (Δω / Γ<sub>tot</sub>)² ] = (Γ<sub>*b*</sub>/Γ<sub>tot</sub>) / (1 + `det`²/4) &nbsp;&nbsp; (SI)

For a long photon this gives the following fractions of the best-case absorption (multiply each by the branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub>), for the whole range of the slider:

| `det` (Δω in units of Γ<sub>tot</sub>/2) | Relative absorption 1 / (1 + `det`²/4) |
| :--- | :--- |
| 0 | 100% |
| ±1 | 80% |
| ±1.5 | 64% |
| ±2 | 50% |
| ±2.5 | 39% |

The numbers are symmetric because the formula depends only on `det`². The app's photon is truncated (Γ*T* = 5), which changes them slightly: 81.4% at `det = 1` and 65.1% at `det = −1.5`, instead of 80% and 64%.

The two demos at the end of this section let you compare: for `1s → 2p,+1` the note reads 99.3% at `Detuning = 0` and about 65% at `Detuning = −1.5`. A classical Θ = π pulse ([Chapter 5](tut:05)) with the same envelope would leave only ~41% in 2p at this detuning. The classical pulse rotates the atom by a fixed angle, and detuning tilts that rotation off course. A single photon carries just one quantum, so there is no angle to over- or under-rotate. *(In warm gas-phase spectra, the spread of atomic and molecular speeds also adds Gaussian **Doppler broadening** on top of this **natural linewidth**.)*

<details>
<summary>Level 1 · Picture: why a fading wave has a Lorentzian spectrum</summary>

A wave that rings forever has one exact frequency. A wave that fades away within a time of about 1/Γ is a blend of nearby frequencies spread over a range of about Γ: the shorter the ringing, the broader the blend (the **time–bandwidth** trade-off). For a wave that fades *exponentially*, the blend has the bell-like **Lorentzian** shape, with long wings on both sides.

Absorbing the photon needs two blends of frequencies to line up: the photon's own, and the range the atom responds to. Both come from the same exponential fade, so both have the natural width. Detune the photon and the two blends slide apart. Their tolerances add, so the absorption curve is a Lorentzian twice as wide as the natural line. It falls to half only when the photon is detuned by the full decay rate Γ.

```figure
{"kind": "fourier-pulse", "envelope": "exp", "caption": "Top: a wave fading as e^(−Γt/2). Bottom: its spectrum, a Lorentzian. Lengthen the decay time and the line gets narrower; the readout gives the line's full width at half maximum, Γ."}
```

<details>
<summary>Level 2 · Key idea: the Γ²/(Γ² + Δω²) line for a long photon</summary>

Take a two-level atom (Γ<sub>*b*</sub> = Γ<sub>tot</sub> = Γ) and the time-reversed photon ξ = *C e*<sup>−Γ*u*/2</sup>, where *u* = *T* − *t* is "how long before the end" and *C* is its normalization constant. With detuning Δω = ω<sub>L</sub> − ω₀, the atom's own phase clock (frequency ω₀) and the photon's carrier (frequency ω<sub>L</sub>) drift out of step at the rate Δω. Watched from a frame that turns with the photon's carrier (as in the rotating frame of [Chapter 5](tut:05)), the excited amplitude therefore keeps turning at the rate Δω while it leaks, so the leak rate in the cascade equation becomes the complex number Γ/2 − *i*Δω. The same integrating factor as in (★) of [Integrating factor and the branching-ratio bound](tut:06#box-cascade-key) then gives

> *c*<sub>*e*</sub>(*T*) = −√Γ *C* ∫₀<sup>*T*</sup> *e*<sup>−(Γ − *i*Δω)*u*</sup> *du* &nbsp;&nbsp; (SI)

For a photon long enough that its truncation does not matter (*T* → ∞, so *C*² → Γ), the integral is 1/(Γ − *i*Δω), and squaring gives a Lorentzian of half-width Γ (full width 2Γ at half maximum):

> *P*<sub>abs</sub>(Δω) = Γ² / (Γ² + Δω²) = 1 / [ 1 + (Δω/Γ)² ] &nbsp;&nbsp; (SI)

- **Intuition for the half-width Γ (not Γ/2):** the atom's memory fades as *e*<sup>−Γ*u*/2</sup> and the photon's tail fades as *e*<sup>−Γ*u*/2</sup>. Their product fades as *e*<sup>−Γ*u*</sup>, at the full rate Γ, and the spectrum of that faster fade is twice as wide.
- **In the app's units:** `det` counts detuning in units of Γ/2, so Δω = `det` × Γ/2 and (Δω/Γ)² = `det`²/4. At `det = −1.5`: 1/(1 + 2.25/4) = 1/1.5625 = 0.64. At `det = 1`: 1/(1 + 0.25) = 0.80.
- **Why the app shows 65.1%, not 64%:** the app's photon lasts only Γ*T* = 5, and the finite *T* slightly changes the number.
- **Several decay channels:** multiply by the branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> (and use Γ = Γ<sub>tot</sub>), as in the main formula above.

Full algebra: [Where the Lorentzian comes from](tut:06#box-cascade-lorentzian).

<details>
<summary>Level 3 · Full derivation: where the Lorentzian comes from {#box-cascade-lorentzian}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (\|*a* + *ib*\|² = *a*² + *b*², \|*e*<sup>*i*θ</sup>\| = 1), the phase clock *e*<sup>−*iEt*/*ħ*</sup> of a stationary state ([Separating space and time](tut:01#box-sep-vars-key)), [T3 · First-order linear ODEs](tut:08#T3) (the integrating factor with a complex rate), [T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8) (an exponential decay has a Lorentzian spectrum), and (★) with *C*² = Γ/(1 − *e*<sup>−Γ*T*</sup>) from [From the leaky bucket to the photon](tut:06#box-cascade-photon).

**Step 1 — Restore the phase clocks.** The cascade equation of §6.1 was written for a resonant photon with the fast phases removed. Put them back, measuring energies from the initial (ground) level: the excited amplitude turns at its own Bohr frequency ω₀ (its phase clock *e*<sup>−*i*ω₀*t*</sup>), and the photon's field carries its carrier phase *e*<sup>−*i*ω<sub>L</sub>*t*</sup>:

> *dc*<sub>*e*</sub>/*dt* = −(*i*ω₀ + Γ/2) *c*<sub>*e*</sub> − √Γ ξ(*t*) *e*<sup>−*i*ω<sub>L</sub>*t*</sup> &nbsp;&nbsp; (SI)

**Step 2 — Follow the photon's carrier.** Write *c*<sub>*e*</sub>(*t*) = *ĉ*(*t*) *e*<sup>−*i*ω<sub>L</sub>*t*</sup>, i.e. watch the amplitude from a frame turning with the carrier. The product rule gives *dc*<sub>*e*</sub>/*dt* = (*dĉ*/*dt* − *i*ω<sub>L</sub>*ĉ*) *e*<sup>−*i*ω<sub>L</sub>*t*</sup>. Insert this into Step 1 and divide both sides by *e*<sup>−*i*ω<sub>L</sub>*t*</sup>: *dĉ*/*dt* − *i*ω<sub>L</sub>*ĉ* = −(*i*ω₀ + Γ/2)*ĉ* − √Γ ξ(*t*). Move −*i*ω<sub>L</sub>*ĉ* to the right and use Δω = ω<sub>L</sub> − ω₀:

> *dĉ*/*dt* + (Γ/2 − *i*Δω) *ĉ* = −√Γ ξ(*t*) &nbsp;&nbsp; (SI)

Because \|*e*<sup>−*i*ω<sub>L</sub>*t*</sup>\| = 1, \|*c*<sub>*e*</sub>\|² = \|*ĉ*\|². At resonance (Δω = 0) this is exactly §6.1's equation; with detuning, the leak coefficient has simply become the complex number Γ/2 − *i*Δω. The integrating factor *e*<sup>(Γ/2 − *i*Δω)*t*</sup> works unchanged (T3), so (★) keeps its form with the weight *e*<sup>−Γ(*T*−*t*)/2</sup> replaced by *e*<sup>−(Γ/2 − *i*Δω)(*T*−*t*)</sup>.

**Step 3 — Insert the photon and count time backwards.** Substitute *u* = *T* − *t* (so *dt* = −*du*, and *t* = 0 ↔ *u* = *T*, *t* = *T* ↔ *u* = 0; the minus sign of *dt* is absorbed by swapping the limits). The photon is ξ = *C e*<sup>−Γ*u*/2</sup> and the weight is *e*<sup>−(Γ/2 − *i*Δω)*u*</sup>; their exponents add:

> *ĉ*(*T*) = −√Γ *C* ∫₀<sup>*T*</sup> *e*<sup>−(Γ − *i*Δω)*u*</sup> *du* &nbsp;&nbsp; (SI)

**Step 4 — Do the integral.** With *k* = Γ − *i*Δω, the antiderivative of *e*<sup>−*ku*</sup> is −*e*<sup>−*ku*</sup>/*k*, so

> *ĉ*(*T*) = −√Γ *C* [1 − *e*<sup>−(Γ − *i*Δω)*T*</sup>] / (Γ − *i*Δω) &nbsp;&nbsp; (SI)

**Step 5 — The long-photon limit.** The bracket's second term has size \|*e*<sup>−(Γ − *i*Δω)*T*</sup>\| = *e*<sup>−Γ*T*</sup> (the *i*Δω part only rotates it), so for *T* → ∞ the bracket → 1 and *C*² = Γ/(1 − *e*<sup>−Γ*T*</sup>) → Γ. Using \|Γ − *i*Δω\|² = Γ² + Δω²:

> \|*c*<sub>*e*</sub>\|² = Γ · Γ / (Γ² + Δω²) = Γ²/(Γ² + Δω²) &nbsp;&nbsp; (SI)

**Step 6 — Half-width and the app's units.** The line falls to ½ where Δω² = Γ², i.e. at Δω = ±Γ: half-width Γ, full width at half maximum 2Γ, twice the natural linewidth Γ. With Δω = `det` × Γ/2 it reads 1/(1 + `det`²/4).

**Step 7 — Why exponentials and Lorentzians come together.** The same function 1/(Γ − *i*Δω) = ∫₀<sup>∞</sup> *e*<sup>−Γ*u*</sup> *e*<sup>+*i*Δω*u*</sup> *du* is the spectral amplitude (Fourier transform, T8) of the one-sided fade *e*<sup>−Γ*u*</sup>, which is why exponential decay and Lorentzian lines always come together. The fade rate here is Γ, the sum of the photon's Γ/2 and the atom's Γ/2, which is why this line is twice as wide as the atom's own.

**Check:** at resonance Δω = 0 the long-photon line gives *P*<sub>abs</sub> = 1, and at Δω = ±Γ (`det` = ±2) it gives ½. Keeping *T* = 5/Γ instead of ∞ and evaluating the Step 4 bracket and *C*² exactly, *P*<sub>abs</sub> = Γ²\|1 − *e*<sup>−(Γ − *i*Δω)*T*</sup>\|² / [(1 − *e*<sup>−Γ*T*</sup>)(Γ² + Δω²)] gives 99.33% at `det = 0`, 65.1% at `det = −1.5` and 81.4% at `det = 1`, the values the note shows. ✓

</details>

</details>

</details>

Load the two demos below and read the note under the controls after each run. The animation always shows the case in which the photon is absorbed; the odds of that case appear in the note, and [§6.3](tut:06#entanglement) explains how to read them.

```demo
{
  "label": "Single-photon time-reversed wavepacket (1s → 2p,+1)",
  "caption": "Watch the E(t) gizmo grow exponentially as e^(+Γt/2), driving most of the absorption in the final 25% before the abrupt cutoff (odds 99.3%).",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 50,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|2|1",
    "pol": "sp",
    "detuning": 0,
    "fire": true
  }
}
```

```demo
{
  "label": "Red-detuned single photon (Detuning = −1.5 Γ/2)",
  "caption": "Red-detuning by −1.5 (in Γ_sim/2 units) lowers the odds to ~65% (see the note), compared with 99.3% in the Detuning = 0 demo above. The animation shows the absorbed branch, which still ends in |2p,+1⟩.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 50,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|2|1",
    "pol": "sp",
    "detuning": -1.5,
    "fire": true
  }
}
```

---

## 6.3 What the Animation Shows: Post-Selection, Branch Match & Entanglement {#entanglement}

This section explains two things you see in **Single photon** mode. First, the animation is **post-selected**: it keeps only the runs in which the photon was absorbed (the outcome we are interested in) and shows what the atom does in those runs. The real odds of that outcome are printed in the note below the controls. Second, the **Branch match** readout is the fraction of your chosen starting state and polarization that can take part in the chosen transition at all. It reads 100% when everything you set up can couple. It reads less when selection rules, an orbital far from resonance, or Zeeman splitting block part of the state or of the polarization. The animation shows only the part that can take part. The odds come first below, because they matter in every run; Branch match follows.

### Conditioned on Absorption: What the Animation Shows vs. What the Note Reports {#conditioned-on-absorption}
The animation answers one question: *what does the electron do during this transition, given that it happened?* So it always ends 100% in the target state. The note gives the real odds, computed from the cascade equation (§6.1) for the actual photon, detuning and polarization. It reports three things:
- **The branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> caps the absorption.** The photon couples only through the channel back to your initial state, but the upper level drains through all of its channels while it fills. Most hydrogen levels above *n* = 2 have several channels, so even a perfect resonant photon is absorbed only partly.
- **Inelastic (Raman) scattering** is one way a run can end instead. *Inelastic* means the light comes out with a different energy. While excited, the atom can decay to a *different* lower level, emitting a different photon. This is the idea behind Raman spectroscopy in chemistry: a photon goes in, a photon of different energy comes out, and the sample is left in a different state. The note lists each level the atom can end in this way, with its probability.
- **The elastic outcome** is the other way. The photon passes by or is re-emitted with the same energy, and the atom ends back where it started.

| Transition (resonant, matched polarization) | Absorbed | Best case Γ<sub>*b*</sub>/Γ<sub>tot</sub> | Raman (atom ends elsewhere) |
| :--- | :--- | :--- | :--- |
| `1s → 2p,+1` | 99.3% | 100% | — |
| `1s → 3p,+1` | 87.6% | 88.2% | 20.2% in 2s (via 3p → 2s, H<sub>α</sub>) |
| `1s → 4p,+1` | 83.3% | 83.9% | 19.3% in 2s, 6.1% in 3s, 0.7% in 3d |
| `2s → 3p,0` | 11.8% | 11.8% | 20.2% in 1s (via 3p → 1s, Lyman-β) |
| `2p,+1 → 3d,0` (σ⁻) | 16.6% | 16.7% | 26.8% in other 2p sublevels |

(Lyman-β is the name of the ultraviolet 3p → 1s line; H<sub>α</sub>, the red *n* = 3 → 2 line, was named in §6.2.)

**Worked example, `1s → 3p`.** When the photon has fully arrived, 3p holds 87.6% of the probability. That number is a snapshot, not the final state. An excited atom decays on its own afterwards, and about 12% of 3p's decays go to 2s (the rest go back to 1s). The Raman column asks a different question: how likely is it that the atom *ever* ends in 2s? It counts the decays that happen while the photon is still arriving as well as the later decay of the excited atom. That probability is 20.2%.

In general, "Absorbed" is the upper-level population when the photon has fully arrived. The Raman column counts every decay into another level, both while the photon is still arriving and afterwards. The two columns answer different questions. So they can add up to more than 100% (for `1s → 3p`, 87.6% + 20.2% = 107.8%), and a Raman number can exceed the shortfall in absorption.

Notice that `1s → 3p` ends in 2s exactly as often as `2s → 3p` ends in 1s (both 20.2%). That is microscopic **reciprocity**: the Raman process from 1s to 2s and its reverse from 2s to 1s go through the same two couplings (1s–3p and 2s–3p), so they are equally likely.

```demo
{
  "label": "Branching ratio and Raman scattering (1s → 3p,+1)",
  "caption": "Load it and read the note below the controls: about 87.6% absorbed into 3p (at most the branching ratio, about 88%), and about 20% of the runs end in 2s. The animation shows only the absorbed branch. Compare with the 99.3% of the 1s → 2p demo.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 50,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|3|1",
    "pol": "sp",
    "detuning": 0,
    "fire": true
  }
}
```

The absorbed branch is drawn as a smooth (coherent) superposition of the starting and target orbitals, so the cloud sloshes back and forth with **quantum beats** ([Chapter 1, §1.3](tut:01)). The target weight grows on the schedule the cascade equation gives: \|*c*<sub>*e*</sub>(*t*)\|², scaled so that its peak is 100%.

### Branch Match: Which Part of Your Set-Up Can Couple
In **Single photon** mode the atom and the light exchange exactly one photon, between the starting level and the target. So no second photon can lift the electron further, or step it on from one Zeeman sublevel to the next. You are still free to choose *any* starting superposition and *any* polarization vector **ε**. Often only part of that set-up can couple to the transition: selection rules, orbitals far from resonance, or Zeeman splitting can block the rest. The **Branch match** readout beneath **Wavepacket** tells you how much couples. Click **Match** beside the polarization chips to set **ε** to the polarization the transition needs.

The photon contains a spread of frequencies around the transition frequency ω₀. In the compressed animation its half-width is `bw` = Γ<sub>sim</sub>/2 (Γ<sub>sim</sub> is the compressed decay rate of [§6.2](tut:06#time-compression)). Inside this band the simulator checks which parts of your starting state, and which parts of your polarization, can take part. Branch match is the product of the two fractions. Four cases show how it works:
- **A spectator orbital.** A **spectator** is a part of the starting state that does not take part in the transition, because it has no transition within `bw` of the chosen line. For example, drive `1s → 3p` starting from `0.98 |1s⟩ + 0.20 |2p⟩`. The `0.20 |2p⟩` part simply sits there while the photon passes it by (a Zeeman sublevel far off resonance at large *B*<sub>*z*</sub> behaves the same way). In the runs where the photon is absorbed, the atom must have been in 1s, which has weight `0.98² ≈ 96%`. So **Single photon** keeps only the active orbital (`|1s⟩ → |3p⟩`), and Branch match is about 96%. **Coherent EM wave** mode is different: a laser wave is practically unchanged by giving up one photon, so it keeps no record of the absorption, and the `0.20 |2p⟩` spectator stays in the superposition.
- **Unresolved Zeeman levels** (*B*<sub>*z*</sub> = 0, or a weak field whose Zeeman splitting is much smaller than `bw`). All magnetic sublevels (*m* = −1, 0, +1) overlap in energy within the photon's spectrum. Linear **x̂** = (σ⁺ + σ⁻)/√2 ([Chapter 3](tut:03)) then matches **100%** and excites a genuine coherent `2p_x` superposition. When *B*<sub>*z*</sub> ≠ 0, this superposition **precesses**: its orientation turns around the field axis (the Larmor precession of [Chapter 2](tut:02)).
- **Resolved Zeeman levels** (splitting well above `bw`, e.g. `1s → 2p, Δm = −1` at *B*<sub>*z*</sub> = 0.05 a.u. with `pol = x`). The σ⁺ line lies well outside `bw`, so the transition couples *only* to σ⁻. The opposite polarization (σ⁺ here) shows **0% match (blocked)**. Linear **x̂** is half σ⁻, so it gives **Branch match = 50%**. If part of the electron state is also a spectator, the two fractions multiply.
- **Stimulated emission picks one handedness** (e.g. `2p,+1 → 1s · stim. emit` with `pol = x`). Going from 2p,+1 to 1s the atom must give up one unit of angular momentum ([Chapter 4](tut:04)). So only σ⁺ light can stimulate this emission, never σ⁻: on the way down the transition couples only to σ⁺.

So the app does not quietly strengthen the photon until everything couples. Nor does it draw a superposition that would vanish once the photon is ignored (the optional part at the end of this section explains why it would). Instead, `electron_orbitals.html` **keeps only the active part of the electron state and of ε**; that part of **ε** is called **ε**<sub>int</sub>. It animates only the **post-selected branch**: the runs in which the transition happened.

The next two demos use fields above the 20 T lab range, so they switch on the *B*<sub>*z*</sub> slider's Toy range (11.8 kT and 94 T; [Chapter 9](tut:09) explains what fields that strong really do to the atom). These fields look huge next to a laboratory magnet. But the compressed 24-cycle photon is very broad in frequency (`bw` ≈ 6 × 10⁻³ a.u.). The 94 T field (*B*<sub>*z*</sub> = 0.0004 a.u.) separates the σ⁺ and σ⁻ lines by only about 6% of `bw`, while the 11.8 kT field (*B*<sub>*z*</sub> = 0.05 a.u.) separates them by about eight times `bw`. A real photon lasting millions of cycles is far narrower in frequency and would resolve a far smaller splitting.

```demo
{
  "label": "Zeeman-resolved linear x → 50% σ⁻ branch (B_z = 0.05 a.u.)",
  "caption": "At B_z = 0.05 a.u. (11.8 kT), σ⁻ (2p,−1) and σ⁺ (2p,+1) are resolved well outside bw: Branch match reads 50% (only the σ⁻ half of x couples), and the E(t) gizmo rotates cleanly as σ⁻.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0.05,
  "tilt": 75,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|2|1|-1",
    "pol": "x",
    "detuning": 0,
    "fire": true
  }
}
```

```demo
{
  "label": "Zeeman splitting smaller than the photon bandwidth (B_z = 0.0004 a.u.): unresolved 100% match → precessing 2p_x",
  "caption": "Here B_z ≈ 94 T gives a Zeeman splitting far smaller than bw: both σ⁺ and σ⁻ overlap, Branch match = 100%, and x-pol excites a real Larmor-precessing 2p_x superposition!",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0.0004,
  "tilt": 85,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|2|1|-1",
    "pol": "x",
    "detuning": 0,
    "fire": true
  }
}
```

### Advanced (optional): Atom–Photon Entanglement vs. Mixed States, or Why We Display Just One Branch
This part is optional on a first read. It needs four words from quantum optics:
- A **Fock state** has a definite number of photons: \|1⟩ is exactly one photon, \|0⟩ is no photon at all (the **vacuum**). A single photon is a Fock state, and it has no definite wave phase.
- A **coherent state** is what a laser makes: a superposition of many different photon numbers with a well-defined wave phase. It behaves like the classical wave of [Chapter 3](tut:03) and [Chapter 5](tut:05), and taking one photon out of it leaves it practically unchanged, so it keeps no record of whether the atom absorbed.
- Two systems are **entangled** when their joint state cannot be written as "a state of the atom" combined with "a state of the photon": what the atom is doing is tied to what the photon is doing.
- **Post-selection** means keeping only the runs with a particular outcome (here: the photon was absorbed) and describing the atom within that subset.

Why doesn't sending one **x̂**-polarized photon onto a Zeeman-resolved atom put the **atom alone** into a coherent superposition `a|2p, −1⟩ + b|1s, 0⟩`? Because in **quantum electrodynamics (QED)**, the quantum theory of light, the photon itself is a quantum object, and the atom becomes entangled with it.

In words: after the photon has interacted with the atom, the atom and the photon share one joint state. In the Zeeman-resolved example, the σ⁻ half of an **x̂**-polarized photon is absorbed (taken as complete, for simplicity: the atom ends in 2p,−1 and no photon is left), while the σ⁺ half passes by (the atom stays in 1s and a photon is still there). What the atom is doing is therefore tied to what the photon is doing.

If we ignore the photon, the atom alone is no longer in a coherent superposition but in a **mixture**: excited with some probability, or in its starting state with some probability, with no definite relative phase and so no quantum beats. If instead we measure the photon in a suitable way and keep only the runs with one particular result, the interference comes back (**quantum erasure**). The animation shows one coherent branch, the analogue of such a post-selected set. Its beat phase is a choice: a single photon (a one-photon Fock state) has no definite wave phase, so the animation draws the beats with one arbitrary phase. Averaging the animation over all phases would cancel the beats and leave the mixture.

<details>
<summary>Level 1 · Picture: a which-way label on every path</summary>

Think of water waves leaving two gaps in a barrier. When the two waves keep a fixed phase relation, they overlap into stripes of high and low water (interference). Now attach a small **label** to each wave that says which gap it came from. As soon as such a label exists, the stripes disappear, even if nobody ever reads the label: it is a record of which path was taken, and records of different paths cannot overlap.

In the atom the photon is the label. In one outcome the atom has absorbed the photon (no photon is left); in the other it has not (a photon is still there). "No photon" and "one photon" are different, non-overlapping states, so they tag the two atomic states like labels on the two paths. If we ignore the photon, the atom is left in a **mixture**, with no stripes (no quantum beats). Now read the label in a cleverer way, as a sum or a difference of "no photon" and "one photon", and sort the runs by what you read: within each sorted set the stripes come back. That is quantum erasure.

*(For a geometric preview of this same contrast, see [§1.2](tut:01#axis-eigenstates) and [Rotating 2p states onto the x and y axes](tut:01#box-xy-key), where a coherent sum of 2p<sub>*x*</sub>, 2p<sub>*y*</sub>, 2p<sub>*z*</sub> is a tilted dumbbell while an incoherent mixture is spherical.)*

```figure
{"kind": "phase-beats", "caption": "Left: the phase clocks of two states in a coherent superposition, drawn as two arrows laid tip to tail, with their sum as the third arrow. Right: the probability density at a point where both orbitals have the same value. It beats around the dashed line, which is the constant level that a mixture of the same two states would give (no beats). The sliders set the energy gap and the weight of the second state."}
```

<details>
<summary>Level 2 · Key idea: the joint state, the mixture and the partial trace {#box-entangle-key}</summary>

Write \|*g*⟩ for the atom's starting state (1s in the example), \|*e*⟩ for its excited target state (\|2p, −1⟩ in the Zeeman-resolved example) and *a*, *b* for amplitudes with \|*a*\|² + \|*b*\|² = 1. After the interaction the atom and the photon share one joint state, with \|0⟩ meaning "no photon left" (absorbed) and \|1⟩ meaning "photon still there":

> \|Ψ<sub>total</sub>⟩ = *a* \|0⟩<sub>field</sub> \|*e*⟩<sub>atom</sub> + *b* \|1⟩<sub>field</sub> \|*g*⟩<sub>atom</sub>

(Even with a 100% matching polarization, the same happens part-way through the pulse or with partial detuning such as §6.2's `det = −1.5`: quantized single-photon evolution produces *a* \|0⟩\|*e*⟩ + *b* \|1⟩\|*g*⟩, so the atom's state is tied to the photon number, \|0⟩ or \|1⟩.)

One object describes both a coherent superposition and a mixture: the **density matrix** (or density operator) ρ̂, a small table with one row and one column per state. Its diagonal entries are the probabilities of each state (the **populations**); its off-diagonal entries, the **coherences**, record a definite relative phase between two states. In Dirac notation, \|*e*⟩⟨*g*\| marks the entry in row *e*, column *g* ([T7 · Operators, eigenvalues & Dirac notation](tut:08#T7)). The atom alone in a **pure coherent superposition** *a* \|*e*⟩ + *b* \|*g*⟩ has a density with an oscillating **interference cross-term** (Bohr quantum beats and time-varying Bohmian trajectories), with Δ*E* = *E*<sub>*e*</sub> − *E*<sub>*g*</sub> > 0, and its density matrix has non-zero coherences:

> \|ψ(**r**, *t*)\|² = \|*a*\|²\|ψ<sub>*e*</sub>\|² + \|*b*\|²\|ψ<sub>*g*</sub>\|² + 2 Re(*a*<sup>∗</sup> *b* *e*<sup>+*i*Δ*E t*</sup> ψ<sub>*e*</sub><sup>∗</sup> ψ<sub>*g*</sub>) &nbsp;&nbsp; (a.u.)

> ρ̂<sub>coh</sub> = \|ψ⟩⟨ψ\| = \|*a*\|² \|*e*⟩⟨*e*\| + \|*b*\|² \|*g*⟩⟨*g*\| + *ab*<sup>∗</sup> \|*e*⟩⟨*g*\| + *a*<sup>∗</sup>*b* \|*g*⟩⟨*e*\|

A **statistical mixture** ("excited state *e* with probability \|*a*\|², **or** ground state *g* with probability \|*b*\|²") has all coherences equal to zero, so there is no interference and no dipole beats. A single electron wavefunction cannot represent it:

> ρ̂<sub>mix</sub> = \|*a*\|² \|*e*⟩⟨*e*\| + \|*b*\|² \|*g*⟩⟨*g*\|

Ignoring the photon means adding up the atom's description over every possible photon state, the **partial trace** Tr<sub>field</sub>. Every cross-term between \|*e*⟩ and \|*g*⟩ is multiplied by ⟨0\|1⟩ = 0 because the two photon states are orthogonal, so the atom alone is in the mixture:

> ρ̂<sub>atom</sub> = Tr<sub>field</sub>(\|Ψ<sub>total</sub>⟩⟨Ψ<sub>total</sub>\|) = \|*a*\|² \|*e*⟩⟨*e*\| + \|*b*\|² \|*g*⟩⟨*g*\| = ρ̂<sub>mix</sub>

Full algebra: [Entanglement, the partial trace and quantum erasure](tut:06#box-entangle-erasure).

<details>
<summary>Level 3 · Full derivation: entanglement, the partial trace and quantum erasure {#box-entangle-erasure}</summary>

**You need:** [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (kets, bras, the inner product ⟨*a*\|*b*⟩ and orthonormal states, so ⟨0\|1⟩ = 0 and ⟨0\|0⟩ = ⟨1\|1⟩ = 1), [T1 · Complex numbers & Euler's formula](tut:08#T1) (the cross-term 2 Re(*z*) of a complex number *z*), and two facts stated here because that page does not cover them: the density operator of a pure state \|ψ⟩ is ρ̂ = \|ψ⟩⟨ψ\|, and the partial trace over the photon sums over an orthonormal set of photon states, Tr<sub>field</sub>(*X̂*) = ⟨0\|*X̂*\|0⟩ + ⟨1\|*X̂*\|1⟩, which leaves an operator that acts on the atom only.

**Step 1 — The joint state of the example.** Start with a 1-photon Fock state polarized along **x̂**: \|1<sub>*x*</sub>⟩ = (1/√2)(\|1<sub>σ⁻</sub>⟩ + \|1<sub>σ⁺</sub>⟩) hitting \|1s, 0⟩. Suppose, for simplicity, that the σ⁻ piece is absorbed completely (\|1<sub>σ⁻</sub>⟩\|1s⟩ → \|0⟩\|2p, −1⟩), while the σ⁺ piece passes unabsorbed (\|1<sub>σ⁺</sub>⟩\|1s⟩ → \|1<sub>σ⁺</sub>⟩\|1s⟩), leaving the **joint atom + photon state**:

> \|Ψ<sub>total</sub>⟩ = (1/√2) ( \|0⟩<sub>field</sub> \|2p, −1⟩<sub>atom</sub> + \|1<sub>σ⁺</sub>⟩<sub>field</sub> \|1s, 0⟩<sub>atom</sub> )

Notice the crucial distinction: **only the combined atom + photon system is in a coherent superposition**—the atom by itself is *entangled* with orthogonal photon states (\|0⟩ vs. \|1<sub>σ⁺</sub>⟩). With \|*e*⟩ = \|2p, −1⟩, \|*g*⟩ = \|1s, 0⟩, *a* = *b* = 1/√2 and \|1⟩ standing for \|1<sub>σ⁺</sub>⟩, this is the general form *a* \|0⟩\|*e*⟩ + *b* \|1⟩\|*g*⟩ of the Key idea.

**Step 2 — Coherent superposition versus mixture.** For the atom alone in the **pure coherent superposition** \|ψ⟩ = *a* \|*e*⟩ + *b* \|*g*⟩ there is a definite relative phase between \|*e*⟩ and \|*g*⟩. Its spatial probability density contains the oscillating interference cross-term, and its density matrix ρ̂<sub>coh</sub> = \|ψ⟩⟨ψ\| has the non-zero off-diagonal coherences *ab*<sup>∗</sup> \|*e*⟩⟨*g*\| + *a*<sup>∗</sup>*b* \|*g*⟩⟨*e*\| (multiply out (*a* \|*e*⟩ + *b* \|*g*⟩)(*a*<sup>∗</sup> ⟨*e*\| + *b*<sup>∗</sup> ⟨*g*\|)). The **statistical mixture** ρ̂<sub>mix</sub> = \|*a*\|² \|*e*⟩⟨*e*\| + \|*b*\|² \|*g*⟩⟨*g*\| describes classical uncertainty: all off-diagonal coherences are **zero**, so the spatial density is simply

> ρ<sub>prob</sub>(**r**, *t*) = \|*a*\|²\|ψ<sub>*e*</sub>\|² + \|*b*\|²\|ψ<sub>*g*</sub>\|² &nbsp;&nbsp; (a.u.)

with **no interference and no dipole beats**. A single electron wavefunction ψ(**r**, *t*) cannot represent a mixed state.

**Step 3 — Ignore the photon: the partial trace.** Ignoring the photon means adding up the atom's description over every possible photon state. Write the joint density operator out: \|Ψ<sub>total</sub>⟩⟨Ψ<sub>total</sub>\| = \|*a*\|² \|0⟩⟨0\| ⊗ \|*e*⟩⟨*e*\| + \|*b*\|² \|1⟩⟨1\| ⊗ \|*g*⟩⟨*g*\| + *ab*<sup>∗</sup> \|0⟩⟨1\| ⊗ \|*e*⟩⟨*g*\| + *a*<sup>∗</sup>*b* \|1⟩⟨0\| ⊗ \|*g*⟩⟨*e*\|, where ⊗ pairs the photon part with the atom part. Taking Tr<sub>field</sub> acts only on the photon factors: Tr(\|0⟩⟨0\|) = Tr(\|1⟩⟨1\|) = 1, but Tr(\|0⟩⟨1\|) = ⟨1\|0⟩ = 0 and Tr(\|1⟩⟨0\|) = ⟨0\|1⟩ = 0. Every cross-term between \|*e*⟩ and \|*g*⟩ is multiplied by such an inner product, because the photon states are **orthogonal** ("which-way" information: *zero* escaping photons tells you the atom absorbed and sits in \|*e*⟩; *one* escaping photon tells you it stayed in \|*g*⟩). All coherences vanish and the atom reduces to the **mixed state**

> ρ̂<sub>atom</sub> = \|*a*\|² \|*e*⟩⟨*e*\| + \|*b*\|² \|*g*⟩⟨*g*\|

**Step 4 — Rewrite the photon in the \|±⟩ basis.** Even though \|Ψ<sub>total</sub>⟩ is a genuine quantum superposition of the combined system, **looking only at the atom reveals zero interference between \|*e*⟩ and \|*g*⟩**. Why? Rewrite the general entangled state \|Ψ<sub>total</sub>⟩ = *a* \|0⟩\|*e*⟩ + *b* \|1⟩\|*g*⟩ (where \|0⟩ and \|1⟩ are the orthogonal photon states—vacuum vs. unabsorbed/orthogonal photon) using two new photon states, their equal-weight sum and difference \|±⟩ = (\|0⟩ ± \|1⟩)/√2 (so \|0⟩ = (\|+⟩ + \|−⟩)/√2 and \|1⟩ = (\|+⟩ − \|−⟩)/√2). Substituting and collecting the terms that share \|+⟩ or \|−⟩:

> \|Ψ<sub>total</sub>⟩ = (1/√2) \|+⟩ (*a* \|*e*⟩ + *b* \|*g*⟩) + (1/√2) \|−⟩ (*a* \|*e*⟩ − *b* \|*g*⟩)

The joint superposition contains **two complementary atomic superpositions**: *a* \|*e*⟩ + *b* \|*g*⟩ paired with \|+⟩, and its opposite-phase twin *a* \|*e*⟩ − *b* \|*g*⟩ paired with \|−⟩.

**Step 5 — The cross-terms cancel when the photon is ignored.**
- The \|+⟩ branch carries positive interference +2 Re(*a*<sup>∗</sup> *b* *e*<sup>+*i*Δ*E t*</sup> ψ<sub>*e*</sub><sup>∗</sup> ψ<sub>*g*</sub>).
- The \|−⟩ branch carries the opposite-sign interference term −2 Re(*a*<sup>∗</sup> *b* *e*<sup>+*i*Δ*E t*</sup> ψ<sub>*e*</sub><sup>∗</sup> ψ<sub>*g*</sub>).
- Whenever you trace over (ignore) the photon, you sum both complementary branches equally, and their opposite-sign interference terms **cancel each other out**, destroying all atomic interference.

**Step 6 — Restoring interference (quantum erasure).** Interference comes back only if we **measure the outgoing photon in the \|±⟩ states** and sort the atomic measurements by the photon's result (**coincidence counting**: recording atom and photon together, run by run). Keeping only the runs where the photon was found in \|+⟩ (or only \|−⟩) erases the which-way record, and the full interference fringes reappear within that subset. In the laboratory, measuring in sums and differences of two one-photon polarization or path states, (\|1<sub>*A*</sub>⟩ ± \|1<sub>*B*</sub>⟩)/√2, takes a polarizer or a 50/50 beam splitter; measuring in \|0⟩ ± \|1⟩ of photon *number* needs **homodyne detection**, which mixes the light with a strong reference laser of fixed phase, the local oscillator.

**Check:** take *a* = *b* = 1/√2 and, at one instant and one point, the beat phase *e*<sup>+*i*Δ*E t*</sup> = 1 with ψ<sub>*e*</sub> = ψ<sub>*g*</sub> = 1 (arbitrary units). The \|+⟩ branch atom *a* \|*e*⟩ + *b* \|*g*⟩ has density (1/√2 + 1/√2)² = 2, and the \|−⟩ branch (1/√2 − 1/√2)² = 0. The photon is found in \|+⟩ or \|−⟩ with probability ½ each, so ignoring the photon gives ½ · 2 + ½ · 0 = 1, which equals \|*a*\|² + \|*b*\|² = ½ + ½ = 1, the beat-free mixture value, while the \|+⟩ runs alone show the full interference (density 2, twice the mixture value). ✓

</details>

</details>

</details>

> **Simulation Summary:**
> - **Branch match** (electron-state fraction × polarization fraction) picks out the part of the electron state and of **ε** that can couple (**ε**<sub>int</sub>).
> - Within that part, the animation shows the **absorbed branch**, 100% by construction, drawn coherently and timed by the cascade model.
> - The note reports how often that branch really happens (**Branch match** × cascade absorption, never more than Γ<sub>*b*</sub>/Γ<sub>tot</sub>) and where the atom ends otherwise.
> - Stimulated emission (two photons) is shown the same way, without odds.
> - *(Optional part.)* The coherent starting + target superposition drawn mid-pulse is the analogue of what the quantum-eraser (\|+⟩) runs would show; ignoring the photon instead would give the beat-free mixture.

---

## 6.4 Deriving Over-the-Barrier Ionization (ℰ<sub>OBI</sub> = 1/(16*n*⁴)) {#obi}

**Ionization** removes the electron from the atom (13.6 eV for 1s, the ionization energy from general chemistry). The freed electron is in the **continuum**: unbound states with energy above zero, whose energies form a continuous range instead of discrete levels. The readout `continuum / higher n` reports the probability that is no longer in any of the bound orbitals the app tracks. Most of it is ionized electron, plus a little in shells too high to list.

Light can ionize in two ways. The electron can absorb photons whose total energy exceeds the ionization energy (**photoionization**; with several photons, **multiphoton ionization**). Or, in a strong enough field, the field itself can pull the electron out (**field ionization**). Field ionization is the subject of this section.

In **Coherent EM wave** mode, why does raising **Power**, or squeezing a pulse into too few optical cycles, tear the electron out of the atom? Squeezing a π-pulse into a short time *T* demands a strong peak field ℰ₀ ([Chapter 5](tut:05)). A strong field tilts the electron's energy landscape. On one side, the nucleus's pull then leaves only a finite barrier. Above a threshold field, the top of that barrier drops below the orbital's energy, and the electron can simply roll out.

*Notation:* ℰ₀ is the peak electric-field amplitude of the pulse (printed as E₀ in the app's readouts and in a few places below). *E*<sub>*n*</sub> = −1/(2*n*²) is always the **energy** of shell *n*, with the nucleus held fixed. Both are in **atomic units** ([Chapter 1, §1.1](tut:01); the conversions are collected in [Chapter 7](tut:07)): 1 hartree = 27.2 eV, so *E*<sub>1</sub> = −½ hartree = −13.6 eV. The result, derived in [Finding the barrier top and classical caveats](tut:06#box-obi-derivation), is the **over-the-barrier ionization (OBI)** threshold field:

> ℰ<sub>OBI</sub>(*n*) = 1 / (16 *n*⁴) &nbsp;&nbsp; (a.u.)

The field is in atomic units: 1 a.u. of field = 5.142 × 10¹¹ V/m. For the ground state (*n* = 1) the threshold is 1/16 a.u. ≈ 3.2 × 10¹⁰ V/m. That is the peak field of a laser of intensity about 1.4 × 10¹⁴ W/cm² (using *I* = ½*c*ε₀ℰ₀², [Chapter 3, §3.4](tut:03)). Below this field the electron can still escape slowly by **tunnelling**, the quantum leak through a barrier it does not have the energy to climb. Above it, the electron does not need to tunnel: it can spill straight over the lowered barrier.

This is a classical estimate. It uses the field-free energy *E*<sub>*n*</sub> and so ignores the **Stark shift**, the shift of the level's own energy caused by the field (the Stark effect of [§1.2](tut:01#condon-shortley)), and it ignores tunnelling. It marks roughly where ionization becomes easy, not a sharp cutoff.

The 1/*n*⁴ scaling is steep. For *n* = 1, ℰ<sub>OBI</sub> = 1/16 ≈ 0.0625 a.u.; for *n* = 3, ℰ<sub>OBI</sub> = 1/1296 ≈ 7.72 × 10⁻⁴ a.u., over 80 times lower. This is why highly excited **Rydberg** atoms (very large *n*) are field-ionized by very weak fields. For *n* = 30 the classical threshold 1/(16 × 30⁴) ≈ 7.7 × 10⁻⁸ a.u. is only about 4 × 10⁴ V/m, some 800,000 (30⁴) times weaker than for the ground state.

<details>
<summary>Level 1 · Picture: a tilted landscape</summary>

- Without a field, the electron sits in a funnel-shaped well dug by the nucleus's pull, deepest at the nucleus. Its energy *E*<sub>*n*</sub> is like a waterline partway down the funnel. To escape, it would have to climb all the way up to energy 0.
- A steady field adds a straight ramp that **tilts the whole landscape**. On the downhill side, the funnel wall now rises only to a finite **hilltop** (the barrier) and then falls away forever.
- A stronger field tilts harder and lowers the hilltop. When the hilltop sinks to the waterline *E*<sub>*n*</sub>, the electron spills over: that is over-the-barrier ionization.
- A larger orbital (bigger *n*) has its waterline much closer to the top: only 3.4 eV below it for the second shell, against 13.6 eV for 1s. It also reaches farther out, where the tilt has pushed the landscape down more. So a far gentler tilt is enough, which is where the steep 1/*n*⁴ comes from.

```figure
{"kind": "tilted-coulomb", "n": 2, "caption": "The Coulomb well along the field axis, tilted by the field. Raise the field until the barrier top drops to the n = 2 level line: above 1/256, about 0.0039 a.u., the level line and the electron dot turn red."}
```

<details>
<summary>Level 2 · Key idea: barrier top U<sub>max</sub> = −2√ℰ₀ and ℰ<sub>OBI</sub> = 1/(16n⁴)</summary>

Point the field so that the potential runs downhill toward +*z* (for the negative electron that means a field pointing along −*z*; the mirror-image choice just puts the barrier at *z* = −1/√ℰ₀ instead). Along that axis (*z* > 0 is the distance from the nucleus in Bohr radii *a*₀, atomic units), the electron's potential energy *U* is the Coulomb well plus a straight ramp of slope ℰ₀:

> *U*(*z*) = −1/*z* − ℰ₀*z* &nbsp;&nbsp; (a.u.)

The barrier top is where the slope vanishes, *dU*/*dz* = 1/*z*² − ℰ₀ = 0, at *z*<sub>top</sub> = 1/√ℰ₀. Putting that back into *U* gives the barrier height:

> *U*<sub>max</sub> = −2 √ℰ₀ &nbsp;&nbsp; (a.u.)

Setting *U*<sub>max</sub> equal to shell *n*'s energy *E*<sub>*n*</sub> = −1/(2*n*²) gives the classical threshold:

> ℰ<sub>OBI</sub>(*n*) = 1 / (16 *n*⁴) &nbsp;&nbsp; (a.u.)

This classical 1D estimate omits the Stark shift of the level, tunnelling, and the field's oscillation (a laser field reverses every half cycle); the full **Coherent EM wave** TDSE solver (§6.5) includes all three automatically. Full algebra: [Finding the barrier top and classical caveats](tut:06#box-obi-derivation).

<details>
<summary>Level 3 · Full derivation: finding the barrier top and classical caveats {#box-obi-derivation}</summary>

**You need:** single-variable derivatives (power rule *d*(*z*<sup>−1</sup>)/*dz* = −*z*<sup>−2</sup>; a point where the first derivative vanishes and the second is negative is a maximum), [T2 · Partial derivatives & ∇](tut:08#T2) (the gradient ∇*U* and saddle points in 3D), and [T10 · Field-tilted potentials](tut:08#T10) (the same tilted Coulomb well).

**Step 1 — Set up the tilted potential.** We derive this threshold with **first-year calculus**. Let the field point along −*z*. The electron's charge is negative, so the force on it points along +*z*, and its potential energy in the field is *U*<sub>field</sub> = −ℰ₀*z* ([Chapter 3](tut:03) writes *U* = +*e*ℰ*z* for a field along +*z*; flipping the field flips the sign). Along the +*z* axis (*z* > 0, atomic units), the total potential energy is Coulomb attraction plus this downhill ramp:

> *U*(*z*) = −1/*z* − ℰ₀ *z* &nbsp;(*z* > 0) &nbsp;&nbsp; (a.u.)

**Step 2 — Where is the hilltop?** At the top of the barrier the slope is zero. Differentiate term by term with the power rule: −1/*z* = −*z*<sup>−1</sup> has derivative +*z*<sup>−2</sup>, and −ℰ₀*z* has derivative −ℰ₀:

> *dU*/*dz* = +1/*z*² − ℰ₀ = 0 &nbsp;&nbsp; ⇒ &nbsp;&nbsp; *z*² = 1/ℰ₀ &nbsp;&nbsp; ⇒ &nbsp;&nbsp; *z*<sub>top</sub> = 1 / √ℰ₀ &nbsp;&nbsp; (a.u.)

(We keep the positive root because *z* > 0.) It is a maximum, not a minimum: the second derivative *d*²*U*/*dz*² = −2/*z*³ is negative for *z* > 0.

**Step 3 — How high is the hilltop?** Plug *z*<sub>top</sub> back into *U*(*z*). The first term is −1/*z*<sub>top</sub> = −√ℰ₀, and the second is −ℰ₀ · (1/√ℰ₀) = −√ℰ₀ (because ℰ₀ = √ℰ₀ · √ℰ₀):

> *U*<sub>max</sub> = −√ℰ₀ − √ℰ₀ = −2 √ℰ₀ &nbsp;&nbsp; (a.u.)

**Step 4 — When does the hilltop reach the waterline?** Over-the-barrier ionization starts as soon as the barrier top drops down to the bound orbital's energy *E*<sub>*n*</sub> = −1/(2*n*²). Set them equal, divide both sides by −2, then square both sides:

> −2 √ℰ₀ = −1 / (2*n*²) &nbsp;&nbsp; ⇒ &nbsp;&nbsp; √ℰ₀ = 1 / (4*n*²) &nbsp;&nbsp; ⇒ &nbsp;&nbsp; ℰ<sub>OBI</sub>(*n*) = 1 / (16 *n*⁴) &nbsp;&nbsp; (a.u.)

**Step 5 — Why the 1D axis is enough.** Off the axis, at the same *z*, the distance *r* from the nucleus is larger, so the Coulomb term −1/*r* is higher. The lowest pass out of the well is therefore on the axis. In 3D, *U*(**r**) = −1/*r* − ℰ₀*z* has ∂*U*/∂*x* = *x*/*r*³ and ∂*U*/∂*y* = *y*/*r*³, both zero on the *z*-axis, so at (0, 0, *z*<sub>top</sub>) the whole gradient ∇*U* is zero. There ∂²*U*/∂*x*² = ∂²*U*/∂*y*² = +1/*z*<sub>top</sub>³ > 0 (curved upward sideways) while ∂²*U*/∂*z*² = −2/*z*<sub>top</sub>³ < 0 (curved downward along the field): the barrier top is a **saddle point**, a maximum along *z* but a minimum sideways.

**Step 6 — What this classical estimate leaves out.**
- **Stark shift:** the field also moves the level itself, and Step 4 used the field-free *E*<sub>*n*</sub>. The 1s level is pushed slightly down, so it needs a somewhat stronger field: by a quoted second-order result the shift is −(9/4)ℰ₀² Ha, only −0.24 eV at ℰ₀ = 1/16, and solving −2√ℰ₀ = −½ − (9/4)ℰ₀² numerically raises the 1s threshold by about 4%, to ≈ 0.065 a.u. In *n* ≥ 2 some states move up and some down. The real threshold is therefore shifted a little from 1/(16*n*⁴), in either direction.
- **Tunnelling:** a quantum electron can leak *through* the barrier before the hilltop reaches the waterline, so real ionization starts somewhat earlier (at lower fields) than the classical threshold.
- **Oscillating field:** a laser field reverses direction twice per optical cycle, so the barrier appears alternately on the +*z* and −*z* sides. The static picture holds only while the field changes slowly compared with the electron's own motion.
- **Bottom line:** ℰ<sub>OBI</sub> = 1/(16*n*⁴) is a classical **estimate** of where ionization becomes easy, not a sharp law. The app's **Coherent EM wave** TDSE solver does not use this formula: it computes the electron's actual response, so Stark shifts, tunnelling and multiphoton ionization are all included automatically.

**Check:** for *n* = 2, ℰ<sub>OBI</sub> = 1/256, so *z*<sub>top</sub> = √256 = 16 *a*₀ and *U*<sub>max</sub> = −2/16 = −1/8 Ha, which is exactly *E*₂ = −1/(2 · 4) = −1/8 Ha. For *n* = 1, ℰ<sub>OBI</sub> = 1/16 gives *z*<sub>top</sub> = 4 *a*₀ and *U*<sub>max</sub> = −2 · ¼ = −½ Ha = *E*₁. ✓

</details>

</details>

</details>

### Ionization in the App's Two Modes

**Single photon mode.** A real photon lasts 10⁶–10⁹ cycles, so its field is weak and never comes near ℰ<sub>OBI</sub>. Squeezed into 24 animation cycles, the same photon would need a field above ℰ<sub>OBI</sub> if it were fed to a strong-field solver. So **Single photon** mode uses a simpler solver that follows only the starting and target orbitals (the cascade solver of §6.5). A photon tuned to a transition between two bound levels has less energy than the ionization energy of the level it starts from, and there is no second photon to carry the electron further. So the model keeps *every* transition *n* = 1..7 bound, with no false ionization caused by the time compression. The first demo below, **Clean higher-shell single photon**, shows this.

**Coherent EM wave mode at Power 1 or below.** This mode solves the full TDSE on a grid of points in space (§6.5), so it includes the continuum. Each transition has a reference Duration: the shortest Duration at which a π-pulse stays ionization-safe (54 cycles for `1s → 2p` at zero field). `Power = 1` at that Duration is the **shortest ionization-safe π-pulse** of [Chapter 5](tut:05), with an estimated continuum loss below about 0.6%. The **`1π`** button keeps Power at or below 1 by stretching the Duration when needed (the Duration slider runs from 4 to 400 cycles). In a magnetic field, each Δ*m* component of the light counts with its Zeeman-shifted photon energy.

**Coherent EM wave mode above Power 1.** Raising **Power** above 1 pushes ℰ₀ past the safe field. The pulse then drives real **photoionization**: probability flows into `continuum / higher n`, and the note gives an estimate of the loss. Take the **Strong-field ionization** demo below (`1s → 2p` at 10.204 eV, `Duration = 54`, `Power = 16`). Its peak field ℰ₀ reaches about 10× ℰ<sub>OBI</sub>(2). Once part of the electron is in *n* = 2, it is bound by only 3.401 eV, so one more 10.204 eV photon is enough to free it, as in the **photoelectric effect**. In total, two photons carry the electron from 1s past the 13.6 eV threshold, using the real 2p level as a stepping stone. This is **resonance-enhanced multiphoton ionization (REMPI)**, which chemists use to ionize chosen molecules for mass spectrometry. Load the **Power = 1** demo first and then the **Power = 16** demo, and watch the `continuum / higher n` readout rise.

```demo
{
  "label": "Clean higher-shell single photon (2p,+1 → 3d,+2)",
  "caption": "The cascade-timed absorbed branch carries electrons cleanly from ⟨r⟩ = 5 a0 (2p) to ⟨r⟩ = 10.5 a0 (3d) in 24 cycles with no ionization (odds 99.3%: 3d,+2 decays only back to 2p,+1).",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 55,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "2|1|3|2",
    "pol": "sp",
    "detuning": 0,
    "fire": true
  }
}
```

```demo
{
  "label": "Ionization-safe π-pulse (1s,0 → 2p, Power = 1)",
  "caption": "The same 1s → 2p pulse and Duration = 54 as the Power = 16 demo below, but at Power = 1: a Θ = π pulse at the ionization-safe field, with the continuum / higher n readout staying small (the app's estimate is about 0.6% or less).",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": "z",
    "duration": 54,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

```demo
{
  "label": "Strong-field ionization (1s,0 → 2p, Power = 16)",
  "caption": "Power = 16 drives 4× the ionization-safe field (ℰ₀ ≈ 10× ℰ_OBI(2)): Θ = 4π cycles the electron through 2p twice, a second 10.2 eV photon photoionizes ~7% (REMPI), and those Bohmian electrons stream outward!",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": "z",
    "duration": 54,
    "detuning": 0,
    "power": 16,
    "fire": true
  }
}
```

---

## 6.5 Under the Hood: Two Solvers (Optional, for the Curious) {#solvers}

`electron_orbitals.html` solves the TDSE in two different ways, one for each mode:
- A **basis expansion** writes the electron's state as a sum of a few known hydrogen orbitals (the superposition of [§1.2](tut:01#axis-eigenstates)) and follows only their complex weights over time. It is fast and exact as long as the electron stays in those few orbitals, which is the case for one weak photon.
- A **grid solver** stores the wavefunction's values at many points in space and steps the TDSE forward in tiny time steps. It is slower, but it can follow anything the field does to the electron, including ionization into the continuum, which no sum of a few bound orbitals can describe.

The first approach is the same idea as the basis sets of computational chemistry (a few well-chosen orbitals); the second is the idea behind real-space grid methods.

### A. `Single photon` Mode: Single-Photon Cascade + Shell-Local Multipole Continuity Flow
In words: a single photon is so weak that only the initial and the target orbital matter, so the app follows just their amplitudes, using the closed-form cascade result of §6.1 (no time-stepping needed). The Bohmian dots then need a probability flow that adds up: probability cannot simply appear in one place and vanish in another, it has to flow between them. Dropping all the other orbitals leaves a small mismatch in that bookkeeping, so the app adds a correcting flow that restores exact probability conservation, and it builds that flow shell by shell so the dots stay well behaved.

<details>
<summary>Single-photon cascade and continuity flow (app details) {#box-app-cascade-flow}</summary>

This mode is a basis expansion. A real 1-photon wavepacket is extremely weak (ℰ₀ ≪ ℰ<sub>OBI</sub>). So the off-resonant parts of the coupling barely shift or mix the levels during absorption or stimulated emission; in the jargon, they do not "dress" the levels. These parts are the counter-rotating terms, which oscillate at the sum of the two frequencies and average away (the rotating-wave approximation of [Chapter 5](tut:05#rwa)), and the couplings to other shells. Only the initial and target orbitals need to be kept:
1. **Closed-form cascade amplitudes (at most one quantum shared by atom and photon; initial → target only):** For the time-reversed photon on (0, *T*), the cascade equation of §6.1 integrates exactly, separately for every coupled sublevel pair with its own detuning δ = ω₀ − ω<sub>L</sub> = −Δω. In the frame that removes each level's own phase clock, *c*<sub>*e*</sub>(*t*) ∝ *e*<sup>−Γ(*t*+*T*)/2</sup>(*e*<sup>(Γ+*i*δ)*t*</sup> − 1)/(Γ + *i*δ). The displayed branch normalizes this to its peak (target weight → 100%) and shrinks the initial amplitude to keep the state normalized. No time-stepping of the amplitudes is needed, and there is no compression OBI ionization, multi-photon cascade, or off-resonant dressing for any *n* = 1..7.
2. **Shell-local multipole continuity flow** (∇·δ**J** = −*s*): The Bohmian dots need a probability current **J** whose flow exactly accounts for how \|ψ\|² changes (the continuity equation of [§1.4](tut:01#probability-current)). Dropping off-resonant couplings makes the projected interaction mildly non-local in **r**, adding a local source term to Schrödinger probability conservation: ∂\|ψ\|²/∂*t* + ∇·**J**₀ = +*s*(**r**, *t*), where the **source term** *s* = 2 Re ∑<sub>*a*,*b*</sub> *c*<sub>*a*</sub><sup>∗</sup> *ċ*<sub>*b*</sub><sup>int</sup> ψ<sub>*a*</sub><sup>∗</sup> ψ<sub>*b*</sub> is set by the interaction-driven change *ċ*<sup>int</sup> of the amplitudes. The solver splits *s* into multipoles (pieces *s*<sub>*LM*</sub> *Y*<sub>*LM*</sub> with spherical harmonics *Y*<sub>*LM*</sub>; ∇<sub>Ω</sub> is the angular part of the gradient): the monopole (*L* = 0) carries the Gauss-law radial flux δ*J*<sub>*r*</sub> = −(1/*r*²)∫₀<sup>*r*</sup> *s*₀ *r*′² d*r*′, while every *L* ≥ 1 part is balanced tangentially on its own sphere (δ**J**<sub>⊥</sub> = (1/*r*) ∇<sub>Ω</sub>[*r*² *s*<sub>*LM*</sub> *Y*<sub>*LM*</sub> / *L*(*L*+1)]). Adding δ**J** to **J**₀ makes ∂\|ψ\|²/∂*t* + ∇·**J**<sub>eff</sub> = 0 hold **identically**. Because δ**J** is built only from the source inside each sphere (monopole) or on it (*L* ≥ 1), electrons in the exponentially thin outer tail are never flung outward by long-range multipole fields, and Bohmian electrons move smoothly between shells (e.g., ⟨*r*⟩ = 1.5 ↔ 23 *a*₀ for `1s ↔ 4p`) with zero teleportation!

Why the flow must adjust: probability inside a small box can change only through the net current through its faces (see the figure), so if \|ψ\|² grows in one place and shrinks in another, a current must carry the difference between them.

```figure
{"kind": "flux-box-diagram", "caption": "A small box with sides dx, dy, dz. Current J_x enters through the left face and leaves through the right face; the net outflow through that pair of faces is the difference of the two currents times the face area, and adding the y and z faces gives (∇·J) times the volume. Probability inside the box changes only through this net outflow."}
```

</details>

### B. `Coherent EM wave` Mode: Continuous 3D Radial-Grid TDSE
In words: the app stores the electron's wavefunction at many points along the distance *r* from the nucleus (the angular shape is handled by a sum of spherical harmonics) and advances it through many tiny time steps, applying the laser field at every step. At the outer edge of the grid a smooth absorbing mask removes outgoing probability, so ionized waves leave instead of bouncing back. The Bohmian dots ride on the flow read directly from the grid.

<details>
<summary>Coherent-wave grid solver (app details) {#box-app-grid-solver}</summary>

This mode is a grid solver. During strong laser/RF pulses, `electron_orbitals.html` solves the genuine **full-spectrum TDSE** on the fly:
1. **Radial-grid spherical-harmonic expansion:** The grid is in distance *r* only; the angular shape is handled by a sum over spherical harmonics. The wavefunction is written as ψ(*r*, θ, φ, *t*) = ∑<sub>*l*≤*L*<sub>max</sub>,*m*</sub> [*u*<sub>*lm*</sub>(*r*, *t*)/*r*] *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ) on a continuous radial mesh (167–380 points depending on *n* and transition, *L*<sub>max</sub> ≤ 7 so even *n* = 7, *l* = 6 orbitals couple to their *l* = 7 continuum; up to 11 when the optional *B*² term of [Chapter 9](tut:09) is on), capturing **all** bound shells, AC Stark shifts (level shifts caused by the oscillating field), multi-photon transitions, and continuum ionization simultaneously.
2. **Strang-split propagation:** Each small time step Δ*t* is split into pieces that each handle one part of the Hamiltonian (the energy operator), applied in a symmetric half–full–half order (**Strang splitting**), which keeps the splitting error small. Numerov, Crank–Nicolson and Runge–Kutta are standard recipes for stepping differential equations forward accurately. The pieces are (a) a 4th-order **Numerov + Crank–Nicolson** tridiagonal matrix solver for the radial kinetic + Coulomb operator *Ĥ*₀ = −½ ∂²/∂*r*² + *l*(*l*+1)/(2*r*²) − 1/*r*, (b) an adaptive **Runge–Kutta** step (2nd order when the per-step dipole phase is below 0.004 rad, 4th order otherwise, and an exact unitary eigenbasis rotation for strong fields) for the **r**·**ℰ**(*t*) (electric field) or ½**B**₁(*t*)·**L** coupling across (*l*, *m*) channels, and (c) exact Zeeman *e*<sup>−*imB*<sub>*z*</sub>Δ*t*/2</sup> phase rotation. The Crank–Nicolson and phase steps are exactly **unitary** (they conserve the total probability, the norm), and the Runge–Kutta step is kept small enough that the norm stays conserved to high accuracy.
3. **Complex Absorbing Potential (CAP):** The grid has to end somewhere. In the outer 14% of the radial grid, a smooth damping mask absorbs outgoing ionized probability (and attenuates outward radial drift) so unbound continuum waves leave cleanly instead of bouncing artificially off the simulation wall.
4. **Live Bohmian tracking & post-pulse projection:** At every substep, each 3D electron dot moves its Bohmian position **X**(*t*) with the velocity **v** = Im(∇ψ/ψ) + **A**, evaluated directly from the radial grid by six-point (quintic) interpolation, falling back to four-point cubic interpolation within three grid cells of the nucleus. When the pulse ends (or **Stop pulse** is pressed), bound eigenstate components above the \|*c*\| > 0.14 amplitude cutoff (~2% population threshold) form the continuing analytical superposition, keeping all bound electron positions and trails intact while re-homing only escaped continuum outliers beyond 1.25 *R*<sub>box</sub> (*R*<sub>box</sub> is the view-box radius that encloses 99.5% of the orbital density, [§7.1](tut:07)).

</details>

---

### Quick Self-Check (Try in the Controls)
*(**Core** = answerable from the main text and **Picture** boxes; **Stretch** = uses a **Key idea** or **Full derivation** box, or one of the optional parts, the entanglement part of §6.3 and §6.5.)*

1. **[Core]** Load **Single-photon time-reversed wavepacket (1s → 2p,+1)** and watch the **E(t)** gizmo and the 2p weight. In which part of the pulse does most of the absorption happen, and why does the photon stop abruptly instead of fading out?
2. **[Core]** Load **Red-detuned single photon (Detuning = −1.5 Γ/2)**. The animation still ends 100% in \|2p, +1⟩, but the note reports about 65%. Which number is the probability that the photon is absorbed, and what does the animation show instead?
3. **[Stretch]** After **Stop pulse** or pulse completion in **Coherent EM wave** mode, why do bound trajectories seamlessly continue without teleporting, whereas trajectories past 1.25 *R*<sub>box</sub> get resampled?
4. **[Stretch]** When linear `x`-polarized light hits a Zeeman-resolved `1s → 2p, Δm = −1` transition in **Single photon** mode, why do **\|2p, −1⟩** and **\|1s, 0⟩** fail to interfere if you ignore the outgoing photon—and how do coincidence measurements in the (\|0⟩ ± \|1⟩)/√2 basis restore that interference? *(Conceptual — coincidence sorting is not in the controls.)*
5. **[Core]** Real Lyman-α photons last about 4 × 10⁶ optical cycles. Why does the app animate only 24 cycles, and which numbers in the note are still the true physical ones?
6. **[Core]** Load **Branching ratio and Raman scattering (1s → 3p,+1)** (§6.3). Why can the photon be absorbed at most about 88% of the time, and what does the note's roughly 20% for 2s mean?
7. **[Core]** Load **Ionization-safe π-pulse (1s,0 → 2p, Power = 1)** and then **Strong-field ionization (1s,0 → 2p, Power = 16)** in **Coherent EM wave** mode. What does the `continuum / higher n` readout show in each, and why do they differ?

### Pen-and-Paper Practice
- **P1 [Core].** Using ℰ<sub>OBI</sub>(*n*) = 1/(16*n*⁴), compute ℰ<sub>OBI</sub> for *n* = 1, 2, 3, and 4 in atomic units and in V/m (1 a.u. = 5.142 × 10¹¹ V/m). Why is the excited *n* = 4 shell stripped ~256× more easily than the ground state *n* = 1?
- **P2 [Core].** (a) Why does a detuning of `det = 1.0` in **Single photon** mode leave absorption odds near 80% (1/(1 + 1²/4)), even though `det` is measured in units of half the natural linewidth, Γ/2? (b) Why can `2s → 3p` never exceed ~12% absorption, even with a perfectly shaped resonant photon?
- **P3 [Stretch].** Insert the time-reversed photon ξ(*t*) = *C e*<sup>+Γ(*t*−*T*)/2</sup> into (★) of [Integrating factor and the branching-ratio bound](tut:06#box-cascade-key) for a two-level atom and show that *P*<sub>abs</sub> = 1 − *e*<sup>−Γ*T*</sup>. Evaluate it for Γ*T* = 3 and Γ*T* = 5. Why can no other photon shape of the same duration do better?
- **P4 [Stretch].** A static field ℰ₀ = 0.0025 a.u. points along −*z*. Where along the +*z* axis is the barrier top, how high is it (in Ha and eV), and which shells *n* lie above it classically? What is the field in V/m?

<details>
<summary>Answers</summary>

- **1.** In the last quarter or so. The envelope rises exponentially, so most of the photon arrives near the end, when the upper level has little time left to leak back out (the leaky-bucket picture). The pulse stops abruptly because it is spontaneous emission run backwards: emission starts with a sharp front, so its time-reverse ends with a sharp cutoff, exactly when the level is fullest. Any light arriving after that would find the atom already excited and could only be scattered.
- **2.** The note's ~65% is the real absorption probability: the detuned line 1/(1 + `det`²/4) ≈ 64%, or 65.1% for the app's finite photon. The animation is post-selected: it shows what the electron does in the runs where the photon *was* absorbed, so it always ends in the target. In the other ~35% of runs the photon passes or is re-emitted and the atom stays in 1s.
- **3.** Bound amplitudes above \|*c*\| > 0.14 become the new analytic superposition, and the dots keep their positions, so nothing jumps. A dot beyond 1.25 *R*<sub>box</sub> has followed probability that left the atom (ionization) and is no longer described by any bound orbital, so it is redrawn from the remaining bound density.
- **4.** The full state is (1/√2)(\|0⟩\|2p, −1⟩ + \|1<sub>σ⁺</sub>⟩\|1s, 0⟩). The two atomic states are tagged by orthogonal photon states, so ignoring the photon (tracing it out) multiplies every interference term by ⟨0\|1<sub>σ⁺</sub>⟩ = 0: the atom alone is a 50/50 mixture with no beats. Measuring the photon in the (\|0⟩ ± \|1⟩)/√2 basis and keeping only the "+" (or only the "−") outcomes erases the which-path tag, and the beats reappear within that subset.
- **5.** Simulating millions of cycles one by one in real time would take hours, so the app compresses the photon: the same shape, with the decay rate raised until the photon lasts five lifetimes in 24 cycles, which keeps single light oscillations and Bohmian trajectories visible. The note still prints the true physical quantities of the upper level: the lifetime τ = 1.595 ns, the natural number of cycles (about 3.94 × 10⁶), the linewidth and the branching ratio.
- **6.** 3p can decay to 1s or to 2s. A photon coming from 1s can fill 3p only through the 1s channel, while 3p drains through both, so the absorption cannot exceed the fraction of 3p's decays that go to 1s, about 88% (the note shows 87.6% for the app's finite photon). The roughly 20% for 2s is the chance that the atom ever ends in 2s, counting decays during the photon's arrival and the later decay of the excited atom. It is a different question from the 87.6% snapshot, so the two numbers need not add up to 100%.
- **7.** At Power = 1 the readout stays small: this is the shortest ionization-safe π-pulse, with an estimated continuum loss below about 0.6%. At Power = 16 the field is 4 times the safe field (ℰ₀ ≈ 10× ℰ<sub>OBI</sub>(2)), the electron cycles through 2p, and a second 10.204 eV photon lifts it above the ionization threshold (REMPI), so the readout rises to several percent. The only change between the two demos is the Power, which sets the peak field.
- **P1.** ℰ<sub>OBI</sub> = 1/16, 1/256, 1/1296, 1/4096 a.u. for *n* = 1–4, i.e. about 3.2 × 10¹⁰, 2.0 × 10⁹, 4.0 × 10⁸, and 1.3 × 10⁸ V/m. The ratio between *n* = 1 and *n* = 4 is 4⁴ = **256**: a larger orbital is both less tightly bound (13.6 eV for 1s, only 0.85 eV for *n* = 4) and reaches farther out, where a given field lowers the barrier more.
- **P2.** (a) The note reports the true single-photon odds from the cascade model (§§6.1–6.3). A photon in the matched, time-reversed mode has the same Lorentzian half-width Γ/2 as the atom, and the two widths add, so absorption falls off as Γ²/(Γ² + Δω²) = 1/(1 + `det`²/4) = **80%** at `det = 1` (the app's truncated photon gives 81.4%), as in the table of §6.2. That curve is twice as wide as the atom's natural line. **[Stretch aside]** A weak steady laser would trace out only the natural line, 1/(1 + `det`²), which is just 50% at `det = 1`. (b) For `2s → 3p`, the photon can fill 3p only through the channel back to 2s, while 3p drains through both of its channels, mostly into 1s. So its absorption can never exceed the branching ratio Γ<sub>3p→2s</sub>/Γ<sub>tot</sub> ≈ 0.22/1.90 ≈ **12%** (the branching-ratio table in [§6.3](tut:06#conditioned-on-absorption); rates in 10⁸ s⁻¹, and the note shows 11.8%).
- **P3.** With Γ<sub>*b*</sub> = Γ<sub>tot</sub> = Γ, (★) reads *c*<sub>*e*</sub>(*T*) = −√Γ *C* ∫₀<sup>*T*</sup> *e*<sup>−Γ(*T*−*t*)/2</sup> *e*<sup>+Γ(*t*−*T*)/2</sup> *dt* = −√Γ *C* ∫₀<sup>*T*</sup> *e*<sup>−Γ(*T*−*t*)</sup> *dt* = −√Γ *C* (1 − *e*<sup>−Γ*T*</sup>)/Γ. Squaring and inserting *C*² = Γ/(1 − *e*<sup>−Γ*T*</sup>) gives *P*<sub>abs</sub> = 1 − *e*<sup>−Γ*T*</sup>: **95.0%** for Γ*T* = 3 and **99.3%** for Γ*T* = 5. By the Cauchy–Schwarz inequality every photon of duration *T* obeys *P*<sub>abs</sub> ≤ 1 − *e*<sup>−Γ*T*</sup>, with equality only when ξ has the same shape as the listening weight *e*<sup>−Γ(*T*−*t*)/2</sup>, i.e. for the time-reversed photon.
- **P4.** The barrier top is at *z*<sub>top</sub> = 1/√ℰ₀ = 1/0.05 = **20 *a*₀**, with height *U*<sub>max</sub> = −2√ℰ₀ = **−0.1 Ha ≈ −2.7 eV**. Shell energies *E*<sub>*n*</sub> = −1/(2*n*²) are −0.5 Ha (*n* = 1) and −0.125 Ha (*n* = 2), both below the top, so those shells stay bound classically; *E*₃ = −0.056 Ha and every higher shell lie above it and can spill over. The same follows from the thresholds: ℰ<sub>OBI</sub>(2) = 0.0039 > 0.0025 > ℰ<sub>OBI</sub>(3) = 0.00077 a.u. In SI the field is 0.0025 × 5.142 × 10¹¹ ≈ **1.3 × 10⁹ V/m**.

</details>
