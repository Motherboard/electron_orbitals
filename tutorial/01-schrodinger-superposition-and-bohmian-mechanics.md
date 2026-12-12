# 1. Bound Electrons, Superposition, Probability Flow & Bohmian Trajectories

This simulation shows a single hydrogen atom: first its stationary orbitals, then **superpositions** (one electron's wave mixing several orbitals), and later magnetic fields and light. The hundreds of dots on screen are possible positions of its *one* electron, not many electrons and not an orbit; the waves and flows behind them are standard quantum mechanics ([One electron, many dots, and two layers](tut:01#box-intro-layers)).

> **In a Nutshell (what a first-year chemist should take away):**
> - An orbital ψ is a **wave**, not a path. \|ψ\|² gives the **probability per unit volume** of finding the electron at a point.
> - Solving the Schrödinger equation for hydrogen gives allowed energies *E*<sub>*n*</sub> = −13.6 eV/*n*² and orbitals labeled by *n*, *l*, *m*. Nodes appear because the wave must "fit" around the nucleus.
> - Adding orbitals of the **same energy** builds the familiar shapes (2p<sub>*x*</sub>, 3d<sub>*x*²−*y*²</sub>, sp hybrids). Adding orbitals of **different energies** makes the cloud slosh back and forth. If the two orbitals differ by one unit of *l* (Δ*l* = ±1, such as 1s + 2p), the sloshing moves charge from side to side, and that is how atoms absorb and emit light. A 1s + 2s superposition only swells and shrinks, so it cannot absorb or emit a single photon this way.
> - The moving **dots** are an optional visual aid (Bohmian mechanics) that follow the flow of probability. They are *not* classical orbits and no chemistry calculation needs them. The flow itself is real: it is the electron's electric current, and in an *m* ≠ 0 orbital it makes a tiny magnet of exactly −*m* Bohr magnetons. Only the individual dot paths are beyond measurement.
>
> **First read:** focus on §1.1, §1.2, §1.3 and §1.4's intuition, plus §1.6, which is core reading for chemists. §1.5 (Bohmian trajectories) is optional, except the main text of [Why Doesn't the 1s Electron Fall Into the Proton?](tut:01#no-collapse). Details: [What to read first, and how to read the zoom boxes](tut:01#box-how-to-read).

<details>
<summary>Level 1 · Picture: one electron, many dots, and two layers {#box-intro-layers}</summary>

This simulation shows a single hydrogen atom. It starts with stationary orbitals, moves on to **superpositions** (one electron's wave mixing several orbitals), and later adds magnetic fields and light. Hydrogen has *one* electron. The hundreds of dots on screen are many *possible* 3D positions of that one electron, drawn from the probability density \|Ψ\|². They are not many electrons, and they are not a classical orbit. In orbitals such as 1s, 2s and 2p<sub>*x*</sub> the dots sit still. In states where probability flows from place to place, they move along with the flow ([§1.4](tut:01#probability-current)).

Two layers appear on screen, and it helps to keep them apart. The wavefunctions, probability densities, and probability currents in this chapter are standard quantum mechanics. The moving dots and trails are the add-on: **Bohmian (pilot-wave) mechanics**, an *interpretation* of quantum mechanics that reproduces the exact same position statistics \|Ψ\|² as the standard theory ([Bohm 1952](https://doi.org/10.1103/PhysRev.85.166)). Be careful about which part is "just a picture". The probability flow the dots follow is real, measurable physics: multiplied by the electron's charge it is an electric current, and that current makes exactly the orbital magnet measured in spectra ([Is the Flow Real?](tut:01#flow-is-real)). What cannot be observed is the claim that the electron actually travels along one particular dot's path; no chemistry calculation needs that ([What the Dots Can and Cannot Tell You](tut:01#bohm-measurement)).

The chapter runs from the Schrödinger equation and the hydrogen orbitals (§1.1), through superpositions and the real orbitals of general chemistry (§1.2) and quantum beats (§1.3), to probability flow (§1.4), the optional Bohmian picture (§1.5), and where spin and many-electron atoms fit (§1.6). A few standard results (the full radial solution, hydrogen's energy levels, and the general node counts) are stated without full proof.

</details>

<details>
<summary>Level 1 · Picture: what to read first, and how to read the zoom boxes {#box-how-to-read}</summary>

> **First read:** focus on §1.1 (quantum numbers, the \|ψ\|² vs. *P*(*r*) box, and boundary surfaces vs. glow), §1.2 (real *p*/*d* orbitals, lobe signs, and quantization axes), §1.3 (beats and Rydberg series), and §1.4's intuition, vortex demos and [Is the Flow Real?](tut:01#flow-is-real). **§1.6 (spin, the Pauli principle, shielding and many-electron atoms) is core reading for chemists:** it connects hydrogen's orbitals to the electron configurations and periodic trends of general chemistry. **§1.5 (Bohmian trajectories) can be skipped:** it explains the rule that moves the app's dots, and the later chapters only need the idea from §1.4 that the dots flow with the probability current. Explanations and derivations sit in collapsible **zoom boxes**: *Level 1 · Picture* gives the physical picture without algebra, *Level 2 · Key idea* gives the argument in a few key equations, and *Level 3 · Full derivation* works through every algebraic step starting from the tools you need. Open only as deep as you need; the Level 2–3 boxes can wait for a second read. <!-- lint-ignore: level-ref -->
>
> Even if you skip the rest of §1.5, read [Why Doesn't the 1s Electron Fall Into the Proton?](tut:01#no-collapse) (its main text, before the boxes). It answers a question every chemist asks: why are atoms stable?

</details>

---

## 1.0 Orientation: The Math You Need

Skim this page now and come back to it when a term first appears; each item is re-explained where it is used. The appendix [Chapter 8 · Math Toolkit](tut:08) explains each tool properly.

- **Complex numbers and phase:** the wave's value at each point is a complex number, drawn as an arrow with a size and a direction; the direction is the wave's **phase**. In the control panel, each orbital in a superposition has its own size and Phase slider ([Complex numbers as arrows](tut:01#box-complex-picture)).
- **Probability density:** \|ψ(**r**)\|² is the probability **per unit volume** of finding the electron at **r**; the probability inside a tiny volume *dV* (also written *d*³*r*) is \|ψ\|² *dV*, and the total over all space is 1.
- **Spherical coordinates (*r*, θ, φ):** a point is given by its distance *r* from the nucleus, its **polar angle** θ measured down from the +*z* axis, and its **azimuthal angle** φ around the *z*-axis ([Spherical coordinates in 3D](tut:01#box-spherical-picture)). *(Notation alert: physics and quantum chemistry define θ as polar and φ as azimuthal, whereas many calculus textbooks swap θ and φ.)*
- **Quantum vocabulary:** an **operator** is a rule that turns one function into another; an **eigenstate** is a shape that a rule returns unchanged apart from a multiplying number, its **eigenvalue**; a **stationary state** has a density that never changes ([Quantum vocabulary in words](tut:01#box-vocab-picture)).

**Where the key derivations are:** four results that explain what the dots do on the canvas are worked out step by step in this chapter's Level 3 boxes: <!-- lint-ignore: level-ref -->
- separating space from time: [separating variables and solving df/dt = −iEf](tut:01#box-sep-vars);
- interference in a superposition: [expanding \|a + b\|² term by term](tut:01#box-expand-square-full);
- the continuity equation for probability flow: [J and the flow velocity ∇S/m<sub>e</sub> from the TDSE](tut:01#box-j-from-tdse);
- why the dots stay spread like \|Ψ\|² (**equivariance**): [the guidance law and equivariance, step by step](tut:01#box-guidance).

<details>
<summary>Level 1 · Picture: complex numbers as arrows {#box-complex-picture}</summary>

Draw a complex number as an arrow on a flat plane. Its length is the number's size, and the angle it makes with the horizontal axis is its **phase**. Multiplying by a pure phase factor turns the arrow without stretching it, the way a clock hand turns without growing. A quarter turn takes the arrow from 1 to *i*, a half turn to −1, and three quarters of a turn to −*i*.

In the control panel, each orbital of a superposition (each **component**) has such an arrow: its amplitude slider sets the length and its Phase slider sets the angle, in degrees.

<details>
<summary>Level 2 · Key idea: complex numbers, Euler's formula and slider phases {#box-complex-key}</summary>

This chapter leans on a few tools from calculus and general chemistry. Here is a one-line reminder of each; the appendix [Chapter 8 · Math Toolkit](tut:08) explains them properly.

- **Complex numbers:** *i* = √(−1), so *i*² = −1 and 1/*i* = −*i* (because *i* · (−*i*) = −*i*² = 1). A complex number *z* = *a* + *ib* (*a*, *b* real) has **real part** Re *z* = *a*, **imaginary part** Im *z* = *b*, **complex conjugate** *z*\* = *a* − *ib*, and squared size \|*z*\|² = *z*\* *z* = *a*² + *b*². → [T1 · Complex numbers & Euler's formula](tut:08#T1)
- **Euler's formula:** *e*<sup>*i*θ</sup> = cos θ + *i* sin θ (and *e*<sup>−*i*θ</sup> = cos θ − *i* sin θ). Since \|*e*<sup>*i*θ</sup>\| = 1, multiplying a wave by *e*<sup>*i*θ</sup> turns its **phase** by θ without changing its size: *e*<sup>0</sup> = 1, *e*<sup>*i*π/2</sup> = *i*, *e*<sup>*i*π</sup> = −1, *e*<sup>*i*3π/2</sup> = −*i*. Adding and subtracting the two versions gives *e*<sup>*i*φ</sup> + *e*<sup>−*i*φ</sup> = 2 cos φ and *e*<sup>*i*φ</sup> − *e*<sup>−*i*φ</sup> = 2*i* sin φ (used in §1.2).
- **Slider phases:** a *superposition* (§1.2) combines several orbitals, and each orbital in it is one row, or **component**, of the control panel. Each component has a complex weight *c*<sub>*k*</sub> = \|*c*<sub>*k*</sub>\| *e*<sup>*i*χ<sub>*k*</sub></sup>: \|*c*<sub>*k*</sub>\| is its size and χ<sub>*k*</sub> its phase. The Phase slider sets χ<sub>*k*</sub> = (Phase°) × π/180, because formulas use radians (180° = π): `0°` → `+1`, `90°` → `+i`, `180°` → `−1`, `270°` → `−i`.

</details>

</details>

<details>
<summary>Level 1 · Picture: spherical coordinates in 3D {#box-spherical-picture}</summary>

**Spherical coordinates (*r*, θ, φ).** The proton pulls equally in all directions, so we describe a point by its distance from the nucleus and two angles. The distance is *r* = √(*x*² + *y*² + *z*²). The **polar angle** θ runs from 0 to π, measured down from the +*z* axis; θ = 90° is the equatorial *xy*-plane. The **azimuthal angle** φ runs from 0 to 2π around the *z*-axis. → [T5 · Spherical & cylindrical coordinates](tut:08#T5)

```figure
{"kind": "spherical-coords", "caption": "Move the sliders: r sets the distance from the nucleus, θ tilts the point down from the +z axis, and φ swings it around the z-axis.", "r": 1, "theta": 60, "phi": 45}
```

<details>
<summary>Level 2 · Key idea: from spherical to Cartesian coordinates {#box-spherical-key}</summary>

Projecting the point onto the *z*-axis gives *z* = *r* cos θ, and onto the *xy*-plane a shadow of length *r* sin θ, which φ then splits into *x* and *y*. A small box swept out by *dr*, *d*θ and *d*φ has sides *dr*, *r d*θ and *r* sin θ *d*φ, which gives the volume element:

> *x* = *r* sin θ cos φ, &nbsp;&nbsp; *y* = *r* sin θ sin φ, &nbsp;&nbsp; *z* = *r* cos θ, &nbsp;&nbsp; *d*³*r* = *r*² sin θ *dr* *d*θ *d*φ

Full details: [T5 · Spherical & cylindrical coordinates](tut:08#T5).

</details>

</details>

<details>
<summary>Level 1 · Picture: quantum vocabulary in words {#box-vocab-picture}</summary>

An **operator** is a rule that acts on a wave and returns another wave, such as "take the slope" or "multiply by the distance". The **Hamiltonian** is the rule for total energy: kinetic plus potential. An **eigenstate** of a rule is a special shape that comes back unchanged apart from being multiplied by a number, its **eigenvalue**; a guitar string's standing waves are eigenstates of this kind. An energy eigenstate therefore has a definite energy, and **degenerate** eigenstates share the same one. Two orbitals are **orthogonal** when their total overlap is zero: like two perpendicular arrows, or an s and a p orbital on the same atom, whose positive and negative overlap regions cancel exactly.

- **Stationary state:** a state whose probability density \|Ψ\|² does not change with time.
- **Ket shorthand `|2p, +1⟩`:** compact label for the orbital wavefunction ψ<sub>2,1,+1</sub> (full Dirac bracket notation is introduced in [Chapter 4](tut:04) and [T7](tut:08#T7)).
- **Symbol guide:** In equations, **bold** marks 3D vectors only (**r**, **p**, **J**, **X**, **v**, **L**, **A**); in running prose and tables, **bold** highlights key terms and orbital labels, and *italics* mark emphasis. **X**(*t*) is the position of a Bohmian dot, Ψ(**r**, *t*) is the full time-dependent wavefunction, ψ(**r**) is its purely spatial part, ρ<sub>prob</sub> = \|Ψ\|² is probability density, and ρ<sub>cyl</sub> = √(*x*² + *y*²) is the distance from the *z*-axis. Every symbol and specialist term is collected in the [§7.5 symbol table](tut:07#symbols).

<details>
<summary>Level 2 · Key idea: operators, eigenstates and orthonormal orbitals {#box-vocab-key}</summary>

**Quantum vocabulary.** → [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7)
- **Operator:** a rule that turns one function into another (for example "differentiate with respect to *x*", or "multiply by *x*"). A hat marks an operator: *Ĥ*, **p̂**, *L̂*<sub>*z*</sub>.
- **Hamiltonian *Ĥ*:** the total-energy operator (kinetic plus potential energy, built in §1.1). *Ĥ*₀ is the Hamiltonian of the isolated hydrogen atom (subscript `0`: no external fields; fields appear in later chapters).
- **Eigenstate:** a function that an operator only multiplies by a number, its **eigenvalue**. For the Hamiltonian, *Ĥ*ψ = *E*ψ: ψ is a state of definite energy *E*. (§1.2 also uses eigenstates of angular momentum: states with a definite amount of angular momentum about the *z*-axis, *L*<sub>*z*</sub>.) **Degenerate** eigenstates share the same eigenvalue, for example the same energy. (An analogy: a guitar string's standing-wave shape sin(*kx*) is returned unchanged except for a multiplying number, −*k*², when you take its second derivative, so that shape is an eigenstate of "take the second derivative".)
- **Normalized, orthogonal, orthonormal:** a normalized orbital has ∫ \|ψ\|² *d*³*r* = 1 (100% total probability). Two orbitals are **orthogonal** when their overlap integral vanishes, ∫ ψ<sub>*j*</sub>\* ψ<sub>*k*</sub> *d*³*r* = 0: like two perpendicular arrows, or like an s and a p orbital on the same atom, whose positive and negative overlap regions cancel exactly. The hydrogen orbitals labeled by different (*n*, *l*, *m*) are all orthogonal to one another. **Orthonormal** means both at once: ∫ ψ<sub>*j*</sub>\* ψ<sub>*k*</sub> *d*³*r* = δ<sub>*jk*</sub>, with the **Kronecker delta** δ<sub>*jk*</sub> = 1 if *j* = *k*, else 0.

</details>

</details>

---

## 1.1 Schrödinger's Equation for a Bound Electron

### From Classical Energy to the Wave Equation
Electrons diffract like waves and atoms have discrete energy levels, so we describe the electron with a **wavefunction** instead of a path; its squared size is the **probability per unit volume** of finding the electron at each point (the **Born rule**). The **Schrödinger equation** says how this wave changes in time ([Energy bookkeeping for a wave](tut:01#box-tdse-picture)).

Equations use **Hartree atomic units**: the size of a hydrogen atom (the Bohr radius, 0.53 Å) and the hartree energy (27.2 eV) both count as 1 ([The Schrödinger equation in atomic units](tut:01#box-au-key)).

<details>
<summary>Level 1 · Picture: energy bookkeeping for a wave {#box-tdse-picture}</summary>

Electrons diffract like waves, and atoms show only discrete energy levels, so we describe the electron with a **wavefunction** Ψ(**r**, *t*) instead of a path. Its squared size \|Ψ\|² is the **probability per unit volume** of finding the electron at each point (this is the **Born rule**; [Born 1926](https://doi.org/10.1007/BF01397477)). The **Schrödinger equation** is the rule that says how this wave changes in time.

A classical electron keeps a simple energy budget: kinetic energy from its motion plus potential energy from the proton's pull. A wave has no single speed, so quantum mechanics reads the kinetic energy from the wave's shape instead. A wave that wiggles tightly, with a short wavelength, carries a lot of kinetic energy, like a guitar string plucked to a high note. The Schrödinger equation is that budget written for a wave: its total energy (curvature plus attraction) sets how fast the wave's value changes in time at each point. For a single orbital, that change turns out to be nothing but a steady turning of the phase, like a clock hand. Atomic units also set the reduced Planck constant *ħ* = *h*/2π (Planck's constant divided by 2π, the natural unit of angular momentum) to 1.

<details>
<summary>Level 2 · Key idea: from classical energy to the time-dependent Schrödinger equation {#box-tdse-key}</summary>

In classical mechanics, an electron of mass *m*<sub>e</sub> and charge −*e* orbiting a proton has total energy equal to kinetic energy plus Coulomb potential energy (where ε₀ is the vacuum permittivity):

> *E* = *p*² / (2*m*<sub>e</sub>) − *e*² / (4πε₀*r*) &nbsp;&nbsp; (SI)

In quantum mechanics, at every point **r** and time *t* the wavefunction's value is one complex number (§1.0), with a size and a phase. Because Ψ depends on *x*, *y*, *z* and *t*, its slopes are **partial derivatives**. ∂Ψ/∂*x* means "differentiate with respect to *x* while holding *y*, *z* and *t* fixed". The three spatial slopes together form the 3D **gradient** ∇ = (∂/∂*x*, ∂/∂*y*, ∂/∂*z*) (see [T2 · Partial derivatives & ∇](tut:08#T2)). Quantum mechanics replaces momentum **p** and total energy *E* by operators, rules that act on Ψ (§1.0). They use *ħ* = *h*/(2π), the reduced Planck constant:
- **Momentum operator:** **p̂** = −*iħ*∇.
- **Plane-wave check:** on a de Broglie plane wave *e*<sup>*ipx*/*ħ*</sup>, a wave of wavelength λ = *h*/*p* moving along *x*, the operator returns the momentum *p*: −*iħ* (∂/∂*x*) *e*<sup>*ipx*/*ħ*</sup> = −*iħ* (*ip*/*ħ*) *e*<sup>*ipx*/*ħ*</sup> = *p e*<sup>*ipx*/*ħ*</sup>.
- **Momentum squared and the Laplacian:** applying **p̂** twice gives **p̂**² = −*ħ*²∇², where the **Laplacian** ∇² = ∂²/∂*x*² + ∂²/∂*y*² + ∂²/∂*z*² is the 3D generalization of the 1D second derivative *d*²ψ/*dx*² from the "particle in a box". It measures the **spatial curvature** of the wave: tighter spatial wiggles mean shorter wavelengths and higher kinetic energy.
- **Energy operator:** *E* → *iħ* ∂/∂*t*.
- **Hamiltonian:** the classical right-hand side *p*²/(2*m*<sub>e</sub>) − *e*²/(4πε₀*r*) becomes the field-free **Hamiltonian** operator *Ĥ*₀ = **p̂**²/(2*m*<sub>e</sub>) + *V*(*r*), where *V*(*r*) = −*e*²/(4πε₀*r*) is the Coulomb potential energy.

Promoting both **p** → **p̂** and *E* → *iħ* ∂/∂*t* turns classical energy conservation into the **Time-Dependent Schrödinger Equation (TDSE)** (SI units; [Schrödinger 1926b](https://doi.org/10.1002/andp.19263861802)):

> *iħ* ∂Ψ/∂*t* = *Ĥ*₀ Ψ = [ −(*ħ*² / 2*m*<sub>e</sub>) ∇² − *e*² / (4πε₀*r*) ] Ψ &nbsp;&nbsp; (SI)

**Meaning:** the left side is how fast the wave's value changes in time at each point; the right side is the total-energy operator *Ĥ*₀ acting on the wave, a curvature term (kinetic energy: the more sharply Ψ bends, the higher it is) plus the Coulomb attraction (potential energy). So a wave's energy sets how fast it changes in time, and the next subsections show that for a single orbital this change is nothing but a steady turning of its phase. *(This operator replacement recipe is a **postulate** motivated by de Broglie waves ([de Broglie 1925](https://doi.org/10.1051/anphys/192510030022)), not a logical deduction from classical mechanics; it stands because its predictions match experiment.)*

</details>

<details>
<summary>Level 2 · Key idea: the Schrödinger equation in atomic units {#box-au-key}</summary>

Instead of carrying tiny SI constants everywhere, chemists and physicists adopt **Hartree atomic units** by setting *ħ* = *m*<sub>e</sub> = *e* = 4πε₀ = 1. In these units, the Bohr radius *a*₀ ≈ 0.5292 Å (the natural size of a hydrogen atom) and the hartree energy unit 1 Ha ≈ 27.2114 eV (twice the 13.6 eV needed to ionize hydrogen) both equal `1`. [Chapter 7](tut:07) gives the exact conversions. Throughout this chapter, every displayed physical equation is tagged **(SI)** or **(a.u.)**; setting *ħ* = *m*<sub>e</sub> = *e* = 4πε₀ = 1 converts any SI formula to atomic units. In atomic units, the TDSE simplifies cleanly to:

> *i* ∂Ψ/∂*t* = ( −½ ∇² − 1/*r* ) Ψ &nbsp;&nbsp; (a.u.)

It is the same equation with every constant equal to 1: −½∇² is the kinetic-energy term and −1/*r* the Coulomb attraction, with distances in bohrs (*a*₀) and energies in hartrees.

</details>

</details>

### Why a Single Orbital's Cloud Stands Still (Separation of Variables)
A single orbital (a **stationary state**) keeps its shape: the whole wave only turns its phase like a clock hand, so its density never changes ([A phase clock](tut:01#box-phase-clock)). Superposed orbitals of *different* energies turn at different rates, and the density moves (§1.3).

<details>
<summary>Level 1 · Picture: a phase clock {#box-phase-clock}</summary>

```figure
{"kind": "euler-phasor", "caption": "The arrow is e^(iθ): its horizontal shadow is cos θ and its vertical shadow is sin θ, but its length stays exactly 1 however far it turns.", "omega": 1}
```

Think of the stationary-state time factor as a clock hand of fixed length `1` turning smoothly at a steady rate set by the orbital's energy (all bound states turn the same way, and the turning rate grows with the size of the energy).

The hand's horizontal and vertical "shadows" (its real and imaginary parts) swing smoothly back and forth, but its **length** never changes. Probability density only cares about the length of the wave, not which way the clock hand points. Multiplying a single orbital by its spinning clock therefore leaves its probability cloud completely frozen in time.

<details>
<summary>Level 2 · Key idea: separating space and time {#box-sep-vars-key}</summary>

Work in atomic units (*ħ* = 1) and try a product wave Ψ(**r**, *t*) = ψ(**r**) *f*(*t*), where ψ(**r**) depends only on position and *f*(*t*) depends only on time. Substituting into the TDSE *i* ∂Ψ/∂*t* = *Ĥ*₀ Ψ and dividing by ψ(**r**) *f*(*t*) puts time alone on the left and space alone on the right:

> (*i* / *f*(*t*)) *df*/*dt* = (*Ĥ*₀ ψ(**r**)) / ψ(**r**) = *E* &nbsp;&nbsp; (a.u.)

Because a function of *t* alone equals a function of **r** alone everywhere, both sides must equal one constant—the energy *E*. The right side gives the Time-Independent Schrödinger Equation *Ĥ*₀ ψ = *E* ψ, and the left side gives the first-order time equation *df*/*dt* = −*iEf*, whose solution is a unit-length spinning phase:

> *f*(*t*) = *e*<sup>−*iEt*</sup> &nbsp;&nbsp; (a.u.), &nbsp;&nbsp; *f*(*t*) = *e*<sup>−*iEt*/*ħ*</sup> &nbsp;&nbsp; (SI)

**The result in SI units.** Try a wave that is a product of a purely spatial part and a purely time-dependent part, Ψ(**r**, *t*) = ψ(**r**) *f*(*t*). Putting it into the TDSE splits it into two simpler equations:
1. **The Time-Independent Schrödinger Equation (TISE):** *Ĥ*₀ ψ(**r**) = *E* ψ(**r**)—it fixes the allowed shapes ψ and their energies *E*.
2. **The time factor:** *f*(*t*) = *e*<sup>−*iEt*</sup> in atomic units (or *e*<sup>−*iEt*/*ħ*</sup> in SI units).

> Ψ(**r**, *t*) = ψ(**r**) *e*<sup>−*iEt*/*ħ*</sup> &nbsp;&nbsp; (stationary state, SI)

**Meaning:** the whole wave just turns its phase like a clock hand, so \|Ψ\|² never changes. (Superpose two states with *different* energies and their clocks turn at different rates; then the density does change, as §1.3 shows.) *(This product trick works because Ĥ₀ does not depend on time; light-driven transitions in Chapters 3–6 add a time-dependent interaction term.)*

Full algebra: [Separating variables and solving df/dt = −iEf](tut:01#box-sep-vars).

<details>
<summary>Level 3 · Full derivation: separating variables and solving df/dt = −iEf {#box-sep-vars}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (for 1/*i* = −*i* and *e*<sup>−*i*ω*t*</sup> = cos ω*t* − *i* sin ω*t*, which rotates at constant length 1) and [T3 · First-order linear ODEs](tut:08#T3) (the equation *df*/*dt* = *k f* has solution *f*(*t*) = *f*(0)*e*<sup>*kt*</sup> for any constant *k*: real *k* grows or decays, while purely imaginary *k* = −*i*ω rotates without changing size).

We work in atomic units (*ħ* = 1), where the TDSE is *i* ∂Ψ/∂*t* = *Ĥ*₀ Ψ.

**Step 1 — substitute Ψ = ψ(r) f(t).** The time derivative acts only on *f*; *Ĥ*₀ (space derivatives and *V*(*r*)) acts only on ψ:

> *i* ψ(**r**) *df*/*dt* = *f*(*t*) (*Ĥ*₀ ψ(**r**)) &nbsp;&nbsp; (a.u.)

**Step 2 — divide** both sides by ψ(**r**) *f*(*t*), which separates time (left) from space (right):

> (*i* / *f*(*t*)) *df*/*dt* = (*Ĥ*₀ ψ(**r**)) / ψ(**r**) &nbsp;&nbsp; (a.u.)

**Step 3 — both sides equal one constant.** Call the left side *g*(*t*) and the right side *h*(**r**). Pick any one point **r**₀: then *g*(*t*) = *h*(**r**₀) for every time *t*, so *g* never changes—it is a constant. The same constant equals *h*(**r**) at every **r**. Call it *E*. The right side then reads *Ĥ*₀ ψ = *E* ψ: the energy operator just multiplies ψ by the number *E*, so *E* is the **energy** of the state (this is the TISE).

**Step 4 — the time equation.** The left side says (*i*/*f*) *df*/*dt* = *E*. Multiply by *f* and divide by *i*, using 1/*i* = −*i*:

> *df*/*dt* = *E f* / *i* = −*iE f* &nbsp;&nbsp; (a.u.)

**Step 5 — solve it by guessing an exponential.** Try *f*(*t*) = *e*<sup>*st*</sup> with some constant *s*. Then *df*/*dt* = *s e*<sup>*st*</sup>, and the equation becomes *s e*<sup>*st*</sup> = −*iE e*<sup>*st*</sup>. Divide by *e*<sup>*st*</sup> (never zero): *s* = −*iE*. So

> *f*(*t*) = *e*<sup>−*iEt*</sup> &nbsp;&nbsp; (a.u.)

**Step 6 — fix the constant factor.** Any constant multiple *A e*<sup>−*iEt*</sup> also solves Step 4, since both sides simply gain the factor *A*. We absorb *A* into ψ, so *f*(0) = 1.

**Step 7 — SI units.** The TDSE has *iħ* in place of *i*, so Step 4 becomes *df*/*dt* = −*i*(*E*/*ħ*) *f*, and the same guess gives *f*(*t*) = *e*<sup>−*iEt*/*ħ*</sup>.

**Check:** by the chain rule, *d*(*e*<sup>−*iEt*</sup>)/*dt* = (−*iE*) *e*<sup>−*iEt*</sup> = −*iE f*, which is Step 4. The clock keeps length 1, \|*f*\|² = *e*<sup>+*iEt*</sup> *e*<sup>−*iEt*</sup> = 1, so \|Ψ\|² = \|ψ\|² at every time. For 1s (*E* = −½ Ha) the clock turns once every 2π/0.5 ≈ 12.6 a.u. of time ≈ 0.30 fs while the density stays frozen. ✓

</details>

</details>

</details>

### Quantum Numbers (*n*, *l*, *m*), Nodes & Radial Distribution *P*(*r*)
Each orbital is a radial part (its change with distance) times an angular part (its *s*, *p* or *d* shape). Three whole numbers label it: *n* = 1, 2, 3, … sets the size and the energy, *E*<sub>*n*</sub> = −13.6 eV/*n*²; *l* = 0 … *n* − 1 sets the shape (*s*, *p*, *d*, *f*); and *m*, from −*l* to +*l*, sets the orientation about the *z*-axis. They are whole numbers because the wave must "fit" around the nucleus ([Why the quantum numbers are whole numbers](tut:01#box-qn-picture)). A real orbital has *n* − *l* − 1 **radial nodes** and *l* **angular nodes**, *n* − 1 in all. Orbitals with *l* ≥ 1 feel a **centrifugal wall** near the nucleus ([The centrifugal wall](tut:01#box-centrifugal-picture)).

<details>
<summary>Level 1 · Picture: why the quantum numbers are whole numbers {#box-qn-picture}</summary>

Which whole numbers are allowed comes from a simple "must fit" requirement. A guitar string can only vibrate in patterns that fit between its fixed ends; in the same way the electron's wave must stay finite and must return to its own value after a full turn around the *z*-axis, and that only allows whole numbers. Three such **boundary conditions** (rules the wave must obey after a full turn around the *z*-axis, at the poles, and at the nucleus and far away) fix the allowed values ([Separating the orbital, boundary conditions and node anatomy](tut:01#box-qn-key)).

A **node** is a surface on which the wave is exactly zero, so the electron is never found there; the wave changes sign as you cross it. **Radial nodes** are spheres around the nucleus, and **angular nodes** are flat planes or cones through it. Counting them is a quick check on any orbital picture: 3s has two nodal spheres, 3p one sphere and one plane, and 3d two angular nodes and no spheres.

<details>
<summary>Level 2 · Key idea: separating the orbital, boundary conditions and node anatomy {#box-qn-key}</summary>

Because the Coulomb potential −1/*r* depends only on the distance *r*, each orbital ψ(**r**) splits into a product of two parts. The **radial part** *R*<sub>*nl*</sub>(*r*) says how the wave changes with distance from the nucleus. The **angular part** *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ), called a **spherical harmonic**, says how it changes with direction, and so fixes the *s*, *p*, *d* shape. The angular part is itself a product of two factors. The **polar factor** *P*<sub>*l*</sub><sup>\|*m*\|</sup>(cos θ) is a simple polynomial in cos θ and sin θ (an *associated Legendre function*); it sets how the wave changes as you tilt away from the +*z* axis. The **azimuthal phase wave** *e*<sup>*im*φ</sup> is a phase that winds through *m* whole turns as you go once around the *z*-axis:

> ψ<sub>*nlm*</sub>(*r*, θ, φ) = *R*<sub>*nl*</sub>(*r*) *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ) &nbsp;∝&nbsp; *R*<sub>*nl*</sub>(*r*) *P*<sub>*l*</sub><sup>\|*m*\|</sup>(cos θ) *e*<sup>*im*φ</sup>

Three **boundary conditions** fix the allowed values:
- **Azimuthal single-valuedness:** Requiring *e*<sup>*im*φ</sup> to return to the same value after a full 2π rotation around the *z*-axis (*e*<sup>*im*(φ+2π)</sup> = *e*<sup>*im*φ</sup>) forces *m* to be an integer (`0, ±1, ±2, …`).
- **Polar finiteness:** Requiring *P*<sub>*l*</sub><sup>\|*m*\|</sup>(cos θ) to stay finite at the north and south poles (θ = 0 and θ = π, where cos θ = ±1) forces *l* to be a non-negative integer (`0, 1, 2, …`) with \|*m*\| ≤ *l*, leaving *m* = −*l*, …, +*l*.
- **Radial decay & finiteness:** The radial wave turns out to be a polynomial in *r* times a decaying exponential. Requiring *R*<sub>*nl*</sub>(*r*) to stay finite at *r* = 0 and to die away as *r* → ∞ forces that polynomial to stop after a finite number of terms. That quantizes bound shells to all positive integers *n* = 1, 2, 3, … without upper limit, restricts angular momentum to 0 ≤ *l* ≤ *n* − 1, and fixes energies at *E*<sub>*n*</sub> = −1/(2*n*²) Ha = −13.6057/*n*² eV (a.u. / eV).

**What is derived and what is quoted.** Each factor is normalized, ∫₀<sup>∞</sup> \|*R*<sub>*nl*</sub>(*r*)\|² *r*² *dr* = 1 and ∫₀<sup>π</sup> sin θ *d*θ ∫₀<sup>2π</sup> *d*φ \|*Y*<sub>*l*</sub><sup>*m*</sup>\|² = 1, so the full wavefunction obeys ∫ \|ψ\|² *d*³*r* = 1: the electron is certainly somewhere. [Azimuthal quantization and the 1s radial check](tut:01#box-short-proofs) derives the integer values of *m* and checks the 1s solution directly. The angular shapes *Y*<sub>*l*</sub><sup>*m*</sup> and their *l*(*l*+1) eigenvalue are derived in [Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular). The general radial solution and *E*<sub>*n*</sub> = −1/(2*n*²) are quoted without proof; they were first derived by [Schrödinger 1926a](https://doi.org/10.1002/andp.19263840404). Any physical-chemistry or quantum-mechanics textbook works them out in its hydrogen-atom chapter (e.g. Griffiths, *Introduction to Quantum Mechanics*, §4.2).

**Nodes.** A **node** is a surface on which ψ = 0, so the electron is never found there; ψ changes sign as you cross it. **Radial nodes** are spheres (fixed *r*) where *R*<sub>*nl*</sub> vanishes; **angular nodes** are planes or cones (fixed direction) where *Y*<sub>*l*</sub><sup>*m*</sup> vanishes. A textbook (real-valued) orbital such as 2s, 2p<sub>*x*</sub> or 3d<sub>*xy*</sub> has *n* − *l* − 1 radial and *l* angular nodes, *n* − 1 in all: 2s has one radial node, 2p<sub>*x*</sub> one nodal plane. The table below gives the details, including how the complex orbitals ψ<sub>*nlm*</sub> with *m* ≠ 0 (with their *e*<sup>*im*φ</sup> factor) differ from the real ones built in §1.2.

| Quantum number | Allowed values | Physical meaning & node anatomy |
| :--- | :--- | :--- |
| **Principal** *n* | 1, 2, 3, … | Energy *E*<sub>*n*</sub> = −13.6057/*n*² eV; average distance from the nucleus ⟨*r*⟩ = ½[3*n*²−*l*(*l*+1)] *a*₀; total nodal surfaces (2D surfaces in 3D space) in real orbitals = *n* − 1. |
| **Orbital (angular momentum / azimuthal)** *l* | 0, 1, …, *n* − 1 (`s, p, d, f`, then alphabetically `g, h, i` for *l* = 4, 5, 6) | Orbital angular-momentum magnitude \|**L**\| = √(*l*(*l*+1)) *ħ*; gives *n* − *l* − 1 spherical **radial nodes** and, in real orbitals, *l* **angular nodal surfaces**. |
| **Magnetic** *m* (*m*<sub>*l*</sub> in gen chem) | −*l*, …, +*l* | *z*-projection *L*<sub>*z*</sub> = *mħ*; complex factor *e*<sup>*im*φ</sup>. Gives *l* − \|*m*\| **polar nodal cones/planes** (equatorial *xy*-plane θ = 90° when *l*−\|*m*\| is odd). For the real textbook combinations of §1.2 (`cos mφ`/`sin mφ`), there are \|*m*\| **azimuthal nodal planes** alongside the *l* − \|*m*\| cones (*l* angular nodal surfaces total); for complex *m* ≠ 0 eigenstates, only those *l* − \|*m*\| cones remain, plus a **1D nodal line along the *z*-axis** (where sin θ = 0; a 1D line is not a 2D surface). |

</details>

</details>

<details>
<summary>Level 1 · Picture: going once around the axis, and testing 1s</summary>

Walk once around the *z*-axis and you arrive back at exactly the same point in space, so the wave must arrive back at exactly the same value. The azimuthal phase wave therefore has to complete a whole number of full turns on the trip around—half a turn or a quarter turn would leave the wave disagreeing with itself at the starting point. That whole number of turns is the quantum number *m*.

The 1s orbital can be tested directly: put its simple exponential shape into the radial wave equation and check that the curvature (kinetic) term and the Coulomb term combine into one fixed number times the original wave. They do, and that number is the 1s energy, −13.61 eV.

<details>
<summary>Level 2 · Key idea: single-valuedness quantizes m, and 1s solves the radial equation</summary>

In the TISE written in spherical coordinates, φ appears in only one term, so the φ-dependence splits off on its own and obeys a simple harmonic equation whose single-valued solutions are the azimuthal phase waves:

> Φ″(φ) = −*m*² Φ(φ), &nbsp;&nbsp; Φ(φ) = *e*<sup>*im*φ</sup>

A full turn returns to the same point, so Φ must be single-valued, which forces *m* to be an integer:

> *e*<sup>*im*(φ+2π)</sup> = *e*<sup>*im*φ</sup> &nbsp;⇒&nbsp; *e*<sup>*i*2π*m*</sup> = 1 &nbsp;⇒&nbsp; *m* = 0, ±1, ±2, …

For 1s, the reduced radial wave *u*(*r*) = *r R*<sub>10</sub>(*r*) = 2*r e*<sup>−*r*</sup> satisfies the *l* = 0 radial equation with a single constant on the right, the ground-state energy:

> −½ *u*″ − *u*/*r* = −½ *u* &nbsp;⇒&nbsp; *E*₁ = −½ Ha ≈ −13.61 eV &nbsp;&nbsp; (a.u.)

The same derivative of *r e*<sup>−*r*</sup> reappears when checking the 1s quantum potential in §1.5. Full algebra: [Azimuthal quantization and the 1s radial check](tut:01#box-short-proofs).

<details>
<summary>Level 3 · Full derivation: azimuthal quantization and the 1s radial check {#box-short-proofs}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*θ</sup> = cos θ + *i* sin θ), [T5 · Spherical & cylindrical coordinates](tut:08#T5) (φ is the angle around the *z*-axis, so φ and φ + 2π label the same point), and the Laplacian in spherical coordinates, quoted in [Cartesian chain rule, full Laplacian, and L̂z = −i ∂/∂φ](tut:08#box-t5-full-lap):

> ∇²ψ = (1/*r*²) ∂/∂*r* (*r*² ∂ψ/∂*r*) + [1/(*r*² sin θ)] ∂/∂θ (sin θ ∂ψ/∂θ) + [1/(*r*² sin²θ)] ∂²ψ/∂φ²

**Step 1 — separating the φ equation.** Try a product ψ = *R*(*r*) Θ(θ) Φ(φ). Write the TISE −½∇²ψ − ψ/*r* = *E*ψ (a.u.) as ∇²ψ + 2(*E* + 1/*r*)ψ = 0, insert the Laplacian above, divide every term by ψ = *R*ΘΦ, and multiply by *r*² sin²θ. Each partial derivative acts on only one factor, which then sits over its own denominator:

> sin²θ [ (1/*R*) *d*/*dr*(*r*² *dR*/*dr*) + 2*r*²(*E* + 1/*r*) ] + (sin θ/Θ) *d*/*d*θ(sin θ *d*Θ/*d*θ) + (1/Φ) *d*²Φ/*d*φ² = 0 &nbsp;&nbsp; (a.u.)

The first two groups depend only on *r* and θ; the last depends only on φ. Changing φ alone (at fixed *r*, θ) cannot change the first two groups, so the last term cannot change either: it is a constant. Call it −*m*², which gives the simple harmonic equation Φ″(φ) = −*m*² Φ(φ).

**Step 2 — which constants are allowed.** If the constant were positive, +*k*², the solutions *e*<sup>±*k*φ</sup> would grow or shrink steadily around the circle and could never return to their starting value. If it is zero, Φ = *A* + *B*φ, which returns to its starting value only if *B* = 0 (a constant, the *m* = 0 case). Otherwise the solutions are Φ(φ) = *e*<sup>*im*φ</sup> with real *m* (check: Φ″ = (*im*)² *e*<sup>*im*φ</sup> = −*m*²Φ).

**Step 3 — azimuthal quantization (*m* must be an integer).** A full 2π turn around the *z*-axis returns to the exact same physical point in space, so the wavefunction must be single-valued: *e*<sup>*im*(φ+2π)</sup> = *e*<sup>*im*φ</sup>. Dividing by *e*<sup>*im*φ</sup> leaves *e*<sup>*i*2π*m*</sup> = cos(2π*m*) + *i* sin(2π*m*) = 1, which holds if and only if *m* is an integer (`0, ±1, ±2, …`).

**Step 4 — verifying 1s (*n* = 1, *l* = 0) in the radial equation.** Set *u*(*r*) = *r e*<sup>−*r*</sup> in the *l* = 0 radial equation above, −½*u*″ − *u*/*r* = *E u* (a.u.). This *u* is *r R*<sub>10</sub>(*r*) without its normalization factor 2 (*R*<sub>10</sub> = 2*e*<sup>−*r*</sup>); the equation is linear, so a constant factor cancels from both sides:
- First derivative (product rule): *u*′ = (1 − *r*) *e*<sup>−*r*</sup>
- Second derivative: *u*″ = −*e*<sup>−*r*</sup> − (1 − *r*) *e*<sup>−*r*</sup> = (*r* − 2) *e*<sup>−*r*</sup>
- Substitute into the left-hand side: −½(*r* − 2)*e*<sup>−*r*</sup> − *e*<sup>−*r*</sup> = (−½*r* + 1 − 1)*e*<sup>−*r*</sup> = (−½) *r e*<sup>−*r*</sup> = (−½) *u*(*r*)

So 1s is an exact eigenstate with energy *E*₁ = −½ Ha ≈ −13.61 eV.

**Check:** a half-integer such as *m* = ½ would give *e*<sup>*i*π</sup> = −1 ≠ 1, so it fails single-valuedness; and *E*₁ = −½ Ha matches *E*<sub>*n*</sub> = −1/(2*n*²) at *n* = 1, i.e. −½ × 27.211 eV = −13.61 eV. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: the centrifugal wall {#box-centrifugal-picture}</summary>

```figure
{"kind": "effective-potential", "caption": "Slide l: for l = 0 the well is pure −1/r, but for l ≥ 1 the l(l+1)/2r² term builds a repulsive wall near r = 0 that keeps p, d and f electrons away from the nucleus. The horizontal lines are the energies E_n.", "l": 1}
```

Think of a spinning figure skater pulling in her arms: to keep her angular momentum unchanged at a smaller radius, she has to spin much faster—which takes extra kinetic energy. An orbiting electron with nonzero angular momentum (*p*, *d*, *f* orbitals) faces the exact same energy cost whenever it tries to squeeze close to the nucleus.

That sideways kinetic-energy cost acts like a steep repulsive **centrifugal wall** surrounding the proton. For *s* states (*l* = 0) there is no angular momentum and no wall at all, so *s* waves reach straight into the nucleus. For higher *l*, the wall grows taller and pushes the electron cloud progressively farther out from the center. Close to the nucleus, the density of an orbital with *l* ≥ 1 therefore grows only as a power of *r*: like *r*² for 2p (*l* = 1) and like *r*⁴ for 3d (*l* = 2).

<details>
<summary>Level 2 · Key idea: the centrifugal barrier and radial behavior near the nucleus</summary>

The radial part obeys an equation of its own. Writing it as *u*(*r*) = *r R*<sub>*nl*</sub>(*r*) turns that equation into a one-dimensional Schrödinger equation, like the particle in a box, with an **effective potential** *V*<sub>eff</sub> (primes mean *d*/*dr*):

> −½ *u*″(*r*) + *V*<sub>eff</sub>(*r*) *u*(*r*) = *E u*(*r*), &nbsp;&nbsp; *V*<sub>eff</sub>(*r*) = −1/*r* + *l*(*l*+1) / (2*r*²) &nbsp;&nbsp; (a.u.)

The second term of *V*<sub>eff</sub>, *l*(*l*+1)/(2*r*²), is a repulsive **centrifugal barrier**. It pushes *p*, *d* and *f* electrons away from the nucleus. Near *r* = 0 it makes *R*<sub>*nl*</sub>(*r*) ∝ *r*<sup>*l*</sup>, so for *l* ≥ 1 the wave vanishes at the nucleus and \|ψ\|² ∝ *r*<sup>2*l*</sup> (for 2p, \|ψ\|² ∝ *r*²). *s* electrons (*l* = 0) have no centrifugal barrier.

For a classical particle with radial speed *v*<sub>*r*</sub>, sideways speed *v*<sub>t</sub>, and angular momentum *L* = *m*<sub>e</sub>*r v*<sub>t</sub>, the sideways kinetic energy is ½*m*<sub>e</sub>*v*<sub>t</sub>² = *L*²/(2*m*<sub>e</sub>*r*²). Replacing *L*² by its quantum value *l*(*l*+1)*ħ*² (derived in [Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular)) turns the 3D radial problem (with *u*(*r*) = *r R*<sub>*nl*</sub>(*r*)) into a 1D Schrödinger equation with a repulsive centrifugal barrier:

> *L*² / (2*m*<sub>e</sub>*r*²) &nbsp;→&nbsp; *l*(*l*+1)*ħ*² / (2*m*<sub>e</sub>*r*²) = *l*(*l*+1) / (2*r*²) &nbsp;&nbsp; (SI → a.u.)

> −½ *u*″ + [ −1/*r* + *l*(*l*+1)/(2*r*²) ] *u* = *E u* &nbsp;&nbsp; (a.u.)

Close to the nucleus (*r* → 0), the curvature term −½*u*″ and the 1/*r*² barrier overpower both −1/*r* and *E*. Trying *u* = *r*<sup>*s*</sup> requires *s*(*s*−1) = *l*(*l*+1), whose finite solution *s* = *l* + 1 gives:

> *R*<sub>*nl*</sub>(*r*) = *u*/*r* ∝ *r*<sup>*l*</sup> &nbsp; near *r* = 0, &nbsp; so &nbsp; \|ψ\|² ∝ *r*<sup>2*l*</sup>

Full algebra: [The radial equation and why R ∝ r^l near the nucleus](tut:01#box-radial-eq).

<details>
<summary>Level 3 · Full derivation: the radial equation and why R ∝ r<sup>l</sup> near the nucleus {#box-radial-eq}</summary>

**You need:** [T5 · Spherical & cylindrical coordinates](tut:08#T5) (chain rule for *r* = √(*x*² + *y*² + *z*²)) and the angular part of the Laplacian: acting on a spherical harmonic, the two angular terms of ∇² give −*l*(*l*+1) *Y*<sub>*l*</sub><sup>*m*</sup>/*r*², derived in [Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular).

**Step 1 — the radial Laplacian identity.** For a function *f*(*r*) depending only on *r* = √(*x*² + *y*² + *z*²), the chain rule gives ∂*r*/∂*x* = *x*/*r*, so ∂*f*/∂*x* = *f*′(*r*) · *x*/*r*. Differentiating a second time with the product and quotient rules yields ∂²*f*/∂*x*² = *f*″(*x*/*r*)² + *f*′(1/*r* − *x*²/*r*³). Adding the matching *y* and *z* pieces and using *x*² + *y*² + *z*² = *r*² gives *f*″(*r*²/*r*²) + *f*′(3/*r* − *r*²/*r*³), that is

> ∇²*f* = *f*″ + (2/*r*) *f*′ = (1/*r*) *d*²(*rf*)/*dr*²

since (*rf*)′ = *f* + *rf*′ and (*rf*)″ = 2*f*′ + *rf*″. Combining this radial part with the angular part −*l*(*l*+1) *Y*<sub>*l*</sub><sup>*m*</sup>/*r*² gives, for ψ = *R*(*r*) *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ):

> ∇²ψ = [ (1/*r*) *d*²(*rR*)/*dr*² − *l*(*l*+1) *R* / *r*² ] *Y*<sub>*l*</sub><sup>*m*</sup>

**Step 2 — from the TISE to the 1D radial equation.** Substitute *R* = *u*/*r*, so *rR* = *u* and (1/*r*) *d*²(*rR*)/*dr*² = *u*″/*r*. The TISE −½∇²ψ − ψ/*r* = *E*ψ (a.u.) becomes

> [ −½ *u*″/*r* + *l*(*l*+1) *u* / (2*r*³) − *u*/*r*² ] *Y*<sub>*l*</sub><sup>*m*</sup> = *E* (*u*/*r*) *Y*<sub>*l*</sub><sup>*m*</sup> &nbsp;&nbsp; (a.u.)

Multiply every term by *r*/*Y*<sub>*l*</sub><sup>*m*</sup>:

> −½ *u*″ + [ −1/*r* + *l*(*l*+1)/(2*r*²) ] *u* = *E u* &nbsp;&nbsp; (a.u.) ✓

**Step 3 — behavior near the nucleus.** Try a power law *u* = *r*<sup>*s*</sup>, so *u*″ = *s*(*s*−1) *r*<sup>*s*−2</sup>. Close to *r* = 0 the terms containing *r*<sup>*s*−2</sup> (from −½*u*″ and from the centrifugal term) are far bigger than the Coulomb term (∝ *r*<sup>*s*−1</sup>) and the energy term (∝ *r*<sup>*s*</sup>). So the leading terms alone must cancel:

> −½ *s*(*s*−1) *r*<sup>*s*−2</sup> + ½ *l*(*l*+1) *r*<sup>*s*−2</sup> = 0 &nbsp;⇒&nbsp; *s*(*s*−1) = *l*(*l*+1)

The quadratic *s*² − *s* − *l*(*l*+1) = 0 factors as (*s* − *l* − 1)(*s* + *l*) = 0 (check: multiplying out gives *s*² + *ls* − *ls* − *s* − *l*² − *l* = *s*² − *s* − *l*(*l*+1) ✓). So *s* = *l* + 1 or *s* = −*l*.

- *s* = −*l* gives *R* = *u*/*r* ∝ *r*<sup>−*l*−1</sup>, which blows up at the nucleus (even for *l* = 0, *R* ∝ 1/*r*). Rejected.
- *s* = *l* + 1 stays finite and is the physical choice:

> *R*<sub>*nl*</sub>(*r*) = *u*/*r* ∝ *r*<sup>*l*</sup> &nbsp; near *r* = 0, &nbsp; so &nbsp; \|ψ\|² ∝ *r*<sup>2*l*</sup>

**Check:** For 1s and 2s (*l* = 0), *R* is finite and nonzero at the nucleus; for 2p (*l* = 1), *R* ∝ *r*; for 3d (*l* = 2), *R* ∝ *r*². ✓

</details>

</details>

</details>

**Density vs. radial distribution:** an *s* orbital's density \|ψ\|² is largest at the nucleus, but its **radial distribution** *P*(*r*), the probability in a thin shell at radius *r*, is zero there; for 1s it peaks at 1 *a*₀, the most probable radius ([Counting the electron shell by shell](tut:01#box-shells-picture)).

<details>
<summary>Level 1 · Picture: counting the electron shell by shell {#box-shells-picture}</summary>

```figure
{"kind": "radial-distribution", "caption": "P(r) for 2s: a small inner peak at 0.76 a0, the radial node at 2 a0 and the big outer peak at 5.24 a0. Switch to 1s to see its single peak at 1 a0.", "state": "2s"}
```

Picture the atom as an onion made of thin spherical shells. The chance of finding the electron in the shell at radius *r* is the local probability density multiplied by that shell's volume. Near the nucleus the density is high, but the shells are tiny; far away the shells are huge, but the density has died off steeply. The radial distribution *P*(*r*) peaks where those two opposing trends strike their best compromise.

> **Important General Chemistry Distinction — \|ψ\|² vs. Radial Distribution Function *P*(*r*):**  
> - **Probability density per unit volume** \|ψ(**r**)\|² peaks right at the nucleus (*r* = 0) for *s* orbitals and vanishes at *r* = 0 for *p*, *d*, and *f* orbitals. You see \|ψ\|² directly when **Density overlay** is set to `2D slice |ψ|²`; the default `Column projection` integrates \|ψ\|² along your line of sight ([Reading the Canvas Visualization](tut:01#reading-canvas)).  
> - **Radial distribution function** *P*(*r*) is the probability per unit radius: the chance of finding the electron in a thin spherical shell at radius *r*, in any direction. For an *s* orbital it is \|ψ\|² times the shell's area, 4π*r*².  
> - **Why the two curves peak in different places:** \|ψ\|² is largest at the nucleus, but a very small shell has almost no volume, so *P*(*r*) is zero at the nucleus even for 1s. For 1s, *P*(*r*) peaks at 1 *a*₀ (the **most probable radius**). For 2s, *P*(*r*) has two peaks—a small inner peak at about 0.76 *a*₀ and a main outer peak at about 5.24 *a*₀—separated by the radial node at 2 *a*₀ (see [The most probable radii of 1s and 2s](tut:01#box-most-probable-radii)). Only about 5.3% of 2s probability lies inside the node.  
> - **What this means for the dots:** The dots are sampled from \|ψ\|² in 3D, so on screen 1s dots look densest at the center, just like the glow. If you histogrammed those dots by distance from the nucleus, however, the curve would follow *P*(*r*) and peak at 1 *a*₀. The average distance, written ⟨*r*⟩ (angle brackets mean the average over many measurements), is 1.5 *a*₀ for 1s (the general formula is in the quantum-number table of [Separating the orbital, boundary conditions and node anatomy](tut:01#box-qn-key)): the long tail of *P*(*r*) pulls the average beyond the peak at 1 *a*₀.  
> - **Hydrogen degeneracy vs. heavier atoms:** In hydrogen, 2s and 2p have the same energy, −3.40 eV (−1/8 Ha; tiny real-atom corrections, called fine structure and the Lamb shift and discussed in §1.2, are below 10⁻⁴ eV), which is why the *n* = 2 superpositions in §1.2 are stationary. Heavier atoms differ: why 2s drops below 2p in multi-electron atoms is explained with shielding in [§1.6](tut:01#many-electron).

<details>
<summary>Level 2 · Key idea: finding the most probable radii of 1s and 2s</summary>

*P*(*r*) *dr* is the probability of finding the electron between *r* and *r* + *dr*; for an *s* orbital *P*(*r*) = 4π*r*²\|ψ\|², because \|*Y*₀⁰\|² = 1/(4π). The radial distribution is normalized like a probability: ∫₀<sup>∞</sup> *P*(*r*) *dr* = 1. Peaks of *P*(*r*) = *r*²\|*R*<sub>*nl*</sub>(*r*)\|² occur where its slope vanishes, *dP*/*dr* = 0 (positive normalization constants do not move the peaks):
- **1s:** *P*(*r*) ∝ *r*² *e*<sup>−2*r*</sup> gives *dP*/*dr* ∝ *r*(1 − *r*)*e*<sup>−2*r*</sup> = 0, placing the single peak at *r* = 1 *a*₀.
- **2s:** *P*(*r*) ∝ *r*²(2 − *r*)² *e*<sup>−*r*</sup> gives minima (*P* = 0) at *r* = 0 and the radial node *r* = 2 *a*₀, while its two maxima satisfy *r*² − 6*r* + 4 = 0:

> *r* = 3 − √5 ≈ 0.76 *a*₀ &nbsp;(inner peak), &nbsp;&nbsp; *r* = 3 + √5 ≈ 5.24 *a*₀ &nbsp;(outer peak)

Full algebra: [The most probable radii of 1s and 2s](tut:01#box-most-probable-radii).

<details>
<summary>Level 3 · Full derivation: the most probable radii of 1s and 2s {#box-most-probable-radii}</summary>

**You need:** ordinary product rule, chain rule, and the quadratic formula.

A peak of *P*(*r*) is where *dP*/*dr* = 0. Positive constant prefactors do not move the peaks, so we drop them.

**Step 1 — 1s (warm-up).** *R*<sub>10</sub> ∝ *e*<sup>−*r*</sup>, so *P* ∝ *r*² *e*<sup>−2*r*</sup>. By the product rule:

> *dP*/*dr* ∝ 2*r e*<sup>−2*r*</sup> − 2*r*² *e*<sup>−2*r*</sup> = 2*r*(1 − *r*) *e*<sup>−2*r*</sup>

This vanishes at *r* = 0 (where *P* = 0, a minimum) and at *r* = 1 *a*₀, the most probable radius.

**Step 2 — 2s.** *R*<sub>20</sub> ∝ (2 − *r*) *e*<sup>−*r*/2</sup>, so *P* ∝ *r*²(2 − *r*)² *e*<sup>−*r*</sup>. Write *g* = *r*(2 − *r*) = 2*r* − *r*², so *P* ∝ *g*² *e*<sup>−*r*</sup> and *g*′ = 2 − 2*r*. Product rule plus chain rule:

> *dP*/*dr* ∝ 2*g g*′ *e*<sup>−*r*</sup> − *g*² *e*<sup>−*r*</sup> = *g e*<sup>−*r*</sup> (2*g*′ − *g*)

**Step 3 — solve for the zeros.** The bracket simplifies to 2*g*′ − *g* = 4 − 4*r* − 2*r* + *r*² = *r*² − 6*r* + 4. So *dP*/*dr* = 0 when:
- *g* = 0, i.e. *r* = 0 or *r* = 2. There *P* = 0: the nucleus and the radial node are minima, not peaks.
- *r*² − 6*r* + 4 = 0. The quadratic formula gives *r* = [6 ± √(36 − 16)]/2 = 3 ± √5:

> *r* = 3 − √5 ≈ 0.76 *a*₀ (inner peak), &nbsp;&nbsp; *r* = 3 + √5 ≈ 5.24 *a*₀ (outer peak)

**Check:** both roots are positive and straddle the node *r* = 2 *a*₀ (0.76 < 2 < 5.24), and substituting them back into *r*²(2 − *r*)² *e*<sup>−*r*</sup> confirms the outer peak is about 3.7 times taller than the inner one. ✓

</details>

</details>

</details>

### Reading the Canvas Visualization {#reading-canvas}
- **Dots and glow:** the **dots** are possible positions of the electron, sampled from \|ψ\|². The indigo glow is the **Density overlay**; `Tilt` and `Rotate` turn the camera.
- **Glow, not a boundary surface:** the glow shows shapes and nodes, not a textbook 90% surface ([Glow, boundary surfaces and overlay modes](tut:01#box-canvas-picture)).

<details>
<summary>Level 1 · Picture: glow, boundary surfaces and overlay modes {#box-canvas-picture}</summary>

- **Continuous glow vs. textbook 90% boundary surfaces:** General chemistry textbooks usually draw orbitals as solid shells—**90% boundary surfaces** enclosing 90% of the electron probability—because soft clouds are hard to print on paper. Here, the indigo **Density overlay** shows the continuous probability cloud directly (transparent at nodes and vacuum, brightest inside dense lobes). Because brightness is compressed so diffuse outer shells stay visible alongside dense cores, the glow is a *visual aid for shapes and nodes, not proportional to \|Ψ\|²* (see [Chapter 7 §7.2](tut:07) for the exact opacity curve, `Tilt`/`Rotate` projection formulas, and dot color scale).
- **Two overlay modes:**
  - **`Column projection ∫|ψ|² dz_cam` (default):** Integrates the instantaneous \|Ψ(**r**, *t*)\|² along your camera's line of sight so the shaded cloud matches the 2D density of the 3D electron dots. Because it sums through curved 3D shells, it fills in spherical and conical nodes—almost completely for the 2s node, where the column density is still about 80% of the outer ring's peak.
  - **`2D slice |ψ|²`:** Evaluates \|Ψ\|² on the mid-plane through the nucleus perpendicular to your viewing angle (`Tilt = 0°, Rotate = 0°` slices *xz*; `Tilt = 90°` slices *xy*), exposing internal radial and angular nodes as crisp dark cuts.

</details>

```demo
{
  "label": "Load 1s ground state",
  "caption": "Real, nodeless 1s state (E = -13.61 eV). The glow and the dots are densest at the center, yet the most probable distance from the nucleus is r = 1 a0 (P(r) peak). The dots stay still because 1s has no probability flow. This does not mean the electron has no kinetic energy (see §1.5).",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 35,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

```demo
{
  "label": "Inspect the 2s spherical radial node",
  "caption": "2D slice |ψ|² exposes the dark spherical radial node at r = 2 a0 (n−l−1 = 1), separating the small inner lobe from the outer shell. The inner lobe matters for shielding in many-electron atoms (§1.6).",
  "states": [{"n": 2, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "overlayMode": "slice"
}
```

```demo
{
  "label": "Inspect 3d, m = 0 nodal cones (real 3d_{z²})",
  "caption": "2D slice |ψ|² cuts through the l−|m| = 2 polar nodal cones at θ = 54.7° and 125.3° (where 3cos²θ − 1 = 0) between the vertical lobes and equatorial torus.",
  "states": [{"n": 3, "l": 2, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "overlayMode": "slice"
}
```

---

## 1.2 The Superposition Principle & Real Chemical Orbitals

Because the Schrödinger equation treats a sum term by term, any weighted sum of solutions is again a solution: the **superposition principle**. Each orbital in the sum keeps its own phase clock, and its weight squared is its share of the probability; the shares add up to 100% ([Shares of a probability pie](tut:01#box-pie-picture)).

<details>
<summary>Level 1 · Picture: shares of a probability pie {#box-pie-picture}</summary>

Think of a superposition's total probability as a single pie equal to 100%, divided into one slice per basis orbital. At any individual point in space, the overlapping waves interfere—making some spots brighter and other spots darker than the plain sum of slices. Yet every local brightening is balanced somewhere else by an equal local darkening, so when you add up probability over all of 3D space, the interference cancels completely and the shares add up to 1.

<details>
<summary>Level 2 · Key idea: why the weights add up to 1</summary>

The TDSE only differentiates Ψ and multiplies it by *V*(*r*). Both operations act on a sum term by term (they are **linear**), so the TDSE obeys the **superposition principle**: if Ψ₁ and Ψ₂ are solutions, then any weighted sum *c*₁Ψ₁ + *c*₂Ψ₂ with complex weights is also a solution. Building Ψ from the energy eigenstates of §1.1, each with its own phase clock, gives the general state below (in SI units each *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> becomes *e*<sup>−*iE*<sub>*k*</sub>*t*/*ħ*</sup>):

> Ψ(**r**, *t*) = ∑<sub>*k*</sub> *c*<sub>*k*</sub> *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> ψ<sub>*n*<sub>*k*</sub>*l*<sub>*k*</sub>*m*<sub>*k*</sub></sub>(**r**) &nbsp;&nbsp; (a.u.)

Because eigenstates are orthonormal (∫ ψ<sub>*j*</sub>\* ψ<sub>*k*</sub> *d*³*r* = δ<sub>*jk*</sub>), total probability ∫ \|Ψ\|² *d*³*r* simplifies directly to ∑<sub>*k*</sub> \|*c*<sub>*k*</sub>\|² = 1: each weight \|*c*<sub>*k*</sub>\|² is the share of probability in state *k*. The **Superposition components** panel automatically normalizes your slider amplitudes (and merges duplicate (*n*, *l*, *m*) rows; see [Chapter 7](tut:07) for UI details).

The argument uses only the orthonormality of eigenstates ([T7 · Operators, eigenvalues & Dirac notation](tut:08#T7)). Put each time factor into its coefficient, *a*<sub>*k*</sub>(*t*) = *c*<sub>*k*</sub> *e*<sup>−*iE*<sub>*k*</sub>*t*</sup>, so Ψ = ∑<sub>*k*</sub> *a*<sub>*k*</sub> ψ<sub>*k*</sub>. For two states, multiplying out \|Ψ\|² = Ψ\* Ψ gives:

> \|Ψ\|² = (*a*₁\* ψ₁\* + *a*₂\* ψ₂\*)(*a*₁ ψ₁ + *a*₂ ψ₂) = \|*a*₁\|² \|ψ₁\|² + \|*a*₂\|² \|ψ₂\|² + *a*₁\* *a*₂ ψ₁\* ψ₂ + *a*₂\* *a*₁ ψ₂\* ψ₁

Integrating over all space pulls the constants *a*<sub>*k*</sub> outside the integrals. Each eigenstate is normalized (∫ \|ψ<sub>*k*</sub>\|² *d*³*r* = 1), while distinct eigenstates are orthogonal (∫ ψ₁\* ψ₂ *d*³*r* = 0), so both **cross terms vanish**:

> ∫ \|Ψ\|² *d*³*r* = \|*a*₁\|² + \|*a*₂\|² = \|*c*₁\|² + \|*c*₂\|²

using \|*e*<sup>−*iE*<sub>*k*</sub>*t*</sup>\| = 1. With more states, every cross term (*j* ≠ *k*) vanishes the same way, leaving ∑<sub>*k*</sub> \|*c*<sub>*k*</sub>\|² = 1. ✓ *(Cross terms vanish only after integrating over all space; point by point they survive and create the orbital shapes below and the beats of §1.3.)*

</details>

</details>

### Connecting to General Chemistry: *p*<sub>*x*</sub>, *p*<sub>*y*</sub>, *d*<sub>*x*²−*y*²</sub> & *sp* Hybrids {#condon-shortley}
Textbook orbitals (2p<sub>*x*</sub>, 2p<sub>*y*</sub>, 3d<sub>*x*²−*y*²</sub>, sp hybrids) are, in hydrogen, superpositions of orbitals with the same energy, so their shapes stand still. Mixing the swirling *m* = +1 and *m* = −1 orbitals equally cancels the swirl and leaves a still dumbbell, pointed by the relative phase; the five real 3d orbitals are built the same way ([Cancelling swirl into standing lobes](tut:01#box-swirl-picture)). An orbital's overall sign is free, but the relative signs of its lobes decide bonding or antibonding overlap ([What the + and − lobe colors mean](tut:01#box-lobe-signs)).

<details>
<summary>Level 1 · Picture: cancelling swirl into standing lobes {#box-swirl-picture}</summary>

A complex *m* = +1 orbital swirls steadily counterclockwise around the *z*-axis, while *m* = −1 swirls clockwise at the exact same speed. Combine them equally and the opposite swirls cancel, just like two identical waves traveling in opposite directions around a ring form a **standing wave** with fixed crests (the lobes) and fixed still spots (the nodal plane).

Shifting the relative phase between the two counter-rotating waves simply turns the standing lobes around the *z*-axis—giving 2p<sub>*x*</sub> or 2p<sub>*y*</sub>. Doing the exact same thing with the faster *m* = ±2 swirls creates four alternating standing lobes instead of two: the 3d<sub>*x*²−*y*²</sub> and 3d<sub>*xy*</sub> cloverleaves. (What a "swirl" means for probability, a steady flow around the axis, is explained in [§1.4](tut:01#probability-current).)

<details>
<summary>Level 2 · Key idea: combining m = ±1 and m = ±2 into real orbitals {#box-real-orbitals-key}</summary>

The orbitals drawn in general-chemistry textbooks (**2p<sub>*x*</sub>**, **2p<sub>*y*</sub>**, **3d<sub>*x*²−*y*²</sub>** and **sp hybrids**) are **degenerate superpositions** in hydrogen: superpositions of orbitals with the same energy. All their parts share the same *n*, so they all carry the same phase clock *e*<sup>−*iE*<sub>*n*</sub>*t*</sup>. A clock shared by the whole wave cannot change its shape, so the shape stays still (with no magnetic field, *B* = 0; [Chapter 2](tut:02) adds the field). Any superposition of same-energy eigenstates is itself an eigenstate of *Ĥ*₀ with that energy.

Multiplying a whole wavefunction by one constant phase factor *e*<sup>*i*θ</sup>, a **global phase**, changes nothing you can see: \|*e*<sup>*i*θ</sup>ψ\|² = \|ψ\|² everywhere. Chemists prefer **real orbitals**, combinations that are real-valued apart from such a global phase, because their lobes point along the *x*, *y* and *z* axes. The recipes below use the standard **Condon–Shortley** sign convention for the complex orbitals. It gives each orbital with odd positive *m* (such as *m* = +1) an extra minus sign. That is why 2p<sub>*x*</sub> comes out as a *difference* of the *m* = ±1 states. With another convention it would be a sum, and only the slider phases in the recipes would change.

- **Real 2p<sub>*x*</sub> vs. 2p<sub>*y*</sub> orbitals:** The complex *m* = +1 and *m* = −1 orbitals have a doughnut-shaped \|ψ\|². Their phase winds *m* times around the *z*-axis, which makes probability circulate steadily around *z* ([§1.4](tut:01#probability-current)). Combining the two counter-rotating states \|2p, +1⟩ and \|2p, −1⟩ with equal weight cancels their swirl and leaves a motionless dumbbell in the *xy*-plane. (All nine 2p angular-momentum states, three for each axis, are drawn in the 3×3 grid of [Choosing a Quantization Axis](tut:01#axis-eigenstates).)
  - **2p<sub>*x*</sub> (`180°` relative phase):** (−\|2p, +1⟩ + \|2p, −1⟩)/√2 ∝ +*x* *e*<sup>−*r*/2</sup>—standing lobes along ±*x* (positive on +*x*), nodal plane at *x* = 0, and motionless dots. *(Swapping the phases to `0°` on `+1` and `180°` on `−1`—used in the demo below—gives −\|2p<sub>*x*</sub>⟩, an overall 180° global phase with identical \|ψ\|².)*
  - **2p<sub>*y*</sub> (`0°` relative phase):** (\|2p, +1⟩ + \|2p, −1⟩)/√2 ∝ −*i* *y* *e*<sup>−*r*/2</sup>—the dumbbell rotated 90° onto ±*y* (nodal plane *y* = 0). The constant factor −*i* = *e*<sup>−*i*π/2</sup> is a uniform global −90° phase that leaves \|ψ\|² and the motionless dots unchanged (setting both slider phases to `+90°` gives pure real +*y e*<sup>−*r*/2</sup>).
- **All five real 3d orbitals:** Pairing *m* = ±1 and *m* = ±2 the same way converts swirling *d* waves into the five textbook real *d* orbitals:

| Real 3d orbital | *m*<sub>*l*</sub> combination (Condon–Shortley) | Slider phases | Angular nodal surfaces (*l* = 2) |
| :--- | :--- | :--- | :--- |
| **3d<sub>*z*²</sub>** | \|3d, 0⟩ | `0°` | 2 polar cones (θ = 54.7°, 125.3°) |
| **3d<sub>*xz*</sub>** | (−\|3d, +1⟩ + \|3d, −1⟩)/√2 | `180°` on `+1`, `0°` on `−1` | *xy*-plane (*z* = 0) and *yz*-plane (*x* = 0) |
| **3d<sub>*yz*</sub>** | *i*(\|3d, +1⟩ + \|3d, −1⟩)/√2 | `90°` on both *(or `0°` on both)* | *xy*-plane (*z* = 0) and *xz*-plane (*y* = 0) |
| **3d<sub>*x*²−*y*²</sub>** | (\|3d, +2⟩ + \|3d, −2⟩)/√2 | `0°` on both | 2 diagonal planes (*y* = ±*x*) |
| **3d<sub>*xy*</sub>** | −*i*(\|3d, +2⟩ − \|3d, −2⟩)/√2 | `270°` on `+2`, `90°` on `−2` *(or `0°`/`180°`)* | *xz*-plane (*y* = 0) and *yz*-plane (*x* = 0) |

Euler's formula ([T1](tut:08#T1)) turns opposite azimuthal phase waves into pure standing cosine and sine patterns:

> *e*<sup>*im*φ</sup> + *e*<sup>−*im*φ</sup> = 2 cos(*m*φ), &nbsp;&nbsp; *e*<sup>*im*φ</sup> − *e*<sup>−*im*φ</sup> = 2*i* sin(*m*φ)

Under the standard Condon–Shortley sign convention, *Y*<sub>1</sub><sup>+1</sup> ∝ −sin θ *e*<sup>+*i*φ</sup> carries a minus sign while *Y*<sub>1</sub><sup>−1</sup> ∝ +sin θ *e*<sup>−*i*φ</sup> carries a plus sign, so subtracting them gives cos φ ∝ *x* (2p<sub>*x*</sub>) and adding them gives −*i* sin φ ∝ −*iy* (2p<sub>*y*</sub>, real up to the global phase −*i*):

> (−ψ<sub>2,1,+1</sub> + ψ<sub>2,1,−1</sub>)/√2 ∝ *x* *e*<sup>−*r*/2</sup>, &nbsp;&nbsp; (ψ<sub>2,1,+1</sub> + ψ<sub>2,1,−1</sub>)/√2 ∝ −*i* *y* *e*<sup>−*r*/2</sup>

For *m* = ±2, both states carry sign `+1`, so adding them gives *r*² sin²θ cos(2φ) = *x*² − *y*² (3d<sub>*x*²−*y*²</sub>) and subtracting with −*i* gives 2*xy* (3d<sub>*xy*</sub>). Full algebra: [Building real 2p and 3d orbitals with Euler's formula](tut:01#box-real-orbitals).

<details>
<summary>Level 3 · Full derivation: building real 2p and 3d orbitals with Euler's formula {#box-real-orbitals}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>±*i*α</sup> = cos α ± *i* sin α) and [T5 · Spherical & cylindrical coordinates](tut:08#T5) (*x* = *r* sin θ cos φ, *y* = *r* sin θ sin φ).

**Step 1 — Condon–Shortley signs for 2p (*l* = 1, *m* = ±1).** With *P*<sub>1</sub><sup>1</sup>(cos θ) = sin θ and the Condon–Shortley phase (−1)<sup>*m*</sup> for *m* > 0, the angular factors are *Y*<sub>1</sub><sup>+1</sup> ∝ −sin θ *e*<sup>+*i*φ</sup> and *Y*<sub>1</sub><sup>−1</sup> ∝ +sin θ *e*<sup>−*i*φ</sup>, sharing the radial wave *R*<sub>21</sub>(*r*) ∝ *r e*<sup>−*r*/2</sup>.

**Step 2 — 2p<sub>*x*</sub> and 2p<sub>*y*</sub>.**
- Subtracting \|2p, +1⟩ from \|2p, −1⟩ cancels the minus sign on *Y*<sub>1</sub><sup>+1</sup>:

> (−ψ<sub>2,1,+1</sub> + ψ<sub>2,1,−1</sub>)/√2 &nbsp;∝&nbsp; *r e*<sup>−*r*/2</sup> sin θ (*e*<sup>*i*φ</sup> + *e*<sup>−*i*φ</sup>) = 2 *r* sin θ cos φ *e*<sup>−*r*/2</sup> = 2 *x e*<sup>−*r*/2</sup>

- Adding \|2p, +1⟩ and \|2p, −1⟩ gives the sine combination:

> (ψ<sub>2,1,+1</sub> + ψ<sub>2,1,−1</sub>)/√2 &nbsp;∝&nbsp; −*r e*<sup>−*r*/2</sup> sin θ (*e*<sup>*i*φ</sup> − *e*<sup>−*i*φ</sup>) = −2*i* *r* sin θ sin φ *e*<sup>−*r*/2</sup> = −2*i* *y e*<sup>−*r*/2</sup>

Multiplying the 2p<sub>*y*</sub> combination by +*i* (`+90°` on both sliders) yields pure real +2*y e*<sup>−*r*/2</sup>; because \|−*i*\|² = 1, the global phase changes neither \|ψ\|² nor the motionless dots.

**Step 3 — 3d<sub>*x*²−*y*²</sub> and 3d<sub>*xy*</sub> (*l* = 2, *m* = ±2).** Here (−1)<sup>2</sup> = +1, so both *Y*<sub>2</sub><sup>±2</sup> share the same sign (+sin²θ *e*<sup>±2*i*φ</sup>) and radial factor *r*² *e*<sup>−*r*/3</sup>:

> (ψ<sub>3,2,+2</sub> + ψ<sub>3,2,−2</sub>)/√2 &nbsp;∝&nbsp; *r*² sin²θ (2 cos 2φ) *e*<sup>−*r*/3</sup> = 2(*x*² − *y*²) *e*<sup>−*r*/3</sup>

> −*i*(ψ<sub>3,2,+2</sub> − ψ<sub>3,2,−2</sub>)/√2 &nbsp;∝&nbsp; *r*² sin²θ (2 sin 2φ) *e*<sup>−*r*/3</sup> = 4*xy* *e*<sup>−*r*/3</sup>

using cos(2φ) = cos²φ − sin²φ and sin(2φ) = 2 sin φ cos φ.

**Check:** Each combination has coefficients of squared modulus (1/√2)² + (1/√2)² = 1, so normalization is preserved, and ⟨2p<sub>*x*</sub>\|2p<sub>*y*</sub>⟩ ∝ (−1)(+1) + (+1)(+1) = 0 confirms orthogonality. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: what the + and − lobe colors mean {#box-lobe-signs}</summary>

**Why textbooks color orbital lobes `+` and `−`:** Only the *overall* sign of an orbital is free: ψ and −ψ give the same \|ψ\|² and describe the same state (a global phase). The *relative* signs of the lobes within one orbital are not a choice. A wave changes sign every time it crosses a node, so the two lobes of 2p<sub>*z*</sub>, on opposite sides of its nodal plane, must have opposite signs; flipping just one of them would not give a valid orbital. These relative signs are invisible in an isolated atom but decide what happens when two atoms approach: overlapping lobes of the *same sign* add constructively and build density between the nuclei (a **bonding** combination), while overlapping lobes of *opposite sign* cancel and carve a node between them (an **antibonding** combination). Which color is called `+` is only a convention (indigo = `+`, red = `−` in the 3×3 figure below); the *relative* signs are physical.

</details>

```demo
{
  "label": "Build real 2p_x orbital (standing lobes along ±x)",
  "caption": "Superposing |2p,+1⟩ and |2p,-1⟩ at 180° forms static 2p_x lobes along ±x (Tilt = 90° views the xy-plane; notice the dots sit motionless!).",
  "states": [
    {"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": -1, "amp": 1, "phaseDeg": 180}
  ],
  "B": 0,
  "tilt": 90,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

```demo
{
  "label": "Build real 3d_{x²-y²} cloverleaf orbital",
  "caption": "Adding |3d,+2⟩ + |3d,-2⟩ (0° each) gives cos(2φ) ∝ x² − y², carving two diagonal nodal planes at y = ±x.",
  "states": [
    {"n": 3, "l": 2, "m": 2, "amp": 1, "phaseDeg": 0},
    {"n": 3, "l": 2, "m": -2, "amp": 1, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 90,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

```demo
{
  "label": "Build real 3d_xy cloverleaf orbital",
  "caption": "|3d,+2⟩ at 270° and |3d,-2⟩ at 90° give the same four-lobe cloverleaf as 3d_{x²−y²}, but with the lobes between the x and y axes (rotated by 45°) and nodal planes at x = 0 and y = 0.",
  "states": [
    {"n": 3, "l": 2, "m": 2, "amp": 1, "phaseDeg": 270},
    {"n": 3, "l": 2, "m": -2, "amp": 1, "phaseDeg": 90}
  ],
  "B": 0,
  "tilt": 90,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

**sp hybrids:** mixing 2s with 2p₀ (that is, 2p<sub>*z*</sub>) gives a lopsided orbital with 87.5% of its probability on one side and its centre shifted 3 *a*₀ along *z*; the sum and the difference are the back-to-back pair of sp hybrids on a linear molecule ([Why the hybrid's cloud slides down the axis](tut:01#box-hybrid-picture)).

**Is a hybrid a stable state?** Only if 2s and 2p have the same energy: exactly in the simulator, almost in real hydrogen (where it sloshes within about a nanosecond), and not in many-electron atoms, so hybrids earn their keep in molecules ([When is an sp hybrid a stable state?](tut:01#box-hybrid-stable)).

<details>
<summary>Level 1 · Picture: why the hybrid's cloud slides down the axis {#box-hybrid-picture}</summary>

Most of the 2s cloud lives in its big outer shell, where the 2s wave is negative. The 2p₀ wave is positive above the *xy*-plane and negative below it. Add the two: below the plane both are negative there, so they reinforce into a big lobe; above the plane they have opposite signs, so they partly cancel and leave only a small lobe. The cloud's balance point therefore slides down the *z*-axis—by about three Bohr radii—even though each ingredient on its own is perfectly centred on the nucleus.

<details>
<summary>Level 2 · Key idea: why the sp hybrid shifts to ⟨z⟩ = −3 a₀ {#box-hybrid-z-key}</summary>

- **sp-type hybrid orbital:** Mix 2s with 2p₀, the *m* = 0 orbital \|2p, 0⟩ (which is 2p<sub>*z*</sub>). In atomic units, hydrogen's exact normalized wavefunctions are ψ<sub>2s</sub> = *N* (2 − *r*) *e*<sup>−*r*/2</sup> and ψ<sub>2p₀</sub> = *N z e*<sup>−*r*/2</sup> = *N r* cos θ *e*<sup>−*r*/2</sup>, with *N* = 1/(4√(2π)) (a.u.). So ψ<sub>2s</sub> ± ψ<sub>2p₀</sub> ∝ (2 − *r* ± *z*) *e*<sup>−*r*/2</sup>.
  - **The key sign:** ψ<sub>2s</sub> flips sign at *r* = 2 *a*₀ and is negative in the outer region *r* > 2 *a*₀, where ≈ 94.7% of its probability lives (100% − 5.3% inside the node; see the \|ψ\|² vs. *P*(*r*) callout in §1.1).
  - **Adding** (\|2s, 0⟩ + \|2p, 0⟩)/√2 (`0°` and `0°`): the two waves reinforce where *z* < 0. Exactly `7/8 = 87.5%` of the probability ends up in *z* < 0 (⟨*z*⟩ = −3 *a*₀; see [Why the sp hybrid shifts to ⟨z⟩ = −3 a₀](tut:01#box-hybrid-z-key)), with a small `12.5%` lobe on the +*z* side.
  - **Subtracting** (\|2s, 0⟩ − \|2p, 0⟩)/√2 (`180°` on `2p,0`): the big `87.5%` lobe points along +*z* (⟨*z*⟩ = +3 *a*₀) instead.
  - **Two hybrids, back to back:** the sum and the difference are orthogonal to each other (their overlap is (1 − 1)/2 = 0) and point in opposite directions. Together they are exactly the *pair* of sp hybrids a chemist draws on a linear molecule.
  - **Caveats:** Which way the big lobe points depends on the sign convention chosen for 2s and 2p₀—only their relative sign matters, and textbooks differ. The minor lobe never vanishes; the hybrid is simply strongly lopsided.

Squaring the real hybrid Ψ = (ψ<sub>2s</sub> + ψ<sub>2p₀</sub>)/√2 produces two mirror-symmetric densities plus one antisymmetric cross-term:

> \|Ψ\|² = ½ ψ<sub>2s</sub>² + ½ ψ<sub>2p₀</sub>² + ψ<sub>2s</sub> ψ<sub>2p₀</sub>

Under *z* → −*z*, both ψ<sub>2s</sub>² and ψ<sub>2p₀</sub>² are even while *z* is odd, so they contribute zero to the average position ⟨*z*⟩ = ∫ *z* \|Ψ\|² *d*³*r* ([T6 · Radial integrals & odd/even symmetry](tut:08#T6)). Only the cross-term survives—and because ψ<sub>2s</sub> is negative in the dominant outer shell (*r* > 2 *a*₀) while ψ<sub>2p₀</sub> ∝ *z*, the product *z* ψ<sub>2s</sub> ψ<sub>2p₀</sub> is negative there, pulling the mean position to:

> ⟨*z*⟩ = ∫ *z* ψ<sub>2s</sub> ψ<sub>2p₀</sub> *d*³*r* = −3 *a*₀ &nbsp;&nbsp; (a.u.)

Full algebra: [Computing the hybrid's average position ⟨z⟩ = −3 a₀](tut:01#box-hybrid-z).

<details>
<summary>Level 3 · Full derivation: computing the hybrid's average position ⟨z⟩ = −3 a₀ {#box-hybrid-z}</summary>

**You need:** [T5 · Spherical & cylindrical coordinates](tut:08#T5) (volume element *d*³*r* = *r*² sin θ *dr* *d*θ *d*φ) and [T6 · Radial integrals & odd/even symmetry](tut:08#T6) (odd/even symmetry and ∫₀<sup>∞</sup> *r*<sup>*n*</sup> *e*<sup>−*r*</sup> *dr* = *n*!).

**Step 1 — keep only the cross-term.** The average of *z* is ⟨*z*⟩ = ∫ *z* \|Ψ\|² *d*³*r*. For Ψ = (ψ<sub>2s</sub> + ψ<sub>2p₀</sub>)/√2 (both real), expanding the square gives \|Ψ\|² = ½ ψ<sub>2s</sub>² + ½ ψ<sub>2p₀</sub>² + ψ<sub>2s</sub> ψ<sub>2p₀</sub>. Since ψ<sub>2s</sub>² and ψ<sub>2p₀</sub>² are unchanged by *z* → −*z* while *z* flips sign, their integrals cancel identically, leaving ⟨*z*⟩ = ∫ ψ<sub>2s</sub> ψ<sub>2p₀</sub> *z* *d*³*r*:

> ⟨*z*⟩ = *N*² ∫₀<sup>∞</sup>∫₀<sup>π</sup>∫₀<sup>2π</sup> (2 − *r*) *e*<sup>−*r*/2</sup> · *r* cos θ *e*<sup>−*r*/2</sup> · *r* cos θ · *r*² sin θ *d*φ *d*θ *dr*

**Step 2 — factor into three 1D integrals.** Each variable sits in its own factor:
- **Radial:** ∫₀<sup>∞</sup> *r*⁴(2 − *r*) *e*<sup>−*r*</sup> *dr* = 2∫ *r*⁴ *e*<sup>−*r*</sup> *dr* − ∫ *r*⁵ *e*<sup>−*r*</sup> *dr* = 2 · 4! − 5! = 48 − 120 = −72.
- **Polar:** substitute *w* = cos θ, *dw* = −sin θ *d*θ: ∫₀<sup>π</sup> cos²θ sin θ *d*θ = ∫<sub>−1</sub><sup>1</sup> *w*² *dw* = 2/3.
- **Azimuthal:** ∫₀<sup>2π</sup> *d*φ = 2π.

**Step 3 — combine with *N*² = 1/(32π).**

> ⟨*z*⟩ = (1/(32π)) × (−72) × (2/3) × 2π = −(72 × 4π)/(3 × 32π) = −288/96 = −3 *a*₀ &nbsp;&nbsp; (a.u.)

**Check:** Flipping the sign of ψ<sub>2p₀</sub> (as with the `180°` phase on `2p,0`) flips the cross-term and gives ⟨*z*⟩ = +3 *a*₀, and \|⟨*z*⟩\| = 3 *a*₀ sits comfortably inside the *n* = 2 cloud's mean radius ⟨*r*⟩ = 5–6 *a*₀. The 87.5% figure checks the same way: integrated over *z* > 0 only (polar angle 0 to π/2), the cross-term has radial integral ∫₀<sup>∞</sup> *r*³(2 − *r*) *e*<sup>−*r*</sup> *dr* = 2 · 3! − 4! = −12, polar integral ∫₀<sup>π/2</sup> cos θ sin θ *d*θ = ½ and azimuthal factor 2π, so it contributes (1/(32π)) × (−12) × ½ × 2π = −3/8; the two squared parts are each even in *z* and add ¼ + ¼ = ½. Hence *P*(*z* > 0) = ½ − 3/8 = 1/8 and *P*(*z* < 0) = 7/8 = 87.5%. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: when is an sp hybrid a stable state? {#box-hybrid-stable}</summary>

**When is an sp hybrid actually a stable state?** Chemists use hybrids because their lopsided lobes can be aimed at bonding partners (see the molecules bullet below). Whether a hybrid is a true stationary state is a separate question. A superposition is stationary only if all its parts have the same energy. So the answer depends on what, if anything, makes 2s and 2p differ in energy, and on whether something picks out a direction:
- **The simulator's hydrogen atom:** here the hybrid is a true stationary state and its cloud never moves, because 2s and 2p have exactly the same energy. But it is not *preferred*: in a field-free atom every direction is equivalent, so a hybrid pointing along +*z* is no more natural than plain 2s or 2p<sub>*x*</sub>.
- **A real, isolated hydrogen atom:** the splittings between 2s and 2p are tiny but not zero, so a free atom does not stay hybridized. Its shape changes on a time scale of 0.1 to 1 ns, sloshing toward its mirror image and back. Two small effects make the energies slightly different. **Fine structure** (small relativistic corrections, among them the magnetic coupling between the electron's spin and its orbital motion) splits 2p into an upper and a lower level about 45 μeV, or 11 GHz, apart. The **Lamb shift** (a tiny shift of 2s relative to 2p, explained by quantum electrodynamics, the quantum theory of light and charges) puts 2s about 4.4 μeV, or 1.06 GHz, above the lower 2p level, as first measured by [Lamb & Retherford 1947](https://doi.org/10.1103/PhysRev.72.241). The beat periods for those two splittings are about 0.1 ns and 1 ns. Meanwhile the 2p part of the hybrid decays to 1s, emitting a photon, in 1.6 ns, while 2s survives about 0.12 s.
- **Hydrogen in a static electric field:** the field picks out one axis, and the two hybrids become the true stationary states. One is pushed up in energy and the other down, by amounts proportional to the field: the **linear Stark effect** ([The linear Stark effect of the hybrids](tut:01#box-stark-key)). In real hydrogen this needs a field well above about 3 kV/cm, strong enough to swamp the tiny splittings of the previous bullet; weaker fields shift the levels far less.
- **Many-electron atoms (Be, B, C, N, …):** here 2s lies below 2p by several eV, because inner electrons screen the nucleus unevenly (shielding, §1.6), so a free atom is not hybridized. A free carbon atom, for example, has the ground configuration 1s² 2s² 2p², and a hand-built 2s + 2p superposition would beat at the large 2s–2p frequency instead of standing still. An external field only mixes in a small amount of 2p: its amplitude is proportional to the field divided by the 2s–2p gap, so its share of the probability grows as the square of that ratio.
- **Molecules, where hybrids earn their keep:** hybrids point their lobes at bonding partners. When neighboring atoms sit along definite directions, mixing some 2p into 2s costs energy (2p is higher), but the lopsided lobe overlaps a bonding partner far better, and the stronger bonds repay the cost ([Pauling 1931](https://doi.org/10.1021/ja01355a027)). The number and layout of neighbors fixes the mix: two neighbors on opposite sides give two **sp** hybrids at 180° (BeH₂, the carbons of HC≡CH, the carbon of CO₂); three in a plane give **sp²** hybrids at 120° (BF₃, C₂H₄); four give **sp³** hybrids at 109.5° (CH₄). Even then, hybrids are a convenient *localized* description of the bonds: the true stationary states of a molecule are molecular orbitals spread over the whole molecule, and for a set of filled bonds both pictures give the same total electron density.

<details>
<summary>Level 2 · Key idea: the linear Stark effect of the hybrids {#box-stark-key}</summary>

- **Hydrogen in a static electric field:** an electric field makes the hybrids the true stationary states. A field of strength ℰ along +*z* (script ℰ is an electric field; plain *E* is always an energy) singles out the *z*-axis. The true energy eigenstates of the *n* = 2, *m* = 0 pair are then the two hybrids. The resulting energy shift is called the **Stark effect** ([Stark 1914](https://doi.org/10.1002/andp.19143480702)). The same integral ∫ ψ<sub>2s</sub> *z* ψ<sub>2p₀</sub> *d*³*r* = −3 *a*₀ that sets the hybrid's ⟨*z*⟩ (see [Why the sp hybrid shifts to ⟨z⟩ = −3 a₀](tut:01#box-hybrid-z-key)) sets the energy shift:

> *E* = *E*₂ ± 3ℰ &nbsp;&nbsp; (a.u.)

**Meaning:** the two hybrids shift in opposite directions, in proportion to the field. The lower state is the hybrid whose big lobe points along −*z*, the way the field pushes the negative electron: its electron cloud sits 3 *a*₀ "downhill". This **linear Stark effect** happens only because 2s and 2p start out degenerate; it dominates fine structure once 3ℰ is much larger than the ≈ 45 μeV 2p fine-structure splitting, i.e. in fields well above about 3 kV/cm.

</details>

</details>

```demo
{
  "label": "Build an sp-type hybrid (2s − 2p,0 along +z)",
  "caption": "Since ψ_2s < 0 in the outer shell (r > 2 a0), subtracting |2p,0⟩ (180° phase) puts 87.5% of the density along +z (⟨z⟩ = +3 a0); changing 2p phase to 0° flips it to −z!",
  "states": [
    {"n": 2, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 0, "amp": 1, "phaseDeg": 180}
  ],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

### Choosing a Quantization Axis: Why the *m*<sub>*l*</sub> Menu Uses *z* {#axis-eigenstates}

The `m_l` menu lists only *z*-axis orbitals. With no magnetic field every direction is equivalent, so *z* is a convention until the field of [Chapter 2](tut:02) singles it out; every *x*- and *y*-axis orbital is a superposition of the three menu states ([Reading the 3×3 grid and why one menu axis is enough](tut:01#box-grid-picture)). One electron's equal superposition of 2p<sub>*x*</sub>, 2p<sub>*y*</sub> and 2p<sub>*z*</sub> is a tilted dumbbell; a round 2p cloud needs separate electrons, as in N or Ne ([One axis at a time, and when a p cloud is round](tut:01#box-one-axis-picture)).

```figure
{"kind": "orbital-axis-eigenstates", "caption": "All nine 2p angular-momentum eigenstates along z, x, and y. The middle column (m = 0) shows the familiar real dumbbells (2p_z, 2p_x, 2p_y) with lobes colored by phase sign (indigo +, red −); the outer columns (m = ±1) are rings whose swirling flow is explained in §1.4. Click or press Enter on any cell to see its exact m_l slider recipe."}
```

<details>
<summary>Level 1 · Picture: reading the 3×3 grid and why one menu axis is enough {#box-grid-picture}</summary>

In the control panel, the `m_l` selector lists only **z-axis** orbitals (`m_l = −1, 0, +1` for 2p). These are the three 2p states with a definite *z*-component of orbital angular momentum, *L*<sub>*z*</sub> = *m*<sub>*z*</sub>*ħ*. Here *m*<sub>*z*</sub> is the same *m* as before; the subscript names the axis. *L*<sub>*z*</sub> measures how strongly the electron's probability circulates around the *z*-axis (§1.4). With no magnetic field (*B* = 0), hydrogen's −1/*r* pull is the same in every direction, so *x*, *y* and *z* are completely equivalent. Choosing *z* as the reference (**quantization**) axis is simply a convention, until you switch on a magnetic field along *z* in [Chapter 2](tut:02), which physically singles out *z*.

Rotate your 3D coordinate frame by 90° so the *z*-axis swings onto *x* or *y*, and the top row of the figure (`L_z`) turns directly into the middle (`L_x`) or bottom (`L_y`) row:
- The standing dumbbell `2p_z` (*m* = 0) rotates into `2p_x` and `2p_y`.
- The equatorial ring (`m_z = ±1`, whose steady probability circulation is derived in §1.4) rotates into a ring in the *yz*-plane (around *x*) or the *xz*-plane (around *y*). You can load live 3D demos of those rotated vortices right after learning about orbital currents in [§1.4](tut:01#rotated-vortices).

Because any single axis's three 2p states can already be combined to point a dumbbell or tilt a ring in **any** 3D direction, the simulator never needs separate `m_x` or `m_y` menus—one axis covers all of 3D space.

<details>
<summary>Level 2 · Key idea: rotating 2p states onto the x and y axes {#box-xy-key}</summary>

Rotating those three *z*-axis orbitals by 90° onto the *x*- or *y*-axis gives the matching *x*-axis (*L*<sub>*x*</sub> = *m*<sub>*x*</sub>*ħ*) and *y*-axis (*L*<sub>*y*</sub> = *m*<sub>*y*</sub>*ħ*) rows below. In every row, *m* = 0 is the familiar static dumbbell along that axis (**2p<sub>*z*</sub>, 2p<sub>*x*</sub>, 2p<sub>*y*</sub>**), while *m* = ±1 are rings carrying steady angular momentum around that axis (their swirling flow is explained in §1.4). None of the *x* or *y* orbitals are missing from the simulator. Just like 2p<sub>*x*</sub> and 2p<sub>*y*</sub> above, every cell in the `L_x` and `L_y` rows is a superposition of the three `m_l` menu states:

Dropping the shared factor *R*<sub>21</sub>(*r*)/*r* and normalization √(3/4π), the three menu states are linear functions of *x*, *y*, *z*:

> \|2p, +1⟩ ∝ −(*x* + *iy*)/√2, &nbsp;&nbsp; \|2p, 0⟩ ∝ *z*, &nbsp;&nbsp; \|2p, −1⟩ ∝ +(*x* − *iy*)/√2

Because every *L*<sub>*x*</sub> and *L*<sub>*y*</sub> eigenstate is simply a rotated combination of *x*, *y*, and *z*—dumbbells use pure *x* or *y*, while vortices around *x* and *y* use *y* ± *iz* and *z* ± *ix*—each one is an exact superposition of the three *m*<sub>*l*</sub> menu states (with weights ½, 1/√2, ½ for the tilted vortices). Summing the three *amplitudes* coherently gives a single tilted dumbbell (*x* + *y* + *z*), whereas summing the three *densities* without interference gives a perfect sphere:

> \|2p<sub>*x*</sub>\|² + \|2p<sub>*y*</sub>\|² + \|2p<sub>*z*</sub>\|² &nbsp;∝&nbsp; (*x*² + *y*² + *z*²) *e*<sup>−*r*</sup> = *r*² *e*<sup>−*r*</sup>

Full algebra: [Building the x and y eigenstates from m_l = −1, 0, +1](tut:01#box-xy-eigenstates).

<details>
<summary>Level 3 · Full derivation: building the x and y eigenstates from m_l = −1, 0, +1 {#box-xy-eigenstates}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) and [T5 · Spherical & cylindrical coordinates](tut:08#T5).

Under the Condon–Shortley convention, dropping the shared factor *R*<sub>21</sub>(*r*)/*r* (∝ *e*<sup>−*r*/2</sup>) and normalization √(3/4π), the three menu states are proportional to:

> \|2p, +1⟩ ∝ −(*x* + *iy*)/√2, &nbsp;&nbsp; \|2p, 0⟩ ∝ *z*, &nbsp;&nbsp; \|2p, −1⟩ ∝ +(*x* − *iy*)/√2

**Step 1 — real dumbbells (*m* = 0 along *x* and *y*).**
- (−\|2p, +1⟩ + \|2p, −1⟩)/√2 ∝ [(+*x* + *iy*) + (*x* − *iy*)] / 2 = *x* → **2p<sub>*x*</sub>** (`+` lobe on +*x*).
- *i*(\|2p, +1⟩ + \|2p, −1⟩)/√2 ∝ *i*[(−*x* − *iy*) + (*x* − *iy*)] / 2 = *i*(−*iy*) = *y* → **2p<sub>*y*</sub>** (`+` lobe on +*y*).

**Step 2 — rotated vortices (*m* = ±1 around *x* and *y*).**
Just as *x* ± *iy* = ρ<sub>cyl</sub> *e*<sup>±*i*φ</sup> carries azimuthal phase around +*z*, a vortex around +*x* needs *y* ± *iz* (in the *yz*-plane), and a vortex around +*y* needs *z* ± *ix* (in the *xz*-plane).
- **Along *x*:** ½\|2p, +1⟩ ± (1/√2)\|2p, 0⟩ + ½\|2p, −1⟩ gives ½[(−*x*−*iy*)/√2 + (*x*−*iy*)/√2] ± *z*/√2 = (−*iy* ± *z*)/√2 = (−*i*/√2)(*y* ± *iz*). That explains the exact slider amplitudes `0.50, 0.71, 0.50` (`½, 1/√2, ½`) and phases `0°, 0°, 0°` (for *m*<sub>*x*</sub> = +1) or `0°, 180°, 0°` (for *m*<sub>*x*</sub> = −1).
- **Along *y*:** ½\|2p, +1⟩ ± (*i*/√2)\|2p, 0⟩ − ½\|2p, −1⟩ gives ½[(−*x*−*iy*)/√2 − (*x*−*iy*)/√2] ± *iz*/√2 = (−*x* ± *iz*)/√2 = (±*i*/√2)(*z* ± *ix*). That explains the exact phases `0°, 90°, 180°` (for *m*<sub>*y*</sub> = +1) and `0°, 270°, 180°` (for *m*<sub>*y*</sub> = −1).

**Step 3 — coherent sum vs. spherical density sum.**
- **Coherent sum** ψ = (2p<sub>*x*</sub> + 2p<sub>*y*</sub> + 2p<sub>*z*</sub>)/√3 ∝ (*x* + *y* + *z*) *e*<sup>−*r*/2</sup>: its density \|ψ\|² ∝ (*x* + *y* + *z*)² *e*<sup>−*r*</sup> vanishes on the tilted plane *x* + *y* + *z* = 0 and peaks along ±(1, 1, 1)—a single tilted dumbbell.
- **Density sum without interference:** \|2p<sub>*x*</sub>\|² + \|2p<sub>*y*</sub>\|² + \|2p<sub>*z*</sub>\|² ∝ (*x*² + *y*² + *z*²) *e*<sup>−*r*</sup> = *r*² *e*<sup>−*r*</sup>, which depends only on radius *r*—a perfect sphere.

**Check:** Every rotated vortex has squared weights (½)² + (1/√2)² + (½)² = ¼ + ½ + ¼ = 1, and replacing *z* by *x* or *y* cycles the three Cartesian dumbbells and rings identically. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: one axis at a time, and when a p cloud is round {#box-one-axis-picture}</summary>

> **Wait—with no magnetic field (*B* = 0), shouldn't the electron sit in a superposition of 2p<sub>*x*</sub>, 2p<sub>*y*</sub>, and 2p<sub>*z*</sub>?**  
> It is tempting to think that combining all three directions should give a spherical cloud, but adding them for **one** electron—(2p<sub>*x*</sub> + 2p<sub>*y*</sub> + 2p<sub>*z*</sub>)/√3 ∝ (*x* + *y* + *z*) *e*<sup>−*r*/2</sup>—just creates **another single dumbbell tilted along the (1, 1, 1) diagonal** (with a flat nodal plane *x* + *y* + *z* = 0). Any single 2p electron points along some axis or plane, set by how the atom was prepared (for example by the polarization of the light that excited it, [Chapter 3](tut:03)). A truly spherical 2p cloud needs the three orientations to add **without wave interference**. That happens when *separate electrons* occupy 2p<sub>*x*</sub>, 2p<sub>*y*</sub> and 2p<sub>*z*</sub> at the same time, as in N (2p³) or Ne (2p⁶); this is **Unsöld's theorem** ([§1.6](tut:01#many-electron)). It also happens when you average over many randomly oriented atoms. A partly filled shell such as carbon's 2p² is *not* spherical on its own; §1.6 explains why.

Unlike a spinning top, an electron can have a definite amount of angular momentum about only **one** axis at a time: an orbital with a sharp value about *z* (a top-row state) has no sharp value about *x*, and making it sharp about *x* scrambles the value about *z*. That is why the grid has three separate rows (*z*, *x*, *y*) rather than one state that is labeled along all three axes at once.

A single electron in a 2p orbital always points somewhere: a dumbbell along some line, or a ring around some axis. Its cloud is round only when you stop adding one electron's wave and start adding **separate clouds**. That happens when many randomly oriented atoms are averaged together, or when three electrons fill 2p<sub>*x*</sub>, 2p<sub>*y*</sub> and 2p<sub>*z*</sub> one each, as in nitrogen. The three dumbbells then stack along the three axes and fill in every direction equally. The same is true for any completely filled or evenly filled subshell (*d*, *f*, …), a rule known as **Unsöld's theorem**.

<details>
<summary>Level 2 · Key idea: non-commuting axes, mixed states & Unsöld's theorem</summary>

Three structural facts tie the 3×3 grid together:
- **Why only one axis can be labeled at once:** two operators **commute** when applying them in either order gives the same result; their **commutator** [*A*, *B*] ≡ *AB* − *BA* measures the difference. *Ĥ*₀ commutes with each of the angular-momentum operators *L̂*<sub>*x*</sub>, *L̂*<sub>*y*</sub>, and *L̂*<sub>*z*</sub> (the Coulomb pull looks the same after any rotation), so each axis gives valid energy eigenstates—but *L̂*<sub>*x*</sub>, *L̂*<sub>*y*</sub>, and *L̂*<sub>*z*</sub> do **not** commute with one another, so no state with *l* ≥ 1 has definite values along two axes at once:

> [*L̂*<sub>*x*</sub>, *L̂*<sub>*y*</sub>] = *iħ* *L̂*<sub>*z*</sub> &nbsp;&nbsp; (SI, and cyclic permutations)

- **Pure states vs. mixtures:** one electron described by a single wavefunction is in a **pure** state, and for *l* ≥ 1 its density is never spherical: it always points somewhere. A sample of many randomly oriented atoms is instead an **incoherent statistical mixture**: each atom has its own wavefunction, so their densities add without interference. Mixtures are described by a density operator ρ̂ ([Chapter 6 §6.3](tut:06)).
- **Unsöld's theorem:** Summing \|*Y*<sub>*l*</sub><sup>*m*</sup>\|² over all 2*l* + 1 orbitals of any subshell gives an exact, direction-independent constant:

> ∑<sub>*m*=−*l*</sub><sup>+*l*</sup> \|*Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ)\|² = (2*l* + 1) / (4π)

Full algebra: [Proof of Unsöld's theorem and operator structure](tut:01#box-unsold-proof).

<details>
<summary>Level 3 · Full derivation: proof of Unsöld's theorem and operator structure {#box-unsold-proof}</summary>

**You need:** [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (operators, eigenstates and orthonormal bases; the **commutator** [*A*, *B*] ≡ *AB* − *BA*; a **unitary** matrix, one that turns an orthonormal basis into another orthonormal basis and so preserves lengths and overlaps), and the squared angular momentum *L̂*² = *L̂*<sub>*x*</sub>² + *L̂*<sub>*y*</sub>² + *L̂*<sub>*z*</sub>², whose eigenvalue in a subshell is *l*(*l*+1)*ħ*² (§1.1 table; in atomic units *L̂*² is minus the angular part of ∇², so this is the angular eigenvalue derived in [Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular)).

**Step 1 — non-commuting angular-momentum operators.** In operator language, hydrogen's zero-field Hamiltonian *Ĥ*₀ commutes with *L̂*<sub>*x*</sub>, *L̂*<sub>*y*</sub>, and *L̂*<sub>*z*</sub> individually (*Ĥ*₀*L̂*<sub>*x*</sub> = *L̂*<sub>*x*</sub>*Ĥ*₀; quoted: the Coulomb potential is unchanged by rotations, and the *L̂* components generate rotations), so any axis yields valid energy eigenstates. The components themselves obey [*L̂*<sub>*x*</sub>, *L̂*<sub>*y*</sub>] = *iħ* *L̂*<sub>*z*</sub> and its cyclic permutations (derived in [Cauchy–Schwarz by the discriminant, and the angular-momentum commutator](tut:08#box-t7-cs-proof)). Suppose a state ψ had definite values along two axes, *L̂*<sub>*x*</sub>ψ = *a*ψ and *L̂*<sub>*y*</sub>ψ = *b*ψ. Then *L̂*<sub>*x*</sub>*L̂*<sub>*y*</sub>ψ = *ab*ψ = *L̂*<sub>*y*</sub>*L̂*<sub>*x*</sub>ψ, so *iħ L̂*<sub>*z*</sub>ψ = [*L̂*<sub>*x*</sub>, *L̂*<sub>*y*</sub>]ψ = 0 and *L̂*<sub>*z*</sub>ψ = 0. The same argument with [*L̂*<sub>*y*</sub>, *L̂*<sub>*z*</sub>] = *iħ L̂*<sub>*x*</sub> gives *iħ a*ψ = 0, so *a* = 0, and likewise *b* = 0. All three components give zero on ψ, so *L̂*²ψ = (*L̂*<sub>*x*</sub>² + *L̂*<sub>*y*</sub>² + *L̂*<sub>*z*</sub>²)ψ = 0, i.e. *l*(*l*+1)*ħ*² = 0 and *l* = 0. So no state with *l* ≥ 1 can be a simultaneous eigenstate of two different axes. Picking one axis defines an orthonormal basis of 2*l* + 1 states that spans the entire (2*l* + 1)-dimensional subshell subspace.

**Step 2 — Unsöld's sum is unchanged by rotations.** Any 3D rotation transforms the 2*l* + 1 spherical harmonics *Y*<sub>*l*</sub><sup>*m*</sup> of a subshell linearly into one another via a unitary matrix. Each *Y*<sub>*l*</sub><sup>*m*</sup> is a harmonic polynomial of degree *l* divided by *r*<sup>*l*</sup> ([Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular)); a rotation changes neither the degree of a polynomial nor its Laplacian, so a rotated harmonic is again a combination of the same 2*l* + 1 harmonics. A rotation also leaves integrals over the sphere unchanged, so the rotated set is still orthonormal, which is what makes the matrix unitary. At each point, the 2*l* + 1 values *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ) form a column of numbers, and a unitary matrix preserves the squared length ∑\|·\|² of any column it acts on. So the sum *S*(θ, φ) = ∑<sub>*m*=−*l*</sub><sup>+*l*</sup> \|*Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ)\|² is invariant under every rotation (and identical in any orthonormal basis, such as real Cartesian vs. complex *m*<sub>*l*</sub> orbitals).

**Step 3 — so the sum is a constant.** A function on the unit sphere that is unchanged by all rotations must be a constant *C*, because a rotation can carry any point of the sphere onto any other.

**Step 4 — fix the constant by integrating.** Integrating *S* over the unit sphere (solid angle 4π, with *d*Ω = sin θ *d*θ *d*φ) gives 4π *C* = ∑<sub>*m*=−*l*</sub><sup>+*l*</sup> ∫ \|*Y*<sub>*l*</sub><sup>*m*</sup>\|² *d*Ω = 2*l* + 1 (each *Y*<sub>*l*</sub><sup>*m*</sup> is normalized to 1), hence:

> *S*(θ, φ) = ∑<sub>*m*=−*l*</sub><sup>+*l*</sup> \|*Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ)\|² = (2*l* + 1) / (4π)

**Check:** For *l* = 0, (2·0 + 1)/(4π) = 1/(4π) = \|*Y*₀⁰\|²; for *l* = 1, the angular parts of 2p<sub>*x*</sub>, 2p<sub>*y*</sub> and 2p<sub>*z*</sub> are √(3/4π) times *x*/*r*, *y*/*r* and *z*/*r*, and their squares add to (3/4π)(*x*² + *y*² + *z*²)/*r*² = 3/(4π), as the formula says. (The full orbitals share the extra radial factor \|*R*<sub>21</sub>(*r*)\|², so their sum is \|*R*<sub>21</sub>\|² × 3/(4π): still the same in every direction.) ✓

</details>

</details>

</details>

---

## 1.3 Probability Density \|Ψ\|² & Quantum Beats

By the Born rule (§1.1), \|Ψ\|² is the probability per unit volume of finding the electron at each point ([Born 1926](https://doi.org/10.1007/BF01397477)). In a superposition of two orbitals, the density is the two separate clouds plus an **interference term** (or cross-term), and that term is where the action is ([Two clocks beating](tut:01#box-beats-picture)):
- **One orbital:** there is no cross-term, so the cloud never changes (a stationary state).
- **Same energies:** the cross-term shapes the orbital (2p<sub>*x*</sub>, 3d, sp) but stands still.
- **Different energies:** the cross-term rises and falls in time, as often per second as the energy gap divided by Planck's constant *h*. This periodic sloshing is a **quantum beat**; it modulates the light emitted by atoms excited with a short pulse ([Dodd et al. 1964](https://doi.org/10.1088/0370-1328/84/1/123)).

For **1s + 2p, 0** the gap is 10.204 eV, so the cloud sloshes up and down along *z* once every 0.41 fs. That is an oscillating **electric dipole**, and it couples hydrogen to light of the same frequency: the **Lyman-α** line near 121.5 nm.

Not every different-energy pair produces a dipole: 1s + 2s beats in time too, but because both orbitals are spherical it only breathes radially in and out with zero electric dipole (the 1s + 2s demo below shows this). In general, two orbitals can absorb or emit a single photon this way only if their *l* values differ by one, Δ*l* = ±1. This is the electric-dipole **selection rule**, derived in [Chapter 4](tut:04).

More generally, transitions between any two shells *n*₁ < *n*₂ obey the **Rydberg formula** 1/λ = *R*<sub>H</sub> (1/*n*₁² − 1/*n*₂²). The **Rydberg constant** *R*<sub>H</sub> ≈ 1.097 × 10⁷ m⁻¹ is just 13.6 eV divided by *hc*. All lines that share the same lower shell *n*₁ form one **Rydberg series**. As *n*₂ → ∞ the lines crowd together toward a **series limit**, the energy that would ionize the atom from *n*₁. The best-known series are **Lyman** (ending on *n* = 1, UV), **Balmer** (*n* = 2, visible) and **Paschen** (*n* = 3, IR); [Chapter 4](tut:04) covers them in full.

<details>
<summary>Level 1 · Picture: two clocks beating {#box-beats-picture}</summary>

```figure
{"kind": "phase-beats", "caption": "Two phase clocks for 1s and 2p,0 spin at different rates (ΔE = 3/8 Ha). The interference term follows the cosine of the angle between the hands, cos(ΔE·t), which repeats every 2π/ΔE.", "dE": 0.375}
```

Each component carries its own spinning phase clock, turning at a rate set by its energy. Probability density cannot see where either hand points on its own (that would be an invisible global phase), but the interference term depends on the **angle between the two hands**. When the two states have different energies, that angle grows steadily—like the gap between two runners lapping a track at different speeds.

When the hands line up, the two orbital waves add where they have the same sign and cancel where they have opposite signs. Half a beat later the hands point opposite ways, and the roles swap. For 1s + 2p,0 (where 2p,0 is positive above the *xy*-plane and negative below), the cloud bulges up, then down, then up again: the slosh you see in the demo. It is the same effect as the "beats" you hear from two tuning forks at slightly different pitches.

For **1s + 2p, 0**, Δ*E* = (−1/8) − (−1/2) = 3/8 Ha ≈ 10.204 eV, so ν₂₁ ≈ 2.47 × 10¹⁵ Hz: one full beat every 0.41 fs. The cross-term switches sign every half-cycle, so the electron cloud sloshes up and down along the *z*-axis. This is a true oscillating **electric dipole**: charge that shifts back and forth between two sides. An oscillating charge absorbs and emits light at its own oscillation frequency. So this beat couples hydrogen to light of frequency ν₂₁, the gap Δ*E* divided by *h*: the **Lyman-α** line (the first line of the Lyman series). Its wavelength is λ ≈ 121.50 nm for the simulator's fixed, infinitely heavy nucleus; real hydrogen, whose proton recoils slightly, gives 121.57 nm.

<details>
<summary>Level 2 · Key idea: expanding the square of a sum {#box-expand-square}</summary>

By the Born rule (§1.1), the probability density per unit volume of finding the electron at position **r** and time *t* is ρ<sub>prob</sub>(**r**, *t*) = \|Ψ(**r**, *t*)\|² = Ψ\*(**r**, *t*) Ψ(**r**, *t*), so the probability inside a tiny volume element *dV* is ρ<sub>prob</sub> *dV*.

For a two-state superposition Ψ = *c*₁ψ₁*e*<sup>−*iE*₁*t*/*ħ*</sup> + *c*₂ψ₂*e*<sup>−*iE*₂*t*/*ħ*</sup>, the density is:

> \|Ψ(**r**, *t*)\|² = \|*c*₁\|²\|ψ₁\|² + \|*c*₂\|²\|ψ₂\|² + 2 Re[ *c*₁\* *c*₂ ψ₁\*(**r**) ψ₂(**r**) *e*<sup>−*i*(E₂ − E₁)*t*/*ħ*</sup> ] &nbsp;&nbsp; (SI)

*(In atomic units where ħ = 1, the time phase reduces to e<sup>−i(E₂ − E₁)t</sup>.)* The first two terms are the two separate clouds. The last **cross-term (interference term)** is where the action is:
- **Single eigenstate (*c*₂ = 0):** No cross-term exists, and *e*<sup>+*iE*₁*t*/*ħ*</sup> *e*<sup>−*iE*₁*t*/*ħ*</sup> = 1. Probability density is completely independent of time (*stationary state*).
- **Degenerate superposition (*E*₁ = *E*₂):** The time factor *e*<sup>0</sup> = 1 is constant, so interference shapes the orbital (like 2p<sub>*x*</sub>, 3d<sub>*x*²−*y*²</sub>, or *sp*), but \|Ψ\|² stays motionless.
- **Non-degenerate superposition (*E*₁ ≠ *E*₂):** the two clocks turn at different rates, so the cross-term swings back and forth in time. Its angular frequency is the **Bohr frequency** ω₂₁ = (*E*₂ − *E*₁)/*ħ*, in radians per second (equal to Δ*E* in atomic units). The ordinary frequency, in cycles per second, is ν₂₁ = Δ*E*/*h* = ω₂₁/(2π). By Euler's formula, *e*<sup>−*i*ω₂₁*t*</sup> = cos(ω₂₁*t*) − *i* sin(ω₂₁*t*), so the cross-term rises and falls like a cosine. This periodic sloshing of the density is called a **quantum beat**; it shows up as a modulation of the light emitted by atoms excited with a short pulse ([Dodd et al. 1964](https://doi.org/10.1088/0370-1328/84/1/123)).

Name the two terms *a* = *c*₁ψ₁*e*<sup>−*iE*₁*t*/*ħ*</sup> and *b* = *c*₂ψ₂*e*<sup>−*iE*₂*t*/*ħ*</sup>, so Ψ = *a* + *b*. Multiplying out \|*a* + *b*\|² = (*a*\* + *b*\*)(*a* + *b*) and noticing that *b*\* *a* = (*a*\* *b*)\* collapses the two cross terms into 2 Re(*a*\* *b*):

> \|*a* + *b*\|² = \|*a*\|² + \|*b*\|² + 2 Re(*a*\* *b*)

Because each clock has length 1 (\|*e*<sup>−*iE*<sub>*k*</sub>*t*/*ħ*</sup>\|² = 1), the separate clouds are simply \|*a*\|² = \|*c*₁\|²\|ψ₁\|² and \|*b*\|² = \|*c*₂\|²\|ψ₂\|². In the cross term, conjugating *a* flips the sign in its exponent so the two clocks subtract:

> *a*\* *b* = *c*₁\* *c*₂ ψ₁\* ψ₂ *e*<sup>−*i*(*E*₂ − *E*₁)*t*/*ħ*</sup> &nbsp;&nbsp; (SI)

which gives the boxed formula above. For real orbitals and real coefficients (such as 1s + 2p,0), Re[*e*<sup>−*i*ω₂₁*t*</sup>] = cos(ω₂₁*t*), so the cross-term is simply 2 *c*₁ *c*₂ ψ₁ ψ₂ cos(ω₂₁*t*): a fixed pattern ψ₁ψ₂ whose sign flips back and forth at the Bohr frequency.

Full algebra: [Expanding \|a + b\|² term by term](tut:01#box-expand-square-full).

<details>
<summary>Level 3 · Full derivation: expanding \|a + b\|² term by term {#box-expand-square-full}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) — specifically (*z w*)\* = *z*\* *w*\* and (*z* + *w*)\* = *z*\* + *w*\*; (*e*<sup>*i*θ</sup>)\* = *e*<sup>−*i*θ</sup> for real θ; *e*<sup>*iA*</sup>*e*<sup>*iB*</sup> = *e*<sup>*i*(*A*+*B*)</sup>; and *z* + *z*\* = 2 Re *z*, \|*z*\|² = *z*\* *z*.

Name the two terms *a* = *c*₁ψ₁*e*<sup>−*iE*₁*t*/*ħ*</sup> and *b* = *c*₂ψ₂*e*<sup>−*iE*₂*t*/*ħ*</sup>, so Ψ = *a* + *b*.

**Step 1 — multiply out.** \|*a* + *b*\|² = (*a* + *b*)\*(*a* + *b*) = (*a*\* + *b*\*)(*a* + *b*) = *a*\* *a* + *b*\* *b* + *a*\* *b* + *b*\* *a*.

**Step 2 — the separate clouds.** *a*\* *a* = \|*a*\|² = \|*c*₁\|² \|ψ₁\|² \|*e*<sup>−*iE*₁*t*/*ħ*</sup>\|² = \|*c*₁\|² \|ψ₁\|², because the clock has length 1. Likewise *b*\* *b* = \|*c*₂\|² \|ψ₂\|².

**Step 3 — the two leftover terms are conjugates of each other.** (*a*\* *b*)\* = *a b*\* = *b*\* *a*. For any complex *z* = *x* + *iy*, *z* + *z*\* = (*x* + *iy*) + (*x* − *iy*) = 2*x* = 2 Re *z*. So *a*\* *b* + *b*\* *a* = 2 Re(*a*\* *b*).

**Step 4 — combine the clocks.** Conjugating flips the sign of *i* in an exponent, and exponents add when you multiply:

> *a*\* *b* = *c*₁\* ψ₁\* *e*<sup>+*iE*₁*t*/*ħ*</sup> · *c*₂ ψ₂ *e*<sup>−*iE*₂*t*/*ħ*</sup> = *c*₁\* *c*₂ ψ₁\* ψ₂ *e*<sup>−*i*(*E*₂ − *E*₁)*t*/*ħ*</sup> &nbsp;&nbsp; (SI)

**Step 5 — the real case.** For real orbitals and real coefficients (as in the 1s + 2p,0 demo), Re[*e*<sup>−*i*ω₂₁*t*</sup>] = cos(ω₂₁*t*) with ω₂₁ = (*E*₂ − *E*₁)/*ħ*, so the cross-term is 2 *c*₁ *c*₂ ψ₁ ψ₂ cos(ω₂₁*t*).

**Check:** with *b* = *a* the formula gives \|2*a*\|² = \|*a*\|² + \|*a*\|² + 2\|*a*\|² = 4\|*a*\|², as it must; and at *E*₁ = *E*₂ the cross-term stops oscillating (cos 0 = 1), recovering a stationary degenerate superposition. ✓

</details>

</details>

</details>

```demo
{
  "label": "Watch 1s + 2p,0 quantum beats (oscillating dipole)",
  "caption": "Non-degenerate interference beats at ΔE = 10.20 eV: |Ψ|² sloshes up and down along z and the Bohmian dots shuttle with it.",
  "states": [
    {"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 0, "amp": 1, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

```demo
{
  "label": "Watch 1s + 2s breathing (no dipole)",
  "caption": "1s + 2s also beats at ΔE = 10.20 eV, but the density stays spherical: it breathes in and out radially with no up/down slosh and zero net electric dipole.",
  "states": [
    {"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "overlayMode": "slice"
}
```

---

## 1.4 Probability Current Density **J** & Continuity Equation {#probability-current}

Think of probability as a **conserved fluid** ([Madelung 1927](https://doi.org/10.1007/BF01400372)): it can pile up in one place and thin out in another, but it is never created or destroyed. It flows with a **probability current density J**. The **continuity equation** keeps the books: the density at a point drops only as fast as probability flows away ([Flux through a tiny box](tut:01#box-flux-box)).

The current is set by the wave's phase: probability flows the way the phase increases, faster where it changes faster ([Which way is uphill? the gradient arrow](tut:01#box-gradient-picture)).
- **Real orbitals** (1s, 2s, 2p₀, 2p<sub>*x*</sub>, 2p<sub>*y*</sub>) have no phase change from place to place (sign flips at nodes do not count), so nothing flows and the dots stand still.
- **Complex *m* ≠ 0 orbitals** have a phase that winds around the *z*-axis, so probability, and the dots with it, circulates in a whirlpool, or **vortex**: counterclockwise (seen from +*z*) for *m* > 0, clockwise for *m* < 0, and fastest near the axis ([Why the vortex spins fastest near the axis](tut:01#box-vortex-picture)).

<details>
<summary>Level 1 · Picture: which way is uphill? the gradient arrow {#box-gradient-picture}</summary>

```figure
{"kind": "gradient-contour", "fn": "hill", "caption": "A hill drawn as a contour map. Drag the point: the orange gradient arrow always crosses the contour line through the point at a right angle and points uphill, toward the top of the hill. The readout gives the steepness, which is the arrow's length."}
```

Think of a hill drawn as a contour map, where each contour line joins points of equal height. Wherever you stand, the steepest way up is straight across the contour lines, at a right angle to the line through your feet. The **gradient arrow** points that way, and the steeper the slope, the longer the arrow.

In the flow picture the phase of the wave plays the part of the height: probability flows along the gradient arrow of the phase, and the faster the phase changes from place to place, the faster the flow.

</details>

<details>
<summary>Level 1 · Picture: flux through a tiny box {#box-flux-box}</summary>

```figure
{"kind": "flux-box-diagram", "caption": "Probability enters through the left face and leaves through the right face; the difference is what the box loses through that pair of faces."}
```

Picture a tiny imaginary box submerged in a flowing river—or a tiny control volume inside a chemical flow reactor. Fluid enters through some faces and leaves through others. If more leaves the box each second than enters, the amount stored inside must drop at that exact same rate; if more enters than leaves, the amount inside builds up.

The **divergence** simply measures that net outflow per unit volume at a point. Because total probability is never created or destroyed, local probability density can only drop as fast as probability current carries it away.

```figure
{"kind": "vector-divergence", "caption": "Drag the box around this source field: more arrows leave than enter, so the net outflow, roughly (∇·J) × area, is positive.", "field": "source"}
```

<details>
<summary>Level 2 · Key idea: box balance and the continuity equation {#box-continuity-key}</summary>

Think of probability as a **conserved fluid**: its density ρ<sub>prob</sub>(**r**, *t*) = \|Ψ(**r**, *t*)\|² can build up in one place and thin out in another, but probability is never created or destroyed ([Schrödinger 1926b](https://doi.org/10.1002/andp.19263861802); [Madelung 1927](https://doi.org/10.1007/BF01400372)). It flows with a **probability current density** **J**(**r**, *t*) (also called *probability flux*: probability per unit area per unit time, like a river's flow through a window). The bookkeeping uses the **divergence** of **J**, written ∇ · **J**. It is the **net outflow per unit volume** from a tiny region around a point: positive when more probability leaves than enters (see [Flux through a tiny box](tut:01#box-flux-box)). In components:

> ∇ · **J** = ∂*J*<sub>*x*</sub>/∂*x* + ∂*J*<sub>*y*</sub>/∂*y* + ∂*J*<sub>*z*</sub>/∂*z*

For a tiny box with sides *dx*, *dy*, *dz*, current *J*<sub>*x*</sub> enters the left face (area *dy dz*) at rate *J*<sub>*x*</sub>(*x*) *dy dz* and leaves the right face at rate *J*<sub>*x*</sub>(*x* + *dx*) *dy dz*. By the definition of the partial derivative, the net outflow through that pair of faces is:

> [*J*<sub>*x*</sub>(*x* + *dx*) − *J*<sub>*x*</sub>(*x*)] *dy dz* ≈ (∂*J*<sub>*x*</sub>/∂*x*) *dx dy dz*

Adding the matching *y* and *z* pairs gives a total net outflow of (∇ · **J**) *dV*, with *dV* = *dx dy dz*. Setting the rate of change of probability inside the box, ∂(ρ<sub>prob</sub> *dV*)/∂*t*, equal to minus the net outflow and dividing by *dV* gives the continuity equation:

> ∂ρ<sub>prob</sub>/∂*t* + ∇ · **J** = 0

</details>

<details>
<summary>Level 2 · Key idea: deriving J and the flow velocity ∇S/m<sub>e</sub> from the TDSE</summary>

Conservation of probability then takes the form of the **continuity equation** (first line below): the density at a point can only drop as fast as probability flows away from it. The second line, derived from the TDSE in [J and the flow velocity ∇S/m<sub>e</sub> from the TDSE](tut:01#box-j-from-tdse), gives the current itself:

> ∂ρ<sub>prob</sub>/∂*t* + ∇ · **J** = 0
>
> **J**(**r**, *t*) = (*ħ* / *m*<sub>e</sub>) Im(Ψ\* ∇Ψ) = \|Ψ\|² (∇*S* / *m*<sub>e</sub>) &nbsp;&nbsp; (SI, writing Ψ = \|Ψ\| *e*<sup>*iS*/*ħ*</sup>)

**Meaning:** write Ψ at each point as a size \|Ψ\| times a phase clock; *S*/*ħ* is the clock's angle there (multiplying the angle by *ħ* gives *S* the units of momentum × distance). The **gradient** ∇*S* is an arrow pointing the way *S* increases fastest, with length equal to how fast it increases. Probability flows along that arrow with local velocity ∇*S*/*m*<sub>e</sub>, and the current is density × velocity, just as the flow of a river is water density × speed. Where the phase is the same everywhere, nothing flows: a real orbital such as 1s has no current at all. In the Bohmian picture used for the dots on the canvas, each dot simply drifts with this local flow velocity, so dots swirl where the current swirls and stand still where there is no current; [§1.5](tut:01#bohmian-guidance) explains why this keeps the dots spread like \|Ψ\|².

Differentiating ρ<sub>prob</sub> = Ψ\*Ψ in time and substituting the TDSE (and its complex conjugate) cancels the real potential *V*(**r**) identically, leaving only kinetic curvature:

> ∂ρ<sub>prob</sub>/∂*t* = (*iħ*/2*m*<sub>e</sub>) (Ψ\* ∇²Ψ − Ψ ∇²Ψ\*) &nbsp;&nbsp; (SI)

Applying the divergence product rule rewrites the bracket as −∇ · **J**, giving ∂ρ<sub>prob</sub>/∂*t* + ∇ · **J** = 0 with:

> **J** = (*ħ*/*m*<sub>e</sub>) Im(Ψ\* ∇Ψ) &nbsp;&nbsp; (SI)

Writing Ψ = \|Ψ\| *e*<sup>*iS*/*ħ*</sup> in polar form separates the real amplitude gradient (dropped by Im) from the imaginary phase gradient, giving the local flow velocity:

> **J** = \|Ψ\|² (∇*S* / *m*<sub>e</sub>) &nbsp;&nbsp; (SI)

Full algebra: [J and the flow velocity ∇S/m_e from the TDSE](tut:01#box-j-from-tdse).

<details>
<summary>Level 3 · Full derivation: J and the flow velocity ∇S/m<sub>e</sub> from the TDSE {#box-j-from-tdse}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*z* − *z*\* = 2*i* Im *z*) and [T2 · Partial derivatives & ∇](tut:08#T2) — specifically the divergence product rule ∇ · (*f* **A**) = ∇*f* · **A** + *f* ∇ · **A** (apply the ordinary product rule to each component and sum *x*, *y*, *z*), ∇ · (∇*f*) = ∇²*f*, and the chain rule ∇*e*<sup>*iS*/*ħ*</sup> = (*i*/*ħ*) *e*<sup>*iS*/*ħ*</sup> ∇*S*.

**Step 1 — product rule in time.** Differentiate ρ<sub>prob</sub> = Ψ\* Ψ:

> ∂ρ<sub>prob</sub>/∂*t* = (∂Ψ\*/∂*t*) Ψ + Ψ\* (∂Ψ/∂*t*)

**Step 2 — use the TDSE.** From *iħ* ∂Ψ/∂*t* = −(*ħ*²/2*m*<sub>e</sub>)∇²Ψ + *V*(**r**)Ψ, divide by *iħ* (noting 1/*i* = −*i*), then take the complex conjugate (the Coulomb potential is real, so *V*\* = *V*):

> ∂Ψ/∂*t* = (*iħ*/2*m*<sub>e</sub>) ∇²Ψ − (*i*/*ħ*) *V*Ψ &nbsp;&nbsp; (SI)
>
> ∂Ψ\*/∂*t* = −(*iħ*/2*m*<sub>e</sub>) ∇²Ψ\* + (*i*/*ħ*) *V*Ψ\* &nbsp;&nbsp; (SI)

**Step 3 — substitute.** The two terms of step 1 become (∂Ψ\*/∂*t*) Ψ = −(*iħ*/2*m*<sub>e</sub>) Ψ ∇²Ψ\* + (*i*/*ħ*) *V* Ψ\*Ψ and Ψ\* (∂Ψ/∂*t*) = (*iħ*/2*m*<sub>e</sub>) Ψ\* ∇²Ψ − (*i*/*ħ*) *V* Ψ\*Ψ. Adding them, the potential terms ±(*i*/*ħ*)*V* Ψ\*Ψ **cancel identically**, leaving:

> ∂ρ<sub>prob</sub>/∂*t* = (*iħ*/2*m*<sub>e</sub>) (Ψ\* ∇²Ψ − Ψ ∇²Ψ\*) &nbsp;&nbsp; (SI)

**Step 4 — write the bracket as a divergence.** Apply the product rule with *f* = Ψ\*, **A** = ∇Ψ, and then with *f* = Ψ, **A** = ∇Ψ\*:

> ∇ · (Ψ\* ∇Ψ) = ∇Ψ\* · ∇Ψ + Ψ\* ∇²Ψ, &nbsp;&nbsp; ∇ · (Ψ ∇Ψ\*) = ∇Ψ · ∇Ψ\* + Ψ ∇²Ψ\*

Subtracting, the dot-product terms are equal and cancel: ∇ · (Ψ\* ∇Ψ − Ψ ∇Ψ\*) = Ψ\* ∇²Ψ − Ψ ∇²Ψ\*.

**Step 5 — tidy up with Im.** Ψ ∇Ψ\* is the complex conjugate of Ψ\* ∇Ψ, and *z* − *z*\* = 2*i* Im(*z*), so Ψ\* ∇²Ψ − Ψ ∇²Ψ\* = ∇ · [2*i* Im(Ψ\* ∇Ψ)]. Multiplying the prefactors, (*iħ*/2*m*<sub>e</sub>)(2*i*) = −*ħ*/*m*<sub>e</sub> (since *i*² = −1), so

> ∂ρ<sub>prob</sub>/∂*t* = −∇ · [(*ħ*/*m*<sub>e</sub>) Im(Ψ\* ∇Ψ)] &nbsp;&nbsp; (SI)

Moving the divergence to the left gives ∂ρ<sub>prob</sub>/∂*t* + ∇ · **J** = 0 with **J** = (*ħ*/*m*<sub>e</sub>) Im(Ψ\* ∇Ψ).

**Step 6 — the polar form.** Wherever Ψ ≠ 0, write Ψ = \|Ψ\| *e*<sup>*iS*/*ħ*</sup> with real size \|Ψ\| = √ρ<sub>prob</sub> and real phase function *S*(**r**, *t*). (Scaling the phase angle by *ħ* gives *S* units of action, so ∇*S* has units of momentum and ∇*S*/*m*<sub>e</sub> units of velocity.) By the product rule and the chain rule, ∇Ψ = (∇\|Ψ\| + (*i*/*ħ*)\|Ψ\| ∇*S*) *e*<sup>*iS*/*ħ*</sup>. Multiplying by Ψ\* = \|Ψ\| *e*<sup>−*iS*/*ħ*</sup> cancels the phase factors:

> Ψ\* ∇Ψ = \|Ψ\| ∇\|Ψ\| + (*i*/*ħ*) \|Ψ\|² ∇*S* &nbsp;&nbsp; (SI)

The first term is real, so taking the imaginary part removes it, leaving **J** = \|Ψ\|² (∇*S* / *m*<sub>e</sub>).

**Step 7 — real orbitals with nodes.** If Ψ(**r**, *t*) = *e*<sup>*i*β(*t*)</sup> Ψ<sub>real</sub>(**r**, *t*) with a spatially uniform global phase (as for 2p<sub>*y*</sub> with its constant global −*i* factor), then Ψ\* ∇Ψ = Ψ<sub>real</sub> ∇Ψ<sub>real</sub> is purely real everywhere, including across radial and angular nodes where Ψ<sub>real</sub> changes sign. So Im(Ψ\* ∇Ψ) = 0 and **J** = 0 everywhere. In polar form, *S* is constant between nodes and jumps by π*ħ* only on the nodal surfaces, where \|Ψ\| = 0, so ∇*S* = 0 everywhere Ψ ≠ 0.

**Check:** For a real wavefunction, *S* is constant so ∇*S* = 0 and **J** = 0; for a free plane wave *e*<sup>*i***k**·**r**</sup>, *S* = *ħ***k**·**r** gives flow velocity ∇*S*/*m*<sub>e</sub> = *ħ***k**/*m*<sub>e</sub> = **p**/*m*<sub>e</sub>, matching classical velocity. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: why the vortex spins fastest near the axis {#box-vortex-picture}</summary>

Picture the angle φ as the reading on a compass dial centred on the *z*-axis. Close to the axis, a single small step sideways swings the reading through a large angle; far from the axis, the same step barely moves it. A phase that grows steadily with that angle therefore changes most steeply near the axis, and the probability current, which follows the steepness of the phase, races around tight inner circles and drifts slowly around wide outer ones.

**Meaning:** probability circles the *z*-axis, counterclockwise (seen from +*z*) for *m* > 0 and clockwise for *m* < 0. Its speed grows with \|*m*\| and doubles each time the distance from the axis halves. This steady circulation is the flow picture of the electron's angular momentum about the *z*-axis.

<details>
<summary>Level 2 · Key idea: the gradient of the azimuthal angle</summary>

**Spatial phase gradients drive probability current!**
- **Real orbital** (1s, 2s, 2p₀, 2p<sub>*x*</sub>, 2p<sub>*y*</sub>): the wave is real up to one global phase, so its phase is uniform apart from sign flips across nodes. Those sign flips do not create a phase gradient ([J and the flow velocity ∇S/m<sub>e</sub> from the TDSE](tut:01#box-j-from-tdse) shows why), so **J** = 0 everywhere and the dots stand still.
- **Complex *m* ≠ 0 orbital:** the phase *S* = *mħ*φ − *E*<sub>*n*</sub>*t* grows steadily with the azimuthal angle φ (its time part −*E*<sub>*n*</sub>*t* is uniform in space and drops out of ∇*S*), so probability circulates around the *z*-axis. Let **φ̂** = (−sin φ, cos φ, 0) be the unit arrow pointing counterclockwise around the *z*-axis, the direction in which φ increases, and ρ<sub>cyl</sub> the distance from the *z*-axis. The gradient of the angle is ∇φ = **φ̂**/ρ<sub>cyl</sub>; [∇φ = φ̂/ρ_cyl with Cartesian derivatives](tut:01#box-grad-phi) shows why. The current is therefore a steady whirlpool, or **vortex**, around the *z*-axis:

> **J** = \|Ψ\|² (*mħ* / (*m*<sub>e</sub> ρ<sub>cyl</sub>)) **φ̂** &nbsp;&nbsp; (SI)

**Meaning:** probability circles the *z*-axis, counterclockwise (seen from +*z*) for *m* > 0 and clockwise for *m* < 0, at a local speed \|*m*\|*ħ*/(*m*<sub>e</sub>ρ<sub>cyl</sub>) that is larger for larger \|*m*\| and grows toward the axis. This steady circulation is the flow picture of the angular momentum *L*<sub>*z*</sub> = *mħ*.

Differentiating tan φ = *y*/*x* at fixed *y* (and then at fixed *x*) gives the two in-plane slopes of φ, while φ does not depend on *z*:

> ∂φ/∂*x* = −*y*/ρ<sub>cyl</sub>², &nbsp;&nbsp; ∂φ/∂*y* = *x*/ρ<sub>cyl</sub>²

Collecting them into a vector with *x* = ρ<sub>cyl</sub> cos φ and *y* = ρ<sub>cyl</sub> sin φ gives the unit tangent **φ̂** = (−sin φ, cos φ, 0) shrunk by the distance from the axis:

> ∇φ = **φ̂**/ρ<sub>cyl</sub>

Full algebra: [∇φ = φ̂/ρ_cyl with Cartesian derivatives](tut:01#box-grad-phi).

<details>
<summary>Level 3 · Full derivation: ∇φ = φ̂/ρ<sub>cyl</sub> with Cartesian derivatives {#box-grad-phi}</summary>

**You need:** [T5 · Spherical & cylindrical coordinates](tut:08#T5) (*x* = ρ<sub>cyl</sub> cos φ, *y* = ρ<sub>cyl</sub> sin φ) and [T2 · Partial derivatives & ∇](tut:08#T2) (partial derivatives at fixed other coordinates; ∇ = (∂/∂*x*, ∂/∂*y*, ∂/∂*z*)).

**Step 1 — the slope of φ along *x*.** The azimuthal angle satisfies tan φ = *y*/*x*, with ρ<sub>cyl</sub>² = *x*² + *y*². Differentiate both sides with respect to *x*, holding *y* fixed. Since *d*(tan φ)/*d*φ = 1/cos²φ, the chain rule gives (1/cos²φ) ∂φ/∂*x* = −*y*/*x*². Multiply by cos²φ = *x*²/ρ<sub>cyl</sub>² (because cos φ = *x*/ρ<sub>cyl</sub>):

> ∂φ/∂*x* = −*y* cos²φ/*x*² = −*y*/ρ<sub>cyl</sub>²

**Step 2 — the slopes along *y* and *z*.** Differentiating tan φ = *y*/*x* with respect to *y*, holding *x* fixed, gives (1/cos²φ) ∂φ/∂*y* = 1/*x*, so ∂φ/∂*y* = cos²φ/*x* = *x*/ρ<sub>cyl</sub>². Moving along *z* does not change the angle around the *z*-axis, so ∂φ/∂*z* = 0.

**Step 3 — assemble the gradient.** Collect the three slopes into ∇φ and substitute *x* = ρ<sub>cyl</sub> cos φ and *y* = ρ<sub>cyl</sub> sin φ:

> ∇φ = (−*y*, *x*, 0)/ρ<sub>cyl</sub>² = (1/ρ<sub>cyl</sub>)(−sin φ, cos φ, 0) = **φ̂**/ρ<sub>cyl</sub>

**Step 4 — the vortex current.** With *S* = *mħ*φ − *E*<sub>*n*</sub>*t* (the time term is independent of position), ∇*S* = *mħ* ∇φ = *mħ* **φ̂**/ρ<sub>cyl</sub>, and **J** = \|Ψ\|² ∇*S*/*m*<sub>e</sub> gives the §1.4 vortex formula:

> **J** = \|Ψ\|² (*mħ* / (*m*<sub>e</sub> ρ<sub>cyl</sub>)) **φ̂** &nbsp;&nbsp; (SI)

**Check:** **φ̂** is a unit vector (sin²φ + cos²φ = 1) and is perpendicular to the outward direction (cos φ, sin φ, 0), since −sin φ cos φ + cos φ sin φ = 0. Numerically, at (*x*, *y*) = (1, 1) Steps 1–2 give ∇φ = (−½, ½, 0), of length 1/√2 = 1/ρ<sub>cyl</sub>; and stepping *x* from 1 to 1.001 changes φ from 45° = 0.785398 rad to 0.784898 rad, a slope of −0.500 = −*y*/ρ<sub>cyl</sub>². ✓

</details>

</details>

</details>

```demo
{
  "label": "Observe 2p, m = +1 azimuthal vortex current",
  "caption": "Phase e^(+iφ) gives a doughnut-shaped (toroidal) |ψ|² with no nodal planes, and drives a steady counterclockwise swirl (viewed from +z) that orbits faster near the z-axis (speed 1/ρ_cyl, angular rate 1/ρ_cyl² in a.u.).",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 75,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

### Tilted Vortices Along *x* and *y* {#rotated-vortices}

Now you know why \|2p, +1⟩ swirls around +*z*. Recall from [§1.2](tut:01#axis-eigenstates) that space with no field has no preferred axis. So superposing `m_l = +1, 0, −1` with the recipes of [Building the x and y eigenstates from m_l = −1, 0, +1](tut:01#box-xy-eigenstates) builds the **exact same steady vortex** around +*x* (in the *yz*-plane) or around +*y* (in the *xz*-plane):

```demo
{
  "label": "Build |2p, m_x = +1⟩ (vortex around +x)",
  "caption": "Superposing m_l = +1 (0.50, 0°), m_l = 0 (0.71, 0°), and m_l = −1 (0.50, 0°) builds the L_x = +1 eigenstate: a stationary yz-plane torus swirling counterclockwise viewed from +x (Rotate = −75°, Tilt = 15° looks nearly down +x; see Ch 2 §2.3 to watch it precess in a magnetic field).",
  "states": [
    {"n": 2, "l": 1, "m": 1, "amp": 0.5, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 0, "amp": 0.7071, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": -1, "amp": 0.5, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 15,
  "azimuth": -75,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

```demo
{
  "label": "Build |2p, m_y = +1⟩ (vortex around +y)",
  "caption": "Superposing m_l = +1 (0.50, 0°), m_l = 0 (0.71, 90°), and m_l = −1 (0.50, 180°) builds the L_y = +1 eigenstate: a stationary xz-plane torus swirling counterclockwise viewed from +y (Rotate = 165°, Tilt = 15° looks nearly down +y).",
  "states": [
    {"n": 2, "l": 1, "m": 1, "amp": 0.5, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 0, "amp": 0.7071, "phaseDeg": 90},
    {"n": 2, "l": 1, "m": -1, "amp": 0.5, "phaseDeg": 180}
  ],
  "B": 0,
  "tilt": 15,
  "azimuth": 165,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

A density can stay frozen while probability flows: in \|2s⟩ + *i*\|2p, 0⟩ the dots circle in closed vertical loops ([A frozen cloud that still flows](tut:01#box-frozen-flow)).

<details>
<summary>Level 1 · Picture: a frozen cloud that still flows {#box-frozen-flow}</summary>

Picture a pond whose surface level never changes while the water circulates steadily around closed loops: every patch receives exactly as much water as it loses. The superposition \|2s⟩ + *i*\|2p, 0⟩ behaves like that. Both parts have the same energy, so its density is frozen. But the 90° phase offset between them makes the phase differ from place to place, so probability circulates in closed loops in vertical planes through the *z*-axis, and the dots go round with it.

<details>
<summary>Level 2 · Key idea: a phase that varies in a degenerate superposition {#box-frozen-flow-key}</summary>

Remarkably, **a state can be stationary (constant \|Ψ\|²) even when *m* = 0** and still have moving dots. Take \|2s, 0⟩ + *i*\|2p, 0⟩. Its density never changes, because both parts have the same energy *E*₂, yet the dots flow. The factor *i* (a 90° phase offset) makes the phase vary from place to place: ψ ∝ (2 − *r*) + *iz*. So the phase gradient ∇*S* is not zero, and probability circulates in closed loops in planes that contain the *z*-axis, such as the *xz*-plane. A frozen density and a flowing probability are consistent: each small region receives as much probability as it loses, so the flow rearranges probability without changing the density anywhere:

</details>

</details>

```demo
{
  "label": "Stationary |ψ|² with steady circulation: |2s⟩ + i|2p,0⟩",
  "caption": "Degenerate n = 2 superposition with 90° phase shift: |ψ|² stays frozen while Bohmian electrons circulate in closed vertical loops!",
  "states": [
    {"n": 2, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 0, "amp": 1, "phaseDeg": 90}
  ],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

### Is the Flow Real? The Orbital Current and Its Magnet {#flow-is-real}

The current is real, not a Bohmian invention: multiplied by the electron's charge it is an electric current, and a circulating current is a tiny magnet. An orbital with quantum number *m* is a magnet of exactly −*m* **Bohr magnetons** (one Bohr magneton is 9.274 × 10⁻²⁴ J/T), the orbital moment Zeeman spectra measure ([Chapter 2](tut:02)). Real orbitals carry no current and make no average orbital magnet. Chemists meet field-driven currents of this kind in NMR: the ring currents of aromatic molecules ([Every ring of the swirling cloud is the same little magnet](tut:01#box-flow-magnet-picture)).

<details>
<summary>Level 1 · Picture: every ring of the swirling cloud is the same little magnet {#box-flow-magnet-picture}</summary>

The probability current **J** is not a Bohmian invention. It comes straight from the Schrödinger equation, and it has measurable consequences. Multiply it by the electron's charge −*e* and you get an ordinary **electric current density**, **J**<sub>elec</sub> = −*e***J**. A circulating current is a tiny magnet; an electromagnet is the everyday version, and [Chapter 2](tut:02) develops the idea. So an orbital whose probability swirls is a little magnet, and an orbital with no flow is not.

Slice the doughnut-shaped cloud of \|2p, +1⟩ into thin rings around the *z*-axis, like an onion cut into rings around a skewer. Each ring is a loop of circulating charge, so each ring is a tiny electromagnet. A loop's magnet grows with the current flowing around it and with the area it encloses. The small inner rings spin fast but enclose little area; the wide outer rings enclose a lot of area but turn slowly.

The two effects cancel exactly. On every ring, speed times radius is the same (it is the angular momentum around the *z*-axis per unit mass, and every dot on the canvas carries the same amount). So each bit of charge adds the same amount of magnet per unit charge, whichever ring it sits on, and the total is that amount times the electron's whole charge: one Bohr magneton for each unit of *m*, for any *n* and any shape of cloud. A real orbital such as 2p<sub>*x*</sub> has no flow, so its rings carry no current and, on average, it makes no orbital magnet.

Chemists meet these currents in NMR. A magnetic field sets even real orbitals circulating, and the magnets of those field-driven currents, such as the **ring currents** of aromatic molecules, are what chemical shifts record ([Magnetism Primer](tut:02#magnetism-primer)). All of this assumes no applied field; a field adds a current of its own ([Chapter 2](tut:02)).

One caution. The current gives the *average* magnet. A 2p<sub>*x*</sub> electron has no current and no average orbital magnet, yet an ideal measurement of its *L*<sub>*z*</sub> finds +*ħ* or −*ħ* (a magnet of ∓μ<sub>B</sub>), each half the time. How the Bohmian picture handles results like this is the subject of [What the Dots Can and Cannot Tell You](tut:01#bohm-measurement).

<details>
<summary>Level 2 · Key idea: the magnetic moment of a probability current {#box-flow-magnet-key}</summary>

Work this out for a single complex orbital with quantum number *m* and the answer is exact:

> μ<sub>*z*</sub> = −*m* μ<sub>B</sub>, &nbsp;&nbsp; μ<sub>B</sub> = *eħ*/(2*m*<sub>e</sub>) = 9.274 × 10⁻²⁴ J/T &nbsp;&nbsp; (SI)

Here μ<sub>*z*</sub> is the strength of the magnet along the *z*-axis (its **magnetic moment**), and μ<sub>B</sub>, the **Bohr magneton**, is the natural unit of atomic magnetism. The minus sign is there because the electron's charge is negative, so the magnet points opposite to the circulation. This is exactly the orbital moment that the Zeeman splitting of spectral lines measures ([Chapter 2](tut:02)). It does not depend on *n*, on *l*, or on the shape of the cloud. Nor is it a lucky coincidence of one orbital: for *every* state, the magnet made by the flowing charge equals the electron's average angular momentum times −*e*/(2*m*<sub>e</sub>). Real orbitals such as 1s, 2p<sub>*x*</sub> or 3d<sub>*xy*</sub> carry no current, and on average they make no orbital magnet.

A steady distribution of electric current **J**<sub>elec</sub>(**r**) has the magnetic moment of magnetostatics, which for a flat loop reduces to the familiar current × area:

> **J**<sub>elec</sub> = −*e* **J**, &nbsp;&nbsp; **μ** = ½ ∫ **r** × **J**<sub>elec</sub> *d*³*r* &nbsp;&nbsp; (SI)

For an eigenstate with quantum number *m*, §1.4 gives the vortex **J** = \|ψ\|² (*mħ*/(*m*<sub>e</sub>ρ<sub>cyl</sub>)) **φ̂**. The *z*-component of **r** × **φ̂** is ρ<sub>cyl</sub>, so the distance from the axis cancels and only the normalization integral ∫\|ψ\|² *d*³*r* = 1 is left:

> μ<sub>*z*</sub> = −(*e*/2)(*mħ*/*m*<sub>e</sub>) ∫ \|ψ\|² *d*³*r* = −*m* μ<sub>B</sub> &nbsp;&nbsp; (SI)

For any state at all, write the current with the momentum operator **p̂** = −*iħ*∇ as **J** = Re(ψ\* **p̂** ψ)/*m*<sub>e</sub>. Then **r** × **J** contains ψ\* (**r** × **p̂**)ψ = ψ\* **L̂** ψ, and integrating gives the average angular momentum ⟨**L**⟩:

> ∫ **r** × **J** *d*³*r* = ⟨**L**⟩/*m*<sub>e</sub>, &nbsp;&nbsp; so &nbsp;&nbsp; **μ** = −(*e*/2*m*<sub>e</sub>) ⟨**L**⟩ &nbsp;&nbsp; (SI)

The flow's magnet reproduces the quantum average of the orbital magnetic moment, every component, in every state. It says nothing about the spread of single measurement results around that average.

Full algebra: [The magnetic moment of the probability current, step by step](tut:01#box-flow-magnet).

<details>
<summary>Level 3 · Full derivation: the magnetic moment of the probability current, step by step {#box-flow-magnet}</summary>

**You need:** [T9 · Cross product & angular momentum](tut:08#T9) (cross-product components, **L** = **r** × **p**, and the loop moment μ = *I*𝒜), [T5 · Spherical & cylindrical coordinates](tut:08#T5) (*x* = ρ<sub>cyl</sub> cos φ, *y* = ρ<sub>cyl</sub> sin φ), [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (averages ⟨ψ\|*Ô*ψ⟩, and the fact that a Hermitian operator such as **L̂** has a real average), [T1 · Complex numbers & Euler's formula](tut:08#T1) (Re(−*iz*) = Im *z*), and the vortex current of §1.4.

**Step 1 — the moment of one ring.** Take a thin ring of radius ρ<sub>cyl</sub> around the *z*-axis with a small cross-section *dA*, carrying current density *J*<sub>elec,φ</sub> around the axis. The current through the cross-section is *dI* = *J*<sub>elec,φ</sub> *dA*, and the ring encloses area πρ<sub>cyl</sub>², so its moment along *z* is *d*μ<sub>*z*</sub> = πρ<sub>cyl</sub>² *J*<sub>elec,φ</sub> *dA*. The ring's volume is *dV* = 2πρ<sub>cyl</sub> *dA*, so

> *d*μ<sub>*z*</sub> = ½ ρ<sub>cyl</sub> *J*<sub>elec,φ</sub> *dV* &nbsp;&nbsp; (SI)

**Step 2 — the same from the cross product.** With **φ̂** = (−sin φ, cos φ, 0), the *z*-component of **r** × **φ̂** is *x* cos φ − *y*(−sin φ) = ρ<sub>cyl</sub>(cos²φ + sin²φ) = ρ<sub>cyl</sub>. So for a current that circles the axis, ½(**r** × **J**<sub>elec</sub>)<sub>*z*</sub> *dV* is exactly Step 1. Adding up rings gives the general magnetostatic formula **μ** = ½ ∫ **r** × **J**<sub>elec</sub> *d*³*r*, which holds for any steady current distribution.

**Step 3 — an eigenstate.** For ψ ∝ *e*<sup>*im*φ</sup>, §1.4 gives **J** = \|ψ\|² (*mħ*/(*m*<sub>e</sub>ρ<sub>cyl</sub>)) **φ̂**, so ρ<sub>cyl</sub> *J*<sub>elec,φ</sub> = −*e mħ* \|ψ\|²/*m*<sub>e</sub>, and

> μ<sub>*z*</sub> = ½ ∫ (−*e mħ*/*m*<sub>e</sub>) \|ψ\|² *d*³*r* = −*m* (*eħ*/2*m*<sub>e</sub>) = −*m* μ<sub>B</sub> &nbsp;&nbsp; (SI)

The *x*- and *y*-components vanish: **r** × **φ̂** = (−*z* cos φ, −*z* sin φ, ρ<sub>cyl</sub>), and \|ψ\|² does not depend on φ, so cos φ and sin φ average to zero around each ring.

**Step 4 — any state: the current through the momentum operator.** With **p̂** = −*iħ*∇, ψ\* **p̂**ψ = −*iħ* ψ\*∇ψ, and Re(−*iħ z*) = *ħ* Im *z*, so **J** = (*ħ*/*m*<sub>e</sub>) Im(ψ\*∇ψ) = Re(ψ\* **p̂**ψ)/*m*<sub>e</sub>. Because **r** is real, it can be moved inside Re, and **r** × (ψ\* **p̂**ψ) = ψ\* (**r** × **p̂**ψ) = ψ\* **L̂**ψ:

> **r** × **J** = Re(ψ\* **L̂** ψ)/*m*<sub>e</sub> &nbsp;&nbsp; (SI)

**Step 5 — integrate.** ∫ ψ\* **L̂**ψ *d*³*r* = ⟨ψ\|**L̂**ψ⟩ = ⟨**L**⟩. Each component of **L̂** is Hermitian, so this average is already real and Re changes nothing: ∫ **r** × **J** *d*³*r* = ⟨**L**⟩/*m*<sub>e</sub>. Multiplying by −*e*/2 gives **μ** = −(*e*/2*m*<sub>e</sub>)⟨**L**⟩. Step 3 is the special case ⟨*L*<sub>*z*</sub>⟩ = *mħ*.

**Check:** for the superposition (\|2p, +1⟩ + \|2p, 0⟩)/√2 (Condon–Shortley phases), ⟨**L**⟩ = (*ħ*/√2, 0, *ħ*/2); the *z*-part is just ½(+*ħ*) + ½(0). A direct grid integration of **r** × **J** in atomic units gives (0.707, 0.000, 0.500), matching 1/√2 = 0.7071 and ½. For 2p<sub>*x*</sub>, **J** = 0 everywhere, so **μ** = 0, and indeed ⟨*L*<sub>*z*</sub>⟩ = ½(+*ħ*) + ½(−*ħ*) = 0. ✓

</details>

</details>

</details>

---

## 1.5 The Bohmian Interpretation (Pilot-Wave Mechanics) — Optional on a First Read {#bohmian-guidance}

**The dots are not orbits.** They are possible positions of hydrogen's one electron, not a Bohr-model path; when a caption says the dots "swirl", read it as "probability is flowing this way" ([The standard view and the Bohmian add-on](tut:01#box-bohm-views)).

Standard quantum mechanics predicts where you will *find* the electron and never says where it "was" in between. **Bohmian mechanics** is an *interpretation* that adds an actual electron position, steered by the wave with no randomness ([Bohm 1952](https://doi.org/10.1103/PhysRev.85.166)). Each dot moves with the local flow of probability from §1.4, so dots that start spread like \|Ψ\|² stay spread like \|Ψ\|²: this is **equivariance** ([Dots that ride the flow stay spread like \|Ψ\|²](tut:01#box-guidance-picture)).

<details>
<summary>Level 1 · Picture: the standard view and the Bohmian add-on {#box-bohm-views}</summary>

> **What the dots are NOT:** They are not the electron's orbit around the nucleus. That is the Bohr model, which fails for every atom with more than one electron. It even gets hydrogen's angular momentum wrong: it gives the ground state one unit, *ħ*, where 1s has zero. A real hydrogen atom has **one** electron; the hundreds of dots are an ensemble of *possible* positions. Whenever a caption says the dots "swirl" or "spiral", read it as "probability is flowing this way".

**Start with the standard view (the one used in every chemistry course):** if you measure the electron's position, you find it at one definite spot. Repeat the experiment on many identically prepared atoms and the spots pile up into the pattern \|Ψ\|² (the Born rule). Standard quantum mechanics makes no claim about where the electron "was" between measurements, and it never needs to: every energy, spectrum, and bond property follows from Ψ alone.

**De Broglie–Bohm (Bohmian) mechanics** is an *interpretation* that adds an actual 3D electron position **X**(*t*). Ψ(**r**, *t*) guides it by a fixed rule, with no randomness, chosen so that every statistical prediction of quantum mechanics for position measurements is preserved ([de Broglie 1927](https://doi.org/10.1051/jphysrad:0192700805022500); [Bohm 1952](https://doi.org/10.1103/PhysRev.85.166)). Nothing in chemistry calculations depends on the individual trajectories, and no experiment can show that an electron followed one particular path; here they serve as a visual aid. Their velocity field is a different matter. It is the probability flow of §1.4, which is real and measurable on average: it makes the orbital magnet of [Is the Flow Real?](tut:01#flow-is-real), and it can be mapped point by point ([What the Dots Can and Cannot Tell You](tut:01#bohm-measurement)).

</details>

<details>
<summary>Level 1 · Picture: dots that ride the flow stay spread like \|Ψ\|² {#box-guidance-picture}</summary>

Sprinkle fine dust on a river so that the dust is crowded exactly where the water is dense, then let every grain drift with the current right where it sits. Wherever the water piles up, the dust that rode in with it piles up by exactly the same amount, and wherever the water thins out, the dust thins out with it. Because each grain moves with the very water around it, the dust keeps tracking the water's density for as long as you watch.

The Bohmian dots work the same way. Probability plays the water, the probability current sets the local drift, and each dot moves with the probability around it. If the dots start out spread like \|Ψ\|², they stay spread like \|Ψ\|² at every later moment. That is why the swarm of dots on screen always matches the density glow even though every dot follows its own definite path, and why Bohmian mechanics predicts exactly the same position statistics as standard quantum mechanics. The flow has a single velocity at each point and moment. So two dots can never be at the same place at the same time, and their paths never merge. (At nodes, where Ψ = 0, the velocity is undefined, but the dots practically never reach them.)

<details>
<summary>Level 2 · Key idea: the guidance law and why the dots stay \|Ψ\|²-distributed {#box-guidance-key}</summary>

**The Bohmian rule:** each dot moves with the local flow velocity of probability, **v** = **J**/\|Ψ\|². Why this choice? The continuity equation ∂ρ<sub>prob</sub>/∂*t* + ∇ · **J** = 0 of §1.4 has the same form as the equation ∂ρ<sub>prob</sub>/∂*t* + ∇ · (ρ<sub>prob</sub> **v**) = 0 for a classical fluid whose density moves with velocity **v**. So reading **J** as ρ<sub>prob</sub> **v** is the natural way to give each point of the probability fluid a velocity. This is the **Bohmian guidance equation** (or guidance law), here written in three equivalent forms:

> *d***X**/*dt* = **v**(**X**, *t*) = **J** / \|Ψ\|² = (*ħ*/*m*<sub>e</sub>) Im(∇Ψ / Ψ) = ∇*S* / *m*<sub>e</sub> &nbsp;&nbsp; (SI)

The middle form moves the positive real density \|Ψ\|² = Ψ\*Ψ inside the Im and cancels the common factor Ψ\*, and the last uses Ψ = \|Ψ\| *e*<sup>*iS*/*ħ*</sup> ([the guidance law and equivariance, step by step](tut:01#box-guidance) works through both). *(Continuity alone does not fix **v** uniquely. Adding to **J** any flow with zero net outflow everywhere would still satisfy it. That is why the rule is a postulate, an assumption rather than a result. It is also why no experiment can single out the paths: see [different paths, same glow](tut:01#box-bohm-paths-picture).)*

**Meaning:** a dot at position **X** moves along the phase gradient, at the speed probability is flowing at that point; wherever Ψ is real (no phase gradient), the dots stand still. Because dots and probability move together, dots that start out spread like \|Ψ\|² stay spread like \|Ψ\|² forever. This property is called **equivariance** ([Dots that ride the flow stay spread like \|Ψ\|²](tut:01#box-guidance-picture); [Dürr et al. 1992](https://doi.org/10.1007/BF01049004)), and it is why Bohmian mechanics reproduces the Born rule at every moment. *(A magnetic field adds one term to this rule. In atomic units, where ħ = m<sub>e</sub> = e = 1, **v** gains +**A**, where **A** is the field's vector potential (+e**A**/m<sub>e</sub> in SI); Chapter 2 introduces **A** and derives the term.)*

The guidance law gives each dot the local flow velocity of probability, current divided by density. Since Ψ\*Ψ = \|Ψ\|² is a positive real number, dividing Im(Ψ\* ∇Ψ) by it simply cancels Ψ\* inside the Im, and the polar form Ψ = \|Ψ\| *e*<sup>*iS*/*ħ*</sup> turns the result into the phase gradient:

> **v** = **J** / \|Ψ\|² = (*ħ*/*m*<sub>e</sub>) Im(∇Ψ/Ψ) = ∇*S*/*m*<sub>e</sub> &nbsp;&nbsp; (SI)

Now follow a large swarm of dots that all move with **v**, and let *P*(**r**, *t*) be their density (the fraction of dots per unit volume). Dots are never created or destroyed, so the tiny-box balance of [Box balance and the continuity equation](tut:01#box-continuity-key) gives *P* its own continuity equation with current *P* **v**. The probability density obeys the same equation with the same **v**, because ρ<sub>prob</sub>**v** = **J**:

> ∂*P*/∂*t* + ∇ · (*P* **v**) = 0, &nbsp;&nbsp; ∂ρ<sub>prob</sub>/∂*t* + ∇ · (ρ<sub>prob</sub> **v**) = 0 &nbsp;&nbsp; (SI)

Combining the two shows that the ratio *f* = *P*/ρ<sub>prob</sub> never changes as you ride along with a dot (∂*f*/∂*t* + **v** · ∇*f* is the rate of change of *f* seen by a dot moving with velocity **v**, the **material derivative** of [T2](tut:08#T2): the change at a fixed point plus the change from moving to a new point):

> ∂*f*/∂*t* + **v** · ∇*f* = 0 &nbsp;&nbsp; (SI)

So if the dots are sampled from \|Ψ(**r**, 0)\|², every dot starts with *f* = 1 and keeps *f* = 1: *P* = \|Ψ\|² at all later times. Full algebra: [The guidance law and equivariance, step by step](tut:01#box-guidance).

<details>
<summary>Level 3 · Full derivation: the guidance law and equivariance, step by step {#box-guidance}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (dividing a complex number by a positive real number divides its real and imaginary parts separately), [T2 · Partial derivatives & ∇](tut:08#T2) (the divergence product rule ∇ · (*f* **A**) = ∇*f* · **A** + *f* ∇ · **A**), the rate of change seen by a moving point, *df*/*dt* = ∂*f*/∂*t* + ∇*f* · *d***r**/*dt*, from [The chain rule along a moving point](tut:08#box-t2-material), the continuity equation and **J** = \|Ψ\|² ∇*S*/*m*<sub>e</sub> from [J and the flow velocity ∇S/m_e from the TDSE](tut:01#box-j-from-tdse), the tiny-box balance of [Box balance and the continuity equation](tut:01#box-continuity-key), and the fact that each dot has exactly one path wherever **v** is smooth, i.e. away from the nodes of Ψ, from [Why the paths of a smooth flow never cross](tut:08#box-t3-unique).

**Step 1 — the three forms of the velocity.** Wherever Ψ ≠ 0, ρ<sub>prob</sub> = Ψ\*Ψ is real and positive, so it can be moved inside the Im: **J**/ρ<sub>prob</sub> = (*ħ*/*m*<sub>e</sub>) Im(Ψ\* ∇Ψ / Ψ\*Ψ) = (*ħ*/*m*<sub>e</sub>) Im(∇Ψ/Ψ), after cancelling Ψ\*. Using **J** = \|Ψ\|² ∇*S*/*m*<sub>e</sub> instead gives **v** = ∇*S*/*m*<sub>e</sub>.

**Step 2 — a continuity equation for the dots.** Let a large number of dots move with *d***X**/*dt* = **v**(**X**, *t*), and let *P*(**r**, *t*) be the fraction of them per unit volume. In a short time *dt*, the dots that cross a small face of area *dA* perpendicular to *x* are those within a slab of thickness *v*<sub>*x*</sub> *dt* behind it, a fraction *P v*<sub>*x*</sub> *dA dt*. So the dots' current is *P* **v**. Dots are never created or destroyed, so the tiny-box balance (rate of change inside = minus net outflow) gives

> ∂*P*/∂*t* + ∇ · (*P* **v**) = 0 &nbsp;&nbsp; (SI)

**Step 3 — the same equation for \|Ψ\|².** By the definition of **v**, ρ<sub>prob</sub> **v** = **J**, so the continuity equation ∂ρ<sub>prob</sub>/∂*t* + ∇ · **J** = 0 reads ∂ρ<sub>prob</sub>/∂*t* + ∇ · (ρ<sub>prob</sub> **v**) = 0.

**Step 4 — the ratio is carried along.** Wherever ρ<sub>prob</sub> > 0, define *f* = *P*/ρ<sub>prob</sub>, so *P* = *f* ρ<sub>prob</sub>. The product rule in time and the divergence product rule (with **A** = ρ<sub>prob</sub>**v**) give

> ∂(*f* ρ<sub>prob</sub>)/∂*t* = ρ<sub>prob</sub> ∂*f*/∂*t* + *f* ∂ρ<sub>prob</sub>/∂*t*, &nbsp;&nbsp; ∇ · (*f* ρ<sub>prob</sub> **v**) = ρ<sub>prob</sub> **v** · ∇*f* + *f* ∇ · (ρ<sub>prob</sub> **v**)

Adding them, Step 2 becomes

> ρ<sub>prob</sub> (∂*f*/∂*t* + **v** · ∇*f*) + *f* [∂ρ<sub>prob</sub>/∂*t* + ∇ · (ρ<sub>prob</sub> **v**)] = 0 &nbsp;&nbsp; (SI)

The square bracket is zero by Step 3. Dividing what is left by ρ<sub>prob</sub> > 0:

> ∂*f*/∂*t* + **v** · ∇*f* = 0 &nbsp;&nbsp; (SI)

**Step 5 — ride with a dot.** Along one trajectory **X**(*t*), the chain rule along a moving point gives

> *d*/*dt* *f*(**X**(*t*), *t*) = ∂*f*/∂*t* + (*d***X**/*dt*) · ∇*f* = ∂*f*/∂*t* + **v** · ∇*f* = 0

so every dot keeps the value of *f* it started with. Each dot has one well-defined path because **v** is smooth wherever Ψ ≠ 0, and almost no path ever reaches a node, where that guarantee fails. If the initial positions are drawn from \|Ψ(**r**, 0)\|², then *f* = 1 everywhere at *t* = 0, hence *f* = 1 at every later time (every point with ρ<sub>prob</sub> > 0 at time *t* lies on the path of some dot that started where ρ<sub>prob</sub> > 0): *P*(**r**, *t*) = \|Ψ(**r**, *t*)\|². This is **equivariance**.

**Check:** in 1s, **v** = 0 and ρ<sub>prob</sub> does not change in time, so Step 2 gives ∂*P*/∂*t* = 0: the dots stand still and stay distributed as \|Ψ₁ₛ\|², as on the canvas. And *P* = ρ<sub>prob</sub> itself solves Step 2 (that is exactly Step 3). ✓

</details>

</details>

</details>

### Why Doesn't the 1s Electron Fall Into the Proton? {#no-collapse}
Classically, a bound electron should radiate its energy and spiral into the proton; standard quantum mechanics prevents this twice over. First, 1s is the lowest-energy state, and the **Heisenberg uncertainty principle** ([Heisenberg 1927](https://doi.org/10.1007/BF01397280)) makes squeezing the electron into a small region cost kinetic energy; that cost balances the proton's pull at about 1 *a*₀ ([Squeezing costs energy](tut:01#box-squeeze-picture)). Second, the density of a stationary state does not oscillate, so it emits no light. In the Bohmian picture the 1s dots stand still, yet the electron has +13.61 eV of kinetic energy on average, stored in the curvature of the wave ([The quantum potential holds the 1s dots still](tut:01#box-quantum-potential)).

<details>
<summary>Level 1 · Picture: squeezing costs energy {#box-squeeze-picture}</summary>

Everything in this picture is standard quantum mechanics; [The quantum potential holds the 1s dots still](tut:01#box-quantum-potential) and the "motionless 1s electron" callout in it switch to the Bohmian view.

Squeeze a wave into a small region and it must bend tightly, which costs kinetic energy (§1.1): the tighter the squeeze, the steeper the cost. Far from the proton, moving closer lowers the potential energy faster than the squeeze raises the kinetic energy; close in, the squeeze cost grows faster and wins. The two balance at about one Bohr radius, which is why the atom has the size it has and why the electron does not fall in. A stationary state's cloud also never oscillates, and only an oscillating charge radiates, so the atom does not lose its energy as light either.

<details>
<summary>Level 2 · Key idea: the uncertainty-principle estimate of the atom's size {#box-uncertainty-key}</summary>

Classically, a bound electron faces two collapses: −1/*r* pulls it toward *r* → 0, and an accelerating charge should radiate its energy away. Standard quantum mechanics prevents both. First, **1s** is the lowest-energy eigenstate, so there is nothing lower to fall into. The **Heisenberg uncertainty principle** says Δ*x* Δ*p*<sub>*x*</sub> ≥ *ħ*/2 (SI; [Heisenberg 1927](https://doi.org/10.1007/BF01397280); [Kennard 1927](https://doi.org/10.1007/BF01391200)), where Δ*x* and Δ*p*<sub>*x*</sub> are the spreads (standard deviations) of position and momentum along *x*; the same holds for *y* and *z*. It charges a steep kinetic-energy penalty if the electron is squeezed into a small radius *r*. An order-of-magnitude estimate: confining the electron to a region of size ~*r* forces a momentum spread Δ*p* ~ *ħ*/*r*, hence a kinetic energy *K* ~ (Δ*p*)²/(2*m*<sub>e</sub>) ~ 1/(2*r*²) in atomic units. Adding the Coulomb energy *V* = −1/*r* gives *K* + *V* ≈ 1/(2*r*²) − 1/*r*, which we can tabulate for a few sizes (atomic units, hartrees):

| *r* (*a*₀) | *K* ≈ 1/(2*r*²) | *V* = −1/*r* | *K* + *V* |
| :--- | :--- | :--- | :--- |
| 0.5 | 2 | −2 | 0 |
| 1 | 0.5 | −1 | −0.5 |
| 2 | 0.125 | −0.5 | −0.375 |

The total is lowest at *r* = 1 *a*₀, where *K* + *V* = −½ Ha (setting the slope to zero gives exactly this minimum, and the value happens to match the exact ground-state energy). So the penalty balances the −1/*r* pull right around *r* ~ 1 *a*₀. Second, \|Ψ\|² of a stationary state does not oscillate in time, so it emits no radiation.

</details>

</details>

<details>
<summary>Level 1 · Picture: the quantum potential holds the 1s dots still {#box-quantum-potential}</summary>

Why don't the motionless 1s dots fall straight into the proton? In Bohmian mechanics, the wave's own **shape**—specifically how tightly its amplitude curves in space—acts like an extra potential energy called the **quantum potential**. Unlike electric attraction, it does not come from any charge; it is the quantum wave pushing back against being squeezed too tightly.

In the 1s ground state, that outward push from the wave's shape exactly cancels the proton's inward electric pull at every single point in space, turning the effective landscape completely flat. With zero net force anywhere, every 1s dot stays peacefully in place, even though the electron still carries +13.61 eV of genuine quantum kinetic energy stored in the wave's curvature.

<details>
<summary>Level 2 · Key idea: the quantum potential in 1s and m ≠ 0 states</summary>

> **Resolving the "Motionless 1s Electron" Paradox:**
>
> Seeing the 1s dots sit completely still on the canvas does **not** mean a real hydrogen 1s electron has zero kinetic energy. Bohmian mechanics is a *pilot-wave interpretation* built to match the position statistics \|Ψ\|² of standard quantum mechanics; it is not a classical orbit model. In 1s the phase *S* is the same everywhere, so the dot velocity **v** = ∇*S*/*m*<sub>e</sub> is zero. Yet the electron has an average kinetic energy of **+13.61 eV**. (The **virial theorem** says that for any stationary state bound by a Coulomb force the average kinetic energy is minus the total energy: ⟨*K*⟩ = −*E*₁ = +½ Ha.) That energy lives in the **curvature of the wave's amplitude** \|Ψ\|, not in its phase. A momentum measurement reveals it as a broad spread of momenta Δ*p*. In Bohmian mechanics it appears as the **quantum potential *Q*<sub>quant</sub>**, an extra energy term set by how sharply \|Ψ\| bends ([The quantum potential holds the 1s dots still](tut:01#box-quantum-potential)). Because the 1s dots do not move, none of the kinetic energy is dot motion ½*m*<sub>e</sub>*v*², and the average ⟨*Q*<sub>quant</sub>⟩ = +13.61 eV equals the full ⟨*K*⟩.

Writing Ψ = \|Ψ\| *e*<sup>*iS*</sup> in atomic units (*ħ* = *m*<sub>e</sub> = 1) and keeping the real part of the TDSE yields an energy balance that holds at every point:

> ∂*S*/∂*t* + ½(∇*S*)² + *V* + *Q*<sub>quant</sub> = 0, &nbsp;&nbsp; *Q*<sub>quant</sub> = −½ (∇²\|Ψ\| / \|Ψ\|) &nbsp;&nbsp; (a.u.)

Without *Q*<sub>quant</sub> this is classical mechanics' **Hamilton–Jacobi equation**, energy conservation written for a whole family of trajectories: ∇*S* is the local momentum (so ½(∇*S*)² is the kinetic energy of the flow), *V* the potential energy, and −∂*S*/∂*t* the total energy. Quantum mechanics adds one extra term, the **quantum potential** *Q*<sub>quant</sub>, which depends only on how sharply the amplitude \|Ψ\| curves ([Madelung 1927](https://doi.org/10.1007/BF01400372); [Bohm 1952](https://doi.org/10.1103/PhysRev.85.166)).

For the nodeless **1s** ground state (\|Ψ₁ₛ\| ∝ *e*<sup>−*r*</sup>, *S* = −*E*₁*t*, so ∇*S* = 0), the radial Laplacian yields *Q*<sub>quant</sub>(*r*) = −½ + 1/*r*, cancelling the Coulomb attraction *V*(*r*) = −1/*r* identically everywhere:

> *V*(*r*) + *Q*<sub>quant</sub>(*r*) = −½ = *E*₁ &nbsp;&nbsp; (a.u.)

In a swirling *m* ≠ 0 eigenstate (*S* = *m*φ − *E*<sub>*n*</sub>*t*), the azimuthal flow carries kinetic energy ½*v*<sub>φ</sub>² = *m*²/(2ρ<sub>cyl</sub>²), so the energy balance becomes:

> *V* + *Q*<sub>quant</sub> + *m*² / (2ρ<sub>cyl</sub>²) = *E*<sub>*n*</sub> &nbsp;&nbsp; (a.u.)

Full algebra: [Hamilton–Jacobi equation and Q_quant for 1s and m ≠ 0](tut:01#box-q-quant).

<details>
<summary>Level 3 · Full derivation: Hamilton–Jacobi equation and Q<sub>quant</sub> for 1s and m ≠ 0 {#box-q-quant}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1), [T2 · Partial derivatives & ∇](tut:08#T2) (divergence product rule and chain rule), and [T5 · Spherical & cylindrical coordinates](tut:08#T5) (radial Laplacian ∇²*f* = (1/*r*)*d*²(*rf*)/*dr*², derived in [The radial equation and why R ∝ r<sup>l</sup> near the nucleus](tut:01#box-radial-eq)).

**Step 1 — Hamilton–Jacobi equation from the TDSE.** Substitute Ψ = \|Ψ\| *e*<sup>*iS*/*ħ*</sup> directly into *iħ* ∂Ψ/∂*t* = [−(*ħ*²/2*m*<sub>e</sub>)∇² + *V*]Ψ. Using the product rule, the chain rule ∇*e*<sup>*iS*/*ħ*</sup> = (*i*/*ħ*) *e*<sup>*iS*/*ħ*</sup> ∇*S*, and the divergence product rule of §1.4 twice:
- *iħ* ∂Ψ/∂*t* = (*iħ* ∂\|Ψ\|/∂*t* − \|Ψ\| ∂*S*/∂*t*) *e*<sup>*iS*/*ħ*</sup>
- ∇²(\|Ψ\| *e*<sup>*iS*/*ħ*</sup>) = [∇²\|Ψ\| − (\|Ψ\|/*ħ*²)(∇*S*)² + (*i*/*ħ*)(2 ∇\|Ψ\| · ∇*S* + \|Ψ\| ∇²*S*)] *e*<sup>*iS*/*ħ*</sup>

Divide out *e*<sup>*iS*/*ħ*</sup> and keep only the **real parts** of both sides (\|Ψ\|, *S* and *V* are real):

> −\|Ψ\| ∂*S*/∂*t* = −(*ħ*²/2*m*<sub>e</sub>) ∇²\|Ψ\| + \|Ψ\| (∇*S*)²/(2*m*<sub>e</sub>) + *V* \|Ψ\| &nbsp;&nbsp; (SI)

Divide by −\|Ψ\| and collect everything on one side:

> ∂*S*/∂*t* + (∇*S*)²/(2*m*<sub>e</sub>) + *V* − (*ħ*²/2*m*<sub>e</sub>)(∇²\|Ψ\|/\|Ψ\|) = 0 &nbsp;&nbsp; (SI)

which is the classical Hamilton–Jacobi equation *plus one extra quantum term*, *Q*<sub>quant</sub> = −(*ħ*²/2*m*<sub>e</sub>)(∇²\|Ψ\|/\|Ψ\|). (Keeping the **imaginary parts** instead reproduces §1.4's continuity equation.)

**Step 2 — evaluate *Q*<sub>quant</sub> for 1s.** In atomic units (*ħ* = *m*<sub>e</sub> = 1), Ψ₁ₛ(**r**, *t*) = π<sup>−1/2</sup> *e*<sup>−*r*</sup> *e*<sup>−*iE*₁*t*</sup> is positive everywhere, so \|Ψ₁ₛ\| = π<sup>−1/2</sup> *e*<sup>−*r*</sup>, *S* = −*E*₁ *t*, ∇*S* = 0 (**v** = 0), and ∂*S*/∂*t* = −*E*₁ = +½. Using ∇²ψ = (1/*r*) *d*²(*r* ψ)/*dr*²:
- First derivative (product rule): *d*(*r e*<sup>−*r*</sup>)/*dr* = (1 − *r*)*e*<sup>−*r*</sup>
- Second derivative: *d*²(*r e*<sup>−*r*</sup>)/*dr*² = −*e*<sup>−*r*</sup> − (1 − *r*)*e*<sup>−*r*</sup> = (*r* − 2)*e*<sup>−*r*</sup>
- Divide by *r* ψ₁ₛ (π<sup>−1/2</sup> cancels): ∇²\|Ψ₁ₛ\| / \|Ψ₁ₛ\| = (*r* − 2)/*r* = 1 − 2/*r*

Therefore, in atomic units:

> *Q*<sub>quant</sub>(*r*) = −½ (1 − 2/*r*) = −½ + 1/*r* &nbsp;&nbsp; (a.u.)

Adding the proton's Coulomb attraction *V*(*r*) = −1/*r* gives:

> *V*(*r*) + *Q*<sub>quant</sub>(*r*) = −1/*r* + (−½ + 1/*r*) = −½ = *E*₁ *(constant everywhere!)* &nbsp;&nbsp; (a.u.)

The same balance *V* + *Q*<sub>quant</sub> = *E*<sub>*n*</sub> holds away from nodes for every *real* stationary orbital (where ∇*S* = 0); 1s is unique in having no nodes at all, so it holds smoothly for all *r* > 0.

**Step 3 — complex *m* ≠ 0 eigenstates.** For states like \|2p, +1⟩, the phase is *S* = *m*φ − *E*<sub>*n*</sub>*t* (a.u.), so ∂*S*/∂*t* = −*E*<sub>*n*</sub> and ∇*S* = *m* ∇φ = (*m*/ρ<sub>cyl</sub>) **φ̂** (§1.4), giving (∇*S*)² = *m*²/ρ<sub>cyl</sub>². Putting both into the Hamilton–Jacobi equation gives:

> *V* + *Q*<sub>quant</sub> + *m*²/(2ρ<sub>cyl</sub>²) = *E*<sub>*n*</sub> &nbsp;&nbsp; (a.u.)

where *m*²/(2ρ<sub>cyl</sub>²) = ½*v*<sub>φ</sub>² is the azimuthal flow's kinetic energy (with *m*<sub>e</sub> = 1 in a.u.; ½*m*<sub>e</sub>*v*<sub>φ</sub>² in SI).

**Check:** For 1s, ∂*S*/∂*t* + (∇*S*)²/2 + *V* + *Q*<sub>quant</sub> = +½ + 0 − ½ = 0 identically (zero net force everywhere), and setting *m* = 0 in Step 3 recovers Step 2. ✓

</details>

</details>

</details>

### Key Features You See on Screen
In an *m* ≠ 0 state, dots near the *z*-axis (orange) circle faster than those far out (blue), the swarm keeps matching the glow, and no two dots ever meet at the same place and time ([What to look for on screen](tut:01#box-screen-features)).

<details>
<summary>Level 1 · Picture: what to look for on screen {#box-screen-features}</summary>

In an *m* ≠ 0 state every dot carries the same angular momentum about the *z*-axis, so dots close to the axis must circle much faster than dots far out. The dots are colored by their distance from the axis, orange near it and blue far out, so the inner orange dots race around while the outer blue ones drift.

- **Equivariance:** A real hydrogen atom has **one** electron. The sampled dots show an ensemble of independent possible initial positions drawn from \|Ψ(**r**, 0)\|². Because the dots and the probability density both move with the same velocity field **v**, the distribution the dots are drawn from matches \|Ψ(**r**, *t*)\|² exactly at every later time *t* ([The guidance law and why the dots stay \|Ψ\|²-distributed](tut:01#box-guidance-key)); with a finite number of dots, expect minor statistical scatter.
- **Non-crossing trajectories:** in steady flows (stationary states and degenerate superpositions, where **v**(**r**) does not depend on time) dot paths never cross. In beating superpositions (such as 1s + 2p, +1 below) the flow changes in time, so one path can pass through a place another path visited earlier, and 2D screen views can look crossed. Even then, two dots can never be at the same 3D point at the same instant, because **v**(**r**, *t*) has a single well-defined value that changes smoothly everywhere Ψ ≠ 0 (paths never meet in space *and* time together; see [Why the paths of a smooth flow never cross](tut:08#box-t3-unique)). The guarantee fails only at the nodes of Ψ, where **v** is undefined, and almost no dot ever reaches a node.

<details>
<summary>Level 2 · Key idea: how fast the dots circle in m ≠ 0 states {#box-angular-speed-key}</summary>

- **Angular speed in *m* ≠ 0 states:** in atomic units (*ħ* = *m*<sub>e</sub> = 1) the dots move around the *z*-axis at speed *v*<sub>φ</sub> = *m*/ρ<sub>cyl</sub>, so their angular speed is ω = *v*<sub>φ</sub>/ρ<sub>cyl</sub> = *m*/ρ<sub>cyl</sub>² (in SI: ω = *mħ*/(*m*<sub>e</sub> ρ<sub>cyl</sub>²)). Every dot then has the same angular momentum *L*<sub>*z*</sub> = ρ<sub>cyl</sub> *v*<sub>φ</sub> = *m*. Dots are coloured by their distance ρ<sub>cyl</sub> from the *z*-axis, orange near it and blue far out, so the inner orange dots circulate much faster than the outer blue ones.

</details>

</details>

Combining different energies *and* nonzero *m*—such as **1s + 2p, +1**—produces full 3D corkscrew trajectories:

```demo
{
  "label": "Watch 3D helical trajectories (1s + 2p,+1)",
  "caption": "Radial/polar beating from E₂ − E₁ = 10.20 eV combines with azimuthal m = +1 phase twist to drive 3D spirals.",
  "states": [
    {"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 45,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

### What the Dots Can and Cannot Tell You {#bohm-measurement}

Bohmian mechanics treats only positions as real. Every measurement ends up as a position record, such as a pointer or a detector click, so getting every position statistic right gets every measured statistic right. The average flow can be measured (its magnets); a single electron's path cannot, and a measured momentum is produced by the measurement rather than read off the dot ([What can be measured, and what cannot](tut:01#box-bohm-measurable); [Where the Bohmian picture gets strange](tut:01#box-bohm-strange)).

<details>
<summary>Level 1 · Picture: what can be measured, and what cannot {#box-bohm-measurable}</summary>

The flow of §1.4 and its magnet are standard quantum mechanics. But some measurements seem to clash with dots that stand still or circle steadily. How does a picture with one point-like electron per atom deal with them? Bohmian mechanics answers with one rule: **only positions are real.** The electron has a position at every moment and nothing else of its own. There is no hidden momentum, angular momentum or spin value waiting to be read off. Every measurement result ends up recorded as the position of *something*: a pointer, a spot on a detector, the electrons that make a photodiode click. Even a colour filter placed in front of a detector turns "which frequency?" into "did the detector click?". Because Bohmian mechanics gets every position statistic right (equivariance), it gets every measured statistic right too.

- **Measurable: the average flow.** It shows up in two ways. Its charge current makes magnetic fields, which Zeeman spectra and NMR record ([Is the Flow Real?](tut:01#flow-is-real)). And a **weak measurement** can map the flow velocity point by point. You couple the measuring device so gently that each particle is barely disturbed, read its velocity faintly, then record its position sharply. Repeating this on many identically prepared systems gives the average velocity of the particles found at each point, and in nonrelativistic quantum mechanics that average is exactly the Bohmian velocity **J**/\|Ψ\|² there. The best-known experiment used single photons passing two slits ([Kocsis et al. 2011](https://doi.org/10.1126/science.1202218)). It measured the photons' average sideways momentum at each point and reconstructed average paths that are the streamlines of the light's energy flow; for a narrow beam of light these play the role of the probability current. Photons have no Bohmian position of their own, so these are average flow lines, not tracks of individual particles.
- **Not measurable: one electron's path.** The Bohmian rule is not the only one that keeps the dots spread like \|Ψ\|². Adding an extra swirl that never piles probability up anywhere changes every path but leaves every prediction unchanged ([different paths, same glow](tut:01#box-bohm-paths-picture)). Since all measurable statistics agree, no experiment can decide which paths are "the real ones".
- **A measured momentum is not the dot's velocity.** The 1s dots stand still. Yet X-ray Compton scattering, where the electron's motion shifts the frequency of scattered X-rays (a Doppler effect), shows a broad spread of momenta worth +13.6 eV of kinetic energy on average. In the Bohmian picture the measurement itself sets the dot moving. The X-ray's kick (or, in a time-of-flight measurement, releasing the electron and letting its cloud spread out) turns the quantum potential's energy into motion, and where the dot started decides which momentum is recorded. Averaged over starting points spread like \|Ψ\|², the results match standard quantum mechanics exactly. Results that are produced by the measurement rather than revealed by it are called **contextual**.
- **The average magnet is not the whole story.** 2p<sub>*x*</sub> has no flow and no average orbital magnet. An ideal measurement of *L*<sub>*z*</sub> still gives +*ħ* or −*ħ*, half the time each. A measuring magnet (a Stern–Gerlach magnet; [Gerlach & Stern 1922](https://doi.org/10.1007/BF01326983)) pushes the *whole atom* up or down depending on *L*<sub>*z*</sub>. The joint wave of the atom's position and its electron therefore splits into two pieces that fly apart, with the +*ħ* part going one way and the −*ħ* part the other. The actual positions, the atom's and the electron's, end up in one piece, and where they started decides which ([a measurement creates its result](tut:01#box-bohm-measure-picture)). Likewise, in \|2p, +1⟩ every dot carries *L*<sub>*z*</sub> = *ħ*, but the dots' motion holds only three quarters of the total *L*² = 2*ħ*²; the rest sits in the shape of the wave.

</details>

<details>
<summary>Level 1 · Picture: where the Bohmian picture gets strange {#box-bohm-strange}</summary>

- **The charge is not a smeared cloud.** If the electron's charge really were spread out like \|ψ\|², the cloud would repel itself. In 1s that self-repulsion energy is about 8.5 eV (5/16 of a hartree), and hydrogen's spectrum rules it out. In Bohmian mechanics there is one point electron. The wave guides it but carries no charge and pushes on nothing electrically. The magnet of §1.4 is the quantum average set by the wave's current. A Zeeman spectrum or an NMR shift responds to the wave, not to where the point electron happens to be, which is why a single atom in \|2p, +1⟩ still shows its exact Zeeman shift. (In full Bohmian treatments of light, the electromagnetic field is steered by a wave too. That is why a stationary state radiates nothing, even though a Bohmian electron in \|2p, +1⟩ circles the axis forever.)
- **More electrons.** With several electrons, each electron's velocity depends on where *all* the others are at that same instant, through the many-electron wave of §1.6. The single-electron flow of a many-electron atom then gives only the *average* velocity at each point, and the real paths are not its streamlines. The app's dots are true Bohmian paths because hydrogen has one electron.
- **Spin.** With spin (§1.6), the velocity rule can include an extra swirl tied to the spin. The electron's spin magnet, one Bohr magneton, then comes out of the flow the same way the orbital magnet does. Because that extra swirl changes the paths but none of the predictions, experiments cannot decide whether it belongs. The app has no spin.
- **Where the picture gets strange.** Two features show how far Bohmian paths are from classical ones. First, **surreal trajectories** ([Englert et al. 1992](https://doi.org/10.1515/zna-1992-1201)): put a which-slit detector at a double slit, and a Bohmian particle can pass through one slit while the detector at the *other* slit registers it. The detector reports the branch of the wave, not the particle's path, and weak-measurement experiments with photons have reconstructed this effect ([Mahler et al. 2016](https://doi.org/10.1126/sciadv.1501466)). Second, **nonlocality**: because each particle's velocity depends on where the others are *at the same instant*, the theory needs a preferred meaning of "the same instant", which relativity does not supply. The measurable predictions never reveal that preferred moment, which is why they still agree with relativity.

</details>

<details>
<summary>Level 1 · Picture: a measurement creates its result {#box-bohm-measure-picture}</summary>

Picture a beam of 2p<sub>*x*</sub> atoms flying into a magnet that sorts atoms by *L*<sub>*z*</sub>, pushing each atom up or down. Before the magnet, the electron's dot sits still inside a motionless dumbbell, and the atom as a whole flies straight. Inside the magnet, the atom's wave is pulled apart into an "up" piece and a "down" piece, which drift away from each other like two halves of a cell dividing. The up piece carries the electron's +*ħ* part and the down piece its −*ħ* part. The atom cannot be in both. Its actual position (and its electron's) is carried along by the wave around it and ends up in one piece, which then hits the "up" or the "down" detector. Starting positions in one part of the possibilities always lead up, the rest always lead down, and each part holds half the probability. So half the atoms register +*ħ* and half −*ħ*, exactly as standard quantum mechanics predicts, although no electron "had" either value beforehand.

A momentum measurement works the same way. Release the electron and let its cloud spread freely: the dots, still at first, are pushed outward by the quantum potential and pick up speed until they coast. Far away, their speeds are spread exactly like the momentum values standard quantum mechanics predicts. The energy for that motion was there all along, stored in the wave's curvature rather than in the dots' motion.

<details>
<summary>Level 2 · Key idea: flow and quantum-potential shares of kinetic energy and L² {#box-bohm-split-key}</summary>

Write Ψ = *R e*<sup>*iS*/*ħ*</sup> with amplitude *R* = \|Ψ\| and dot velocity **v** = ∇*S*/*m*<sub>e</sub>. The average kinetic energy splits exactly into the dots' own kinetic energy plus the average quantum potential *Q*<sub>quant</sub> = −(*ħ*²/2*m*<sub>e</sub>)∇²*R*/*R* of [The quantum potential holds the 1s dots still](tut:01#box-quantum-potential):

> ⟨*K*⟩ = ⟨½ *m*<sub>e</sub> *v*²⟩ + ⟨*Q*<sub>quant</sub>⟩ &nbsp;&nbsp; (SI)

In 1s, **v** = 0 and ⟨*Q*<sub>quant</sub>⟩ = +13.61 eV carries all of ⟨*K*⟩. A Compton or time-of-flight measurement converts that stored energy into real motion. The squared angular momentum splits the same way, into the dots' mechanical angular momentum *m*<sub>e</sub>**r** × **v** and a part set by how the amplitude bends around the nucleus:

> ⟨*L*²⟩ = ⟨\|*m*<sub>e</sub> **r** × **v**\|²⟩ + *ħ*² ∫ \|**r** × ∇*R*\|² *d*³*r* &nbsp;&nbsp; (SI)

For \|2p, +1⟩ the two parts are 1.5*ħ*² and 0.5*ħ*², adding to *l*(*l* + 1)*ħ*² = 2*ħ*². For 2p<sub>*x*</sub> the first part is zero and all 2*ħ*² lies in the second. A measurement result itself comes from branching. When a measuring device sorts the state into outcomes *k* with amplitudes *c*<sub>*k*</sub>, the joint wave of electron and device becomes

> Ψ<sub>after</sub> = ∑<sub>*k*</sub> *c*<sub>*k*</sub> ψ<sub>*k*</sub> Φ<sub>*k*</sub> &nbsp;&nbsp; (SI)

where the Φ<sub>*k*</sub> are wave packets of something big enough to read, such as the atom's centre of mass in a Stern–Gerlach magnet or a pointer, that sit in different places and do not overlap. The actual positions lie in exactly one branch, and by equivariance the chance of branch *k* is \|*c*<sub>*k*</sub>\|², the Born rule.

Full algebra: [Splitting ⟨K⟩ and ⟨L²⟩ into flow and amplitude parts](tut:01#box-bohm-split).

<details>
<summary>Level 3 · Full derivation: splitting ⟨K⟩ and ⟨L²⟩ into flow and amplitude parts {#box-bohm-split}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (\|**a** + *i***b**\|² = *a*² + *b*² for real vectors **a**, **b**), [T2 · Partial derivatives & ∇](tut:08#T2) (the divergence product rule ∇ · (*f* ∇*f*) = (∇*f*)² + *f* ∇²*f*, plus the fact that a divergence integrates to zero over all space when the field dies off far away, since no probability leaves through a distant surface), [T5 · Spherical & cylindrical coordinates](tut:08#T5) (the solid-angle element *d*Ω and ∫ *d*Ω = 4π), the gradient of a function that does not depend on φ, ∇*f* = (∂*f*/∂*r*) **r̂** + (1/*r*)(∂*f*/∂θ) **θ̂** (stated here; T5 derives only its radial part), the unit-vector rule **r̂** × **θ̂** = **φ̂**, [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (for a Hermitian operator, ⟨ψ\|*Ô*²ψ⟩ = ⟨*Ô*ψ\|*Ô*ψ⟩), [T9 · Cross product & angular momentum](tut:08#T9) (**L̂** = **r** × **p̂**), and *Q*<sub>quant</sub> from [Hamilton–Jacobi equation and Q_quant for 1s and m ≠ 0](tut:01#box-q-quant).

**Step 1 — the gradient in polar form.** With Ψ = *R e*<sup>*iS*/*ħ*</sup>, the product and chain rules give ∇Ψ = (∇*R* + (*i*/*ħ*) *R* ∇*S*) *e*<sup>*iS*/*ħ*</sup>. The phase factor has size 1, and ∇*R* and *R*∇*S* are real vectors, so

> \|∇Ψ\|² = (∇*R*)² + *R*² (∇*S*)²/*ħ*² &nbsp;&nbsp; (SI)

**Step 2 — the kinetic energy as a gradient integral.** ⟨*K*⟩ = ⟨Ψ\|(**p̂**²/2*m*<sub>e</sub>)Ψ⟩. Each component of **p̂** = −*iħ*∇ is Hermitian, so ⟨Ψ\|*p̂*<sub>*x*</sub>²Ψ⟩ = ⟨*p̂*<sub>*x*</sub>Ψ\|*p̂*<sub>*x*</sub>Ψ⟩ = *ħ*² ∫ \|∂Ψ/∂*x*\|² *d*³*r*, and likewise for *y* and *z*. Adding the three and using Step 1:

> ⟨*K*⟩ = ∫ *R*² (∇*S*)²/(2*m*<sub>e</sub>) *d*³*r* + (*ħ*²/2*m*<sub>e</sub>) ∫ (∇*R*)² *d*³*r* &nbsp;&nbsp; (SI)

**Step 3 — name the two parts.** With **v** = ∇*S*/*m*<sub>e</sub>, the first integrand is *R*² · ½ *m*<sub>e</sub> *v*², so the first term is ⟨½ *m*<sub>e</sub> *v*²⟩ averaged over \|Ψ\|² = *R*². For the second, the product rule gives ∇ · (*R* ∇*R*) = (∇*R*)² + *R* ∇²*R*. The left side integrates to zero over all space (*R* dies off far away), so ∫ (∇*R*)² *d*³*r* = −∫ *R* ∇²*R* *d*³*r* = ∫ *R*² (−∇²*R*/*R*) *d*³*r*. Multiplying by *ħ*²/2*m*<sub>e</sub> turns the integrand into *R*² *Q*<sub>quant</sub>:

> ⟨*K*⟩ = ⟨½ *m*<sub>e</sub> *v*²⟩ + ⟨*Q*<sub>quant</sub>⟩ &nbsp;&nbsp; (SI)

**Step 4 — 1s.** In atomic units, **v** = 0 and *Q*<sub>quant</sub> = −½ + 1/*r*. The 1s average ⟨1/*r*⟩ = 1, so ⟨*Q*<sub>quant</sub>⟩ = −½ + 1 = ½ Ha = 13.61 eV, which is the whole of ⟨*K*⟩ = −*E*₁.

**Step 5 — the same split for L².** **L̂**Ψ = −*iħ* **r** × ∇Ψ = −*iħ* (**r** × ∇*R* + (*i*/*ħ*) *R* **r** × ∇*S*) *e*<sup>*iS*/*ħ*</sup>. Each component of **L̂** is Hermitian, so ⟨*L*²⟩ = ∑ ∫ \|*L̂*<sub>*i*</sub>Ψ\|² *d*³*r* over *i* = *x*, *y*, *z*. Both vectors inside the bracket are real, so

> ⟨*L*²⟩ = *ħ*² ∫ \|**r** × ∇*R*\|² *d*³*r* + ∫ *R*² \|**r** × ∇*S*\|² *d*³*r* &nbsp;&nbsp; (SI)

and **r** × ∇*S* = *m*<sub>e</sub> **r** × **v**, the dot's mechanical angular momentum.

**Step 6 — \|2p, +1⟩.** Here ∇*S* = *ħ* **φ̂**/ρ<sub>cyl</sub> (§1.4 with *m* = 1). Since **r** × **φ̂** = (−*z* cos φ, −*z* sin φ, ρ<sub>cyl</sub>) has squared length *z*² + ρ<sub>cyl</sub>² = *r*², \|**r** × ∇*S*\|² = *ħ*² *r*²/ρ<sub>cyl</sub>² = *ħ*²/sin²θ. The angular density is \|*Y*<sub>1</sub><sup>1</sup>\|² = (3/8π) sin²θ, so the flow part is *ħ*² (3/8π) ∫ *d*Ω = *ħ*² (3/8π)(4π) = 1.5 *ħ*². For the amplitude part, *R* ∝ *f*(*r*) sin θ. The radial part of ∇*R* points along **r** and drops out of the cross product, leaving **r** × ∇*R* = **φ̂** ∂*R*/∂θ ∝ *f*(*r*) cos θ **φ̂**. Comparing with the normalization, which has sin²θ in place of cos²θ, gives ∫ cos²θ *d*Ω / ∫ sin²θ *d*Ω = (4π/3)/(8π/3) = ½, so the amplitude part is 0.5 *ħ*².

**Check:** 1.5 *ħ*² + 0.5 *ħ*² = 2 *ħ*² = *l*(*l* + 1)*ħ*² for *l* = 1. A direct grid integration in atomic units gives 1.5000 and 0.5000. And for 1s, ⟨*Q*<sub>quant</sub>⟩ = ½ Ha matches the virial theorem's ⟨*K*⟩ = −*E*₁ = ½ Ha. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: different paths, same glow {#box-bohm-paths-picture}</summary>

Picture the probability fluid as water in a sealed tank, with the dots as specks of dust riding in it. Now stir the water in closed loops that move it around without ever piling it up anywhere or thinning it anywhere. Every speck follows a different path than before, yet the water's density, and so the density of dust, is the same at every point and every moment.

Probability can be stirred the same way. Adding such a swirl to the Bohmian rule moves each dot along a different path, but the glow of \|Ψ\|² and the spread of the dots never change. Every measurement ends as a position record, so every measurement comes out the same. The paths cannot be checked, even in principle. The spin swirl mentioned in [Where the Bohmian picture gets strange](tut:01#box-bohm-strange) is one such addition, and it happens to carry exactly the spin's magnet.

<details>
<summary>Level 2 · Key idea: an extra swirl, equivariance, and the spin current {#box-bohm-curl-key}</summary>

Take any smooth vector field **W** that dies off far from the atom and add its curl to the current. The curl of anything has zero divergence, so the new current has the same net outflow everywhere, the continuity equation is unchanged, and the equivariance argument of [The guidance law and equivariance, step by step](tut:01#box-guidance) goes through word for word:

> **v**′ = **v** + (∇ × **W**)/\|Ψ\|², &nbsp;&nbsp; ∇ · (\|Ψ\|² **v**′) = ∇ · **J** &nbsp;&nbsp; (SI)

Spin supplies a natural candidate. For an electron with spin density **s**(**r**) (spin angular momentum per unit volume; for a spin-up electron in orbital ψ, **s** = (*ħ*/2)\|ψ\|² **ẑ**), the nonrelativistic limit of Dirac's relativistic equation adds a spin current ([Holland & Philippidis 2003](https://doi.org/10.1103/PhysRevA.67.062105)). Multiplied by −*e*, it is the curl of the **spin magnetization** **M**:

> **J**<sub>spin</sub> = (1/*m*<sub>e</sub>) ∇ × **s**, &nbsp;&nbsp; −*e* **J**<sub>spin</sub> = ∇ × **M**, &nbsp;&nbsp; **M** = −(*e*/*m*<sub>e</sub>) **s** &nbsp;&nbsp; (SI)

Its magnetic moment is simply the total magnetization, and ⟨**S**⟩ = ∫ **s** *d*³*r* is the average spin:

> **μ**<sub>spin</sub> = ½ ∫ **r** × (∇ × **M**) *d*³*r* = ∫ **M** *d*³*r* = −(*e*/*m*<sub>e</sub>) ⟨**S**⟩ &nbsp;&nbsp; (SI)

That is twice the orbital ratio −*e*/(2*m*<sub>e</sub>) of [The magnetic moment of a probability current](tut:01#box-flow-magnet-key), the electron's **g-factor** of *g* = 2; for spin up it gives μ<sub>*z*</sub> = −μ<sub>B</sub>. The magnetic field responds to the full current, spin swirl included. What a weak measurement of velocity would record is less settled. In the nonrelativistic theory the velocity operator is (**p̂** + *e***A**)/*m*<sub>e</sub>, which has no spin swirl. In Dirac's relativistic theory the velocity operator is different, and its slow-motion limit does contain the swirl. Which one applies to a spin-½ particle is still debated. Either way, neither "current" tells which path an electron takes.

Full algebra: [An added swirl keeps equivariance, and the spin current's magnet](tut:01#box-bohm-curl).

<details>
<summary>Level 3 · Full derivation: an added swirl keeps equivariance, and the spin current's magnet {#box-bohm-curl}</summary>

**You need:** [T2 · Partial derivatives & ∇](tut:08#T2) (the divergence and the curl formula, and the equality of mixed partial derivatives, ∂²*f*/∂*x*∂*y* = ∂²*f*/∂*y*∂*x*), [T9 · Cross product & angular momentum](tut:08#T9) (cross-product components), integration by parts in one variable for functions that vanish far away (∫ *x* *g*′(*x*) *dx* = −∫ *g* *dx*), Steps 2–5 of [The guidance law and equivariance, step by step](tut:01#box-guidance), and the moment formula **μ** = ½ ∫ **r** × **J**<sub>elec</sub> *d*³*r* of [The magnetic moment of the probability current, step by step](tut:01#box-flow-magnet).

**Step 1 — the divergence of a curl is zero.** With ∇ × **W** = (∂*W*<sub>*z*</sub>/∂*y* − ∂*W*<sub>*y*</sub>/∂*z*, ∂*W*<sub>*x*</sub>/∂*z* − ∂*W*<sub>*z*</sub>/∂*x*, ∂*W*<sub>*y*</sub>/∂*x* − ∂*W*<sub>*x*</sub>/∂*y*),

> ∇ · (∇ × **W**) = ∂²*W*<sub>*z*</sub>/∂*x*∂*y* − ∂²*W*<sub>*y*</sub>/∂*x*∂*z* + ∂²*W*<sub>*x*</sub>/∂*y*∂*z* − ∂²*W*<sub>*z*</sub>/∂*y*∂*x* + ∂²*W*<sub>*y*</sub>/∂*z*∂*x* − ∂²*W*<sub>*x*</sub>/∂*z*∂*y*

and the six terms cancel in pairs because mixed derivatives do not depend on order.

**Step 2 — equivariance survives.** Define **v**′ = **v** + (∇ × **W**)/ρ<sub>prob</sub>, so ρ<sub>prob</sub>**v**′ = **J** + ∇ × **W**. By Step 1, ∇ · (ρ<sub>prob</sub>**v**′) = ∇ · **J**, so ∂ρ<sub>prob</sub>/∂*t* + ∇ · (ρ<sub>prob</sub>**v**′) = 0. That equation, with **v**′ in place of **v**, is all that Steps 2–5 of the equivariance derivation use. Dots moving with **v**′ therefore stay spread like \|Ψ\|², while their paths differ from the standard ones wherever ∇ × **W** ≠ 0.

**Step 3 — the moment of a curl current, *z*-component.** For **J**<sub>elec</sub> = ∇ × **M**, the cross-product components give

> (**r** × (∇ × **M**))<sub>*z*</sub> = *x* (∂*M*<sub>*x*</sub>/∂*z* − ∂*M*<sub>*z*</sub>/∂*x*) − *y* (∂*M*<sub>*z*</sub>/∂*y* − ∂*M*<sub>*y*</sub>/∂*z*)

**Step 4 — integrate term by term.** **M** vanishes far away.
- ∫ *x* ∂*M*<sub>*x*</sub>/∂*z* *d*³*r*: do the *z*-integral first; *x* is constant there, so it gives *x* [*M*<sub>*x*</sub>] between the far ends, which is 0.
- ∫ −*x* ∂*M*<sub>*z*</sub>/∂*x* *d*³*r*: integrating by parts in *x* gives +∫ *M*<sub>*z*</sub> *d*³*r*.
- ∫ −*y* ∂*M*<sub>*z*</sub>/∂*y* *d*³*r*: by parts in *y*, also +∫ *M*<sub>*z*</sub> *d*³*r*.
- ∫ *y* ∂*M*<sub>*y*</sub>/∂*z* *d*³*r*: the *z*-integral gives 0, as in the first term.

So ½ ∫ (**r** × (∇ × **M**))<sub>*z*</sub> *d*³*r* = ½ · 2 ∫ *M*<sub>*z*</sub> *d*³*r* = ∫ *M*<sub>*z*</sub> *d*³*r*. Relabelling *x* → *y* → *z* → *x* gives the other two components, so **μ** = ∫ **M** *d*³*r*.

**Step 5 — the spin magnet.** The spin current (1/*m*<sub>e</sub>)∇ × **s** carries electric current −*e*/*m*<sub>e</sub> times that, which is ∇ × **M** with **M** = −(*e*/*m*<sub>e</sub>)**s**. For a spin-up electron in a normalized orbital ψ, **s** = (*ħ*/2)\|ψ\|² **ẑ**, so

> **μ**<sub>spin</sub> = −(*e*/*m*<sub>e</sub>)(*ħ*/2) ∫ \|ψ\|² *d*³*r* **ẑ** = −(*eħ*/2*m*<sub>e</sub>) **ẑ** = −μ<sub>B</sub> **ẑ** &nbsp;&nbsp; (SI)

A spin of only *ħ*/2 gives a full Bohr magneton, twice the moment the orbital ratio would give: *g* = 2.

**Check:** test Step 4 on **M** = (0, 0, *e*<sup>−*r*²</sup>). Directly, ∫ *M*<sub>*z*</sub> *d*³*r* = (√π)³ = π<sup>3/2</sup> ≈ 5.568. Via the cross product, ∇ × **M** = (∂*M*<sub>*z*</sub>/∂*y*, −∂*M*<sub>*z*</sub>/∂*x*, 0) = (−2*y*, 2*x*, 0) *e*<sup>−*r*²</sup>, so (**r** × (∇ × **M**))<sub>*z*</sub> = 2(*x*² + *y*²) *e*<sup>−*r*²</sup>, and ½ ∫ 2(*x*² + *y*²) *e*<sup>−*r*²</sup> *d*³*r* = 2 × (√π/2) × π = π<sup>3/2</sup>. Numerically, the spin-up moment −9.274 × 10⁻²⁴ J/T is within 0.12% of the measured electron moment; the small excess is a quantum-electrodynamics correction. ✓

</details>

</details>

</details>

---

## 1.6 Where Spin, the Pauli Principle & Many-Electron Atoms Fit {#many-electron}

This simulator models **one electron with no spin**, labeled by *n*, *l* and *m* (the *m*<sub>*l*</sub> of general chemistry). General chemistry needs a few more ideas.

### Spin and the Pauli principle
- **Spin:** every electron also carries an intrinsic angular momentum, spin ½, pointing "up" or "down", so each orbital holds two spin states.
- **Pauli exclusion principle:** no two electrons in an atom can share all four quantum numbers ([Pauli 1925](https://doi.org/10.1007/BF02980631)), so each orbital holds **at most two electrons, with opposite spins**. Filling orbitals in order of energy, with Hund's rule, gives configurations such as C = 1s² 2s² 2p² ([Spin, Pauli and the four quantum numbers](tut:01#box-spin-pauli)).

<details>
<summary>Level 1 · Picture: spin, Pauli and the four quantum numbers {#box-spin-pauli}</summary>

This simulator models **one electron with no spin**. Each state is labeled by the three spatial quantum numbers *n*, *l*, *m*, where *m* is the *m*<sub>*l*</sub> of general chemistry. That is enough for the orbital shapes, nodes and spectrum of hydrogen. General chemistry needs more ideas, taken in turn below: spin and the Pauli principle, several electrons filling separate orbitals, shielding and penetration, the order in which 4s and 3d fill, and hydrogen-like ions.

- **Spin:** every electron also carries an intrinsic angular momentum, spin *s* = ½, with *z*-projection *m*<sub>*s*</sub> = +½ or −½ ("up" or "down"). A complete label for one electron in hydrogen is (*n*, *l*, *m*<sub>*l*</sub>, *m*<sub>*s*</sub>), so each orbital (*n*, *l*, *m*<sub>*l*</sub>) holds two spin states. Adding spin leaves the spatial orbitals of this chapter unchanged, as long as one ignores the tiny **spin–orbit coupling**, a magnetic interaction between the spin and the orbital motion.
- **Pauli exclusion principle:** no two electrons in an atom can share all four quantum numbers ([Pauli 1925](https://doi.org/10.1007/BF02980631)). So each orbital holds **at most two electrons, with opposite spins**. Filling orbitals in order of energy (the aufbau principle, with Hund's rule for degenerate orbitals; [Hund 1925](https://doi.org/10.1007/BF01328319)) gives electron configurations such as C = 1s² 2s² 2p².

</details>

### Several electrons: separate orbitals and spherical subshells
Pauli exclusion and Hund's rule put *separate* electrons into different orthogonal orbitals at the same time: carbon's two 2p electrons sit in two different p orbitals, and nitrogen has one in each. Separate electrons add their clouds without interference, so every half-filled or filled subshell is perfectly spherical: **Unsöld's theorem** ([Unsöld 1927](https://doi.org/10.1002/andp.19273870304)). A free atom has no preferred axes; in a molecule or complex the neighbors pick them ([Which axes? Carbon, bonds and crystal fields](tut:01#box-axes-neighbors)).

<details>
<summary>Level 1 · Picture: separate electrons stack their clouds like separate dice</summary>

**Coexisting orthogonal orbitals & spherical subshells (any *l*):** Hydrogen has only one electron, so it occupies one orbital (or one single-electron superposition) at a time. In atoms with more electrons, Pauli exclusion and Hund's rule put *separate* electrons into distinct orthogonal orbitals **simultaneously**:
- In **2p** (*l* = 1, 3 orbitals, up to 6 electrons): carbon (1s² 2s² 2p²) puts its two 2p electrons in two *different* p orbitals with parallel spins (Hund's rule), for example one in 2p<sub>*x*</sub> and one in 2p<sub>*y*</sub>; nitrogen (2p³) places one parallel-spin electron in each of 2p<sub>*x*</sub>, 2p<sub>*y*</sub>, and 2p<sub>*z*</sub>; oxygen (2p⁴) pairs up one of them; and neon (2p⁶) places an opposite-spin pair in each of the three.
- **Half-filled and filled subshells:** all 5 *d* orbitals are singly occupied in half-filled 3d⁵ (e.g. Mn²⁺, Fe³⁺) and doubly occupied in filled 3d¹⁰ (e.g. Zn²⁺); all 7 *f* orbitals in 4f⁷ (e.g. Gd³⁺) and 4f¹⁴; and so on.
- Because separate electrons in orthogonal orbitals add their probability densities \|ψ\|² **without** single-electron wave interference, every half-filled or filled subshell (*p*³, *p*⁶, *d*⁵, *d*¹⁰, *f*⁷, *f*¹⁴, …) sums to a **perfectly spherical** total electron cloud (**Unsöld's theorem**, [§1.2](tut:01#axis-eigenstates); [Unsöld 1927](https://doi.org/10.1002/andp.19273870304))—giving the exact same spherical density whether you draw the real orbitals (*p*<sub>*x*</sub>, *p*<sub>*y*</sub>, *p*<sub>*z*</sub>) or the complex *m*<sub>*l*</sub> orbitals.

Interference needs a single wave split between two options, like one electron in a superposition of 2p<sub>*x*</sub> and 2p<sub>*y*</sub>. Two *different* electrons sitting in two perpendicular orbitals are more like two separate dice: each has its own cloud, and the two clouds never cancel or reinforce each other the way the two parts of one electron's superposition do. (Their positions are still subtly linked, since electrons with parallel spins avoid each other, but that affects where *pairs* of electrons are found, not the total cloud.) Their clouds simply stack on top of each other, and when every orbital of a subshell is evenly occupied, the stacked lobes fill in all directions equally and the total cloud is a perfect sphere.

<details>
<summary>Level 2 · Key idea: why separate electrons add densities without interfering {#box-slater-key}</summary>

Two electrons need one joint wavefunction Ψ(1, 2), where "1" stands for electron 1's position and spin. Put them in two **spin-orbitals** χ₁ and χ₂, each a spatial orbital ψ(**r**) times a spin state (up or down), chosen orthonormal (⟨χ₁\|χ₂⟩ = 0: different spatial orbitals, or the same one with opposite spins). Electrons are identical **fermions** (particles with half-integer spin), so Ψ must flip sign when the two labels are swapped; the simplest such **antisymmetric** state is

> Ψ(1, 2) = [χ₁(1)χ₂(2) − χ₂(1)χ₁(2)]/√2 &nbsp;&nbsp; (a.u.)

which vanishes identically if χ₁ = χ₂: the Pauli exclusion principle. Squaring and integrating over electron 2 kills every cross term by orthogonality, ⟨χ₂\|χ₁⟩ = 0. The same happens for *N* electrons in the *N*-electron version of this state, a **Slater determinant** ([Slater 1929](https://doi.org/10.1103/PhysRev.34.1293)), so the total density is a plain sum of the occupied spatial orbitals' densities, with zero wave interference:

> ρ(**r**) = ∑<sub>*k*=1</sub><sup>*N*</sup> \|ψ<sub>*k*</sub>(**r**)\|² &nbsp;&nbsp; (a.u.)

Combined with Unsöld's theorem ([Proof of Unsöld's theorem and operator structure](tut:01#box-unsold-proof)), every half-filled or filled subshell sums to a perfect sphere. Full algebra: [Two-electron Slater determinant & Unsöld's theorem](tut:01#box-slater-det).

<details>
<summary>Level 3 · Full derivation: two-electron Slater determinant & Unsöld's theorem {#box-slater-det}</summary>

**You need:** orthogonality of eigenstates (§1.2) and [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7).

**Step 1 — a two-electron antisymmetrized state.** Suppose two electrons occupy two orthonormal spin-orbitals χ₁ = ψ₁(**r**) σ₁ and χ₂ = ψ₂(**r**) σ₂ (spatial orbital ψ times spin state σ, with ⟨χ₁\|χ₂⟩ = 0). Because electrons are identical fermions, swapping their labels `1 ↔ 2` must flip the sign of the wavefunction—giving the simplest **Slater determinant**:

> Ψ(1, 2) = [ χ₁(1) χ₂(2) − χ₂(1) χ₁(2) ] / √2

*(Notice immediately that if χ₁ = χ₂, then Ψ = 0 identically: the Pauli exclusion principle!)*

**Step 2 — integrate out electron 2 to get the one-electron density.** The probability density of finding *electron 1* at position **r**₁ and spin *s*₁ (regardless of where electron 2 is or what its spin is) comes from \|Ψ(1, 2)\|² integrated over electron 2's position and summed over its two spin values, written ∫ … *d*(2). Multiplying out the square of Step 1 gives four terms, and the constants that do not depend on electron 2 come outside the integrals:

> ∫ \|Ψ(1, 2)\|² *d*(2) = ½ [ \|χ₁(1)\|² ∫\|χ₂(2)\|² *d*(2) + \|χ₂(1)\|² ∫\|χ₁(2)\|² *d*(2) − χ₁\*(1)χ₂(1) ∫χ₂\*(2)χ₁(2) *d*(2) − χ₂\*(1)χ₁(1) ∫χ₁\*(2)χ₂(2) *d*(2) ]

**Step 3 — cross terms vanish by orthogonality.** Each normalized orbital integrates to 1, while the overlap integrals ∫χ₂\*(2)χ₁(2) *d*(2) = ⟨χ₂\|χ₁⟩ = 0 vanish identically. Summing over spin 1 (∑<sub>*s*₁</sub> \|σ<sub>*k*</sub>(*s*₁)\|² = 1) leaves ρ₁(**r**) = ½(\|ψ₁(**r**)\|² + \|ψ₂(**r**)\|²) for electron 1 (and the same for electron 2), so the **total** two-electron density is the plain sum ρ(**r**) = ρ₁(**r**) + ρ₂(**r**) = \|ψ₁(**r**)\|² + \|ψ₂(**r**)\|²—with zero interference!

**Step 4 — generalize to *N* electrons and link to Unsöld's theorem.** An *N*-electron Slater determinant cancels every cross term by the exact same orthogonality, giving ρ(**r**) = ∑<sub>*k*=1</sub><sup>*N*</sup> \|ψ<sub>*k*</sub>(**r**)\|². In a half-filled or filled subshell, every one of the 2*l* + 1 orbitals ψ = *R*<sub>*nl*</sub>(*r*) *Y*<sub>*l*</sub><sup>*m*</sup> holds the same number of electrons (one or two) and they all share the radial factor *R*<sub>*nl*</sub>, so that subshell contributes (1 or 2) × \|*R*<sub>*nl*</sub>(*r*)\|² ∑<sub>*m*</sub> \|*Y*<sub>*l*</sub><sup>*m*</sup>\|². By **Unsöld's theorem** ([Proof of Unsöld's theorem and operator structure](tut:01#box-unsold-proof)), ∑<sub>*m*=−*l*</sub><sup>+*l*</sup> \|*Y*<sub>*l*</sub><sup>*m*</sup>\|² = (2*l* + 1)/(4π), a constant, which proves that every half-filled or filled subshell (*p*³, *p*⁶, *d*⁵, *d*¹⁰, *f*⁷, *f*¹⁴, …) has an exactly spherical total electron cloud—independent of whether you use the real Cartesian or complex *m*<sub>*l*</sub> basis.

**Check:** integrating ρ(**r**) over all space gives ∑<sub>*k*=1</sub><sup>*N*</sup> 1 = *N* electrons, matching the total electron count. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: which axes? carbon, bonds and crystal fields {#box-axes-neighbors}</summary>

- **Which two orbitals does carbon use?** In a free atom no direction is special, so "2p<sub>*x*</sub> and 2p<sub>*y*</sub>" is only one choice of axes. Any two orthogonal combinations of the three 2p orbitals give the same energy: 2p<sub>*x*</sub> and 2p<sub>*z*</sub>, say, or the complex *m* = +1 and −1 pair. So carbon's lowest energy level (spectroscopists label it ³P) is 9-fold degenerate: three orientations of its orbital angular momentum times three of its total spin. Only a tiny spin–orbit splitting, a few meV, separates them. A single carbon atom caught in one of these states is *not* spherical: two electrons in 2p<sub>*x*</sub> and 2p<sub>*y*</sub> add up to a doughnut around the *z*-axis. Only the half-filled and filled subshells below are spherical by themselves. Partly filled ones (*p*¹, *p*², *p*⁴, *p*⁵, *d*¹, …) look spherical only after averaging over many randomly oriented atoms.
- **Why chemists still use *p*<sub>*x*</sub>, *p*<sub>*y*</sub>, *p*<sub>*z*</sub>:** in a molecule the neighbors fix the axes. With a bond along *z*, 2p<sub>*z*</sub> points at the partner and forms a σ bond, while 2p<sub>*x*</sub> and 2p<sub>*y*</sub> stand sideways and form the two π bonds of N≡N or HC≡CH. Only then does the choice of axes stop being arbitrary: the orbital along the bond becomes physically different from the two perpendicular ones, with a different energy (the two π orbitals of a linear molecule stay degenerate with each other).
- **The same logic for *d*, *f*, …:** every subshell has **2*l* + 1** orthogonal orbitals holding up to 2(2*l* + 1) electrons—2, 6, 10, 14 for *s*, *p*, *d*, *f*. The **5** real *d* orbitals (*d*<sub>*z*²</sub>, *d*<sub>*xz*</sub>, *d*<sub>*yz*</sub>, *d*<sub>*x*²−*y*²</sub>, *d*<sub>*xy*</sub>) and the five complex *m* orbitals describe the same subshell, and in a free atom any orientation is as good as any other. Neighbors again pick the axes. In an octahedral complex six ligands sit on ±*x*, ±*y* and ±*z*. The lobes of *d*<sub>*z*²</sub> and *d*<sub>*x*²−*y*²</sub> point at the ligands, so these two orbitals are pushed up in energy. The lobes of *d*<sub>*xy*</sub>, *d*<sub>*xz*</sub> and *d*<sub>*yz*</sub> point between the ligands, so these three stay lower. (The demos of §1.2 build 3d<sub>*x*²−*y*²</sub> and 3d<sub>*xy*</sub> from the *m* = ±2 states.) That **crystal-field splitting** is why the real *d* set is the natural one in coordination chemistry and why many transition-metal complexes are colored. The **7** *f* orbitals follow the same rules, but 4f orbitals are buried inside the filled 5s and 5p shells, so ligands barely split them and lanthanide ions keep sharp, almost atomic absorption lines.

</details>

### Shielding and penetration {#shielding-penetration}
Inner electrons **shield** outer ones, so an outer electron feels a reduced nuclear charge and its energy depends on *l* as well as *n*. Orbitals that **penetrate** the inner electrons (*s* more than *p*, *p* more than *d*) are shielded less and drop lower: that is why 2s lies below 2p in Li, C and heavier atoms ([Why the inner 2s lobe escapes shielding](tut:01#box-penetration-picture)).

<details>
<summary>Level 1 · Picture: why the inner 2s lobe escapes shielding {#box-penetration-picture}</summary>

**Many-electron atoms, shielding, and penetration:** Once an atom has more than one electron, the electrons repel each other. The true wavefunction then depends on all the electron positions together. Giving each electron its own single-electron "orbital" is therefore an **approximation**, though a very useful one for chemistry. Inner electrons **shield** outer ones from the nucleus. An outer electron feels an effective nuclear charge *Z*<sub>eff</sub> smaller than the true nuclear charge *Z* (the number of protons), and its energy now depends on *l* as well as *n*. An orbital **penetrates** the inner electrons when it has some probability close to the nucleus. Orbitals that penetrate more (*s* more than *p*, *p* more than *d*) are shielded less and drop lower in energy:
- **Why *E*<sub>2s</sub> < *E*<sub>2p</sub>:** Look at the bright inner 2s lobe inside *r* < 2 *a*₀ (§1.1): 2s penetrates right to the nucleus, whereas 2p's centrifugal barrier suppresses it near *r* = 0 (\|ψ\|² ∝ *r*²). That extra core penetration drops 2s below 2p in Li, C, and all heavier atoms.

```figure
{"kind": "radial-distribution", "state": "2p", "r": 1, "caption": "P(r) for hydrogen 2p: almost no probability close to the nucleus, with the peak at 4 a0. The shell radius starts at r = 1 a0. Switch the orbital to 2s: the shaded probability rises from 0.37% to 3.43%, because of the small 2s inner peak at 0.76 a0."}
```

Inner electrons **shield** the nucleus: they form a screen of negative charge around it, so an outer electron that stays outside the screen feels only a weakened pull. A 2p electron stays far out: the figure shows almost no 2p probability near the nucleus. A 2s electron has a small extra lobe close to the nucleus, inside the screen, where it is much less shielded and feels a stronger pull. (Farther out, at 2 *a*₀, the two orbitals happen to hold exactly the same 5.3%, which is why the figure starts closer in.)

That brief visit to the core is what lowers 2s below 2p in energy.

</details>

### 4s versus 3d (optional aside)
In K and Ca, 4s fills before 3d. From Sc on, 3d is lower, yet neutral atoms usually keep two 4s electrons, because 3d electrons repel each other strongly ([Schwarz 2010](https://doi.org/10.1021/ed8001286)). Ions lose their 4s electrons first (Fe²⁺ is [Ar]3d⁶), so the Madelung filling order is a rule of thumb ([Why 4s fills first but leaves first](tut:01#box-4s-3d)).

<details>
<summary>Level 1 · Picture: why 4s fills first but leaves first {#box-4s-3d}</summary>

**4s vs. 3d in transition metals:** In K and Ca the penetrating 4s orbital lies below 3d, so 4s fills first. From Sc onward the compact 3d orbitals are actually the lower ones. Yet the lowest-energy configuration of the neutral *atom* usually keeps two electrons in 4s: Ti is [Ar]4s²3d², not [Ar]3d⁴. The reason is repulsion. 3d electrons sit close together and repel each other strongly, while 4s electrons are far out and repel little ([Schwarz 2010](https://doi.org/10.1021/ed8001286)). (Cr and Cu keep only one 4s electron: [Ar]4s¹3d⁵ and [Ar]4s¹3d¹⁰. The two subshells are so close in energy that the extra **exchange stabilization** of a half-filled or filled 3d set wins. Exchange stabilization is the lower repulsion between parallel-spin electrons, which keep away from one another; here it outweighs the extra 3d–3d repulsion cost of moving one electron from 4s into 3d.) When the metal ionizes, every remaining electron feels a stronger net pull from the nucleus. The compact, less shielded 3d orbitals drop much further than the diffuse 4s. That wider gap now outweighs the extra 3d–3d repulsion, so 3d configurations win: Fe²⁺ is [Ar]3d⁶, and the 4s electrons are the ones removed. There is no contradiction. "Fills first" compares the total energies of whole neutral-atom configurations, while "leaves first" asks which configuration of the *ion* is lowest. The **Madelung** (*n* + *l*) filling order of general chemistry is a rule of thumb, not a fixed ranking of orbital energies.

</details>

### Hydrogen-like ions
**Hydrogen-like ions (one electron, nuclear charge *Z*):** He⁺, Li²⁺, … are solved exactly like hydrogen, with the proton's charge +1 replaced by +*Z*. Energies scale as *E*<sub>*n*</sub> = −13.6 eV × *Z*²/*n*² and sizes shrink as 1/*Z*. For example, He⁺ has ground-state energy −54.4 eV, four times deeper than H.


---

### Quick Self-Check (Try in the Controls)
*(**Core** = answerable from the main text and **Picture** boxes; **Stretch** = uses a **Key idea** or **Full derivation** box, or optional §1.5.)*

1. **[Core]** Load **2s**, then switch *Density overlay* from `Column projection` to **`2D slice |ψ|²`** so the dark spherical node at *r* = 2 *a*₀ cleanly separates the inner core from the outer ring. Why does the center still look brighter than the outer ring in `2D slice |ψ|²`, while most dots appear in the outer shell? Then toggle back to **`Column projection`** and see why the node gets filled in.
2. **[Core]** In the **2p<sub>*x*</sub>** demo, why do the dots stand completely still even though both \|2p, +1⟩ and \|2p, −1⟩ individually whirl? Switch the second component's phase from `180°` to `0°` to create **2p<sub>*y*</sub>**!
3. **[Core]** In the **sp-type hybrid (`2s − 2p,0`)** demo, change the `2p,0` phase from `180°` to `0°`. Which way does the large lobe point now, and why?
4. **[Stretch]** Load the **3d<sub>*x*²−*y*²</sub>** demo (`0°` on both `m_l = +2` and `−2`). Using *e*<sup>2*i*φ</sup> + *e*<sup>*i*δ</sup>*e*<sup>−2*i*φ</sup> = 2*e*<sup>*i*δ/2</sup> cos(2φ − δ/2), show that shifting `m_l = −2` by a relative phase δ rotates the cloverleaf around the *z*-axis by δ/4. What phase δ rotates 3d<sub>*x*²−*y*²</sub> by 45° onto **3d<sub>*xy*</sub>**? Verify in the controls!
5. **[Core]** Why is the 2p³ subshell of a nitrogen atom spherically symmetric, whereas a single hydrogen electron in the coherent superposition (2p<sub>*x*</sub> + 2p<sub>*y*</sub> + 2p<sub>*z*</sub>)/√3 is *not*?
6. **[Core]** Load **2p, +1** and then **2p, −1** (one component each). Seen from +*z*, which way do the dots circulate in each case, where are they fastest, and why?
7. **[Stretch]** *(From optional §1.5.)* Why do the dots of the **1s** state stand still, even though a 1s electron has +13.61 eV of average kinetic energy?
8. **[Core]** Write the ground-state electron configuration of oxygen and count its unpaired electrons, using the Pauli principle and Hund's rule.
9. **[Core]** Using the *P*(*r*) picture of 2s and 2p, explain why 2s lies below 2p in a lithium atom.
10. **[Stretch]** *(From optional §1.5.)* In words, why do the Bohmian dots stay distributed like \|Ψ\|² at every moment?
11. **[Stretch]** At one instant during a quantum beat, probability enters a tiny box through its left face at 0.30 per unit time and leaves through its right face at 0.25 per unit time; the other faces carry nothing. How fast does the probability inside the box change at that instant, and what does that say about the divergence of **J** there?
12. **[Core]** Load **2p, +1** and then the **2p<sub>*x*</sub>** demo. Which of the two is a tiny orbital magnet on average, how strong is it in Bohr magnetons, and which way does it point? Why can an ideal measurement of *L*<sub>*z*</sub> on 2p<sub>*x*</sub> still find a magnet of one Bohr magneton?
13. **[Stretch]** *(From optional §1.5.)* A colour filter in front of a photodiode measures a photon's frequency without measuring where the photon is. Why is this still consistent with the Bohmian rule that every measurement result ends up as a position?
14. **[Stretch]** *(From optional §1.5.)* In \|2p, +1⟩ every dot carries *L*<sub>*z*</sub> = *ħ*, yet ⟨*L*²⟩ = 2*ħ*². How much of ⟨*L*²⟩ is carried by the dots' motion, and where is the rest?

### Pen-and-Paper Practice
- **P1 [Core].** How many radial nodes, angular nodes, and total nodes does a **4d** orbital have?
- **P2 [Core].** Using *E*<sub>*n*</sub> = −13.6057/*n*² eV and *hc* = 1239.84 eV·nm, find the energy and wavelength of the photon emitted when hydrogen drops from *n* = 3 to *n* = 2.
- **P3 [Core].** What is the ionization energy of **He⁺** from its ground state, and how does the size of its 1s orbital compare with hydrogen's?
- **P4 [Core].** Along the *z*-axis (the direction where 2p<sub>*z*</sub> and 3d<sub>*z*²</sub> are each largest), rank \|ψ\|² at *r* = 0.1 *a*₀ from largest to smallest for **1s**, **2p<sub>*z*</sub>**, and **3d<sub>*z*²</sub>**, using \|ψ\|² ∝ *r*<sup>2*l*</sup> near the nucleus. (**[Stretch]** part: the *r*<sup>2*l*</sup> rule alone would suggest a factor of 10⁻² per step in *l*. Using the normalized functions ψ<sub>1s</sub> = *e*<sup>−*r*</sup>/√π, ψ<sub>2p<sub>*z*</sub></sub> = *z e*<sup>−*r*/2</sup>/√(32π) and ψ<sub>3d<sub>*z*²</sub></sub> = (3*z*² − *r*²) *e*<sup>−*r*/3</sup>/(81√(6π)) in atomic units, is the real drop bigger or smaller? Why?)
- **P5 [Core].** Sketch *P*(*r*) for **2s** and mark the radial node and both peaks. (**[Stretch]** part: which peak is taller, and by roughly how much?)
- **P6 [Core].** Hydrogen drops from *n* = 4 to *n* = 2. Using *E*<sub>*n*</sub> = −13.6057/*n*² eV and *hc* = 1239.84 eV·nm, find the photon energy, wavelength, and spectral series name.
- **P7 [Core].** Load the **1s + 2s** demo and explain why a **1s + 2s** superposition does not couple to one-photon electric-dipole light, whereas **1s + 2p, 0** does.
- **P8 [Stretch].** Look at the **3d<sub>*xz*</sub>** row of the §1.2 table in [Combining m = ±1 and m = ±2 into real orbitals](tut:01#box-real-orbitals-key) (2 angular nodal planes). Now consider the single complex eigenstate **\|3d, +1⟩** instead: how many 2D angular nodal surfaces does it have, what are they, and why does its count differ from 3d<sub>*xz*</sub>?

<details>
<summary>Answers</summary>

- **1.** The slice shows \|ψ\|², which is largest at the nucleus. But the inner region is tiny in volume: only ≈ 5.3% of the probability lies inside *r* = 2 *a*₀, so most dots land in the outer shell (the *P*(*r*) picture). In column projection, each screen pixel adds up \|ψ\|² along a whole line of sight, and lines that pass through the node also pass through the bright regions in front of and behind it, so the node is almost completely filled in (the column density there is about 80% of the outer ring's peak and about 16% of the bright centre).
- **2.** In 2p<sub>*x*</sub> the two opposite circulations (*m* = +1 and *m* = −1) are combined with equal weight. The result is a real wavefunction (up to a global phase), so the phase gradient ∇*S* is zero and the probability current **J** vanishes everywhere. Changing the phase to `0°` rotates the dumbbell to lie along *y*; it is still real, so the dots still stand still.
- **3.** It points along −*z*. With both phases at `0°`, ψ ∝ (2 − *r* + *z*). Outside the node, 2 − *r* is negative, so adding *z* reinforces it where *z* is also negative.
- **4.** Factoring out the global phase *e*<sup>*i*δ/2</sup> (which does not affect \|ψ\|²) leaves *e*<sup>2*i*φ</sup> + *e*<sup>*i*δ</sup>*e*<sup>−2*i*φ</sup> = *e*<sup>*i*δ/2</sup>(*e*<sup>*i*(2φ−δ/2)</sup> + *e*<sup>−*i*(2φ−δ/2)</sup>) = 2*e*<sup>*i*δ/2</sup> cos(2φ − δ/2) = 2*e*<sup>*i*δ/2</sup> cos[2(φ − δ/4)]. Replacing φ by φ − δ/4 rotates the entire orbital pattern around the *z*-axis by δ/4. Setting δ/4 = 45° gives δ = **180°**: setting `m_l = −2` to `180°` turns cos(2φ) into cos(2φ − 90°) = sin(2φ) ∝ 2*xy*, rotating **3d<sub>*x*²−*y*²</sub>** by 45° onto **3d<sub>*xy*</sub>**!
- **5.** In nitrogen (2p³), three *separate* electrons occupy the orthogonal orbitals 2p<sub>*x*</sub>, 2p<sub>*y*</sub>, and 2p<sub>*z*</sub>, so their densities add without interference: \|2p<sub>*x*</sub>\|² + \|2p<sub>*y*</sub>\|² + \|2p<sub>*z*</sub>\|² ∝ (*x*² + *y*² + *z*²)*e*<sup>−*r*</sup> = *r*²*e*<sup>−*r*</sup> (spherical). For one electron in (2p<sub>*x*</sub> + 2p<sub>*y*</sub> + 2p<sub>*z*</sub>)/√3, the wavefunctions add *before* squaring, giving \|ψ\|² ∝ (*x* + *y* + *z*)²*e*<sup>−*r*</sup>—a single dumbbell tilted along (1, 1, 1) with a nodal plane at *x* + *y* + *z* = 0.
- **6.** In 2p, +1 the dots circulate **counterclockwise** seen from +*z*; in 2p, −1 they circulate **clockwise**. The phase winds around the *z*-axis (*m* whole turns per trip around it), probability flows in the direction in which the phase increases, and that direction is counterclockwise for *m* > 0 and clockwise for *m* < 0. The dots are fastest **closest to the *z*-axis**: near the axis a small sideways step swings the angle (the compass-dial reading) through a large angle, so the phase changes steeply there, and the flow speed falls off as 1/ρ<sub>cyl</sub> with distance from the axis.
- **7.** The dots move with the flow velocity, which is set by the phase gradient. The 1s wave is real, so its phase is the same everywhere, there is no flow, and the dots stand still. The kinetic energy of a real hydrogen 1s electron (+13.61 eV on average, equal to minus its total energy) is not stored in dot motion. It lives in the curvature of the wave's amplitude, which shows up as a broad spread of momentum values in a measurement and, in the Bohmian picture, as the quantum potential.
- **8.** Oxygen has 8 electrons: 1s² 2s² 2p⁴. The three 2p orbitals each take one electron first, with parallel spins (Hund's rule), and the fourth electron must pair up with opposite spin in one of them (Pauli principle). That leaves **two unpaired electrons**.
- **9.** The 2s *P*(*r*) has a small inner peak close to the nucleus (0.76 *a*₀ in hydrogen, and closer still in lithium, whose nucleus pulls harder), inside the filled 1s core, so a 2s electron spends part of its time where the nucleus is only partly shielded and feels a larger effective nuclear charge. The 2p *P*(*r*) has almost no probability near the nucleus (\|ψ\|² ∝ *r*²) and sits outside the core, where shielding is stronger. The more strongly attracted 2s electron has lower energy. (In hydrogen there is no shielding, so 2s and 2p have the same energy.)
- **10.** Each dot moves with the probability flow around it, like dust grains carried by a river. Where probability piles up, the dots arriving with it pile up by the same amount, and where probability thins out, the dots thin out too. If the dots start out spread like \|Ψ\|², they therefore stay spread like \|Ψ\|² at every later moment, even though each dot follows its own definite path.
- **11.** Net inflow = 0.30 − 0.25 = 0.05 per unit time, so the probability inside the box **rises** at 0.05 per unit time. The divergence of **J** (net outflow per unit volume) is therefore negative there: ∂ρ<sub>prob</sub>/∂*t* = −∇ · **J** > 0.
- **12.** **2p, +1** is the magnet. Its probability circulates counterclockwise around +*z*, and multiplied by the electron's charge that flow is a current loop whose moment is exactly −*m* μ<sub>B</sub> = −1 μ<sub>B</sub>: one Bohr magneton, pointing along −*z* because the electron's charge is negative. **2p<sub>*x*</sub>** has no flow, so no current and no average orbital magnet. It is an equal superposition of *m* = +1 and *m* = −1, though, so an ideal *L*<sub>*z*</sub> measurement finds +*ħ* or −*ħ* half the time each, a magnet of ∓μ<sub>B</sub>. The current gives only the average, which here is zero. In the Bohmian picture the measuring magnet pushes the whole atom up or down, splitting the joint wave of the atom and its electron into two pieces. The atom's and electron's actual positions end up in one of them, and where they started decides which.
- **13.** The filter sends the photon one way or the other depending on its frequency: through to the detector, or reflected or absorbed elsewhere. The result is recorded only when the photodiode's electrons move to make a current (a click) or stay put (no click). That record is an arrangement of particles in the detector, not the photon's position. The Bohmian rule concerns where the *record* ends up, and Bohmian mechanics gets the statistics of every such arrangement right.
- **14.** The dots' motion carries 1.5*ħ*², three quarters of the total: all of *L*<sub>*z*</sub>² = *ħ*², plus part of the sideways components. The remaining 0.5*ħ*² is not motion of the dots at all. It comes from how the wave's amplitude bends around the nucleus, the same place the quantum potential stores the 1s kinetic energy ([Splitting ⟨K⟩ and ⟨L²⟩ into flow and amplitude parts](tut:01#box-bohm-split)).
- **P1.** 4d has *n* = 4, *l* = 2: radial nodes *n* − *l* − 1 = 1, angular nodes *l* = 2, total *n* − 1 = 3.
- **P2.** Δ*E* = 13.6057 × (1/4 − 1/9) = 1.89 eV; λ = 1239.84 eV·nm / 1.89 eV ≈ 656 nm (the red Balmer H<sub>α</sub> line; 656.11 nm for the simulator's fixed nucleus; real hydrogen gives 656.47 nm in vacuum and 656.28 nm in air).
- **P3.** *E*₁ = −13.6 × 2² = −54.4 eV, so the ionization energy is 54.4 eV. Its 1s orbital is half the size of hydrogen's (⟨*r*⟩ = 1.5 *a*₀/2 = 0.75 *a*₀).
- **P4.** **1s > 2p<sub>*z*</sub> > 3d<sub>*z*²</sub>.** Near the nucleus \|ψ\|² ∝ *r*<sup>2*l*</sup>: 1s (*l* = 0) stays finite, 2p (*l* = 1) is suppressed by *r*², and 3d (*l* = 2) by *r*⁴. *Stretch part:* the drop is much bigger than 10⁻² per step, because the *r*<sup>2*l*</sup> rule fixes only the *shape* near the nucleus and each orbital also carries its own normalization prefactor, 1/π, 1/(32π) and 1/(81² · 6π) for the squared functions, which shrinks fast because larger orbitals spread their probability over far more volume. At *r* = 0.1 *a*₀ on the *z*-axis (where 3*z*² − *r*² = 2*r*²), in a.u., i.e. per *a*₀³: \|ψ<sub>1s</sub>\|² = *e*<sup>−0.2</sup>/π ≈ 0.26, \|ψ<sub>2p<sub>*z*</sub></sub>\|² = 0.01 *e*<sup>−0.1</sup>/(32π) ≈ 9 × 10⁻⁵, and \|ψ<sub>3d<sub>*z*²</sub></sub>\|² = (0.02)² *e*<sup>−0.2/3</sup>/(81² · 6π) ≈ 3 × 10⁻⁹, so 2p is about 3.5 × 10⁻⁴ of 1s and 3d about 10⁻⁸. *Why direction matters:* 2p<sub>*z*</sub> is exactly zero in the *xy*-plane, where 3d<sub>*z*²</sub> is nonzero, so comparing along each orbital's best direction gives a fair ordering.
- **P5.** *P*(*r*) starts at 0 at *r* = 0, rises to a small inner peak at *r* ≈ 0.76 *a*₀, drops to 0 at the radial node *r* = 2 *a*₀, rises to a much taller outer peak at *r* ≈ 5.24 *a*₀, then decays exponentially. *Stretch part:* the outer peak is roughly 3.7 times taller than the inner one.
- **P6.** Δ*E* = 13.6057 × (1/4 − 1/16) = 2.55 eV; λ = 1239.84 / 2.55 ≈ 486 nm (the blue-green **Balmer** H<sub>β</sub> line, ending on *n* = 2).
- **P7.** Both 1s and 2s are spherically symmetric (*l* = 0), so 1s + 2s only breathes radially in and out with zero oscillating electric dipole (Δ*l* = 0 is forbidden for one-photon electric-dipole transitions; 1s → 2s can only be driven by two-photon absorption). In 1s + 2p, 0 (Δ*l* = +1), 1s is unchanged by a reflection through the nucleus while 2p, 0 flips sign (they have opposite **parity**), so their interference creates an oscillating dipole sloshing along *z*, which couples directly to one-photon electric-dipole light.
- **P8.** Complex \|3d, +1⟩ has only **1** 2D angular nodal surface—the equatorial *xy*-plane (*z* = 0, from *l* − \|*m*\| = 1)—plus a 1D nodal line along the *z*-axis. Real 3d<sub>*xz*</sub> gains a second planar node (*x* = 0) because combining *e*<sup>+*i*φ</sup> and *e*<sup>−*i*φ</sup> turns the constant-magnitude phase wave \|*e*<sup>*i*φ</sup>\|² = 1 into cos φ, which vanishes on *x* = 0.

</details>

## References {#references}

Original papers and accessible reviews cited in this chapter. Links open the paper through its DOI.

- D. Bohm, "A suggested interpretation of the quantum theory in terms of 'hidden' variables. I," *Phys. Rev.* 85, 166 (1952). [doi:10.1103/PhysRev.85.166](https://doi.org/10.1103/PhysRev.85.166)
- M. Born, "Zur Quantenmechanik der Stoßvorgänge" [On the quantum mechanics of collisions], *Z. Phys.* 37, 863 (1926). [doi:10.1007/BF01397477](https://doi.org/10.1007/BF01397477)
- L. de Broglie, "Recherches sur la théorie des quanta" [Research on the theory of quanta], *Ann. Phys. (Paris)* 10, 22 (1925). [doi:10.1051/anphys/192510030022](https://doi.org/10.1051/anphys/192510030022)
- L. de Broglie, "La mécanique ondulatoire et la structure atomique de la matière et du rayonnement" [Wave mechanics and the atomic structure of matter and radiation], *J. Phys. Radium* 8, 225 (1927). [doi:10.1051/jphysrad:0192700805022500](https://doi.org/10.1051/jphysrad:0192700805022500)
- J. N. Dodd, R. D. Kaul, and D. M. Warrington, "The modulation of resonance fluorescence excited by pulsed light," *Proc. Phys. Soc.* 84, 176 (1964). [doi:10.1088/0370-1328/84/1/123](https://doi.org/10.1088/0370-1328/84/1/123)
- D. Dürr, S. Goldstein, and N. Zanghì, "Quantum equilibrium and the origin of absolute uncertainty," *J. Stat. Phys.* 67, 843 (1992). [doi:10.1007/BF01049004](https://doi.org/10.1007/BF01049004)
- B.-G. Englert, M. O. Scully, G. Süssmann, and H. Walther, "Surrealistic Bohm trajectories," *Z. Naturforsch. A* 47, 1175 (1992). [doi:10.1515/zna-1992-1201](https://doi.org/10.1515/zna-1992-1201)
- W. Gerlach and O. Stern, "Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld" [Experimental proof of space quantization in a magnetic field], *Z. Phys.* 9, 349 (1922). [doi:10.1007/BF01326983](https://doi.org/10.1007/BF01326983)
- W. Heisenberg, "Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik" [On the physical content of quantum-theoretical kinematics and mechanics], *Z. Phys.* 43, 172 (1927). [doi:10.1007/BF01397280](https://doi.org/10.1007/BF01397280)
- P. Holland and C. Philippidis, "Implications of Lorentz covariance for the guidance equation in two-slit quantum interference," *Phys. Rev. A* 67, 062105 (2003). [doi:10.1103/PhysRevA.67.062105](https://doi.org/10.1103/PhysRevA.67.062105)
- F. Hund, "Zur Deutung verwickelter Spektren, insbesondere der Elemente Scandium bis Nickel" [On the interpretation of complex spectra, especially of the elements scandium to nickel], *Z. Phys.* 33, 345 (1925). [doi:10.1007/BF01328319](https://doi.org/10.1007/BF01328319)
- E. H. Kennard, "Zur Quantenmechanik einfacher Bewegungstypen" [On the quantum mechanics of simple types of motion], *Z. Phys.* 44, 326 (1927). [doi:10.1007/BF01391200](https://doi.org/10.1007/BF01391200)
- S. Kocsis et al., "Observing the average trajectories of single photons in a two-slit interferometer," *Science* 332, 1170 (2011). [doi:10.1126/science.1202218](https://doi.org/10.1126/science.1202218)
- W. E. Lamb and R. C. Retherford, "Fine structure of the hydrogen atom by a microwave method," *Phys. Rev.* 72, 241 (1947). [doi:10.1103/PhysRev.72.241](https://doi.org/10.1103/PhysRev.72.241)
- E. Madelung, "Quantentheorie in hydrodynamischer Form" [Quantum theory in hydrodynamic form], *Z. Phys.* 40, 322 (1927). [doi:10.1007/BF01400372](https://doi.org/10.1007/BF01400372)
- D. H. Mahler et al., "Experimental nonlocal and surreal Bohmian trajectories," *Sci. Adv.* 2, e1501466 (2016). [doi:10.1126/sciadv.1501466](https://doi.org/10.1126/sciadv.1501466)
- W. Pauli, "Über den Zusammenhang des Abschlusses der Elektronengruppen im Atom mit der Komplexstruktur der Spektren" [On the connection between the completion of electron groups in the atom and the complex structure of spectra], *Z. Phys.* 31, 765 (1925). [doi:10.1007/BF02980631](https://doi.org/10.1007/BF02980631)
- L. Pauling, "The nature of the chemical bond. Application of results obtained from the quantum mechanics and from a theory of paramagnetic susceptibility to the structure of molecules," *J. Am. Chem. Soc.* 53, 1367 (1931). [doi:10.1021/ja01355a027](https://doi.org/10.1021/ja01355a027)
- E. Schrödinger, "Quantisierung als Eigenwertproblem (Erste Mitteilung)" [Quantization as an eigenvalue problem, part 1], *Ann. Phys.* 384, 361 (1926a). [doi:10.1002/andp.19263840404](https://doi.org/10.1002/andp.19263840404)
- E. Schrödinger, "Quantisierung als Eigenwertproblem (Vierte Mitteilung)" [Quantization as an eigenvalue problem, part 4], *Ann. Phys.* 386, 109 (1926b). [doi:10.1002/andp.19263861802](https://doi.org/10.1002/andp.19263861802)
- W. H. E. Schwarz, "The full story of the electron configurations of the transition elements," *J. Chem. Educ.* 87, 444 (2010). [doi:10.1021/ed8001286](https://doi.org/10.1021/ed8001286)
- J. C. Slater, "The theory of complex spectra," *Phys. Rev.* 34, 1293 (1929). [doi:10.1103/PhysRev.34.1293](https://doi.org/10.1103/PhysRev.34.1293)
- J. Stark, "Beobachtungen über den Effekt des elektrischen Feldes auf Spektrallinien. I. Quereffekt" [Observations of the effect of the electric field on spectral lines. I. Transverse effect], *Ann. Phys.* 348, 965 (1914). [doi:10.1002/andp.19143480702](https://doi.org/10.1002/andp.19143480702)
- A. Unsöld, "Beiträge zur Quantenmechanik der Atome" [Contributions to the quantum mechanics of atoms], *Ann. Phys.* 387, 355 (1927). [doi:10.1002/andp.19273870304](https://doi.org/10.1002/andp.19273870304)
