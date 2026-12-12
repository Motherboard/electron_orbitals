# Chapter 1 readability & progression review — proposal

File: `tutorial/01-schrodinger-superposition-and-bohmian-mechanics.md` (line numbers refer to commit `d6b4f29`).
Reader model: tier 1 (first-year general chemistry), AGENTS.md §2.
No anchor is renamed or deleted. One new anchor is added (item 33, `box-vortex-picture`).

Checked before proposing:
- 2s probability inside *r* = 2 *a*₀: 0.0527, so "≈ 5.3%" is correct.
- 2s outer/inner *P*(*r*) peak ratio: 3.68, so "about 3.7" is correct.
- Beat periods: 45 μeV → 0.092 ns and 4.4 μeV → 0.94 ns, so the "well under a nanosecond" wording (item 26) is wrong.
- Dot colour: `electron_orbitals.html` sets hue from `q.rho` (distance from the *z*-axis), running from hue 15 (orange) to hue 265 (blue). The text in §1.5 "Key features" is correct.
- Stark crossover: 3ℰ·*e a*₀ = 45 μeV gives ℰ ≈ 2.8 kV/cm, so "well above about 3 kV/cm" is correct.

Each item gives: **location · category**, the problem, then the exact replacement (before → after).

---

## Opening and callouts

### 1. Intro paragraph (line 3) · sentence / jargon
The paragraph has long chains of clauses. It also uses "streamlines", "probability current" and "complex orbitals with *m* ≠ 0" before any of them is explained.

Before:
```
This simulation visualizes a single hydrogen atom—starting from stationary orbitals, moving through superpositions (single-electron waves that mix several orbitals), and advancing to magnetic fields and light-driven transitions. Hydrogen has *one* electron: the hundreds of dots on screen are many *possible* 3D positions of that one electron drawn from \|Ψ\|² (not many electrons, and not a classical orbit). They either sit still in orbitals like 1s, 2s, and 2p<sub>*x*</sub>, or flow along streamlines in states that carry a probability current (such as complex orbitals with *m* ≠ 0 and many superpositions; see [§1.4](tut:01#probability-current)).
```
After:
```
This simulation shows a single hydrogen atom. It starts with stationary orbitals, moves on to **superpositions** (one electron's wave mixing several orbitals), and later adds magnetic fields and light. Hydrogen has *one* electron. The hundreds of dots on screen are many *possible* 3D positions of that one electron, drawn from the probability density \|Ψ\|². They are not many electrons, and they are not a classical orbit. In orbitals such as 1s, 2s and 2p<sub>*x*</sub> the dots sit still. In states where probability flows from place to place, they move along with the flow ([§1.4](tut:01#probability-current)).
```

### 2. Nutshell, third bullet (line 12) · sentence / jargon
This is one 60-word sentence with nested parentheses. It uses "electric dipole" and "one-photon electric-dipole light", which are only explained in §1.3.

Before:
```
> - Adding orbitals of the **same energy** builds the familiar shapes (2p<sub>*x*</sub>, 3d<sub>*x*²−*y*²</sub>, sp hybrids). Adding orbitals of **different energies** makes the cloud slosh back and forth—the origin of light absorption, provided the two orbitals differ by one unit of *l* (Δ*l* = ±1, such as 1s + 2p; by contrast, 1s + 2s breathes spherically with zero electric dipole and does not couple to one-photon electric-dipole light).
```
After:
```
> - Adding orbitals of the **same energy** builds the familiar shapes (2p<sub>*x*</sub>, 3d<sub>*x*²−*y*²</sub>, sp hybrids). Adding orbitals of **different energies** makes the cloud slosh back and forth. If the two orbitals differ by one unit of *l* (Δ*l* = ±1, such as 1s + 2p), the sloshing moves charge from side to side, and that is how atoms absorb and emit light. A 1s + 2s mixture only swells and shrinks, so it cannot absorb or emit a single photon this way.
```

### 3. "First read" callout (line 15) · order
This follows from item 19, which moves "Reading the Canvas Visualization" (boundary surfaces vs. glow) into §1.1.

Before: `§1.1 (quantum numbers and the \|ψ\|² vs. *P*(*r*) box), … §1.3 (beats, Rydberg series, and boundary surfaces vs. glow),`
After: `§1.1 (quantum numbers, the \|ψ\|² vs. *P*(*r*) box, and boundary surfaces vs. glow), … §1.3 (beats and Rydberg series),`

### 4. "Where the key derivations are" callout (line 17) · sentence / jargon
This is one 90-word sentence with four bracketed links, and it uses "equivariance" before defining it. I propose turning it into a list. The link labels stay exactly as they are.

After:
```
> **Where the key derivations are:** four results that explain what the dots do on the canvas are worked out step by step in this chapter's Level 3 boxes: <!-- lint-ignore: level-ref -->
> - separating space from time: [separating variables and solving df/dt = −iEf](tut:01#box-sep-vars);
> - interference in a superposition: [expanding \|a + b\|² term by term](tut:01#box-expand-square-full);
> - the continuity equation for probability flow: [J and the flow velocity ∇S/m<sub>e</sub> from the TDSE](tut:01#box-j-from-tdse);
> - why the dots stay spread like \|Ψ\|² (**equivariance**): [the guidance law and equivariance, step by step](tut:01#box-guidance).
>
> Even if you skip the rest of §1.5, read the first paragraph of [Why Doesn't the 1s Electron Fall Into the Proton?](tut:01#no-collapse). It answers a question every chemist asks: why are atoms stable?
```

---

## §1.0 Orientation

### 5. Opening sentence (line 23) · order
The paragraph says "come back when a term first appears" before saying what the page is.

After:
```
This chapter leans on a few tools from calculus and general chemistry. Here is a one-line reminder of each; the appendix [Chapter 8 · Math Toolkit](tut:08) explains them properly. Skim this page now and come back to it when a term first appears; each item is re-explained where it is used.
```

### 6. "Slider phases" bullet (line 27) · sentence
The bullet has parentheses inside parentheses ("(one orbital in a mixture of orbitals, a *superposition*, §1.2)"), and it never says what \|*c*<sub>*k*</sub>\| and χ<sub>*k*</sub> are.

After:
```
- **Slider phases:** a *superposition* (§1.2) mixes several orbitals, and each orbital in the mix is one row, or **component**, of the control panel. Each component has a complex weight *c*<sub>*k*</sub> = \|*c*<sub>*k*</sub>\| *e*<sup>*i*χ<sub>*k*</sub></sup>: \|*c*<sub>*k*</sub>\| is its size and χ<sub>*k*</sub> its phase. The Phase slider sets χ<sub>*k*</sub> = (Phase°) × π/180, because formulas use radians (180° = π): `0°` → `+1`, `90°` → `+i`, `180°` → `−1`, `270°` → `−i`.
```

### 7. Spherical coordinates (line 30) · sentence
This is one 60-word sentence.

After:
```
**Spherical coordinates (*r*, θ, φ).** The proton pulls equally in all directions, so we describe a point by its distance from the nucleus and two angles. The distance is *r* = √(*x*² + *y*² + *z*²). The **polar angle** θ runs from 0 to π, measured down from the +*z* axis; θ = 90° is the equatorial *xy*-plane. The **azimuthal angle** φ runs from 0 to 2π around the *z*-axis. → [T5 · Spherical & cylindrical coordinates](tut:08#T5)
```

### 8. Hamiltonian and Eigenstate bullets (lines 47–48) · sentence / jargon
"*Ĥ*₀ is the isolated hydrogen atom" is wrong: *Ĥ*₀ is the Hamiltonian *of* the isolated atom. *L*<sub>*z*</sub> is used without saying what it is.

- Line 47, before: `*Ĥ*₀ is the isolated hydrogen atom (subscript `0`: no external fields; fields appear in later chapters).` After: `*Ĥ*₀ is the Hamiltonian of the isolated hydrogen atom (subscript `0`: no external fields; fields appear in later chapters).`
- Line 48, before: `(§1.2 also uses eigenstates of angular momentum, states with a definite value of *L*<sub>*z*</sub>.)` After: `(§1.2 also uses eigenstates of angular momentum: states with a definite amount of angular momentum about the *z*-axis, *L*<sub>*z*</sub>.)`

---

## §1.1 Schrödinger's equation

### 9. Born rule pointer (line 59) and §1.3 restatement (line 746) · progression
Line 59 says the Born rule is "stated formally in §1.3", but §1.3 only repeats the same sentence. It is better to name the rule where it first appears.

- Line 59, before: `(the Born rule, stated formally in §1.3)`. After: `(this is the **Born rule**)`.
- Line 746, before: `By the **Born rule**, the probability density…`. After: `By the Born rule (§1.1), the probability density…`.

### 10. Operators paragraph (lines 65 and 69) · sentence / jargon
Line 65 has two long sentences built around a dash, and "promoted to differential operators" is jargon. In line 69, "unperturbed" is jargon, and two ideas (the energy operator and the Hamiltonian) share one bullet.

Line 65 after:
```
In quantum mechanics, at every point **r** and time *t* the wavefunction's value is one complex number (§1.0), with a size and a phase. Because Ψ depends on *x*, *y*, *z* and *t*, its slopes are **partial derivatives**. ∂Ψ/∂*x* means "differentiate with respect to *x* while holding *y*, *z* and *t* fixed". The three spatial slopes together form the 3D **gradient** ∇ = (∂/∂*x*, ∂/∂*y*, ∂/∂*z*) (see [T2 · Partial derivatives & ∇](tut:08#T2)). Quantum mechanics replaces momentum **p** and total energy *E* by operators, rules that act on Ψ (§1.0). They use *ħ* = *h*/(2π), the reduced Planck constant:
```
Line 69 split into two bullets:
```
- **Energy operator:** *E* → *iħ* ∂/∂*t*.
- **Hamiltonian:** the classical right-hand side *p*²/(2*m*<sub>e</sub>) − *e*²/(4πε₀*r*) becomes the field-free **Hamiltonian** operator *Ĥ*₀ = **p̂**²/(2*m*<sub>e</sub>) + *V*(*r*), where *V*(*r*) = −*e*²/(4πε₀*r*) is the Coulomb potential energy.
```

### 11. Atomic units (line 78) · jargon
"CODATA" is unexplained, and *a*₀ and the hartree are given no physical meaning.

Before: `In these units, the Bohr radius *a*₀ ≈ 0.5292 Å and the Hartree energy unit 1 Ha ≈ 27.2114 eV both equal `1` (see [Chapter 7](tut:07) for exact CODATA conversions).`
After: `In these units, the Bohr radius *a*₀ ≈ 0.5292 Å (the natural size of a hydrogen atom) and the hartree energy unit 1 Ha ≈ 27.2114 eV (twice the 13.6 eV needed to ionize hydrogen) both equal `1`. [Chapter 7](tut:07) gives the exact conversions.`

### 12. Stationary-state "Meaning" (line 91) · progression
"so \|Ψ\|² never changes—until two states with *different* energies…" suggests that a single stationary state eventually starts to change. A mixture of two states is a different situation.

Before: `**Meaning:** the whole wave just turns its phase like a clock hand, so \|Ψ\|² never changes—until two states with *different* energies turn at different rates and beat against each other (§1.3).`
After: `**Meaning:** the whole wave just turns its phase like a clock hand, so \|Ψ\|² never changes. (Mix two states with *different* energies and their clocks turn at different rates; then the density does change, as §1.3 shows.)`

### 13. Quantum-number paragraph (line 155) · sentence / jargon
This is a 140-word paragraph. It says "the radial part" twice, and its last sentence holds two long parentheticals, one of them introducing "associated Legendre function".

After:
```
Because the Coulomb potential −1/*r* depends only on the distance *r*, each orbital ψ(**r**) splits into a product of two parts. The **radial part** *R*<sub>*nl*</sub>(*r*) says how the wave changes with distance from the nucleus. The **angular part** *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ), called a **spherical harmonic**, says how it changes with direction, and so fixes the *s*, *p*, *d* shape. The angular part is itself a product of two factors. The **polar factor** *P*<sub>*l*</sub><sup>\|*m*\|</sup>(cos θ) is a simple polynomial in cos θ and sin θ (an *associated Legendre function*); it sets how the wave changes as you tilt away from the +*z* axis. The **azimuthal phase wave** *e*<sup>*im*φ</sup> is a phase that winds through *m* whole turns as you go once around the *z*-axis:
```

### 14. Boundary conditions: definition and bullet order (lines 159–162) · jargon / order
"Boundary conditions" is used without being defined. The radial bullet comes first and restricts *l* ≤ *n* − 1 before the polar bullet has shown that *l* is a whole number at all. The Level 1 box below also starts with the azimuthal argument.

- End of line 159, before: `Three physical boundary conditions spell this out:` After: `Three **boundary conditions** (rules the wave must obey at the edges of its space: after a full turn, at the poles, at the nucleus and far away) spell this out, from the simplest to the hardest:`
- Reorder the three bullets as **Azimuthal single-valuedness** → **Polar finiteness** → **Radial decay & finiteness**. The text of each bullet is unchanged.

### 15. "What is derived and what is quoted" (line 164) · sentence
A long sentence is followed by a 70-word parenthetical.

After:
```
**What is derived and what is quoted.** Each factor is normalized, ∫₀<sup>∞</sup> \|*R*<sub>*nl*</sub>(*r*)\|² *r*² *dr* = 1 and ∫₀<sup>π</sup> sin θ *d*θ ∫₀<sup>2π</sup> *d*φ \|*Y*<sub>*l*</sub><sup>*m*</sup>\|² = 1, so the full wavefunction obeys ∫ \|ψ\|² *d*³*r* = 1: the electron is certainly somewhere. [Azimuthal quantization and the 1s radial check](tut:01#box-short-proofs) derives the integer values of *m* and checks the 1s solution directly. The angular shapes *Y*<sub>*l*</sub><sup>*m*</sup> and their *l*(*l*+1) eigenvalue are derived in [Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular). The general radial solution and *E*<sub>*n*</sub> = −1/(2*n*²) are quoted without proof. Any physical-chemistry or quantum-mechanics textbook works them out in its hydrogen-atom chapter (e.g. Griffiths, *Introduction to Quantum Mechanics*, §4.2).
```

### 16. Nodes paragraph and table (lines 166 and 170) · progression / jargon
"the complex *m* ≠ 0 orbitals of §1.2" is wrong: the complex orbitals are the ψ<sub>*nlm*</sub> defined right here, and §1.2 builds the *real* ones. The table also uses ⟨*r*⟩ before line 306 defines it.

- Line 166, before: `The table below gives the details, including how the complex *m* ≠ 0 orbitals of §1.2 differ.` After: `The table below gives the details, including how the complex orbitals ψ<sub>*nlm*</sub> with *m* ≠ 0 (with their *e*<sup>*im*φ</sup> factor) differ from the real ones built in §1.2.`
- Line 170, before: `exact ⟨*r*⟩ = ½[3*n*²−*l*(*l*+1)] *a*₀;` After: `average distance from the nucleus ⟨*r*⟩ = ½[3*n*²−*l*(*l*+1)] *a*₀;`

### 17. Effective potential (lines 174 and 178) · jargon / sentence
"radial TISE" is never introduced. Line 178 is one long sentence with a nested parenthetical.

Line 174 after:
```
The radial part obeys an equation of its own. Writing it as *u*(*r*) = *r R*<sub>*nl*</sub>(*r*) turns that equation into a one-dimensional Schrödinger equation, like the particle in a box, with an **effective potential** *V*<sub>eff</sub> (primes mean *d*/*dr*):
```
Line 178 after:
```
The second term of *V*<sub>eff</sub>, *l*(*l*+1)/(2*r*²), is a repulsive **centrifugal barrier**. It pushes *p*, *d* and *f* electrons away from the nucleus. Near *r* = 0 it makes *R*<sub>*nl*</sub>(*r*) ∝ *r*<sup>*l*</sup>, so for *l* ≥ 1 the wave vanishes at the nucleus and \|ψ\|² ∝ *r*<sup>2*l*</sup> (for 2p, \|ψ\|² ∝ *r*²). *s* electrons (*l* = 0) have no centrifugal barrier.
```

### 18. 2s demo label and caption (lines 377–378) · jargon / progression
"core penetration" and "valence shell" belong to many-electron atoms (§1.6) and mean nothing for hydrogen at this point. No other file refers to the label (checked with grep).

- Label after: `"Inspect the 2s spherical radial node"`
- Caption after: `"2D slice |ψ|² exposes the dark spherical radial node at r = 2 a0 (n−l−1 = 1), separating the small inner lobe from the outer shell. The inner lobe matters for shielding in many-electron atoms (§1.6)."`

### 19. Move "Reading the Canvas Visualization" into §1.1 · order
The full canvas guide (glow vs. 90% boundary surfaces, `Column projection` vs. `2D slice`) sits in the middle of §1.3, between the beats picture and the beat demos. But the §1.1 demos already switch to `2D slice`, and the §1.1 callout and Self-check 1 rely on it. I propose moving the whole subsection (heading `### Reading the Canvas Visualization {#reading-canvas}` and its two bullets, lines 816–820) into §1.1, where it replaces the short **Reading the canvas.** paragraph at line 360, just before the 1s demo. The short paragraph's content (dots sampled from \|ψ\|², Tilt/Rotate) is merged in as a first bullet:
```
- **Dots and glow:** the **dots** are possible positions of the electron, sampled from \|ψ\|². The indigo glow is the **Density overlay**; `Tilt` and `Rotate` turn the camera.
```
The anchor is kept. Links to `tut:01#reading-canvas` (line 303) keep working. §1.3 then runs straight from the beats picture to its two demos.

---

## §1.2 Superposition and real orbitals

### 20. Superposition principle (line 407) · jargon / sentence
"contains only linear operations" leaves "linear" unexplained. The sentence ends with "!", and a long unit note sits in the middle of the next sentence.

After:
```
The TDSE only differentiates Ψ and multiplies it by *V*(*r*). Both operations act on a sum term by term (they are **linear**), so the TDSE obeys the **superposition principle**: if Ψ₁ and Ψ₂ are solutions, then any weighted sum *c*₁Ψ₁ + *c*₂Ψ₂ with complex weights is also a solution. Building Ψ from the energy eigenstates of §1.1, each with its own phase clock, gives the general state below (in SI units each *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> becomes *e*<sup>−*iE*<sub>*k*</sub>*t*/*ħ*</sup>):
```

### 21. "Connecting to General Chemistry" opening paragraph (line 436) · sentence / jargon
This is a 190-word paragraph. "factors out globally" is jargon, and a semicolon joins the global-phase idea to the real-orbital idea.

After:
```
The orbitals drawn in general-chemistry textbooks (**2p<sub>*x*</sub>**, **2p<sub>*y*</sub>**, **3d<sub>*x*²−*y*²</sub>** and **sp hybrids**) are **degenerate superpositions** in hydrogen: mixtures of orbitals with the same energy. All their parts share the same *n*, so they all carry the same phase clock *e*<sup>−*iE*<sub>*n*</sub>*t*</sup>. A clock shared by the whole wave cannot change its shape, so the shape stays still (with no magnetic field, *B* = 0; [Chapter 2](tut:02) adds the field). Any mixture of same-energy eigenstates is itself an eigenstate of *Ĥ*₀ with that energy.

Multiplying a whole wavefunction by one constant phase factor *e*<sup>*i*θ</sup>, a **global phase**, changes nothing you can see: \|*e*<sup>*i*θ</sup>ψ\|² = \|ψ\|² everywhere. Chemists prefer **real orbitals**, combinations that are real-valued apart from such a global phase, because their lobes point along the *x*, *y* and *z* axes. The recipes below use the standard **Condon–Shortley** sign convention for the complex orbitals. It gives each orbital with odd positive *m* (such as *m* = +1) an extra minus sign. That is why 2p<sub>*x*</sub> comes out as a *difference* of the *m* = ±1 states. With another convention it would be a sum, and only the slider phases in the recipes would change.
```

### 22. 2p<sub>*x*</sub>/2p<sub>*y*</sub> bullet lead (line 438) · sentence
This is one 70-word sentence with a semicolon and two section pointers.

After:
```
- **Real 2p<sub>*x*</sub> vs. 2p<sub>*y*</sub> orbitals:** The complex *m* = +1 and *m* = −1 orbitals have a doughnut-shaped \|ψ\|². Their phase winds *m* times around the *z*-axis, which makes probability circulate steadily around *z* ([§1.4](tut:01#probability-current)). Combining the two counter-rotating states \|2p, +1⟩ and \|2p, −1⟩ with equal weight cancels their swirl and leaves a motionless dumbbell in the *xy*-plane. (All nine 2p angular-momentum states, three for each axis, are drawn in the grid of [§1.2](tut:01#axis-eigenstates) below.)
```

### 23. Move the 2p<sub>*x*</sub> and 3d demos up (lines 568–614) · order
The three demos "Build real 2p_x orbital", "Build real 3d_{x²-y²} cloverleaf" and "Build real 3d_xy cloverleaf" come about 70 lines after their text, behind the whole sp-hybrid discussion. I propose moving them to just after the "cancelling swirl into standing lobes" Level 1 box (after line 504). The sp-hybrid demo stays where it is. The content is unchanged.

### 24. sp-hybrid bullet (line 506) · jargon
"2p₀" is used here for the first time and never tied to 2p<sub>*z*</sub> / \|2p, 0⟩.

Before: `- **sp-type hybrid orbital:** In atomic units, hydrogen's exact normalized wavefunctions are`
After: `- **sp-type hybrid orbital:** Mix 2s with 2p₀, the *m* = 0 orbital \|2p, 0⟩ (which is 2p<sub>*z*</sub>). In atomic units, hydrogen's exact normalized wavefunctions are`

### 25. Move the hybrid Level 1 box up (lines 524–566) · order
The box "Level 1 · Picture: why the hybrid's cloud slides down the axis" (with its L2/L3 children) comes after the whole stability discussion. The Stark bullet already links to its Key idea before the reader reaches the picture. I propose moving the box, unchanged, to just after the sp-hybrid bullet list (after line 511), before "**When is an sp hybrid actually a stable state?**". This puts the picture before the detail.

### 26. "When is an sp hybrid actually a stable state?" (lines 513, 515, 516) · sentence / jargon / other (the known item)
- Line 513 after:
```
**When is an sp hybrid actually a stable state?** Chemists use hybrids because their lopsided lobes can be aimed at bonding partners (see the molecules bullet below). Whether a hybrid is a true stationary state is a separate question. A superposition is stationary only if all its parts have the same energy. So the answer depends on what, if anything, makes 2s and 2p differ in energy, and on whether something picks out a direction:
```
- Line 515 (**the known error**: "well under a nanosecond" contradicts the 0.1–1 ns beat periods, and the Lamb beat is 0.94 ns). It also uses "lift the degeneracy" and "quantum-electrodynamic" without explaining them. After:
```
- **A real, isolated hydrogen atom:** the splittings between 2s and 2p are tiny but not zero, so a free atom does not stay hybridized. The hybrid sloshes into its mirror image and back within about a nanosecond. Two small effects make the energies slightly different. **Fine structure** (small relativistic corrections, among them the magnetic coupling between the electron's spin and its orbital motion) splits 2p into an upper and a lower level about 45 μeV, or 11 GHz, apart. The **Lamb shift** (a tiny shift of 2s relative to 2p, explained by quantum electrodynamics, the quantum theory of light and charges) puts 2s about 4.4 μeV, or 1.06 GHz, above the lower 2p level. The beat periods for those two splittings are about 0.1 ns and 1 ns. Meanwhile the 2p part of the hybrid decays to 1s, emitting a photon, in 1.6 ns, while 2s survives about 0.12 s.
```
- Line 516: ℰ is not introduced, and ∫ψ<sub>2s</sub> *z* ψ<sub>2p₀</sub> *d*³*r* is mislabelled an "overlap integral" (an overlap has no *z*). After:
```
- **Hydrogen in a static electric field:** an electric field makes the hybrids the true stationary states. A field of strength ℰ along +*z* (script ℰ is an electric field; plain *E* is always an energy) singles out the *z*-axis. The true energy eigenstates of the *n* = 2, *m* = 0 pair are then the two hybrids. The resulting energy shift is called the **Stark effect**. The same integral ∫ ψ<sub>2s</sub> *z* ψ<sub>2p₀</sub> *d*³*r* = −3 *a*₀ that sets the hybrid's ⟨*z*⟩ (see [Why the sp hybrid shifts to ⟨z⟩ = −3 a₀](tut:01#box-hybrid-z-key)) sets the energy shift:
```

### 27. Quantization axis (lines 634, 636) · jargon / sentence
*m*<sub>*z*</sub> appears without explanation (the rest of the chapter writes *m*), and line 636 is one 85-word sentence.

- Line 634 after:
```
In the control panel, the `m_l` selector lists only **z-axis** orbitals (`m_l = −1, 0, +1` for 2p). These are the three 2p states with a definite *z*-component of orbital angular momentum, *L*<sub>*z*</sub> = *m*<sub>*z*</sub>*ħ*. Here *m*<sub>*z*</sub> is the same *m* as before; the subscript names the axis. *L*<sub>*z*</sub> measures how strongly the electron's probability circulates around the *z*-axis (§1.4). With no magnetic field (*B* = 0), hydrogen's −1/*r* pull is the same in every direction, so *x*, *y* and *z* are completely equivalent. Choosing *z* as the reference (**quantization**) axis is simply a convention, until you switch on a magnetic field along *z* in [Chapter 2](tut:02), which physically singles out *z*.
```
- Line 636 after:
```
Rotating those three *z*-axis orbitals by 90° onto the *x*- or *y*-axis gives the matching *x*-axis (*L*<sub>*x*</sub> = *m*<sub>*x*</sub>*ħ*) and *y*-axis (*L*<sub>*y*</sub> = *m*<sub>*y*</sub>*ħ*) rows below. In every row, *m* = 0 is the familiar static dumbbell along that axis (**2p<sub>*z*</sub>, 2p<sub>*x*</sub>, 2p<sub>*y*</sub>**), while *m* = ±1 are rings carrying steady angular momentum around that axis (their swirling flow is explained in §1.4). None of the *x* or *y* orbitals are missing from the simulator. Just like 2p<sub>*x*</sub> and 2p<sub>*y*</sub> above, every cell in the `L_x` and `L_y` rows is a superposition of the three `m_l` menu states:
```

### 28. "Wait—…" callout (line 643) · other (physics wording) / sentence
"or when you average over many randomly oriented atoms (**Unsöld's theorem**)" attaches Unsöld's theorem to orientation averaging. The theorem is about filled or half-filled subshells; random averaging is round for a simpler reason. "Polarization" is also used before Chapter 3.

Replace from "Any single 2p electron points…" to the end of the callout:
```
> Any single 2p electron points along some axis or plane, set by how the atom was prepared (for example by the polarization of the light that excited it, [Chapter 3](tut:03)). A truly spherical 2p cloud needs the three orientations to add **without wave interference**. That happens when *separate electrons* occupy 2p<sub>*x*</sub>, 2p<sub>*y*</sub> and 2p<sub>*z*</sub> at the same time, as in N (2p³) or Ne (2p⁶); this is **Unsöld's theorem** ([§1.6](tut:01#many-electron)). It also happens when you average over many randomly oriented atoms. A partly filled shell such as carbon's 2p² is *not* spherical on its own; §1.6 explains why.
```

---

## §1.3 Beats

### 29. Non-degenerate bullet (line 755) · sentence / order
ω₂₁ is used inside Euler's formula before it is defined, and three unit facts are packed into one parenthetical.

After:
```
- **Non-degenerate superposition (*E*₁ ≠ *E*₂):** the two clocks turn at different rates, so the cross-term swings back and forth in time. Its angular frequency is the **Bohr frequency** ω₂₁ = (*E*₂ − *E*₁)/*ħ*, in radians per second (equal to Δ*E* in atomic units). The ordinary frequency, in cycles per second, is ν₂₁ = Δ*E*/*h* = ω₂₁/(2π). By Euler's formula, *e*<sup>−*i*ω₂₁*t*</sup> = cos(ω₂₁*t*) − *i* sin(ω₂₁*t*), so the cross-term rises and falls like a cosine. This periodic sloshing of the density is called a **quantum beat**.
```

### 30. 1s + 2p,0 paragraph and selection-rule sentence (lines 757, 759) · sentence / order / jargon
"Lyman-α" is named two paragraphs before the Lyman series is introduced. Line 757's last sentence is about 60 words. "One-photon electric-dipole transitions" is jargon.

Line 757 after:
```
For **1s + 2p, 0**, Δ*E* = (−1/8) − (−1/2) = 3/8 Ha ≈ 10.204 eV, so ν₂₁ ≈ 2.47 × 10¹⁵ Hz: one full beat every 0.41 fs. The cross-term switches sign every half-cycle, so the electron cloud sloshes up and down along the *z*-axis. This is a true oscillating **electric dipole**: charge that shifts back and forth between two sides. An oscillating charge absorbs and emits light at its own oscillation frequency. So this beat couples hydrogen to light of frequency ν₂₁ = Δ*E*/*h*, the **Lyman-α** line (the first line of the Lyman series below). Its wavelength is λ ≈ 121.50 nm for the simulator's fixed, infinitely heavy nucleus; real hydrogen, whose proton recoils slightly, gives 121.57 nm.
```
Line 759, second sentence after:
```
In general, two orbitals can absorb or emit a single photon this way only if their *l* values differ by one, Δ*l* = ±1. This is the electric-dipole **selection rule**, derived in [Chapter 4](tut:04).
```

### 31. Rydberg paragraph (line 761) · sentence
The second sentence is about 60 words.

After:
```
More generally, transitions between any two shells *n*₁ < *n*₂ obey the **Rydberg formula** 1/λ = *R*<sub>H</sub> (1/*n*₁² − 1/*n*₂²). The **Rydberg constant** *R*<sub>H</sub> ≈ 1.097 × 10⁷ m⁻¹ is just 13.6 eV divided by *hc*. All lines that share the same lower shell *n*₁ form one **Rydberg series**. As *n*₂ → ∞ the lines crowd together toward a **series limit**, the energy that would ionize the atom from *n*₁. The best-known series are **Lyman** (*n*₁ = 1, UV), **Balmer** (*n*₁ = 2, visible) and **Paschen** (*n*₁ = 3, IR); [Chapter 4](tut:04) covers them in full.
```

---

## §1.4 Probability current

### 32. Divergence: words before formula (lines 859–863) · order
The divergence formula appears before any words say what it means.

Replace `The bookkeeping uses the **divergence** of **J**,` + formula + `which is the **net outflow per unit volume** from a tiny region around a point (positive: more leaves than enters; see [Flux through a tiny box](tut:01#box-flux-box)).` with:
```
The bookkeeping uses the **divergence** of **J**, written ∇ · **J**. It is the **net outflow per unit volume** from a tiny region around a point: positive when more probability leaves than enters (see [Flux through a tiny box](tut:01#box-flux-box)). In components:

> ∇ · **J** = ∂*J*<sub>*x*</sub>/∂*x* + ∂*J*<sub>*y*</sub>/∂*y* + ∂*J*<sub>*z*</sub>/∂*z*

Conservation of probability then takes the form of the **continuity equation** …
```
(The following sentence starts "Conservation of probability…" and is otherwise unchanged.)

### 33. Complex *m* ≠ 0 bullet and its "Meaning" (lines 976, 980) · sentence / jargon / other (link convention)
The bullet runs to 110 words. "eternal azimuthal vortex" is jargon. "the compass-dial picture" refers to a box by description, which AGENTS §5 forbids, and that Level 1 box has no anchor. The bullet's first sentence also repeats the "Meaning" paragraph.

- Add an anchor to the Level 1 box at line 986: `<summary>Level 1 · Picture: why the vortex spins fastest near the axis {#box-vortex-picture}</summary>`. This is a new anchor; nothing is renamed.
- Line 976 after:
```
- **Complex *m* ≠ 0 orbital:** the phase *S* = *mħ*φ grows steadily with the azimuthal angle φ, so probability circulates around the *z*-axis. Let **φ̂** = (−sin φ, cos φ, 0) be the unit arrow pointing counterclockwise around the *z*-axis, the direction in which φ increases, and ρ<sub>cyl</sub> the distance from the *z*-axis. The gradient of the angle is ∇φ = **φ̂**/ρ<sub>cyl</sub>; [why the vortex spins fastest near the axis](tut:01#box-vortex-picture) and [∇φ = φ̂/ρ_cyl with Cartesian derivatives](tut:01#box-grad-phi) show why. The current is therefore a steady whirlpool, or **vortex**, around the *z*-axis:
```
- Line 980 is unchanged; it already says the direction, the speed and the link to *L*<sub>*z*</sub>.

### 34. Technical note (line 982) · other (tier-1 main text)
This is a 90-word note (with *e*<sup>*i*β(*t*)</sup>, Ψ<sub>real</sub> and π*ħ* jumps) sitting in the main text. Tier 1 does not need it, and nothing in the main text depends on it. I propose moving it, word for word, into the Level 3 box [J and the flow velocity ∇S/m<sub>e</sub> from the TDSE](tut:01#box-j-from-tdse) as a new **Step 7 — real orbitals with nodes**, placed before its **Check**. In the main text it becomes:
```
(A sign flip across a node does not count as a phase gradient: a real orbital with nodes still has **J** = 0 everywhere; [J and the flow velocity ∇S/m<sub>e</sub> from the TDSE](tut:01#box-j-from-tdse) shows why.)
```
Step 7 text (adapted from the note):
```
**Step 7 — real orbitals with nodes.** If Ψ(**r**, *t*) = *e*<sup>*i*β(*t*)</sup> Ψ<sub>real</sub>(**r**, *t*) with a spatially uniform global phase (as for 2p<sub>*y*</sub> with its constant global −*i* factor), then Ψ\* ∇Ψ = Ψ<sub>real</sub> ∇Ψ<sub>real</sub> is purely real everywhere, including across radial and angular nodes where Ψ<sub>real</sub> changes sign. So Im(Ψ\* ∇Ψ) = 0 and **J** = 0 everywhere. In polar form, *S* is constant between nodes and jumps by π*ħ* only on the nodal surfaces, where \|Ψ\| = 0, so ∇*S* = 0 everywhere Ψ ≠ 0.
```

### 35. Demo caption "toroidal" (line 1032) · jargon
Before: `"Phase e^(+iφ) gives a toroidal |ψ|² (no planar φ nodes!) and drives…"` After: `"Phase e^(+iφ) gives a doughnut-shaped (toroidal) |ψ|² with no nodal planes, and drives…"`

### 36. Tilted vortices lead and *m* = 0 flow paragraph (lines 1044, 1082) · sentence
Both are long sentences.

Line 1044 after:
```
Now you know why \|2p, +1⟩ swirls around +*z*. Recall from [§1.2](tut:01#axis-eigenstates) that space with no field has no preferred axis. So superposing `m_l = +1, 0, −1` with the recipes of [Building the x and y eigenstates from m_l = −1, 0, +1](tut:01#box-xy-eigenstates) builds the **exact same steady vortex** around +*x* (in the *yz*-plane) or around +*y* (in the *xz*-plane):
```
Line 1082 after:
```
Remarkably, **a state can be stationary (constant \|Ψ\|²) even when *m* = 0** and still have moving dots. Take \|2s, 0⟩ + *i*\|2p, 0⟩. Its density never changes, because both parts have the same energy *E*₂, yet the dots flow. The factor *i* (a 90° phase offset) makes the phase vary from place to place: ψ ∝ (2 − *r*) + *iz*. So the phase gradient ∇*S* is not zero, and probability circulates in closed loops in planes that contain the *z*-axis, such as the *xz*-plane. A frozen density and a flowing probability are consistent: each small region receives as much probability as it loses, so the flow rearranges probability without changing the density anywhere:
```

---

## §1.5 Bohmian mechanics

### 37. "What the dots are NOT" (line 1104) · sentence
After:
```
> **What the dots are NOT:** They are not the electron's orbit around the nucleus. That is the Bohr model, which fails for every atom with more than one electron. It even gets hydrogen's angular momentum wrong: it gives the ground state one unit, *ħ*, where 1s has zero. A real hydrogen atom has **one** electron; the hundreds of dots are an ensemble of *possible* positions. Whenever a caption says the dots "swirl" or "spiral", read it as "probability is flowing this way".
```

### 38. Bohmian definition and rule (lines 1108, 1110, 1114, 1116) · jargon / sentence
"Deterministically" is jargon. Line 1110's long sentence joins three ideas with a semicolon. Line 1116 uses the vector potential **A**, which Chapter 1 never defines.

- Line 1108, before: `adds an actual 3D electron position **X**(*t*), guided deterministically by Ψ(**r**, *t*) so that` After: `adds an actual 3D electron position **X**(*t*). Ψ(**r**, *t*) guides it by a fixed rule, with no randomness, chosen so that`
- Line 1110 after:
```
**The Bohmian rule:** each dot moves with the local flow velocity of probability, **v** = **J**/\|Ψ\|². The reason is the continuity equation ∂ρ<sub>prob</sub>/∂*t* + ∇ · **J** = 0 of §1.4. It has the same form as the equation ∂ρ<sub>prob</sub>/∂*t* + ∇ · (ρ<sub>prob</sub> **v**) = 0 for a classical fluid whose density moves with velocity **v**. Reading **J** as ρ<sub>prob</sub> **v** gives each dot the velocity of the probability around it. This is the **Bohmian guidance equation** (or guidance law), here written in three equivalent forms:
```
- Line 1114, parenthetical after: `*(Continuity alone does not fix **v** uniquely. Adding to **J** any flow with zero net outflow everywhere would still satisfy it. That is why the rule is a postulate, an assumption rather than a result.)*`
- Line 1116, parenthetical after: `*(A magnetic field adds one term to this rule. In atomic units, where ħ = m<sub>e</sub> = e = 1, **v** gains +**A**, where **A** is the field's vector potential (+e**A**/m<sub>e</sub> in SI); Chapter 2 introduces **A** and derives the term.)*`

### 39. "Why doesn't 1s fall" (line 1182) · sentence
There are parentheses inside parentheses (the uncertainty principle with its definition of spreads), and the paragraph is about 140 words.

After:
```
This paragraph is standard quantum mechanics; only the callout below is Bohmian. Classically, a bound electron faces two collapses: −1/*r* pulls it toward *r* → 0, and an accelerating charge should radiate its energy away. Standard quantum mechanics prevents both. First, **1s** is the lowest-energy eigenstate, so there is nothing lower to fall into. The **Heisenberg uncertainty principle** says Δ*x* Δ*p*<sub>*x*</sub> ≥ *ħ*/2 (SI), where Δ*x* and Δ*p*<sub>*x*</sub> are the spreads (standard deviations) of position and momentum along *x*; the same holds for *y* and *z*. It charges a steep kinetic-energy penalty if the electron is squeezed into a small radius *r*. An order-of-magnitude estimate: confining the electron to a region of size ~*r* forces a momentum spread Δ*p* ~ *ħ*/*r*, hence a kinetic energy *K* ~ (Δ*p*)²/(2*m*<sub>e</sub>) ~ 1/(2*r*²) in atomic units. Adding the Coulomb energy *V* = −1/*r* gives *K* + *V* ≈ 1/(2*r*²) − 1/*r*, which we can tabulate for a few sizes (atomic units, hartrees):
```

### 40. "Motionless 1s Electron" paradox callout (line 1194) · sentence
This is a 180-word paragraph with a nested virial-theorem parenthetical. Physics re-checked: ⟨*Q*⟩ = −½ + ⟨1/*r*⟩ = −½ + 1 = ½ Ha.

After (one blockquote paragraph):
```
> Seeing the 1s dots sit completely still on the canvas does **not** mean a real hydrogen 1s electron has zero kinetic energy. Bohmian mechanics is a *pilot-wave interpretation* built to match the position statistics \|Ψ\|² of standard quantum mechanics; it is not a classical orbit model. In 1s the phase *S* is the same everywhere, so the dot velocity **v** = ∇*S*/*m*<sub>e</sub> is zero. Yet the electron has an average kinetic energy of **+13.61 eV**. (The **virial theorem** says that for any state bound by a Coulomb force the average kinetic energy is minus the total energy: ⟨*K*⟩ = −*E*₁ = +½ Ha.) That energy lives in the **curvature of the wave's amplitude** \|Ψ\|, not in its phase. A momentum measurement reveals it as a broad spread of momenta Δ*p*. In Bohmian mechanics it appears as the **quantum potential *Q*<sub>quant</sub>**, an extra energy term set by how sharply \|Ψ\| bends ([The quantum potential holds the 1s dots still](tut:01#box-quantum-potential)). Because the 1s dots do not move, none of the kinetic energy is dot motion ½*m*<sub>e</sub>*v*², and the average ⟨*Q*<sub>quant</sub>⟩ = +13.61 eV equals the full ⟨*K*⟩.
```

### 41. "Key Features You See on Screen" (lines 1271, 1273) · sentence / jargon
- Line 1271 after:
```
- **Angular speed in *m* ≠ 0 states:** in atomic units (*ħ* = *m*<sub>e</sub> = 1) the dots move around the *z*-axis at speed *v*<sub>φ</sub> = *m*/ρ<sub>cyl</sub>, so their angular speed is ω = *v*<sub>φ</sub>/ρ<sub>cyl</sub> = *m*/ρ<sub>cyl</sub>² (in SI: ω = *mħ*/(*m*<sub>e</sub> ρ<sub>cyl</sub>²)). Every dot then has the same angular momentum *L*<sub>*z*</sub> = ρ<sub>cyl</sub> *v*<sub>φ</sub> = *m*. Dots are coloured by their distance ρ<sub>cyl</sub> from the *z*-axis, orange near it and blue far out, so the inner orange dots circulate much faster than the outer blue ones.
```
- Line 1273, before: `(non-crossing in 4D spacetime (**r**, *t*); see [Why the paths of a smooth flow never cross](tut:08#box-t3-unique))` After: `(paths never meet in space *and* time together; see [Why the paths of a smooth flow never cross](tut:08#box-t3-unique))`

---

## §1.6 Spin and many-electron atoms

### 42. §1.6 lead paragraph and Spin bullet (lines 1297, 1300) · order
The lead paragraph uses spin, *m*<sub>*s*</sub> and spin–orbit coupling one paragraph before the Spin bullet defines spin. I propose moving the spin–orbit remark into the Spin bullet.

Line 1297 after:
```
This simulator models **one electron with no spin**. Each state is labeled by the three spatial quantum numbers *n*, *l*, *m*, where *m* is the *m*<sub>*l*</sub> of general chemistry. That is enough for the orbital shapes, nodes and spectrum of hydrogen. General chemistry needs more ideas, taken in turn below: spin and the Pauli principle, several electrons filling separate orbitals, shielding and penetration, the order in which 4s and 3d fill, and hydrogen-like ions.
```
Line 1300, append to the Spin bullet: ` Adding spin leaves the spatial orbitals of this chapter unchanged, as long as one ignores the tiny **spin–orbit coupling**, a magnetic interaction between the spin and the orbital motion.`

### 43. Carbon bullet (line 1306) · sentence
After:
```
- **Which two orbitals does carbon use?** In a free atom no direction is special, so "2p<sub>*x*</sub> and 2p<sub>*y*</sub>" is only one choice of axes. Any two orthogonal combinations of the three 2p orbitals give the same energy: 2p<sub>*x*</sub> and 2p<sub>*z*</sub>, say, or the complex *m* = +1 and −1 pair. So carbon's lowest energy level (spectroscopists label it ³P) is 9-fold degenerate: three orientations of its orbital angular momentum times three of its total spin. Only a tiny spin–orbit splitting, a few meV, separates them. A single carbon atom caught in one of these states is *not* spherical: two electrons in 2p<sub>*x*</sub> and 2p<sub>*y*</sub> add up to a doughnut around the *z*-axis. Only the half-filled and filled subshells below are spherical by themselves. Partly filled ones (*p*¹, *p*², *p*⁴, *p*⁵, *d*¹, …) look spherical only after averaging over many randomly oriented atoms.
```

### 44. *d*/*f* bullet (line 1308) · sentence
The octahedral sentence is about 60 words. I propose splitting only that part:

Before: `Neighbors again pick the axes: in an octahedral complex six ligands sit on ±*x*, ±*y*, ±*z*, so *d*<sub>*z*²</sub> and *d*<sub>*x*²−*y*²</sub> (lobes aimed at the ligands) are pushed up in energy relative to *d*<sub>*xy*</sub>, *d*<sub>*xz*</sub>, *d*<sub>*yz*</sub> (lobes between them); the demos of §1.2 build 3d<sub>*x*²−*y*²</sub> and 3d<sub>*xy*</sub> from the *m* = ±2 states.`
After: `Neighbors again pick the axes. In an octahedral complex six ligands sit on ±*x*, ±*y* and ±*z*. The lobes of *d*<sub>*z*²</sub> and *d*<sub>*x*²−*y*²</sub> point at the ligands, so these two orbitals are pushed up in energy. The lobes of *d*<sub>*xy*</sub>, *d*<sub>*xz*</sub> and *d*<sub>*yz*</sub> point between the ligands, so these three stay lower. (The demos of §1.2 build 3d<sub>*x*²−*y*²</sub> and 3d<sub>*xy*</sub> from the *m* = ±2 states.)`

### 45. Shielding paragraph (line 1358) · sentence / jargon / progression
*Z* is used before it is defined (§1.6's last subsection defines it). "Penetrate" is not defined. "Remarkably accurate" overstates how good the orbital approximation is.

After:
```
**Many-electron atoms, shielding, and penetration:** Once an atom has more than one electron, the electrons repel each other. The true wavefunction then depends on all the electron positions together. Giving each electron its own single-electron "orbital" is therefore an **approximation**, though a very useful one for chemistry. Inner electrons **shield** outer ones from the nucleus. An outer electron feels an effective nuclear charge *Z*<sub>eff</sub> smaller than the true nuclear charge *Z* (the number of protons), and its energy now depends on *l* as well as *n*. An orbital **penetrates** the inner electrons when it has some probability close to the nucleus. Orbitals that penetrate more (*s* more than *p*, *p* more than *d*) are shielded less and drop lower in energy:
```

### 46. 4s vs. 3d (line 1375) · sentence
This is a 260-word paragraph with nested parentheses. I propose splitting it into sentences. The content is unchanged.

After:
```
**4s vs. 3d in transition metals:** In K and Ca the penetrating 4s orbital lies below 3d, so 4s fills first. From Sc onward the compact 3d orbitals are actually the lower ones. Yet the lowest-energy configuration of the neutral *atom* usually keeps two electrons in 4s: Ti is [Ar]4s²3d², not [Ar]3d⁴. The reason is repulsion. 3d electrons sit close together and repel each other strongly, while 4s electrons are far out and repel little. (Cr and Cu keep only one 4s electron: [Ar]4s¹3d⁵ and [Ar]4s¹3d¹⁰. The two subshells are so close in energy that the extra **exchange stabilization** of a half-filled or filled 3d set wins. Exchange stabilization is the lower repulsion between parallel-spin electrons, which keep away from one another; here it outweighs the cost of moving one electron out of 4s.) When the metal ionizes, every remaining electron feels a stronger net pull from the nucleus. The compact, less shielded 3d orbitals drop much further than the diffuse 4s. That wider gap now outweighs the extra 3d–3d repulsion, so 3d configurations win: Fe²⁺ is [Ar]3d⁶, and the 4s electrons are the ones removed. There is no contradiction. "Fills first" compares the total energies of whole neutral-atom configurations, while "leaves first" asks which configuration of the *ion* is lowest. The **Madelung** (*n* + *l*) filling order of general chemistry is a rule of thumb, not a fixed ranking of orbital energies.
```

---

## Self-check and answers

### 47. Answer P7 (line 1428) · jargon
"opposite parities" is not defined anywhere in Chapter 1.

Before: `In 1s + 2p, 0 (Δ*l* = +1), the opposite parities create an oscillating dipole sloshing along *z*,`
After: `In 1s + 2p, 0 (Δ*l* = +1), 1s is unchanged by a reflection through the nucleus while 2p, 0 flips sign (they have opposite **parity**), so their interference creates an oscillating dipole sloshing along *z*,`

### 48. Answer P2 (line 1423) · jargon
Before: `656.11 nm clamped-nucleus, 656.47 nm real vacuum / 656.28 nm air` After: `656.11 nm for the simulator's fixed nucleus; real hydrogen gives 656.47 nm in vacuum and 656.28 nm in air`

[Core]/[Stretch] tags: I checked all of them. Every [Core] question is answerable from the main text and Level 1 boxes (Q7 from the paradox callout, Q10 from the §1.5 "Meaning" paragraph, Q9 from the shielding text and its Level 1 box). No change is needed.

---

## Not proposed (judged fine or out of scope)
- The Level 2/3 boxes are dense but follow the scheme; I left their wording alone apart from item 34.
- The figure-skater analogy (line 243) and the guitar-string eigenstate analogy (line 48) read well.
- The §1.0 symbol guide is dense, but it is a reference list.

## Cross-chapter
These are not edited here; they go to the owners of those chapters.
1. **Chapter 7 glossary "Where" columns:** if item 33 (ρ<sub>cyl</sub> reminder) or item 45 (*Z*, *Z*<sub>eff</sub> now defined in §1.6 shielding) changes where a symbol is first defined, check that the §7.5 symbol table still points to §1.0/§1.6 correctly. I expect no change, but the Chapter 7 session should confirm.
2. **Chapter 4 (selection rules):** Chapter 1 now calls Δ*l* = ±1 "the electric-dipole **selection rule**" and points to Chapter 4. Chapter 4 should use the same name and mention that 1s + 2s is the canonical Δ*l* = 0 example, so the forward pointer lands on a matching statement.
3. **Chapter 8 T5 box "Harmonic polynomials, the angular eigenvalue, and parity":** Answer P7 now defines parity in words. If T5 states parity with a different sign convention (even/odd under **r** → −**r**), the two should agree. I have not read T5 in detail.
4. **Bundle:** after merge, the coordinator rebuilds `electron_orbitals.html`. Item 18 changes a demo label/caption inside Chapter 1's JSON, which is only Markdown, so no app code is involved.
