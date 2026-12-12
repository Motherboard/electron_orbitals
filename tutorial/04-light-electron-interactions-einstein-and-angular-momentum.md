# 4. Light–Electron Interactions, Einstein Coefficients & Angular Momentum Conservation

Everything spectroscopy measures, from UV-Vis bands and fluorescence lifetimes to circular dichroism and magnetic resonance, comes from the same mechanism: the oscillating fields of light shaking the charges and tiny magnets inside an atom or molecule. This chapter works that mechanism out for hydrogen, where every number can be computed: how strongly light couples two orbitals, how Einstein's 1917 relations tie absorption to emission, and why angular-momentum conservation lets only some transitions happen. The boxes use the tools collected in the [Math Toolkit](tut:08).

> **In a Nutshell:**
> - How strongly light connects two orbitals is set by one integral over both orbitals, the **transition dipole**. If it is zero, the transition is "forbidden".
> - Hydrogen's lines follow the **Rydberg formula**, grouped into the Lyman (UV), Balmer (visible) and Paschen (IR) series.
> - Light is absorbed, causes **stimulated emission**, or is emitted **spontaneously**. Einstein's coefficients *A*<sub>21</sub>, *B*<sub>12</sub> and *B*<sub>21</sub> link the three. *A*<sub>21</sub> sets the excited-state **lifetime**; *B*<sub>12</sub> sets how strongly the line shows up in an absorption spectrum.
> - **Selection rules (§4.3):** Δ*l* = ±1 and Δ*m* = 0, ±1, because each photon carries one unit *ħ* of angular momentum and the orbital's **parity** must flip ([Where the selection rules come from](tut:04#box-rules-glance)). In molecules the total spin also stays the same (Δ*S* = 0): light does not flip the electron spin.

> **First read:** the main text of §4.1 (the transition dipole and the spectral series), the meaning of *A* and *B* in §4.2, the selection rules at the start of §4.3, and §4.4 on how each photon's angular momentum picks the change in *m*. The decay-rate calculation in §4.2 and the proofs in §4.3 can wait.

**How to read this chapter:** the main text gives each result and what it means. Click a **Level 1 · Picture** box for the physical picture without algebra, a **Level 2 · Key idea** box inside it for the argument in a few key equations, and a **Level 3 · Full derivation** box for every algebraic step starting from the tools you need (linking to the [Math Toolkit](tut:08)). <!-- lint-ignore: level-ref -->

---

## 4.1 The Light–Electron Interaction & Transition Dipole Integral {#transition-dipole}

Light's electric field oscillates in time and is practically uniform across the atom ([§3.1](tut:03#dipole-approximation)). It pushes the electron back and forth; adding this push to Chapter 1's Schrödinger equation gives the **electric-dipole (E1)** coupling ([The electric-dipole coupling and the transition dipole](tut:04#box-dipole-coupling)). Light's much weaker magnetic field can also drive transitions ([Magnetic-dipole (M1) transitions in a nutshell](tut:04#box-m1)).

How strongly does light connect an initial orbital ψ₁ to a final orbital ψ₂? The answer is the **transition dipole** **d**<sub>21</sub>, one integral over all space for each direction *x*, *y*, *z*. It measures the charge oscillation of a superposition of ψ₁ and ψ₂: 1s + 2p₀ sloshes up and down along *z* (Chapter 1 §1.3), a little oscillating dipole that light's oscillating field can grab, while 1s + 2s only breathes in and out. If **d**<sub>21</sub> is zero, light of any polarization cannot drive the transition in the E1 approximation.

The integral splits into a **radial** piece, which sets the **size** of the coupling (1.2903 *a*₀ for 1s ↔ 2p), and an **angular** piece, which decides **whether** it is zero (the **selection rules** of §4.3). For 1s → 2p₀ with *z*-polarized light they give about 0.745 *a*₀, close to the size of a water molecule's dipole ([What the transition dipole measures](tut:04#box-dipole-picture)).

Compare the two superpositions in the simulator: the first has a nonzero dipole, the second has none.

```demo
{
  "label": "1s + 2p,0: the cloud sloshes (dipole ≠ 0)",
  "caption": "Equal amounts of 1s and 2p₀: the cloud sloshes up and down along z at the Lyman-α frequency (ΔE = 10.20 eV). This oscillating dipole is what light can grab; the dipole matrix element is ⟨2p₀|z|1s⟩ = 0.745 a₀.",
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
  "label": "1s + 2s: the cloud only breathes (dipole = 0)",
  "caption": "Equal amounts of 1s and 2s: the spherical cloud only pulses in and out radially, with no sideways sloshing. The dipole matrix element is exactly zero (Δl = 0), so one-photon electric-dipole light cannot drive 1s ↔ 2s.",
  "states": [
    {"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```


<details>
<summary>Level 1 · Picture: what the transition dipole measures {#box-dipole-picture}</summary>

- The light's electric field pushes the electron cloud back and forth. The field is uniform, so every bit of the cloud feels the same force, but the energy that force adds or removes grows with distance from the nucleus, like a push on a seesaw that matters more the farther it is from the pivot. So where the two orbitals both have density, the distance factor **r** weights the outer regions more heavily.
- The integral asks two separate questions. **Radial:** do the two orbitals have electron density at the same distances from the nucleus? (This sets the size.) **Angular:** do their shapes fit together once you multiply by one unit of direction **r̂**? (This decides yes or no.)
- For 1s → 2p, the **radial integrand** (the two radial functions multiplied together, times *r*³: *r*² from the volume of a thin spherical shell and one more *r* from the distance weighting) peaks near 2.7 *a*₀. So the coupling is collected mostly a few Bohr radii out, where the 1s cloud thins out and the 2p cloud builds up.

```figure
{"kind": "radial-distribution", "state": "2p", "caption": "Switch between 1s and 2p: the 1s curve peaks at 1 bohr and the 2p curve at 4 bohr; the dipole integral collects its value in the region between the two peaks."}
```

**Meaning:** **d**<sub>21</sub> sets the size of the charge oscillation that a superposition of ψ₁ and ψ₂ makes. Chapter 1 §1.3 showed that 1s + 2p₀ sloshes up and down along *z* at the Lyman-α frequency, a little oscillating dipole, while 1s + 2s only breathes in and out. An oscillating dipole is exactly what an oscillating electric field can grab: light can drive ψ₁ → ψ₂ only if the superposition sloshes. If **d**<sub>21</sub> = **0**, light of any polarization cannot drive the transition in the E1 approximation.

**Where a factor 1/√3 comes from.** From 1s, the squared angular couplings into the 2p orbitals add up to 1. No direction in space is special, so each of the three directions *x*, *y*, *z* gets an equal share, 1/3. *z*-polarized light uses only the *z* direction, so for 1s → 2p₀ the squared angular factor is 1/3 and the factor itself is 1/√3 ≈ 0.577. The same "one direction out of three" returns in §4.2; the integral itself is done in the check of [Parity of the spherical harmonics and the **r** → −**r** relabelling](tut:04#box-parity-rule).

**Example.** For 1s → 2p₀ with *z*-polarized light, the radial size 1.2903 *a*₀ times the angular factor 1/√3 gives a transition dipole of about **0.745 *a*₀**. Times the electron's charge, that is a dipole of about 1.9 debye (1 *e a*₀ = 2.54 D), close to the permanent dipole moment of a water molecule (1.85 D).

<details>
<summary>Level 2 · Key idea: the electric-dipole coupling and the transition dipole {#box-dipole-coupling}</summary>

Light's electric field **ℰ**(*t*) oscillates in time, and [§3.1](tut:03#dipole-approximation) showed that it is practically uniform across the atom. In this field the electron (charge *q* = −*e*) gains a potential energy *U* = −*q***r** · **ℰ**(*t*) = +*e* **r** · **ℰ**(*t*), where **r** is the electron's position measured from the nucleus. Adding this energy to Chapter 1's time-dependent Schrödinger equation gives the **electric-dipole (E1)** coupling: light acts on the atom through its electric field. In the equation, *Ĥ*₀ is the field-free hydrogen Hamiltonian of Chapter 1: the energy operator, kinetic energy plus the −1/*r* attraction to the nucleus. In atomic units (*e* = *ħ* = *m*<sub>e</sub> = 1) it reads:

> *i* ∂ψ/∂*t* = [ *Ĥ*₀ + **r** · **ℰ**(*t*) ] ψ &nbsp;&nbsp; (electric dipole, E1) &nbsp;&nbsp; (a.u.)

How strongly does light connect an initial orbital ψ₁ to a final orbital ψ₂? Writing the answer compactly needs Dirac's bracket notation, which Chapter 1 used only for state labels such as \|2p, +1⟩:

> **Dirac notation, compact cheat sheet** (the full version, merged with the Chapter 1 glossary, is [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7)):
> - **Ket** \|ψ₁⟩ means the function ψ₁(**r**); a ket can be labelled by quantum numbers, \|*n*₁*l*₁*m*₁⟩. **Bra** ⟨ψ₂\| stands for the complex conjugate ψ₂<sup>∗</sup>(**r**), ready to be multiplied in and integrated.
> - **Sandwich** ⟨ψ₂\| *Ô* \|ψ₁⟩, in words: apply the operator *Ô* to ψ₁ (here simply "multiply by **r**"), multiply the result by ψ₂<sup>∗</sup>, then add up over all space. As an integral it is ∫<sub>all space</sub> ψ₂<sup>∗</sup>(**r**) (*Ô*ψ₁(**r**)) *d*³*r*. Such a sandwich between two different states is called a **matrix element** of *Ô*.

The coupling strength is the **transition dipole matrix element** **d**<sub>21</sub>. It is a vector: one integral over all space for each of the components *x*, *y*, *z* of **r**.

> **d**<sub>21</sub> ≡ ⟨ψ₂\| **r** \|ψ₁⟩ = ∫<sub>all space</sub> ψ₂<sup>∗</sup>(**r**) **r** ψ₁(**r**) *d*³*r* &nbsp;&nbsp; (a.u.)

(The electron's actual dipole moment is −*e* times this; the sign never matters, because every rate depends on \|**d**<sub>21</sub>\|².) If **d**<sub>21</sub> = **0**, light of any polarization cannot drive the transition in the E1 approximation.

</details>

<details>
<summary>Level 2 · Key idea: factoring the dipole integral into radial and angular parts {#box-dipole-factoring}</summary>

Each hydrogen orbital is a radial part times an angular shape, as in Chapter 1: ψ<sub>*nlm*</sub> = *R*<sub>*nl*</sub>(*r*) *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ). In spherical coordinates a small volume is *d*³*r* = *r*² sin θ *dr* *d*θ *d*φ. So this 3D integral separates cleanly into two pieces. Writing **r** = *r* **r̂** and using the spherical volume element *d*³*r* = *r*² sin θ *dr* *d*θ *d*φ collects *r* × *r*² = *r*³ and separates the 3D transition dipole into a radial integral times an angular integral (*R*<sub>*nl*</sub> are the real radial functions, *Y*<sub>*l*</sub><sup>*m*</sup> the spherical harmonics):

> **d**<sub>21</sub> = [ ∫₀<sup>∞</sup> *r*³ *R*<sub>*n*₂*l*₂</sub> *R*<sub>*n*₁*l*₁</sub> *dr* ] × [ ∫₀<sup>π</sup>∫₀<sup>2π</sup> [*Y*<sub>*l*₂</sub><sup>*m*₂</sup>]<sup>∗</sup> **r̂** *Y*<sub>*l*₁</sub><sup>*m*₁</sup> sin θ *d*θ *d*φ ] &nbsp;&nbsp; (a.u.)

- **Radial dipole integral:** ∫₀<sup>∞</sup> *r*³ *R*<sub>*n*₂*l*₂</sub>(*r*) *R*<sub>*n*₁*l*₁</sub>(*r*) *dr*. The *r*³ is *r*² from the volume of a thin spherical shell times one more *r* from the dipole. This piece sets the **size** of the coupling. For **1s ↔ 2p** it equals 256/(81√6) ≈ **1.2903 *a*₀** (worked out in [Splitting the integral and evaluating the 1s–2p radial part](tut:04#box-radial-dipole)).
- **Angular integral:** it compares the two angular shapes after multiplying by one unit of direction **r̂** (**r̂** = **r**/*r*, the unit vector pointing along **r**). It decides **whether** the coupling is zero (the **selection rules** of §4.3). When it is not zero, it supplies a simple geometric factor. It is the second bracket of the factored integral.

Every hydrogen radial function is a polynomial times an exponential, so the radial factor always reduces to the standard integral of [T6 · Radial integrals & odd/even symmetry](tut:08#T6) (*a* > 0, and here *n* = 0, 1, 2, … is just a power, not the principal quantum number)

> ∫₀<sup>∞</sup> *r*<sup>*n*</sup> *e*<sup>−*ar*</sup> *dr* = *n*! / *a*<sup>*n*+1</sup>

For **1s ↔ 2p** (*R*<sub>10</sub> = 2*e*<sup>−*r*</sup>, *R*<sub>21</sub> = *r e*<sup>−*r*/2</sup>/(2√6), *r* in Bohr radii *a*₀) it is the case *n* = 4, *a* = 3/2:

> (1/√6) ∫₀<sup>∞</sup> *r*⁴ *e*<sup>−3*r*/2</sup> *dr* = (1/√6) · 4!/(3/2)⁵ = 256 / (81√6) ≈ 1.2903 *a*₀ &nbsp;&nbsp; (a.u.)

**Example.** For 1s → 2p₀ with *z*-polarized light, ⟨2p₀\|*z*\|1s⟩ = 1.2903 *a*₀/√3 = 128√2/243 *a*₀ ≈ **0.745 *a*₀** (the angular factor 1/√3 is computed in the check of [Parity of the spherical harmonics and the **r** → −**r** relabelling](tut:04#box-parity-rule)).

Full algebra: [Splitting the integral and evaluating the 1s–2p radial part](tut:04#box-radial-dipole).

<details>
<summary>Level 3 · Full derivation: splitting the integral and evaluating the 1s–2p radial part {#box-radial-dipole}</summary>

**You need:** [T5 · Spherical & cylindrical coordinates](tut:08#T5) (volume element *d*³*r* = *r*² sin θ *dr* *d*θ *d*φ), [T6 · Radial integrals & odd/even symmetry](tut:08#T6) (the standard integral ∫₀<sup>∞</sup> *r*<sup>*n*</sup> *e*<sup>−*ar*</sup> *dr* = *n*!/*a*<sup>*n*+1</sup>), and single-variable integration by parts, ∫ *u* *dv* = [*uv*] − ∫ *v* *du* (used in Step 7 to re-derive that integral).

**Step 1 — Position as length × direction.** Write the position vector as **r** = *r* **r̂**.

**Step 2 — Spherical volume element.** A tiny box with sides *dr*, *r* *d*θ and *r* sin θ *d*φ has volume *d*³*r* = *r*² sin θ *dr* *d*θ *d*φ.

**Step 3 — Substitute the orbitals.** Insert ψ<sub>*nlm*</sub> = *R*<sub>*nl*</sub>(*r*) *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ) (the radial functions *R* are real):

> **d**<sub>21</sub> = ∫∫∫ *R*<sub>*n*₂*l*₂</sub> [*Y*<sub>*l*₂</sub><sup>*m*₂</sup>]<sup>∗</sup> · *r* **r̂** · *R*<sub>*n*₁*l*₁</sub> *Y*<sub>*l*₁</sub><sup>*m*₁</sup> · *r*² sin θ *dr* *d*θ *d*φ &nbsp;&nbsp; (a.u.)

**Step 4 — Collect the powers of *r*.** One *r* comes from the operator **r** = *r* **r̂**, and *r*² comes from the volume element, giving *r* × *r*² = *r*³.

**Step 5 — Split the integral.** The integrand is (a function of *r* only) × (a function of θ, φ only), so the triple integral is a product of two separate integrals:

> **d**<sub>21</sub> = [ ∫₀<sup>∞</sup> *r*³ *R*<sub>*n*₂*l*₂</sub> *R*<sub>*n*₁*l*₁</sub> *dr* ] × [ ∫₀<sup>π</sup>∫₀<sup>2π</sup> [*Y*<sub>*l*₂</sub><sup>*m*₂</sup>]<sup>∗</sup> **r̂** *Y*<sub>*l*₁</sub><sup>*m*₁</sup> sin θ *d*θ *d*φ ] &nbsp;&nbsp; (a.u.)

**Step 6 — Worked example, 1s ↔ 2p.** In atomic units (*r* in *a*₀), *R*<sub>10</sub> = 2*e*<sup>−*r*</sup> and *R*<sub>21</sub> = *r e*<sup>−*r*/2</sup>/(2√6). The radial integral is

> ∫₀<sup>∞</sup> *r*³ · 2*e*<sup>−*r*</sup> · *r e*<sup>−*r*/2</sup>/(2√6) *dr* = (1/√6) ∫₀<sup>∞</sup> *r*⁴ *e*<sup>−3*r*/2</sup> *dr* &nbsp;&nbsp; (a.u.)

(the 2 cancels the 2 in 2√6; *r*³ · *r* = *r*⁴; and *e*<sup>−*r*</sup>*e*<sup>−*r*/2</sup> = *e*<sup>−3*r*/2</sup> because exponents add).

**Step 7 — Where *n*!/*a*<sup>*n*+1</sup> comes from.** Call *I*<sub>*n*</sub> = ∫₀<sup>∞</sup> *r*<sup>*n*</sup> *e*<sup>−*ar*</sup> *dr* (with *a* > 0).
- *n* = 0: *I*₀ = [−*e*<sup>−*ar*</sup>/*a*]₀<sup>∞</sup> = 0 − (−1/*a*) = 1/*a*.
- Integration by parts with *u* = *r*<sup>*n*</sup>, *dv* = *e*<sup>−*ar*</sup>*dr* (so *du* = *n r*<sup>*n*−1</sup>*dr* and *v* = −*e*<sup>−*ar*</sup>/*a*): *I*<sub>*n*</sub> = [−*r*<sup>*n*</sup>*e*<sup>−*ar*</sup>/*a*]₀<sup>∞</sup> + (*n*/*a*) *I*<sub>*n*−1</sub>. The bracket is 0 at both ends (at *r* = 0 because of *r*<sup>*n*</sup>, at ∞ because the exponential wins), so *I*<sub>*n*</sub> = (*n*/*a*) *I*<sub>*n*−1</sub>.
- Repeating: *I*<sub>*n*</sub> = (*n*/*a*)((*n* − 1)/*a*) ⋯ (1/*a*)(1/*a*) = *n*!/*a*<sup>*n*+1</sup>.

**Step 8 — Evaluate the 1s–2p integral.** Use *I*<sub>*n*</sub> = *n*!/*a*<sup>*n*+1</sup> with *n* = 4 and *a* = 3/2:

> ∫₀<sup>∞</sup> *r*⁴ *e*<sup>−3*r*/2</sup> *dr* = 4!/(3/2)⁵ = 24 × 32/243 = 768/243 = 256/81 ≈ 3.1605

so the radial integral is 256/(81√6) ≈ 3.1605/2.4495 ≈ **1.2903 *a*₀**. The same recipe with *R*<sub>31</sub> and *R*<sub>41</sub> gives 0.5167 *a*₀ for 1s ↔ 3p and 0.3046 *a*₀ for 1s ↔ 4p.

**Step 9 — Where the integral is collected.** The integrand is proportional to *r*⁴*e*<sup>−3*r*/2</sup>. Its slope (4*r*³ − (3/2)*r*⁴)*e*<sup>−3*r*/2</sup> vanishes at *r* = 4/(3/2) = 8/3 ≈ 2.7 *a*₀, so that is where the integrand peaks; about 70% of the total comes from 1 *a*₀ ≤ *r* ≤ 4 *a*₀, where the 1s cloud thins out and the 2p cloud builds up.

**Check:** normalized *R* has units *a*₀<sup>−3/2</sup>, so *r*³*R*²*dr* has units of length (*a*₀), and 1.29 *a*₀ sits right at the atomic scale between 1s and 2p. Summing *r*³ *R*<sub>10</sub> *R*<sub>21</sub> numerically on a fine grid out to *r* = 200 *a*₀ gives 1.29027 *a*₀, matching 256/(81√6) = 1.29027 *a*₀. ✓

</details>

</details>

</details>

### Hydrogen Spectral Series & Why Δ*n* Is Unrestricted
Hydrogen's energies depend only on *n*, so its lines obey the **Rydberg formula** of general chemistry, 1/λ = *R*<sub>H</sub> (1/*n*<sub>lower</sub>² − 1/*n*<sub>upper</sub>²) with *R*<sub>H</sub> ≈ 109,737 cm⁻¹ ([Rydberg 1890](https://doi.org/10.1080/14786449008619945)). They group into the **Lyman** (*n* ↔ 1, ultraviolet), **Balmer** (*n* ↔ 2, visible, including the red H<sub>α</sub> line at 656.3 nm) and **Paschen** (*n* ↔ 3, near-infrared) series.

Unlike vibrational IR spectra, where the vibrational quantum number changes by one, **Δ*n* is unrestricted**: any change of shell is allowed as long as *l* changes by one, though the lines weaken as Δ*n* grows ([Hydrogen's spectral series in numbers](tut:04#box-spectral-series); [Why Δn is unrestricted](tut:04#box-delta-n)).

<details>
<summary>Level 1 · Picture: hydrogen's spectral series in numbers {#box-spectral-series}</summary>

Because hydrogen orbital energies follow *E*<sub>*n*</sub> = −13.6057/*n*² eV (independent of *l* and *m* when *B* = 0), the photon emitted in a jump from *n*<sub>upper</sub> to *n*<sub>lower</sub> obeys the **Rydberg formula** from general chemistry ([Rydberg 1890](https://doi.org/10.1080/14786449008619945)), written out with its constant in [The Rydberg formula and the Rydberg constant](tut:04#box-rydberg).

> **Simulator vs. real atom:** 109,737 cm⁻¹ is strictly *R*<sub>∞</sub>, the Rydberg constant for an infinitely heavy, motionless ("clamped") nucleus. The simulator uses this value ([Chapter 7, §7.3](tut:07#model-scope)). Real hydrogen has a proton of finite mass, so its *R*<sub>H</sub> = 109,678 cm⁻¹ is 0.05% smaller.
> - Worked example, H<sub>α</sub>: 1/λ = 109,737 × (1/4 − 1/9) ≈ 15,241 cm⁻¹, so λ ≈ 656 nm. With *R*<sub>H</sub> = 109,678 cm⁻¹, λ = 656.47 nm in vacuum. In air it is 656.28 nm, the "656.3 nm" of most tables.
> - The simulator's clamped-nucleus wavelengths are a few hundredths of a percent shorter than the real values quoted below: 121.50 nm (Ly-α), 102.52 nm (Ly-β), 656.11 nm (H<sub>α</sub>, vacuum) and 486.01 nm (H<sub>β</sub>, vacuum). The energies in eV below are the simulator's.

Allowed lines (the selection rules are in §4.3) group into the famous named spectral series seen in hydrogen discharge lamps:
- **Lyman series** (*n* ↔ 1, ultraviolet): **Ly-α** (2p → 1s, 10.204 eV, 121.57 nm in vacuum), **Ly-β** (3p → 1s, 12.094 eV, 102.57 nm).
- **Balmer series** (*n* ↔ 2, visible; [Balmer 1885](https://doi.org/10.1002/andp.18852610506)): **H<sub>α</sub>** (3 → 2, 1.890 eV, **bright red**, 656.28 nm in air), **H<sub>β</sub>** (4 → 2, 2.551 eV, **blue-green**, 486.13 nm in air). *(Wavelength tables for visible lines usually quote **air** values; the ultraviolet lines are quoted in vacuum.)*
- **Paschen series** (*n* ↔ 3, near-infrared): e.g., **Pa-α** (4 → 3, 0.661 eV, 1875 nm).

<details>
<summary>Level 2 · Key idea: the Rydberg formula and the Rydberg constant {#box-rydberg}</summary>

The photon carries away the energy difference of the two levels, *E*<sub>upper</sub> − *E*<sub>lower</sub> = 13.6057 eV × (1/*n*<sub>lower</sub>² − 1/*n*<sub>upper</sub>²). Dividing by *hc* turns this energy into a wavenumber 1/λ, and the Rydberg constant is the 13.6057 eV expressed as a wavenumber:

> 1/λ = *R*<sub>H</sub> (1/*n*<sub>lower</sub>² − 1/*n*<sub>upper</sub>²), &nbsp;&nbsp; *R*<sub>H</sub> ≈ 13.6057 eV / *hc* ≈ 1.097 × 10⁷ m⁻¹ = 109,737 cm⁻¹ &nbsp;&nbsp; (SI)

</details>

</details>

<details>
<summary>Level 1 · Picture: why Δn is unrestricted {#box-delta-n}</summary>

Unlike molecular vibrational IR spectroscopy, **Δ*n* is unrestricted** in electronic transitions. In a vibrating molecule (a harmonic potential), the position *x* links each level only to its two neighbours, which gives the IR rule Δ*v* = ±1. Hydrogen's −1/*r* potential has no such ladder: the radial dipole integral is nonzero for every pair of shells. So any Δ*n* is allowed whenever Δ*l* = ±1. (In this spinless model, a jump with no change of *n*, as in 2s ↔ 2p, has zero photon energy unless a field splits the levels; see [Chapter 2, §2.2](tut:02#normal-zeeman). In real hydrogen, tiny effects this model leaves out (fine structure and the Lamb shift, [Chapter 1](tut:01)) split 2s from 2p slightly even without a field.) The lines still grow weaker as Δ*n* grows, because the radial integral shrinks: it is **1.2903 *a*₀**, **0.5167 *a*₀** and **0.3046 *a*₀** for 1s ↔ 2p, 1s ↔ 3p and 1s ↔ 4p.

</details>

---

## 4.2 Einstein Coefficients (*A*<sub>21</sub>, *B*<sub>12</sub>, *B*<sub>21</sub>) {#einstein-coefficients}

In 1917, before Schrödinger's equation even existed, Albert Einstein analyzed a two-level atom bathed in **blackbody radiation**: the thermal light that fills a closed, hot cavity, like the glow inside an oven ([Einstein 1917](https://archive.org/details/per_physikalische-zeitschrift_physikalische-zeitschrift_1917-03-15_6)). He showed that **three** radiative processes must operate simultaneously:
1. **Absorption** (1 → 2), with coefficient *B*<sub>12</sub>. In chemistry, *B*<sub>12</sub> sets the integrated UV-Vis absorption and the **oscillator strength** of a band.
2. **Stimulated emission** (2 → 1), with coefficient *B*<sub>21</sub>: an incoming photon triggers the atom to emit a clone photon with the same frequency, phase, direction, and polarization.
3. **Spontaneous emission** (2 → 1), with coefficient *A*<sub>21</sub>, occurring even in dark vacuum. It sets the natural **fluorescence lifetime**.

The first two grow with the amount of light at the transition frequency; spontaneous emission needs none. These rate laws hold for broadband light such as sunlight; a laser instead drives the Rabi oscillations of Chapter 5 ([Einstein's three rates](tut:04#box-einstein-rates)).

<details>
<summary>Level 1 · Picture: Einstein's three rates {#box-einstein-rates}</summary>

Picture a two-level atom inside a hot cavity at temperature *T*<sub>th</sub>, like the glow inside an oven. Light at the transition's own frequency, the one whose photon exactly bridges the gap between the two levels, lifts atoms up (absorption) and pushes atoms down (stimulated emission). Each of these two rates grows in proportion to the number of atoms in the level they start from and to the amount of light at that frequency. Spontaneous emission needs no light: its rate depends only on how many atoms are up. When it is the upper level's only way down, it sets the natural **fluorescence lifetime**, one over *A*<sub>21</sub>.

In chemistry, *B*<sub>12</sub> sets the integrated UV-Vis molar absorptivity and the **oscillator strength**, a dimensionless measure of line strength (see [From transition dipole to a UV-Vis spectrum](tut:04#box-uv-vis)).

These rate laws describe **broadband, incoherent** light such as sunlight, a lamp or thermal radiation, whose spectrum is much wider than the line. A narrow, phase-coherent laser instead drives the reversible Rabi oscillations of Chapter 5.

<details>
<summary>Level 2 · Key idea: Einstein's rate laws and relations {#box-einstein-rate-laws}</summary>

In 1917, before Schrödinger's equation even existed, Albert Einstein analyzed a two-level atom bathed in **blackbody radiation**: the thermal light that fills a closed, hot cavity at temperature *T*<sub>th</sub>, like the glow inside an oven ([Einstein 1917](https://archive.org/details/per_physikalische-zeitschrift_physikalische-zeitschrift_1917-03-15_6)). The symbols:
- *E*₂ > *E*₁ are the two energies, and ω₀ = (*E*₂ − *E*₁)/*ħ* is the **Bohr frequency**, the angular frequency of a photon that exactly bridges the gap.
- *g*₁ and *g*₂ are the **degeneracies**: how many quantum states share each energy (for the 1s → 2p line of spinless hydrogen, *g*₁ = 1 and *g*₂ = 3).
- *N*₁ and *N*₂ are the numbers of atoms in levels 1 and 2.
- ρ(ω₀) is the light's **spectral energy density** at the transition: the light energy per unit volume per unit interval of *angular* frequency ω. (Books that use ordinary frequency ν instead get *B* values smaller by 2π.)

He showed that **three** radiative processes must operate simultaneously:
1. **Absorption** (1 → 2): upward transition rate = *N*₁ *B*<sub>12</sub> ρ(ω₀) (in chemistry, *B*<sub>12</sub> sets the integrated UV-Vis molar absorptivity and the **oscillator strength**, a dimensionless measure of line strength defined in [From transition dipole to a UV-Vis spectrum](tut:04#box-uv-vis)).
2. **Stimulated emission** (2 → 1): downward rate = *N*₂ *B*<sub>21</sub> ρ(ω₀); an incoming photon triggers the atom to emit a clone photon with the same frequency, phase, direction, and polarization.
3. **Spontaneous emission** (2 → 1): downward rate = *N*₂ *A*<sub>21</sub>, occurring even in dark vacuum (ρ = 0). When this is the upper level's only way down, it sets the natural **fluorescence lifetime** τ = 1/*A*<sub>21</sub>.

The three coefficients are not independent. Requiring that the atoms and the blackbody light stay in thermal equilibrium at every temperature forces **Einstein's two laws**:

> *g*₁ *B*<sub>12</sub> = *g*₂ *B*<sub>21</sub>, &nbsp;&nbsp;&nbsp;&nbsp; *A*<sub>21</sub> = [*ħ* ω₀³ / (π² *c*³)] *B*<sub>21</sub> &nbsp;&nbsp; (SI)

*(If written per ordinary frequency ν = ω/2π, A<sub>21</sub> / B<sub>21</sub><sup>(ν)</sup> = 8πhν³/c³, the form in most chemistry texts. Some books define B with intensity instead of energy density, which changes it by a further factor of c, so always check the convention before comparing B values ([Hilborn 1982](https://doi.org/10.1119/1.12937)).)*

All three coefficients are proportional to the square of the transition dipole of §4.1 (*A*<sub>21</sub> also carries the factor ω₀³), so within the electric-dipole approximation a line that absorbs strongly also emits quickly, and a transition with **d**<sub>21</sub> = **0** (forbidden) has *A*<sub>21</sub> = *B*<sub>12</sub> = *B*<sub>21</sub> = 0.

</details>

</details>

### Einstein's Relations
The three coefficients are not independent: thermal equilibrium at every temperature ties them together. Absorption and stimulated emission are the same process run in opposite directions, and how strongly a line absorbs fixes how fast its upper level emits ([Detailed balance between two levels](tut:04#box-detailed-balance)). All three grow with the square of the transition dipole of §4.1, so a strong absorber is a fast emitter. Spontaneous emission also speeds up steeply with frequency: ultraviolet excited states live nanoseconds, NMR spins practically never emit, and stimulated emission makes lasers ([Fast UV decay, slow NMR, and lasers](tut:04#box-einstein-practice)).

<details>
<summary>Level 1 · Picture: detailed balance between two levels {#box-detailed-balance}</summary>

Think of the atoms as people on two floors of a building, with one room per quantum state (1 room on the 1s floor, 3 rooms on the 2p floor). They go **up** only when light pushes them (absorption). They come **down** either when light pushes them (stimulated emission) or on their own (spontaneous emission). In thermal equilibrium the number going up each second equals the number coming down each second (**detailed balance**).

Two reminders from general chemistry. **Boltzmann statistics:** rooms on higher floors are less crowded, and the crowding drops steeply as the gap between floors grows or the temperature falls (at very high temperature every room is equally full, so a floor with more rooms holds more people). **Planck's law:** the formula for how much light a hot cavity holds at each colour.

Two clues then fix everything:
- **Very hot (*T*<sub>th</sub> → ∞):** the cavity is flooded with light, so the light-pushed traffic dwarfs the spontaneous trickle, and every room is equally full. Pushed-up and pushed-down traffic must then balance on their own, fixing the ratio of absorption to stimulated emission (it depends on how many rooms each floor has).
- **Any finite temperature:** each lower-floor room is more crowded than each upper-floor room, so light pushes more atoms up than it pushes down. Light alone cannot keep the balance. A third route down that needs no light, spontaneous emission, must make up the difference. Planck's law says exactly how much light there is at each temperature ([Planck 1901](https://doi.org/10.1002/andp.19013090310)), and matching to it fixes how big *A*<sub>21</sub> must be.

**Meaning:** absorption and stimulated emission are the same process run in opposite directions (equally strong per quantum state), and once you know how strongly a line absorbs you also know how fast its upper level emits spontaneously.

<details>
<summary>Level 2 · Key idea: matching detailed balance to Planck's law</summary>

Balancing upward and downward rates *N*₁*B*<sub>12</sub>ρ(ω₀) = *N*₂[*A*<sub>21</sub> + *B*<sub>21</sub>ρ(ω₀)] and inserting Boltzmann's ratio *N*₁/*N*₂ = (*g*₁/*g*₂)*e*<sup>*x*</sup> (with *x* = *ħ*ω₀/(*k*<sub>B</sub>*T*<sub>th</sub>)) gives:

> ρ(ω₀) = *A*<sub>21</sub> / [ (*g*₁*B*<sub>12</sub> / *g*₂) *e*<sup>*x*</sup> − *B*<sub>21</sub> ] &nbsp;&nbsp; (SI)

Planck's blackbody law, ρ(ω) = (*ħ*ω³/π²*c*³)/(*e*<sup>*x*</sup> − 1), says that a hotter cavity holds more and more light, with no limit as the temperature grows (*x* → 0 and *e*<sup>*x*</sup> − 1 → 0). The atom's expression for ρ(ω₀) can only grow without limit if its own denominator also goes to zero there (*e*<sup>*x*</sup> → 1), which requires *g*₁*B*₁₂ = *g*₂*B*₂₁. With that, both formulas have the same shape, so their numerators must agree at all temperatures, which gives the second relation:

> *g*₁ *B*<sub>12</sub> = *g*₂ *B*<sub>21</sub>, &nbsp;&nbsp; *A*<sub>21</sub> / *B*<sub>21</sub> = *ħ*ω₀³ / (π²*c*³) &nbsp;&nbsp; (SI)

Full algebra: [From detailed balance and Planck's law to Einstein's relations](tut:04#box-einstein-relations).

<details>
<summary>Level 3 · Full derivation: from detailed balance and Planck's law to Einstein's relations {#box-einstein-relations}</summary>

**You need:** Boltzmann populations *N*₂/*N*₁ = (*g*₂/*g*₁)*e*<sup>−*ħ*ω₀/(*k*<sub>B</sub>*T*<sub>th</sub>)</sup>, Planck's blackbody law (quoted in Step 4), and the small-*x* expansion *e*<sup>*x*</sup> ≈ 1 + *x* for \|*x*\| ≪ 1.

**Step 1 — Balance the rates.** In equilibrium the upward rate equals the downward rate:

> *N*₁ *B*<sub>12</sub> ρ(ω₀) = *N*₂ [ *A*<sub>21</sub> + *B*<sub>21</sub> ρ(ω₀) ] &nbsp;&nbsp; (SI)

**Step 2 — Solve for ρ.** Move the stimulated term to the left: ρ (*N*₁*B*<sub>12</sub> − *N*₂*B*<sub>21</sub>) = *N*₂*A*<sub>21</sub>. Divide both sides by *N*₂ and by the bracket:

> ρ(ω₀) = *A*<sub>21</sub> / [ (*N*₁/*N*₂) *B*<sub>12</sub> − *B*<sub>21</sub> ] &nbsp;&nbsp; (SI)

**Step 3 — Insert Boltzmann statistics.** From general chemistry, *N*₂/*N*₁ = (*g*₂/*g*₁) *e*<sup>−*ħ*ω₀/(*k*<sub>B</sub>*T*<sub>th</sub>)</sup>, so *N*₁/*N*₂ = (*g*₁/*g*₂) *e*<sup>*x*</sup> with the shorthand *x* = *ħ*ω₀/(*k*<sub>B</sub>*T*<sub>th</sub>):

> ρ(ω₀) = *A*<sub>21</sub> / [ (*g*₁*B*<sub>12</sub> / *g*₂) *e*<sup>*x*</sup> − *B*<sub>21</sub> ] &nbsp;&nbsp; (SI)

**Step 4 — Planck's law.** This is a quoted result, not derived here; Planck found it in 1900 by assuming light energy comes in packets *ħ*ω:

> ρ(ω) = (*ħ*ω³ / π²*c*³) / (*e*<sup>*x*</sup> − 1), &nbsp;&nbsp; *x* = *ħ*ω/(*k*<sub>B</sub>*T*<sub>th</sub>) &nbsp;&nbsp; (SI)

**Step 5 — Match at very high temperature (*T*<sub>th</sub> → ∞).** Then *x* → 0 and *e*<sup>*x*</sup> → 1. In Planck's law the denominator *e*<sup>*x*</sup> − 1 ≈ *x* → 0, so ρ ≈ (*ħ*ω³/π²*c*³)(*k*<sub>B</sub>*T*<sub>th</sub>/*ħ*ω) = ω²*k*<sub>B</sub>*T*<sub>th</sub>/(π²*c*³), the classical **Rayleigh–Jeans law**, which grows without bound as *T*<sub>th</sub> grows (a very hot cavity is flooded with light). In Step 3 the denominator tends to (*g*₁*B*<sub>12</sub>/*g*₂) − *B*<sub>21</sub>, a fixed number, because *A*<sub>21</sub>, *B*<sub>12</sub>, *B*<sub>21</sub> are properties of the atom and do not depend on temperature. The only way the Step 3 expression can also blow up is if that fixed number is zero:

> *g*₁*B*<sub>12</sub>/*g*₂ − *B*<sub>21</sub> = 0 &nbsp; ⇒ &nbsp; *g*₁ *B*<sub>12</sub> = *g*₂ *B*<sub>21</sub> &nbsp;&nbsp; (SI)

Physically: at huge light intensity the stimulated terms dominate, and they must balance by themselves.

**Step 6 — Put this back into Step 3.** Replace *g*₁*B*<sub>12</sub>/*g*₂ by *B*<sub>21</sub> and factor it out:

> ρ(ω₀) = *A*<sub>21</sub> / [ *B*<sub>21</sub> *e*<sup>*x*</sup> − *B*<sub>21</sub> ] = (*A*<sub>21</sub>/*B*<sub>21</sub>) / (*e*<sup>*x*</sup> − 1) &nbsp;&nbsp; (SI)

**Step 7 — Compare with Planck's law at any temperature.** Both have the same denominator *e*<sup>*x*</sup> − 1, so the numerators must be equal:

> *A*<sub>21</sub> / *B*<sub>21</sub> = *ħ*ω₀³ / (π²*c*³) &nbsp;&nbsp; (SI)

**Step 8 — The same law per ordinary frequency.** The energy in a small band is the same whichever variable you use, ρ<sub>ν</sub> *d*ν = ρ<sub>ω</sub> *d*ω. Since *d*ω = 2π *d*ν, ρ<sub>ν</sub> = 2πρ<sub>ω</sub>. The absorption rate must also be the same, *B*<sup>(ν)</sup>ρ<sub>ν</sub> = *B*ρ<sub>ω</sub>, so *B*<sup>(ν)</sup> = *B*/(2π) and

> *A*<sub>21</sub>/*B*<sub>21</sub><sup>(ν)</sup> = 2π · *ħ*ω₀³/(π²*c*³) = 2π · (*h*/2π)(2πν)³/(π²*c*³) = 8π*h*ν³/*c*³ &nbsp;&nbsp; (SI)

**Check:** 8π*h*ν³/*c*³ is the standard textbook form of Einstein's *A*/*B* ratio. ✓ And the Step 5 limit is sound numerically: at *x* = 0.01 Planck's factor 1/(*e*<sup>*x*</sup> − 1) = 99.50, within 0.5% of the Rayleigh–Jeans value 1/*x* = 100, and both grow without bound as *x* → 0. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: fast UV decay, slow NMR, and lasers {#box-einstein-practice}</summary>

**What this means in practice:** *A*<sub>21</sub>/*B*<sub>21</sub> grows as ω³, and *A*<sub>21</sub> itself scales as ω₀³ times \|**d**<sub>21</sub>\|². So at comparable dipole strength, decay speeds up steeply with frequency. At high frequency (UV), spontaneous emission is fast, so excited states live only nanoseconds. At radio frequencies (NMR), spontaneous emission is practically absent: the frequency is low and the nuclear magnetic dipole is tiny. Nuclear spins relax instead through their surroundings, the spin–lattice (*T*₁) and spin–spin (*T*₂) relaxation of NMR. Stimulated emission has its own payoff: the emitted photon is an identical clone of the incoming one, which is the principle of laser action. A laser needs more atoms *per quantum state* in the upper level than in the lower one (a **population inversion**), which ordinary thermal populations never give.

</details>

<details>
<summary>Level 1 · Picture: from transition dipole to a UV-Vis spectrum {#box-uv-vis}</summary>

- Chemists summarize a line's strength by the dimensionless **oscillator strength** *f*. Hydrogen's Lyman-α line (1s → 2p) has *f* ≈ **0.416**: a strong, fully allowed line. For a one-electron atom the oscillator strengths of all transitions out of the ground state (including those that ionize the atom) add up to exactly 1 (the Thomas–Reiche–Kuhn sum rule: [Thomas 1925](https://doi.org/10.1007/BF01558908); [Reiche & Thomas 1925](https://doi.org/10.1007/BF01328494); [Kuhn 1925](https://doi.org/10.1007/BF01328322)), so Lyman-α alone carries about 42% of hydrogen's total absorption. Forbidden transitions have *f* ≈ 0; weak, "partly forbidden" bands have *f* ~ 10⁻³–10⁻⁵.
- In solution, **Beer–Lambert** absorbance is Abs = ε *c* ℓ (molar absorptivity ε in L mol⁻¹ cm⁻¹, not to be confused with the polarization vector **ε**; concentration *c*, path length ℓ). Absorbance is defined by Abs = −log₁₀(*I*/*I*₀), the logarithm of incident over transmitted light intensity, so an absorbance of 0.5 lets 10<sup>−0.5</sup>, about 32%, of the light through. The area under an absorption band measures *f* directly, so a large transition dipole means a large ε and a strong band.

<details>
<summary>Level 2 · Key idea: oscillator strength from the transition dipole {#box-oscillator-strength}</summary>

> **Connecting to a UV-Vis Spectrum: Oscillator Strength *f* and Beer–Lambert:**
> - Chemists summarize a line's strength by the dimensionless **oscillator strength**. For absorption from a non-degenerate lower level such as 1s (atomic units): *f* = ⅔ Δ*E* \|**d**<sub>21</sub>\|², summed over the upper level's *m* states. For hydrogen Lyman-α (1s → 2p) the angular parts sum to 1, Δ*E* = 3/8 Ha, and *f* = ⅔ × (3/8) × 1.2903² ≈ **0.416**: a strong, fully allowed line. For a one-electron atom the oscillator strengths of all transitions out of the ground state (including those that ionize the atom) add up to exactly 1 (the Thomas–Reiche–Kuhn sum rule: [Thomas 1925](https://doi.org/10.1007/BF01558908); [Reiche & Thomas 1925](https://doi.org/10.1007/BF01328494); [Kuhn 1925](https://doi.org/10.1007/BF01328322)), so Lyman-α alone carries about 42% of hydrogen's total absorption. Forbidden transitions have *f* ≈ 0; weak, "partly forbidden" bands have *f* ~ 10⁻³–10⁻⁵.
> - In solution, **Beer–Lambert** absorbance is Abs = ε *c* ℓ (molar absorptivity ε in L mol⁻¹ cm⁻¹, not to be confused with the polarization vector **ε**; concentration *c*, path length ℓ). Absorbance is defined by Abs = −log₁₀(*I*/*I*₀), the logarithm of incident over transmitted light intensity, so Abs = 0.5 lets 10<sup>−0.5</sup>, about 32%, of the light through. The area under an absorption band measures *f* directly: *f* ≈ 4.32 × 10⁻⁹ ∫ ε(ν̃) *d*ν̃ (ν̃ is the wavenumber in cm⁻¹, as in [Chapter 3](tut:03)). So a large transition dipole means a large ε and a strong band.

For absorption from a non-degenerate lower level, in atomic units:

> *f* = ⅔ Δ*E* \|**d**<sub>21</sub>\|² &nbsp;&nbsp; (a.u.)

</details>

</details>

### The Spontaneous Decay Rate Γ = *A*<sub>21</sub> (Weisskopf–Wigner)
An excited atom emits even in darkness, because empty space is never quite empty. The **decay rate** Γ, the probability per second of emitting, grows as the cube of the frequency times the square of the transition dipole. Hydrogen's 2p level decays at 6.27 × 10⁸ per second, a **lifetime** of 1.6 ns ([Spontaneous decay and the 2p lifetime](tut:04#box-decay-picture)). A level with several ways down lives shorter: 3s lives 158 ns, 3p only 5.3 ns ([Partial and total lifetimes](tut:04#box-partial-total)). The **Single photon** panel shows these numbers.

<details>
<summary>Level 1 · Picture: spontaneous decay and the 2p lifetime {#box-decay-picture}</summary>

Why does an excited atom in total darkness emit at all? The answer comes from **quantum electrodynamics (QED)**, the quantum theory of light ([Dirac 1927](https://doi.org/10.1098/rspa.1927.0039)). Even empty space holds every possible light wave (each one is called a **mode**) in its lowest-energy state. These **vacuum fluctuations** nudge an excited atom into emitting. **Weisskopf–Wigner theory** is the QED calculation of the resulting rate and of the exponential decay it produces ([Weisskopf & Wigner 1930](https://doi.org/10.1007/BF01336768)). Einstein's relation gives the same rate without QED: compute *B*<sub>21</sub> from the Schrödinger equation and multiply by *ħ*ω₀³/(π²*c*³) (see [*B*₁₂ from the Schrödinger equation and *A*₂₁ from Einstein's relation](tut:04#box-a21-from-b12)).

**In words:** the decay rate grows as the cube of the transition frequency times the square of the transition dipole. The **decay rate** Γ is the probability per second that the excited atom emits; it equals *A*<sub>21</sub> when there is a single way down.

For **Lyman-α (2p → 1s)** the rate is 6.268 × 10⁸ s⁻¹ (natural linewidth 99.76 MHz), a lifetime of 1.595 ns, and about 3.94 × 10⁶ optical cycles fit into one lifetime. The real atom, with the proton's finite mass, has 6.265 × 10⁸ s⁻¹ and 1.596 ns ([Wiese & Fuhr 2009](https://doi.org/10.1063/1.3077727)).

A short lifetime means a broad line: the natural linewidth is Δν = Γ/2π, the time–bandwidth trade-off of [T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8). In real spectra this natural width is normally hidden under Doppler and collision broadening (the spread caused by the atoms' thermal motion and by collisions).

<details>
<summary>Level 2 · Key idea: the Weisskopf–Wigner decay-rate formula {#box-ww-formula}</summary>

For one upper sublevel decaying into one lower level:

> *A*<sub>21</sub> = Γ = ω₀³ \|*d*\|² / (3π ε₀ *ħ* *c*³) &nbsp;&nbsp; (SI)

> *A*<sub>21</sub> = (4/3) α³ ω₀³ [ max(*l*<sub>u</sub>, *l*<sub>l</sub>) / (2*l*<sub>u</sub> + 1) ] [ ∫₀<sup>∞</sup> *r*³ *R*<sub>l</sub>(*r*) *R*<sub>u</sub>(*r*) *dr* ]² &nbsp;&nbsp; (a.u.)

Here:
- \|*d*\|² is *e*²\|**d**<sub>21</sub>\|² summed over all final *m* sublevels (*e* = 1 in atomic units).
- The subscripts u and l mean upper and lower level, and the squared bracket in the atomic-unit formula is the radial integral of §4.1, with *R*<sub>l</sub> and *R*<sub>u</sub> the radial functions of the lower and upper level.
- α ≈ 1/137.036 is the fine-structure constant (1/*c* in atomic units, where also 4πε₀ = *ħ* = 1); the rate then comes out in units of 1/(2.4189 × 10⁻¹⁷ s).

The angular factor max(*l*<sub>u</sub>, *l*<sub>l</sub>)/(2*l*<sub>u</sub> + 1) is a quoted result. **Intuition:** the total angular coupling between the two levels, summed over all their sublevels, is max(*l*<sub>u</sub>, *l*<sub>l</sub>) (in units of the squared radial integral), and it is shared equally among the 2*l*<sub>u</sub> + 1 upper sublevels, so every upper sublevel decays at the same rate. For 2p → 1s, *l*<sub>u</sub> = 1 and *l*<sub>l</sub> = 0, so the factor is 1/3: a 2p<sub>*z*</sub> electron, for example, can reach 1s only through the *z* component of **r**, one direction out of three. For 3d → 2p, *l*<sub>u</sub> = 2 and *l*<sub>l</sub> = 1, so the total coupling is 2, shared among 2 × 2 + 1 = 5 upper sublevels: the factor is 2/5.

Plugging in **Lyman-α (2p → 1s)** (ω₀ = 3/8 Ha, factor 1/3, radial integral 1.2903) gives:
- Γ = 6.268 × 10⁸ s⁻¹ (natural linewidth 99.76 MHz)
- Lifetime τ = 1.595 ns (the real atom, with the proton's finite mass, has Γ = 6.265 × 10⁸ s⁻¹ and τ = 1.596 ns; [Wiese & Fuhr 2009](https://doi.org/10.1063/1.3077727))
- Optical cycles in one lifetime: *N* = ω₀/(2πΓ) ≈ 3.94 × 10⁶

The first formula is derived in [B₁₂ from the Schrödinger equation and A₂₁ from Einstein's relation](tut:04#box-a21-from-b12). When an upper level *i* has several lower channels *f*, the **true lifetime** of a level is 1/Γ<sub>tot</sub>, where the total decay rate Γ<sub>tot</sub> = ∑<sub>*f*<*i*</sub> *A*<sub>*i*→*f*</sub> adds up all lower channels *f* of the upper level *i*.

</details>

</details>

<details>
<summary>Level 1 · Picture: Einstein's shortcut from absorption to emission</summary>

Computing spontaneous emission head-on needs the quantum theory of light, because what triggers it is the vacuum's own light. Einstein's relation offers a shortcut: work out how fast an ordinary light wave drives *absorption*, which needs only Chapter 1's Schrödinger equation, and his relation hands you the spontaneous rate for free.

- **One frequency, in step.** Light exactly at resonance pushes the atom in step, cycle after cycle, so the excited amplitude grows steadily and the probability grows as the square of the elapsed time. Slightly off resonance, the pushes drift out of step and the gain stalls and reverses, like pushing a swing at the wrong rhythm.
- **Many frequencies, a steady rate.** Lamp or thermal light is a crowd of frequencies with random phases, so their probabilities simply add. As time goes on fewer of them stay in step (the window of "close enough" frequencies narrows), but those that do push the probability up ever faster. The two effects balance into a constant probability per second: a **rate**, proportional to how much light sits at the resonance and to the *square* of the transition dipole (a probability is an amplitude squared).
- **Why spontaneous emission grows as the cube of the frequency.** Einstein's factor counts how many light waves of nearby frequency empty space offers to emit into (their number grows as the square of the frequency) times the energy each photon carries (one more power of the frequency). That is why ultraviolet transitions decay in nanoseconds while radio-frequency ones essentially never decay spontaneously.

<details>
<summary>Level 2 · Key idea: the absorption rate from the Schrödinger equation, then A₂₁ from Einstein</summary>

Shine a weak single-frequency wave ℰ₀ **ε̂** cos ω*t* (**ε̂** a real unit polarization vector) on an atom in ψ₁. While the excited probability is still small the atom is essentially still in ψ₁, so the Schrödinger equation gives the amplitude of ψ₂ in one go (**first-order perturbation theory**). Write cos ω*t* as half of *e*<sup>−*i*ω*t*</sup> plus half of *e*<sup>+*i*ω*t*</sup>. The relative phase between the ψ₁ and ψ₂ parts of the atom's wavefunction turns at the Bohr frequency ω₀, as *e*<sup>−*i*ω₀*t*</sup>; only the half of the light that turns the same way keeps building up, while the other half averages out within an optical cycle. With the **detuning** Δ = ω − ω₀ (light frequency minus atomic frequency), the excited probability after a time *t* is

> *P*₂(*t*) = (*e*ℰ₀ \|**ε̂** · **d**<sub>21</sub>\| / *ħ*)² sin²(Δ*t*/2) / Δ² &nbsp;&nbsp; (SI)

At resonance (Δ → 0) this grows as *t*²; off resonance it oscillates. For broadband light, add the probabilities of all frequency slices: a slice of width *d*ω carries energy density ρ(ω) *d*ω = ½ε₀ℰ₀². The window sin²(Δ*t*/2)/Δ² has height *t*²/4 and width about 2π/*t*, so its area grows only as *t* (it equals π*t*/2). The summed probability therefore grows linearly in time, which is a constant rate. Averaging over light arriving from all directions with all polarizations replaces \|**ε̂** · **d**<sub>21</sub>\|² by \|**d**<sub>21</sub>\|²/3 (each of *x*, *y*, *z* gets a third). The rate per unit energy density is Einstein's absorption coefficient:

> *B*<sub>12</sub> = π *e*² \|**d**<sub>21</sub>\|² / (3 ε₀ *ħ*²) &nbsp;&nbsp; (SI, ρ per unit angular frequency)

For one upper and one lower sublevel (*g*₁ = *g*₂ = 1) Einstein's relations give *B*<sub>21</sub> = *B*<sub>12</sub>, and therefore

> *A*<sub>21</sub> = [*ħ*ω₀³/(π²*c*³)] *B*<sub>21</sub> = ω₀³ *e*² \|**d**<sub>21</sub>\|² / (3π ε₀ *ħ* *c*³) &nbsp;&nbsp; (SI)

This is the Weisskopf–Wigner rate for one final sublevel; each final sublevel is a separate way down, so summing over them gives the \|*d*\|² of the main formula. Full algebra: [*B*₁₂ from the Schrödinger equation and *A*₂₁ from Einstein's relation](tut:04#box-a21-from-b12).

<details>
<summary>Level 3 · Full derivation: B₁₂ from the Schrödinger equation and A₂₁ from Einstein's relation {#box-a21-from-b12}</summary>

**You need:** [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (expanding Ψ in orthonormal eigenstates; matrix elements *V*<sub>*jk*</sub> = ⟨ψ<sub>*j*</sub>\|*V*\|ψ<sub>*k*</sub>⟩), [T1 · Complex numbers & Euler's formula](tut:08#T1) (cos α = (*e*<sup>*i*α</sup> + *e*<sup>−*i*α</sup>)/2, \|*e*<sup>*i*α</sup>\| = 1), [T3 · First-order linear ODEs](tut:08#T3) (integrating *dc*/*dt* = *f*(*t*)), [T6 · Radial integrals & odd/even symmetry](tut:08#T6) (an orbital of definite parity has ⟨ψ\|**r**\|ψ⟩ = 0), the intensity *I* = ½*c*ε₀ℰ₀² of a light wave from [Evaluating I = ½cε₀ℰ₀²](tut:03#box-area-intensity) (its cycle-averaged energy density is *u* = *I*/*c* = ½ε₀ℰ₀²), Einstein's relations from [From detailed balance and Planck's law to Einstein's relations](tut:04#box-einstein-relations), and the area ∫ sin²*x*/*x*² *dx* = π over the whole line ([T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8), derived in [The area under sin²x/x² is π](tut:08#box-t8-sinc)). A dot over a symbol means *d*/*dt*.

**Step 1 — Expand in the two states.** Write Ψ = *c*₁(*t*) *e*<sup>−*iE*₁*t*/*ħ*</sup> ψ₁ + *c*₂(*t*) *e*<sup>−*iE*₂*t*/*ħ*</sup> ψ₂ (with *Ĥ*₀ψ<sub>*k*</sub> = *E*<sub>*k*</sub>ψ<sub>*k*</sub>) and put it into *iħ* ∂Ψ/∂*t* = [*Ĥ*₀ + *V*(*t*)]Ψ with *V*(*t*) = *e* **r** · **ℰ**(*t*). By the product rule, *iħ* times the derivative of each phase factor gives *E*<sub>*k*</sub>*c*<sub>*k*</sub>*e*<sup>−*iE*<sub>*k*</sub>*t*/*ħ*</sup>ψ<sub>*k*</sub>, which cancels *Ĥ*₀ acting on that term. What remains is

> *iħ* [ *ċ*₁ *e*<sup>−*iE*₁*t*/*ħ*</sup> ψ₁ + *ċ*₂ *e*<sup>−*iE*₂*t*/*ħ*</sup> ψ₂ ] = *V*(*t*) [ *c*₁ *e*<sup>−*iE*₁*t*/*ħ*</sup> ψ₁ + *c*₂ *e*<sup>−*iE*₂*t*/*ħ*</sup> ψ₂ ] &nbsp;&nbsp; (SI)

**Step 2 — Pick out the ψ₂ part.** Multiply by ψ₂<sup>∗</sup> and integrate over all space. Orthonormality (⟨ψ₂\|ψ₁⟩ = 0, ⟨ψ₂\|ψ₂⟩ = 1) removes ψ₁ on the left: *iħ* *ċ*₂ *e*<sup>−*iE*₂*t*/*ħ*</sup> = *c*₁ *V*<sub>21</sub> *e*<sup>−*iE*₁*t*/*ħ*</sup> + *c*₂ *V*<sub>22</sub> *e*<sup>−*iE*₂*t*/*ħ*</sup>. The diagonal term vanishes, *V*<sub>22</sub> = *e* **ℰ** · ⟨ψ₂\|**r**\|ψ₂⟩ = 0, because ψ₂ has definite parity. Multiplying by *e*<sup>*iE*₂*t*/*ħ*</sup>/(*iħ*) and using ω₀ = (*E*₂ − *E*₁)/*ħ*:

> *ċ*₂ = −(*i*/*ħ*) *V*<sub>21</sub>(*t*) *e*<sup>*i*ω₀*t*</sup> *c*₁ &nbsp;&nbsp; (SI)

**Step 3 — Weak light.** Start in ψ₁: *c*₁(0) = 1, *c*₂(0) = 0. While *c*₂ stays tiny, *c*₁ ≈ 1 (first-order perturbation theory). For **ℰ**(*t*) = ℰ₀ **ε̂** cos ω*t* the matrix element is *V*<sub>21</sub> = *e*ℰ₀ (**ε̂** · **d**<sub>21</sub>) cos ω*t* with **d**<sub>21</sub> = ⟨ψ₂\|**r**\|ψ₁⟩. Writing cos ω*t* = (*e*<sup>*i*ω*t*</sup> + *e*<sup>−*i*ω*t*</sup>)/2:

> *ċ*₂ = −[*i e* ℰ₀ (**ε̂** · **d**<sub>21</sub>)/(2*ħ*)] [ *e*<sup>*i*(ω₀ + ω)*t*</sup> + *e*<sup>*i*(ω₀ − ω)*t*</sup> ] &nbsp;&nbsp; (SI)

**Step 4 — Keep the slow term.** The first exponential turns at ω₀ + ω ≈ 2ω₀; its positive and negative half-cycles cancel, so its time integral never exceeds about 1/ω₀. The second turns at ω₀ − ω = −Δ, slow because the detuning Δ = ω − ω₀ is small, and keeps building up. Dropping the first (the **rotating-wave approximation**) and integrating from 0 to *t*:

> *c*₂(*t*) = −[*i e* ℰ₀ (**ε̂** · **d**<sub>21</sub>)/(2*ħ*)] ∫₀<sup>*t*</sup> *e*<sup>−*i*Δ*t*′</sup> *dt*′ = −[*i e* ℰ₀ (**ε̂** · **d**<sub>21</sub>)/(2*ħ*)] (*e*<sup>−*i*Δ*t*</sup> − 1)/(−*i*Δ) &nbsp;&nbsp; (SI)

**Step 5 — Square it.** The factors *i* have modulus 1, and by Euler's formula \|*e*<sup>−*i*Δ*t*</sup> − 1\|² = (cos Δ*t* − 1)² + sin²Δ*t* = 2 − 2 cos Δ*t* = 4 sin²(Δ*t*/2) (using cos Δ*t* = 1 − 2 sin²(Δ*t*/2)). So

> *P*₂(*t*) = \|*c*₂\|² = [*e*²ℰ₀²\|**ε̂** · **d**<sub>21</sub>\|²/(4*ħ*²)] · 4 sin²(Δ*t*/2)/Δ² = (*e*²ℰ₀²\|**ε̂** · **d**<sub>21</sub>\|²/*ħ*²) sin²(Δ*t*/2)/Δ² &nbsp;&nbsp; (SI)

At exact resonance sin(Δ*t*/2) ≈ Δ*t*/2, so *P*₂ ≈ (*e*ℰ₀\|**ε̂** · **d**<sub>21</sub>\|*t*/(2*ħ*))², growing as *t*².

**Step 6 — Broadband light.** One wave has cycle-averaged energy density *u* = ½ε₀ℰ₀², so ℰ₀² = 2*u*/ε₀. Lamp or thermal light is a continuum of such waves with random phases. The slice between ω and ω + *d*ω has *u* = ρ(ω) *d*ω, and because the phases are random the cross terms between slices average to zero and the slices' probabilities add:

> *P*₂(*t*) = (2*e*²\|**ε̂** · **d**<sub>21</sub>\|²/(ε₀*ħ*²)) ∫ ρ(ω) [sin²(Δ*t*/2)/Δ²] *d*ω &nbsp;&nbsp; (SI)

**Step 7 — The narrowing window.** As a function of ω, sin²(Δ*t*/2)/Δ² has a peak of height *t*²/4 at Δ = 0 and first zeros at Δ = ±2π/*t*. Once *t* is long enough that ρ(ω) is nearly constant across this window (the light's spectrum is much wider than 2π/*t*), take ρ(ω₀) outside and extend the limits to ±∞. Since ω = ω₀ + Δ, integrating over all ω is the same as integrating over all Δ. Substitute *x* = Δ*t*/2, so Δ² = 4*x*²/*t*² and *d*Δ = (2/*t*) *dx*:

> ∫ sin²(Δ*t*/2)/Δ² *d*Δ = ∫ [sin²*x* · *t*²/(4*x*²)] (2/*t*) *dx* = (*t*/2) ∫ sin²*x*/*x*² *dx* = π*t*/2

**Step 8 — A constant rate.** Put this into Step 6: *P*₂(*t*) = (2*e*²\|**ε̂** · **d**<sub>21</sub>\|²/(ε₀*ħ*²)) ρ(ω₀) (π*t*/2) = (π*e*²\|**ε̂** · **d**<sub>21</sub>\|²/(ε₀*ħ*²)) ρ(ω₀) *t*. The probability grows in proportion to time, so the probability per second *W*<sub>12</sub> = *P*₂/*t* = (π*e*²\|**ε̂** · **d**<sub>21</sub>\|²/(ε₀*ħ*²)) ρ(ω₀) is constant.

**Step 9 — Light from all directions.** Write \|**ε̂** · **d**<sub>21</sub>\|² = Σ<sub>*i*,*j*</sub> ε<sub>*i*</sub> ε<sub>*j*</sub> *d*<sub>*i*</sub> *d*<sub>*j*</sub><sup>∗</sup> with *i*, *j* ∈ {*x*, *y*, *z*}. For isotropic, unpolarized light **ε̂** points in a random direction. Since ε<sub>*x*</sub>² + ε<sub>*y*</sub>² + ε<sub>*z*</sub>² = 1 and no axis is special, each square averages to 1/3; each cross term such as ε<sub>*x*</sub>ε<sub>*y*</sub> averages to zero, because ε<sub>*x*</sub> → −ε<sub>*x*</sub> is just as likely. So \|**ε̂** · **d**<sub>21</sub>\|² averages to (\|*d*<sub>*x*</sub>\|² + \|*d*<sub>*y*</sub>\|² + \|*d*<sub>*z*</sub>\|²)/3 = \|**d**<sub>21</sub>\|²/3, and

> *B*<sub>12</sub> = *W*<sub>12</sub>/ρ(ω₀) = π *e*² \|**d**<sub>21</sub>\|² / (3 ε₀ *ħ*²) &nbsp;&nbsp; (SI)

**Step 10 — Einstein's relations.** For one upper and one lower sublevel, *g*₁ = *g*₂ = 1, so *B*<sub>21</sub> = *B*<sub>12</sub> and

> *A*<sub>21</sub> = [*ħ*ω₀³/(π²*c*³)] · π*e*²\|**d**<sub>21</sub>\|²/(3ε₀*ħ*²) = ω₀³ *e*² \|**d**<sub>21</sub>\|² / (3π ε₀ *ħ* *c*³) &nbsp;&nbsp; (SI)

Each lower sublevel is a separate way down, so the upper sublevel's total rate into a lower level sums \|**d**<sub>21</sub>\|² over the lower sublevels. In atomic units (*e* = *ħ* = 1, 4πε₀ = 1 so 1/(3πε₀) = 4/3, and *c* = 1/α) this reads *A*<sub>21</sub> = (4/3) α³ ω₀³ \|*d*\|².

**Check:** units first. *e*²\|**d**\|²/(ε₀*ħ*²) has units C² m² / (C² J⁻¹ m⁻¹ · J² s²) = m³ J⁻¹ s⁻², and multiplying by ρ (J s m⁻³) gives s⁻¹, a rate. ✓ Then Lyman-α from \|2p, 0⟩: only *z* contributes, so \|*d*\|² = (0.7449 *a*₀)² = 0.5549 *a*₀² (the radial 1.2903² times the angular 1/3). With ω₀ = 3/8 Ha, *A* = (4/3)(1/137.036)³(3/8)³(0.5549) = 1.516 × 10⁻⁸ atomic units of rate; dividing by the atomic unit of time, 2.4189 × 10⁻¹⁷ s, gives 6.27 × 10⁸ s⁻¹, the Weisskopf–Wigner value. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: partial and total lifetimes {#box-partial-total}</summary>

> **Partial vs. Total Excited-State Lifetime:** The **partial lifetime** of one decay channel is 1/*A* of that channel alone. The **true lifetime** of a level is 1/Γ<sub>tot</sub>, where the total decay rate Γ<sub>tot</sub> adds up the rates *A*<sub>*i*→*f*</sub> of all lower channels *f* of the upper level *i* ([The Weisskopf–Wigner decay-rate formula](tut:04#box-ww-formula)). For **2p**, **1s** is the *only* lower E1-allowed level, so the single channel rate equals the total decay rate. Above *n* = 2, several channels compete: **3p** decays mainly to **1s** in the UV (Ly-β, ≈ 102.6 nm) and only sometimes to **2s** (red Balmer H<sub>α</sub>, 656.3 nm in air).
>
> | Upper level | Downward channels (*A* in s⁻¹) | Total Γ<sub>tot</sub> (s⁻¹) | True lifetime τ = 1/Γ<sub>tot</sub> | Partial lifetime of the red H<sub>α</sub> channel |
> | :--- | :--- | :--- | :--- | :--- |
> | **2p** | 2p → 1s: 6.268 × 10⁸ | 6.268 × 10⁸ | 1.595 ns | none (no H<sub>α</sub> channel) |
> | **3s** | 3s → 2p: 6.317 × 10⁶ | 6.317 × 10⁶ | 158.3 ns | 158.3 ns (3s → 2p) |
> | **3p** | 3p → 1s: 1.673 × 10⁸; 3p → 2s: 2.246 × 10⁷ | 1.90 × 10⁸ | 5.3 ns | 44.5 ns (3p → 2s) |
>
> Even within the same Balmer H<sub>α</sub> energy (656.3 nm), the **3s → 2p** channel is ~3.5× slower than the **3p → 2s** channel. Be careful which number is the real lifetime:
> - **3s** can only decay to 2p, so its partial lifetime *is* its true lifetime: τ(3s) = **158 ns**.
> - **3p** decays mostly to 1s (*A* = 1.67 × 10⁸ s⁻¹) and only sometimes to 2s, so Γ<sub>tot</sub> = 1.673 × 10⁸ + 0.225 × 10⁸ ≈ 1.90 × 10⁸ s⁻¹ and τ(3p) ≈ **5.3 ns**—much shorter than the 44.5 ns partial value. About 12% of 3p atoms emit the red H<sub>α</sub> photon (the branching ratio of that channel, 0.225/1.90 ≈ 0.12).

</details>

<details>
<summary>How the app handles stimulated vs. spontaneous emission (app details)</summary>

In `electron_orbitals.html`, the **Single photon** panel shows these quantities for the selected transition. It uses the upper level's total decay rate Γ<sub>tot</sub>, summed over all its downward channels:
- the total decay rate Γ<sub>tot</sub> and the natural lifetime τ = 1/Γ<sub>tot</sub>;
- the linewidth Δν = Γ<sub>tot</sub>/2π (the line's full width at half height, in Hz);
- the number of optical cycles *N* = ω₀/(2πΓ<sub>tot</sub>) that fit into one lifetime;
- the **branching ratio** Γ<sub>*b*</sub>/Γ<sub>tot</sub> of the selected channel *b*: the fraction of decays that go that way.

Both **`Coherent EM wave`** and **`Single photon`** set up an **incoming** radiation field hitting the atom. `stim. emit` in the transition menu therefore drives stimulated downward emission, never spontaneous emission: true spontaneous decay needs the vacuum fluctuations of quantum electrodynamics (QED), which the simulation does not contain. What **Single photon** mode does instead:
- it displays the physical spontaneous decay rate of the upper level, Γ<sub>tot</sub> (with τ, linewidth and *N*), and the branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> of the selected channel;
- it caps the excitation at one quantum;
- it reports **Branch match**: how much of the initial state and of your polarization **ε** projects onto the one dipole channel **ε**<sub>int</sub> that drives the selected transition. Polarization with the wrong handedness gives `0%`; click **Match** to auto-select the valid polarization;
- it sends in the time-reversed emission wavepacket.

The animation shows the branch where the photon is absorbed (or stimulates emission), ending 100% in the target. For absorption, the note reports how likely that branch really is (Chapter 6, §§6.1–6.3). For stimulated emission it gives no odds: that process involves two photons, which the app's single-photon model does not cover.

</details>

---

## 4.3 Deriving the Selection Rules (Δ*l* = ±1 and Δ*m* = 0, ±1)

Why are some transitions bright and others strictly forbidden? The angular integral of §4.1 vanishes unless *l* changes by exactly one, Δ*l* = ±1, and *m* changes by the photon's own *z*-component: Δ*m* = 0 for π (*z*-polarized) light, +1 for σ⁺ and −1 for σ⁻ absorption. **Meaning:** an electric-dipole photon carries exactly one unit of angular momentum, so *l* can change by at most one. The dipole coupling also changes sign when space is turned inside out, which forces the orbital's parity to flip, so *l* cannot stay the same ([Where the selection rules come from](tut:04#box-rules-glance)).

<details>
<summary>Level 1 · Picture: where the selection rules come from {#box-rules-glance}</summary>

- Each photon carries one unit *ħ* of angular momentum, so *l* can change by at most one.
- The orbital's **parity** (even or odd when every point is sent through the nucleus, **r** → −**r**) must also flip, which rules out Δ*l* = 0. Together these leave Δ*l* = ±1.
- The photon's angular-momentum component along *z* is +*ħ* for σ⁺, −*ħ* for σ⁻ (the two circular polarizations of [Chapter 3](tut:03)) and 0 for π (*z*-linear) light; in absorption, Δ*m* equals it.
- Light acts on the electron's position, not its spin, so in molecules it does not flip the electron spin.

The two subsections that follow prove the rules, and §4.4 follows the photon's angular momentum through absorption and emission.

<details>
<summary>Level 2 · Key idea: the selection rules in symbols {#box-rules-symbols}</summary>

The angular integral of §4.1 vanishes unless both of these hold:

> Δ*l* = *l*₂ − *l*₁ = ±1, &nbsp;&nbsp; Δ*m* = *m*₂ − *m*₁ = 0 (π, *z*-polarized), +1 (σ⁺ absorption), −1 (σ⁻ absorption)

**Meaning:** an electric-dipole photon carries exactly one unit of angular momentum. So *l* can change by at most one, and *m* changes by the photon's own *z*-component (σ⁺, σ⁻ and π are the circular and *z*-linear polarizations of [Chapter 3](tut:03); the physical picture follows in §4.4). The dipole coupling **r** also changes sign when space is turned inside out (**r** → −**r**). This forces the orbital's parity to flip (subsection 1 below), so *l* cannot stay the same. Together these leave Δ*l* = ±1.

</details>

</details>

### 1. Parity (Laporte) Rule: Why Δ*l* = ±1
Every hydrogen orbital is either **even** or **odd** when you turn space inside out (sending every point through the nucleus to the opposite side): s and d orbitals are even, p and f orbitals odd. This symmetry is called **parity**. The position itself is odd, so the transition dipole vanishes unless the two orbitals have **opposite parity** ([Laporte 1924](https://doi.org/10.1007/BF01327582)), which rules out an unchanged *l*. The photon's single unit of angular momentum lets *l* change by at most one. Together, only a change of exactly one is electric-dipole allowed, so **1s → 2s** and **1s → 3d** are E1-forbidden ([Odd integrands cancel](tut:04#box-odd-integrands)). Chemists call this parity rule the **Laporte rule** and apply it to molecules, together with a spin rule that explains slow phosphorescence ([Chemistry connection — Laporte and spin rules in molecules](tut:04#box-laporte-molecules)).

<details>
<summary>Level 1 · Picture: odd integrands cancel {#box-odd-integrands}</summary>

Two separate facts then restrict Δ*l*:

- **Parity says Δ*l* must be odd** (*l*₁ + *l*₂ odd). The position vector **r** itself is odd, and an integrand that is odd overall integrates to zero over all space, so ψ₁ and ψ₂ must have **opposite parity** ([Laporte 1924](https://doi.org/10.1007/BF01327582)).
- **Angular momentum says \|Δ*l*\| ≤ 1.** The photon brings one unit of angular momentum, and the length of a sum of two arrows lies between their difference and their sum (the **triangle rule**). Adding an arrow of length 1 to an arrow of length *l*₁ therefore gives a length between \|*l*₁ − 1\| and *l*₁ + 1, which allows Δ*l* = −1, 0 or +1.

In one dimension, the signed area under an odd curve over any symmetric interval around zero is always zero: the negative area on the left exactly cancels the positive area on the right. The same happens in 3D. If the integrand at −**r** is always minus its value at **r**, every little patch has a partner on the opposite side of the nucleus that cancels it completely.

A uniform field raises the electron's energy on one side of the nucleus and lowers it by the same amount on the opposite side. For 1s → 2s, both orbitals have the **same sign** on opposite sides of the nucleus (both are spherical), so the raised side and the lowered side contribute equal and opposite amounts and cancel: a uniform push cannot make a spherical cloud breathe in and out. For 1s → 2p, the 2p lobe on one side has the **opposite sign** to the lobe on the other side. That sign flip matches the flip in the field's energy, so the two sides add up instead of cancelling: the push shifts the cloud toward one side, which is exactly what mixing in 2p does.

```figure
{"kind": "odd-even", "fn": "x3gauss", "caption": "For an odd function the shaded positive and negative areas are mirror images and the integral is exactly zero; switch to an even function and the areas add up instead."}
```

More examples: [T6 · Radial integrals & odd/even symmetry](tut:08#T6).

<details>
<summary>Level 2 · Key idea: why same-parity orbitals have zero transition dipole</summary>

Every hydrogen orbital is either **even** or **odd** when you turn space inside out (**r** → −**r**, sending every point through the nucleus to the opposite side): ψ<sub>*nlm*</sub>(−**r**) = (−1)<sup>*l*</sup> ψ<sub>*nlm*</sub>(**r**). So s and d orbitals are even, p and f orbitals odd; this symmetry is called **parity**.

**Together:** parity removes Δ*l* = 0, so only Δ*l* = ±1 is electric-dipole allowed (so **1s → 2s** and **1s → 3d** are E1-forbidden!). Both halves are proved in [Parity of the spherical harmonics and the **r** → −**r** relabelling](tut:04#box-parity-rule). Chemists call this parity rule the **Laporte rule** and apply it to molecules (see [Chemistry connection — Laporte and spin rules in molecules](tut:04#box-laporte-molecules)).

Under spatial inversion **r** → −**r** (every point sent through the nucleus to the opposite side), every orbital scales by its parity (−1)<sup>*l*</sup> while **r** flips sign, so the dipole integrand *f*(**r**) = ψ₂<sup>∗</sup>(**r**) **r** ψ₁(**r**) obeys:

> *f*(−**r**) = (−1)<sup>*l*₁ + *l*₂ + 1</sup> *f*(**r**)

Call the transition dipole *I* = ∫ *f*(**r**) *d*³*r* (all space). Renaming the integration variable **r** = −**r**′ changes nothing (inversion keeps the volume element), so whenever *l*₁ and *l*₂ share the same parity, *f*(−**r**′) = −*f*(**r**′) and

> *I* = ∫ *f*(−**r**′) *d*³*r*′ = −*I* &nbsp; ⇒ &nbsp; *I* = 0

So a nonzero dipole needs *l*₁ + *l*₂ odd. The angular-momentum triangle rule, \|*l*₁ − 1\| ≤ *l*₂ ≤ *l*₁ + 1, holds because the components of **r̂** (*x*/*r*, *y*/*r*, *z*/*r*) are themselves *l* = 1 functions (the angular shapes of the three p orbitals), and multiplying an *l*₁ shape by an *l* = 1 shape cannot reach further than *l*₁ ± 1. It allows only Δ*l* = −1, 0, +1; parity removes Δ*l* = 0 and leaves only Δ*l* = ±1. Full algebra: [Parity of the spherical harmonics and the **r** → −**r** relabelling](tut:04#box-parity-rule).

<details>
<summary>Level 3 · Full derivation: parity of the spherical harmonics and the **r** → −**r** relabelling {#box-parity-rule}</summary>

**You need:** [T5 · Spherical & cylindrical coordinates](tut:08#T5) (*x* = *r* sin θ cos φ, *y* = *r* sin θ sin φ, *z* = *r* cos θ), [T6 · Radial integrals & odd/even symmetry](tut:08#T6) (odd and even functions; an odd function integrates to zero over a symmetric range), [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*π</sup> = −1), and two facts about spherical harmonics:
- **Polynomial form** ([Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular)): *r*<sup>*l*</sup> *Y*<sub>*l*</sub><sup>*m*</sup> is a polynomial in *x*, *y*, *z* in which every term has exactly *l* factors (for example *r Y*<sub>1</sub><sup>0</sup> ∝ *z*, *r Y*<sub>1</sub><sup>±1</sup> ∝ ∓(*x* ± *iy*), *r*² *Y*<sub>2</sub><sup>0</sup> ∝ 3*z*² − *r*² = 2*z*² − *x*² − *y*²). These are the polynomials behind Chapter 1's real orbitals *x*, *y*, *z*, *xy*, *x*² − *y*² ([Building real 2p and 3d orbitals with Euler's formula](tut:01#box-real-orbitals)). In angles the same box shows *Y*<sub>*l*</sub><sup>*m*</sup> = sin<sup>\|*m*\|</sup>θ · *P*<sub>*l*</sub>(cos θ) · *e*<sup>*im*φ</sup> with *P*<sub>*l*</sub> a polynomial.
- **Orthonormality and the cos θ step** ([Orthogonality of the spherical harmonics, and the cos θ step](tut:08#box-t7-ylm)): ∫ [*Y*<sub>*l*′</sub><sup>*m*′</sup>]<sup>∗</sup> *Y*<sub>*l*</sub><sup>*m*</sup> sin θ *d*θ *d*φ = δ<sub>*l*′,*l*</sub> δ<sub>*m*′,*m*</sub> (Kronecker delta: 1 if the labels agree, else 0; [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7)). For a fixed *m*, *P*<sub>*l*</sub> has degree exactly *l* − \|*m*\|, so the *P*<sub>*l*</sub> with *l* = \|*m*\|, \|*m*\| + 1, … build every polynomial in cos θ; and cos θ *Y*<sub>*l*</sub><sup>*m*</sup> = *a Y*<sub>*l*+1</sub><sup>*m*</sup> + *b Y*<sub>*l*−1</sub><sup>*m*</sup> (with *b* = 0 when *l* = \|*m*\|).

**Step 1 — Inversion in spherical coordinates.** Sending **r** → −**r** keeps the distance *r* the same and points the opposite way: θ → π − θ and φ → φ + π. Check with the coordinate formulas: sin(π − θ) = sin θ, cos(π − θ) = −cos θ, cos(φ + π) = −cos φ and sin(φ + π) = −sin φ, so *x* → −*x*, *y* → −*y*, *z* → −*z*.

**Step 2 — Parity of the spherical harmonics.** Flip *x*, *y*, *z* → −*x*, −*y*, −*z* in the polynomial *r*<sup>*l*</sup> *Y*<sub>*l*</sub><sup>*m*</sup>: each of its terms contains exactly *l* factors, so each picks up (−1)<sup>*l*</sup>, while *r*<sup>*l*</sup> does not change. Hence *Y*<sub>*l*</sub><sup>*m*</sup>(−**r̂**) = (−1)<sup>*l*</sup> *Y*<sub>*l*</sub><sup>*m*</sup>(**r̂**), the parity result of [Harmonic polynomials, the angular eigenvalue, and parity](tut:08#box-t5-angular). Checks in angle form: *Y*<sub>0</sub><sup>0</sup> is a constant (even, *l* = 0). *Y*<sub>1</sub><sup>0</sup> ∝ cos θ and cos(π − θ) = −cos θ (odd, *l* = 1). *Y*<sub>1</sub><sup>±1</sup> ∝ sin θ *e*<sup>±*i*φ</sup>: sin(π − θ) = sin θ but *e*<sup>±*i*(φ+π)</sup> = *e*<sup>±*i*π</sup>*e*<sup>±*i*φ</sup> = −*e*<sup>±*i*φ</sup> (odd). *Y*<sub>2</sub><sup>0</sup> ∝ 3cos²θ − 1 (even, *l* = 2).

**Step 3 — Parity of the whole orbital.** *R*<sub>*nl*</sub>(*r*) depends only on the distance, which does not change, so ψ<sub>*nlm*</sub>(−**r**) = (−1)<sup>*l*</sup> ψ<sub>*nlm*</sub>(**r**). Complex conjugation does not change this, because (−1)<sup>*l*</sup> is real.

**Step 4 — Parity of the integrand.** For *f*(**r**) = ψ₂<sup>∗</sup>(**r**) **r** ψ₁(**r**), Steps 2–3 and the odd **r** give:

> *f*(−**r**) = (−1)<sup>*l*₂</sup> · (−1) · (−1)<sup>*l*₁</sup> *f*(**r**) = (−1)<sup>*l*₁ + *l*₂ + 1</sup> *f*(**r**)

**Step 5 — Warm-up in one dimension.** If *g*(−*x*) = −*g*(*x*), substitute *x* = −*u* (so *dx* = −*du*, and the limits −*a*, *a* become *a*, −*a*):

> ∫<sub>−*a*</sub><sup>*a*</sup> *g*(*x*) *dx* = ∫<sub>*a*</sub><sup>−*a*</sup> *g*(−*u*)(−*du*) = ∫<sub>−*a*</sub><sup>*a*</sup> *g*(−*u*) *du* = −∫<sub>−*a*</sub><sup>*a*</sup> *g*(*u*) *du*

so the integral equals minus itself and is zero.

**Step 6 — The same relabelling trick in 3D.** Let *I* = ∫ *f*(**r**) *d*³*r* over all space. Rename the integration variable: **r** = −**r**′. As **r** runs over all of space, so does **r**′, and a tiny box flipped through the origin has the same volume, so *d*³*r* = *d*³*r*′ (in 3D the volume element never changes sign, so this is even simpler than Step 5). Therefore *I* = ∫ *f*(−**r**′) *d*³*r*′. If *l*₁ and *l*₂ have the **same** parity, *l*₁ + *l*₂ + 1 is odd and *f*(−**r**′) = −*f*(**r**′), so

> *I* = −∫ *f*(**r**′) *d*³*r*′ = −*I* &nbsp; ⇒ &nbsp; 2*I* = 0 &nbsp; ⇒ &nbsp; *I* = 0

(The name of the integration variable does not matter, so ∫ *f*(**r**′) *d*³*r*′ is the same number *I*.)

**Step 7 — The parity condition.** So a nonzero dipole needs *l*₁ + *l*₂ odd: Δ*l* = ±1, ±3, ….

**Step 8 — Triangle rule.** The components of **r̂** are *z*/*r* = cos θ and the two combinations (*x* ± *iy*)/*r* = sin θ *e*<sup>±*i*φ</sup> (*x* and *y* are their sum and difference), so it is enough to treat these three. On the unit sphere *d*Ω = sin θ *d*θ *d*φ.
- **The *z*-component.** By the cos θ step, cos θ *Y*<sub>*l*₁</sub><sup>*m*₁</sup> = *a Y*<sub>*l*₁+1</sub><sup>*m*₁</sup> + *b Y*<sub>*l*₁−1</sub><sup>*m*₁</sup>. Orthonormality then gives ∫ [*Y*<sub>*l*₂</sub><sup>*m*₂</sup>]<sup>∗</sup> cos θ *Y*<sub>*l*₁</sub><sup>*m*₁</sup> *d*Ω = (*a* δ<sub>*l*₂,*l*₁+1</sub> + *b* δ<sub>*l*₂,*l*₁−1</sub>) δ<sub>*m*₂,*m*₁</sub>: zero unless *l*₂ = *l*₁ ± 1.
- **Upper limit for *x* ± *iy*.** Take the + sign. Multiplying, sin θ *e*<sup>*i*φ</sup> *Y*<sub>*l*₁</sub><sup>*m*₁</sup> = sin<sup>\|*m*₁\|+1</sup>θ · *P*<sub>*l*₁</sub>(cos θ) · *e*<sup>*i*(*m*₁+1)φ</sup>. If *m*₁ ≥ 0, then \|*m*₁ + 1\| = \|*m*₁\| + 1 and the polynomial *P*<sub>*l*₁</sub> has degree *l*₁ − *m*₁ = (*l*₁ + 1) − \|*m*₁ + 1\|. If *m*₁ < 0, then \|*m*₁ + 1\| = \|*m*₁\| − 1, and writing sin<sup>\|*m*₁\|+1</sup>θ = sin<sup>\|*m*₁+1\|</sup>θ (1 − cos²θ) gives the polynomial (1 − cos²θ) *P*<sub>*l*₁</sub>(cos θ) of degree *l*₁ − \|*m*₁\| + 2 = (*l*₁ + 1) − \|*m*₁ + 1\|. Either way the product is sin<sup>\|*m*₁+1\|</sup>θ × (a polynomial in cos θ of degree (*l*₁ + 1) − \|*m*₁ + 1\|) × *e*<sup>*i*(*m*₁+1)φ</sup>, so it is a combination of the *Y*<sub>*l*′</sub><sup>*m*₁+1</sup> with *l*′ ≤ *l*₁ + 1. By orthonormality, its integral against [*Y*<sub>*l*₂</sub><sup>*m*₂</sup>]<sup>∗</sup> is zero whenever *l*₂ > *l*₁ + 1. The − sign works the same way with *e*<sup>−*i*φ</sup> and *m*₁ − 1.
- **Lower limit for *x* ± *iy*.** Taking the complex conjugate of *J*<sub>±</sub> = ∫ [*Y*<sub>*l*₂</sub><sup>*m*₂</sup>]<sup>∗</sup> sin θ *e*<sup>±*i*φ</sup> *Y*<sub>*l*₁</sub><sup>*m*₁</sup> *d*Ω swaps the two harmonics and the sign: *J*<sub>±</sub><sup>∗</sup> = ∫ [*Y*<sub>*l*₁</sub><sup>*m*₁</sup>]<sup>∗</sup> sin θ *e*<sup>∓*i*φ</sup> *Y*<sub>*l*₂</sub><sup>*m*₂</sup> *d*Ω. By the upper-limit argument with 1 and 2 exchanged, this vanishes whenever *l*₁ > *l*₂ + 1.

Together, every component of the angular integral can be nonzero only if \|*l*₂ − *l*₁\| ≤ 1, i.e. *l*₂ between \|*l*₁ − 1\| and *l*₁ + 1. **Intuition:** multiplying an *l*₁ shape by an *l* = 1 shape can only produce shapes with *l* from \|*l*₁ − 1\| to *l*₁ + 1, just as adding a vector of length 1 to a vector of length *l*₁ gives a length in that range. This allows Δ*l* = −1, 0, +1; parity (Step 7) removes 0, leaving Δ*l* = ±1.

**Check:** with *Y*<sub>0</sub><sup>0</sup> = 1/√(4π) and *Y*<sub>1</sub><sup>0</sup> = √(3/(4π)) cos θ, the *z*-component of the 1s → 2p angular integral is (√3/(4π)) ∫₀<sup>π</sup> cos²θ sin θ *d*θ ∫₀<sup>2π</sup> *d*φ = (√3/(4π)) · (2/3) · 2π = 1/√3 ≈ 0.577, nonzero (*l*: 0 → 1, odd sum), and equal to the cos θ step coefficient *a* = √(1/3) for *l* = 0, *m* = 0. Times the radial integral 256/(81√6) *a*₀ of §4.1 this gives ⟨2p₀\|*z*\|1s⟩ = 256/(81√18) *a*₀ = 128√2/243 *a*₀ ≈ 0.745 *a*₀. For 1s → 2s it is (1/(4π)) ∫₀<sup>π</sup> cos θ sin θ *d*θ · 2π = 0, and for 1s → 3d (0 → 2) the integrand cos θ (3cos²θ − 1) is odd under θ → π − θ, so it vanishes too. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: chemistry connection — Laporte and spin rules in molecules {#box-laporte-molecules}</summary>

- **Laporte rule:** in molecules and complexes with a center of symmetry, orbitals are labelled **gerade** ("g": unchanged when every point is sent through the center) or **ungerade** ("u": sign-flipped), the molecular version of the (−1)<sup>*l*</sup> parity above. Transitions between orbitals of the same parity (g → g or u → u) are forbidden. That is why d → d bands of octahedral transition-metal complexes are weak (ε ~ 1–100 L mol⁻¹ cm⁻¹); they only appear because vibrations briefly break the symmetry.
- **Spin rule, Δ*S* = 0:** the electric field of light acts on the electron's position, not its spin, so the total spin cannot change in an E1 transition. Singlet → singlet absorption is allowed; singlet → triplet is spin-forbidden. This is why **fluorescence** (singlet → singlet) takes nanoseconds while **phosphorescence** (triplet → singlet) can last milliseconds to seconds ([Lewis & Kasha 1944](https://doi.org/10.1021/ja01240a030)). Phosphorescence happens at all only because spin–orbit coupling (the weak interaction between an electron's spin and its orbital motion, strongest with heavy atoms) mixes a little singlet character into the triplet. This simulator has no spin (see [Chapter 7, §7.3](tut:07#model-scope)), so it cannot show this rule.

</details>

### 2. Azimuthal Proof of Δ*m* = 0, ±1
The **azimuthal angle** φ measures how far around the *z*-axis a point sits. Each orbital carries a phase that turns *m* times as you go once around the *z*-axis (Chapter 1), and the light adds turns of its own: none for π light, one for σ⁺, one the other way for σ⁻. The integral over φ is zero unless all the turns cancel. **Result:** π light leaves *m* unchanged, σ⁺ absorption raises it by one and σ⁻ absorption lowers it by one ([The φ-integral as a spinning clock hand](tut:04#box-clock-hand)). In stimulated emission the emitted photon copies the incoming one and carries its angular momentum away, so *m* changes the opposite way (§4.4).

<details>
<summary>Level 1 · Picture: the φ-integral as a spinning clock hand {#box-clock-hand}</summary>

- Each orbital's φ-factor is a phase arrow that turns *m* times as you walk once around the *z*-axis. The final orbital enters the integral mirrored (complex-conjugated), so its arrow turns backwards. The light adds an arrow of its own: it turns once one way for σ⁺, once the other way for σ⁻, and not at all for *z*-polarized π light.
- Multiplying the three arrows simply adds up their turns.
- As φ runs once around the circle, an arrow that makes one or more full turns points in every direction equally often, so all its arrows add up to zero. Only when the turns cancel exactly and the combined arrow stands completely still does the sum survive.
- So the light must change *m* by exactly its own number of turns: none for π, one up for σ⁺, one down for σ⁻.

```figure
{"kind": "euler-phasor", "caption": "As the angle runs once around the circle, the cosine and sine shadows spend equal time positive and negative, so each averages to zero.", "omega": 1}
```

<details>
<summary>Level 2 · Key idea: the φ-integral forces Δm = 0, ±1</summary>

The **azimuthal angle** φ measures how far around the *z*-axis a point sits. Look at how the components of **r** = (*x*, *y*, *z*) depend on φ:
- *z* = *r* cos θ (no φ dependence: *e*<sup>*i*·0·φ</sup>)
- *x* + *iy* = *r* sin θ (cos φ + *i* sin φ) = *r* sin θ *e*<sup>+*i*φ</sup>
- *x* − *iy* = *r* sin θ (cos φ − *i* sin φ) = *r* sin θ *e*<sup>−*i*φ</sup>

Each orbital carries a phase factor *e*<sup>*im*φ</sup> that turns *m* times as you go once around the *z*-axis (Chapter 1). The φ-integral is zero unless the turns of the two orbitals and of the light cancel. **Result:** π light (along *z*) gives Δ*m* = 0. σ⁺ absorption (**r** · **ε**<sub>+</sub> ∝ *x* + *iy*) gives Δ*m* = +1, and σ⁻ absorption (**r** · **ε**<sub>−</sub> ∝ *x* − *iy*) gives Δ*m* = −1. Here **ε**<sub>±</sub> = (**x̂** ± *i***ŷ**)/√2 are the circular polarization vectors of Chapter 3 §3.3; σ⁺ turns counterclockwise seen from +*z*. In stimulated emission the emitted photon is a copy of the incoming one and carries its angular momentum away. So the atom's *m* changes the opposite way: σ⁺ light drives Δ*m* = −1 on the way down (§4.4).

The real field is ½ℰ(*t*)[**ε** *e*<sup>−*i*ω*t*</sup> + **ε**<sup>∗</sup> *e*<sup>+*i*ω*t*</sup>]. An upward jump builds up only from the half that turns the same way as the atom's own phase difference *e*<sup>−*i*ω₀*t*</sup> (the relative phase between the ψ₁ and ψ₂ parts of the wavefunction, which turns at the Bohr frequency ω₀), the **ε** half; the other half averages out within an optical cycle ([*B*₁₂ from the Schrödinger equation and *A*₂₁ from Einstein's relation](tut:04#box-a21-from-b12) does this in detail). So in absorption the light enters the dipole integral through **r** · **ε**, and in stimulated emission through **r** · **ε**<sup>∗</sup>. The polarization vector **ε** is **ẑ** for π light and **ε**<sub>±</sub> = (**x̂** ± *i***ŷ**)/√2 for σ<sup>±</sup> light. In spherical coordinates each choice is a single phase factor *e*<sup>*im*<sub>γ</sub>φ</sup>, where *m*<sub>γ</sub> is the light's own turn number:

> **r** · **ẑ** = *r* cos θ &nbsp;(*m*<sub>γ</sub> = 0), &nbsp;&nbsp; **r** · **ε**<sub>±</sub> = (*x* ± *iy*)/√2 = *r* sin θ *e*<sup>±*i*φ</sup>/√2 &nbsp;(*m*<sub>γ</sub> = ±1)

The orbitals contribute *e*<sup>*im*₁φ</sup> (initial, ψ₁) and *e*<sup>−*im*₂φ</sup> (final, conjugated ψ₂<sup>∗</sup>), so the whole φ-dependence of the integrand is one phase factor with integer *k* = *m*₁ + *m*<sub>γ</sub> − *m*₂:

> ψ₂<sup>∗</sup> (**r** · **ε**) ψ₁ ∝ *e*<sup>−*im*₂φ</sup> *e*<sup>*im*<sub>γ</sub>φ</sup> *e*<sup>*im*₁φ</sup> = *e*<sup>*ik*φ</sup>

A whole number of full turns integrates to zero, so only *k* = 0 survives (δ<sub>*k*,0</sub> below is the Kronecker delta: 1 if *k* = 0, else 0):

> ∫₀<sup>2π</sup> *e*<sup>*ik*φ</sup> *d*φ = 2π δ<sub>*k*,0</sub> &nbsp; ⇒ &nbsp; Δ*m* = *m*₂ − *m*₁ = *m*<sub>γ</sub>

That is Δ*m* = 0 for π, +1 for σ⁺ and −1 for σ⁻ absorption. In stimulated emission **r** · **ε**<sup>∗</sup> turns the other way (turn number −*m*<sub>γ</sub>), so the same integral gives Δ*m* = −*m*<sub>γ</sub>. Full algebra: [The φ-integral for π, σ⁺ and σ⁻ light](tut:04#box-phi-integral).

<details>
<summary>Level 3 · Full derivation: the φ-integral for π, σ⁺ and σ⁻ light {#box-phi-integral}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*α</sup> = cos α + *i* sin α, *e*<sup>*i*α</sup>*e*<sup>*i*β</sup> = *e*<sup>*i*(α+β)</sup>, and the conjugate (*e*<sup>*i*α</sup>)<sup>∗</sup> = *e*<sup>−*i*α</sup>) and [T5 · Spherical & cylindrical coordinates](tut:08#T5) (*x* = *r* sin θ cos φ, *y* = *r* sin θ sin φ, *z* = *r* cos θ). The symbol δ<sub>*a*,*b*</sub> is the Kronecker delta (1 if *a* = *b*, else 0; [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7)).

**Step 1 — φ-dependence of the orbitals.** Every spherical harmonic is (a function of θ) × *e*<sup>*im*φ</sup>, so ψ₁ ∝ *e*<sup>*im*₁φ</sup>. Conjugating flips the sign of every *i*, so ψ₂<sup>∗</sup> ∝ *e*<sup>−*im*₂φ</sup>.

**Step 2 — φ-dependence of the light's factor.** For absorption the coupling is **r** · **ε**:
- π light, **ε** = **ẑ**: **r** · **ẑ** = *z* = *r* cos θ, with no φ at all (*e*<sup>*i*·0·φ</sup>, so *m*<sub>γ</sub> = 0).
- σ⁺ light, **ε**<sub>+</sub> = (x̂ + *i*ŷ)/√2: **r** · **ε**<sub>+</sub> = (*x* + *iy*)/√2 = *r* sin θ (cos φ + *i* sin φ)/√2 = *r* sin θ *e*<sup>+*i*φ</sup>/√2 (*m*<sub>γ</sub> = +1).
- σ⁻ light, **ε**<sub>−</sub> = (x̂ − *i*ŷ)/√2: **r** · **ε**<sub>−</sub> = (*x* − *iy*)/√2 = *r* sin θ (cos φ − *i* sin φ)/√2 = *r* sin θ *e*<sup>−*i*φ</sup>/√2 (*m*<sub>γ</sub> = −1).

**Step 3 — Collect the φ-factors.** The *r*- and θ-parts form separate integrals (as in the radial–angular split of §4.1), and the three φ-factors multiply by adding exponents:

> *e*<sup>−*im*₂φ</sup> · *e*<sup>*im*<sub>γ</sub>φ</sup> · *e*<sup>*im*₁φ</sup> = *e*<sup>*i*(*m*₁ + *m*<sub>γ</sub> − *m*₂)φ</sup> = *e*<sup>*ik*φ</sup>, &nbsp;&nbsp; *k* = *m*₁ + *m*<sub>γ</sub> − *m*₂ (an integer)

**Step 4 — The full-turn integral.** If *k* = 0 the integrand is 1 and ∫₀<sup>2π</sup> 1 *d*φ = 2π. If *k* ≠ 0, use the antiderivative *e*<sup>*ik*φ</sup>/(*ik*):

> ∫₀<sup>2π</sup> *e*<sup>*ik*φ</sup> *d*φ = [*e*<sup>*ik*φ</sup>/(*ik*)]₀<sup>2π</sup> = (*e*<sup>*i*2π*k*</sup> − 1)/(*ik*) = (1 − 1)/(*ik*) = 0

because Euler's formula gives *e*<sup>*i*2π*k*</sup> = cos 2π*k* + *i* sin 2π*k* = 1 for every integer *k*. Together: ∫₀<sup>2π</sup> *e*<sup>*ik*φ</sup> *d*φ = 2π δ<sub>*k*,0</sub>.

**Step 5 — Read off the rule for each polarization.** The integral survives only if *k* = 0, i.e. *m*₂ = *m*₁ + *m*<sub>γ</sub>:
- **π (*z*) polarization:** ∫₀<sup>2π</sup> *e*<sup>*i*(*m*₁ − *m*₂)φ</sup> *d*φ = 2π δ<sub>*m*₂, *m*₁</sub> ⇒ Δ*m* = 0.
- **σ⁺ circular:** ∫₀<sup>2π</sup> *e*<sup>*i*(*m*₁ − *m*₂ + 1)φ</sup> *d*φ = 2π δ<sub>*m*₂, *m*₁ + 1</sub> ⇒ Δ*m* = +1.
- **σ⁻ circular:** ∫₀<sup>2π</sup> *e*<sup>*i*(*m*₁ − *m*₂ − 1)φ</sup> *d*φ = 2π δ<sub>*m*₂, *m*₁ − 1</sub> ⇒ Δ*m* = −1.

**Step 6 — Linear *x* light.** Using cos φ = (*e*<sup>*i*φ</sup> + *e*<sup>−*i*φ</sup>)/2, *x* = *r* sin θ cos φ = *r* sin θ (*e*<sup>*i*φ</sup> + *e*<sup>−*i*φ</sup>)/2 contains both *m*<sub>γ</sub> = +1 and *m*<sub>γ</sub> = −1 with equal weight, so *x*-polarized light drives Δ*m* = +1 and Δ*m* = −1 equally (and likewise for *y*).

**Step 7 — Stimulated emission.** Here the coupling is **r** · **ε**<sup>∗</sup>. Conjugating **ε**<sub>±</sub> flips the sign of *i*, so **r** · **ε**<sub>±</sub><sup>∗</sup> = (*x* ∓ *iy*)/√2 = *r* sin θ *e*<sup>∓*i*φ</sup>/√2 has turn number −*m*<sub>γ</sub>, and Steps 3–5 give Δ*m* = −*m*<sub>γ</sub>: σ⁺ light stimulates Δ*m* = −1 and σ⁻ light Δ*m* = +1, while π light (**ẑ** is real) still gives Δ*m* = 0.

**Check:** from 1s (*m*₁ = 0) to \|2p, +1⟩ (*m*₂ = +1): σ⁺ gives *k* = 0 + 1 − 1 = 0, so the integral is 2π ≈ 6.283 and the transition is allowed; σ⁻ gives *k* = 0 − 1 − 1 = −2, and ∫₀<sup>2π</sup> *e*<sup>−2*i*φ</sup> *d*φ = ∫₀<sup>2π</sup> cos 2φ *d*φ − *i* ∫₀<sup>2π</sup> sin 2φ *d*φ = [sin 2φ/2]₀<sup>2π</sup> + *i* [cos 2φ/2]₀<sup>2π</sup> = 0 + 0 = 0, so it is forbidden. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: magnetic-dipole (M1) transitions in a nutshell {#box-m1}</summary>

- **What it is:** M1 means that the light couples to the atom through its magnetic field **B**<sub>1</sub>(*t*) instead of its electric field. In this spinless model it matters only when *B*<sub>*z*</sub> ≠ 0 splits the *m* sublevels of one subshell. An oscillating magnetic field can then drive transitions *within one subshell* (Δ*n* = 0, Δ*l* = 0), called "intra-orbital" transitions. (In real atoms and molecules, M1 also drives the spin flips of NMR and EPR.) The orbiting electron is a tiny magnet ([Chapter 2](tut:02)), and the light's oscillating magnetic field tugs on it; the coupling is written out in [The M1 coupling and its rules](tut:04#box-m1-coupling).
- **Parity never changes:** the electron's orbital angular momentum keeps its direction when space is turned inside out, so M1 transitions never change parity. They only reshuffle the *m*-components of one subshell with *l* ≥ 1.
- **Much slower:** for Zeeman M1 transitions, the rate carries α⁵ instead of α³. That extra α² ≈ 5 × 10⁻⁵, together with differences in the matrix elements, makes spontaneous M1 decay typically 10⁴–10⁶ times slower than an E1 transition of the same energy.
- **Where to read more:** §5.4 of [Chapter 5](tut:05) drives the new E1 and M1 transitions inside one shell that a magnetic field opens up.

<details>
<summary>Level 2 · Key idea: the M1 coupling and its rules {#box-m1-coupling}</summary>

[Chapter 2](tut:02) showed that the orbiting electron is a tiny magnet with **μ** = −**L**/2 in atomic units (−(*e*/2*m*<sub>e</sub>)**L** in SI). Its energy in the oscillating field is *U* = −**μ** · **B**<sub>1</sub> = +½ **B**<sub>1</sub> · **L**. Adding the static field's linear Zeeman term ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub> from Chapter 2, the Schrödinger equation becomes:

> *i* ∂ψ/∂*t* = [ *Ĥ*₀ + ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub> + ½ **B**₁(*t*) · **L̂** ] ψ &nbsp;&nbsp; (magnetic dipole, M1) &nbsp;&nbsp; (a.u.)

- **Parity never changes:** in **L** = **r** × **p** both **r** and **p** flip sign under **r** → −**r**, so **L** has even parity and M1 transitions never change parity ([T9 · Cross product & angular momentum](tut:08#T9)). In fact **L** only reshuffles the *m*-components of one subshell, so M1 transitions obey Δ*n* = 0, Δ*l* = 0 with *l* ≥ 1, and Δ*m* = ±1 when **B**₁ is perpendicular to *z*.

</details>

</details>

---

## 4.4 Conservation of Angular Momentum with Polarization

Those φ-integrals express a conservation law. A photon is a **spin-1** particle: its spin component along a chosen axis can take three values, +*ħ*, 0 and −*ħ*, like the three *m* values of a p orbital. σ⁺ light carries +*ħ* along *z*, π light 0 and σ⁻ light −*ħ*. Whatever *z*-angular momentum the photon brings in or carries away, the atom's *L*<sub>*z*</sub> must make up ([How the photon's angular momentum is passed on](tut:04#box-photon-spin)).

- **σ⁺ light** carries **+*ħ*** along the +*z*-axis, whichever way along the *z*-axis it travels (Chapter 3 §3.3). In **absorption** (1s → 2p) the atom gains it, so *m* rises by one. In **stimulated emission** (2p → 1s) a second, identical σ⁺ photon carries another +*ħ* away, so the atom's *m* drops by one: σ⁺ light stimulates **\|2p, +1⟩ → \|1s, 0⟩**. σ⁻ light cannot, because it would leave the atom with *m* = +2, and an *s* orbital has only *m* = 0.
- **σ⁻ light** carries **−*ħ***: the mirror image of σ⁺.
- **π (*z*) light** carries no angular momentum along *z*, so *m* stays the same.
- **x or y linear light** is an equal mix of σ⁺ and σ⁻ and makes a standing orbital, 2p<sub>*x*</sub> or 2p<sub>*y*</sub>, which does not circulate.

<details>
<summary>Level 1 · Picture: how the photon's angular momentum is passed on {#box-photon-spin}</summary>

- **Along the beam.** Along its own direction of travel, only +*ħ* and −*ħ* occur; those are the two circular polarizations ([Beth 1936](https://doi.org/10.1103/PhysRev.50.115)).
- **Stimulated emission.** Remember what stimulated emission means. The incoming σ⁺ photon (+*ħ*) passes on unchanged, and a **second, identical σ⁺ photon** joins it. That second photon carries another +*ħ* away, and the atom must supply it, so its *L*<sub>*z*</sub> **drops by *ħ***.
- **π light.** Light polarized along *z* travels perpendicular to *z* (in some direction in the *xy*-plane) and has no angular momentum along *z* to give. The photon still brings one unit of angular momentum (it raises *l* from 0 to 1), but none of it along *z*, so ⟨*L*<sub>*z*</sub>⟩ stays 0.
- **Linear x or y light** excites *m* = +1 and *m* = −1 equally. The result is a standing orbital, 2p<sub>*x*</sub> for *x* light or 2p<sub>*y*</sub> for *y* light, which does not circulate.

*(Two refinements. First, in this spinless model ([Chapter 2](tut:02)) the photon's **spin** becomes the electron's **orbital** angular momentum: in 1s → 2p, *l* goes from 0 to 1. Second, specially shaped "twisted" laser beams can also carry orbital angular momentum ([Allen et al. 1992](https://doi.org/10.1103/PhysRevA.45.8185)), but that twist varies across the beam on the scale of a wavelength, a thousand times larger than the atom. In the electric-dipole approximation of Chapter 3 the atom feels only the polarization, so in an E1 transition the photon always brings or removes exactly one unit.)*

<details>
<summary>Level 2 · Key idea: the photon's turn number for each polarization {#box-photon-m-gamma}</summary>

Write the photon's *z*-component as *m*<sub>γ</sub>*ħ*. The three polarization vectors of §4.3 carry the three values, just as \|2p, +1⟩, \|2p, 0⟩ and \|2p, −1⟩ do for the electron: **ε**<sub>+</sub> (σ⁺) has *m*<sub>γ</sub> = +1, **ẑ** (π) has *m*<sub>γ</sub> = 0, and **ε**<sub>−</sub> (σ⁻) has *m*<sub>γ</sub> = −1. Case by case:

- **σ⁺ light** carries **+*ħ*** along the +*z*-axis (whichever way along the *z*-axis it travels; see the convention note in Chapter 3 §3.3):
  - **Absorption (1s → 2p):** The atom absorbs the +*ħ* photon, so *L*<sub>*z*</sub> rises by *ħ* (Δ*m* = +1).
  - **Stimulated emission (2p → 1s):** Remember what stimulated emission means. The incoming σ⁺ photon (+*ħ*) passes on unchanged, and a **second, identical σ⁺ photon** joins it. That second photon carries another +*ħ* away, and the atom must supply it, so its *L*<sub>*z*</sub> **drops by *ħ*** (Δ*m* = −1). That is why σ⁺ light stimulates emission from **\|2p, +1⟩ → \|1s, 0⟩**. **σ⁻ light cannot stimulate emission from \|2p, +1⟩ down to 1s:** sending off a −*ħ* photon would leave the atom with *m* = +2, and an *s* orbital has only *m* = 0.
- **σ⁻ light** carries **−*ħ*** along +*z*: Δ*m* = −1 in absorption and Δ*m* = +1 in stimulated emission.
- **z (π) light** carries **0** angular momentum along *z*. Light polarized along *z* travels perpendicular to *z* (in some direction in the *xy*-plane) and has no angular momentum along *z* to give. So Δ*m* = 0. The photon still brings one unit of angular momentum (it raises *l* from 0 to 1), but none of it along *z*, so ⟨*L*<sub>*z*</sub>⟩ stays 0.
- **x or y linear light** is a 50/50 superposition of σ⁺ and σ⁻: **x̂** = (**ε**<sub>+</sub> + **ε**<sub>−</sub>)/√2 and **ŷ** = (**ε**<sub>+</sub> − **ε**<sub>−</sub>)/(*i*√2). It excites *m* = +1 and *m* = −1 equally. The result is a standing orbital, 2p<sub>*x*</sub> for *x* light or 2p<sub>*y*</sub> for *y* light, which does not circulate, so ⟨*L*<sub>*z*</sub>⟩ = 0.

The φ-integral behind these rules is [The φ-integral for π, σ⁺ and σ⁻ light](tut:04#box-phi-integral).

</details>

</details>

The demos below run in **Single photon** mode (see [Chapter 3](tut:03) and [Chapter 6](tut:06)).

<details>
<summary>What the Single photon demos show (app details)</summary>

The animation always shows the branch in which the photon is absorbed or stimulates emission, so each fired demo ends 100% in the target level. For absorption, the note at the bottom of the **Light–atom interaction** panel gives the real probability of that branch. For stimulated emission it gives none, because that process involves two photons and lies outside the app's single-photon model. The "Forbidden handedness" demo is loaded but deliberately not fired, because its coupling is zero.

</details>

In each demo, watch the Bohmian dots of Chapter 1, which trace the probability flow. The photon's angular momentum sets them circling, or stops them:

```demo
{
  "label": "σ⁺ absorption: 1s,0 → 2p,+1 (atom gains +ħ)",
  "caption": "The motionless 1s dots spiral outward and swirl counterclockwise as the σ⁺ photon transfers +ħ into L_z.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 70,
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
  "label": "σ⁻ absorption: 1s,0 → 2p,−1 (atom gains −ħ)",
  "caption": "Opposite circular helicity spins the initially motionless 1s dots clockwise into |2p, −1⟩.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 70,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|2|1",
    "pol": "sm",
    "detuning": 0,
    "fire": true
  }
}
```

```demo
{
  "label": "π (z) absorption: 1s,0 → 2p,0 (Δm = 0)",
  "caption": "At Tilt = 0°, the dots shuttle vertically along z during absorption and come to rest in |2p, 0⟩ with L_z = 0.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|2|1",
    "pol": "z",
    "detuning": 0,
    "fire": true
  }
}
```

```demo
{
  "label": "Stimulated emission: 2p,+1 → 1s,0 via σ⁺",
  "caption": "Incoming σ⁺ light stimulates an identical +ħ photon, removing +ħ from the atom and stopping the orbital swirl.",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 70,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "2|1|1|0",
    "pol": "sp",
    "detuning": 0,
    "fire": true
  }
}
```

```demo
{
  "label": "Forbidden handedness: 2p,+1 with σ⁻ → 1s (blocked)",
  "caption": "Configures σ⁻ on |2p,+1⟩ without firing: stimulated σ⁻ emission would demand m = +2 in 1s, so the coupling vanishes.",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 70,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "2|1|1|0",
    "pol": "sm",
    "detuning": 0,
    "fire": false
  }
}
```

```demo
{
  "label": "Allowed upward σ⁻: 2p,+1 → 3d,0",
  "caption": "Same |2p,+1⟩ and σ⁻ helicity now absorb upward (Δm = −1) into |3d, 0⟩ at H_α energy. The note gives only ~17% odds: 3d,0 decays mostly to 2p,0, not back to 2p,+1.",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "2|1|3|2",
    "pol": "sm",
    "detuning": 0,
    "fire": true
  }
}
```

```demo
{
  "label": "Step up angular momentum: 2p,+1 → 3d,+2 via σ⁺",
  "caption": "Another +ħ photon raises L_z from +ħ to +2ħ while the mean radius ⟨r⟩ grows from 5 a0 (2p) to 10.5 a0 (3d).",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 60,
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

In hydrogen, levels with the same *n* but different *l* share one energy (§4.1). A coherent wave tuned to a line therefore drives every allowed channel at that energy together: σ⁻ light at H<sub>α</sub> takes \|2p, +1⟩ to both \|3d, 0⟩ and \|3s, 0⟩, since both have *m* = 0 and differ from *l* = 1 by one. The **Single photon** demos above instead animate only the selected channel and give its odds in the note.

---

### Quick Self-Check (Try in the Controls)
*(**Core** = answerable from the main text and **Picture** boxes; **Stretch** = uses a **Key idea** or **Full derivation** box.)*

1. **[Core]** Using parity (**r** → −**r**) and Δ*l* = ±1, explain why both **1s → 2s** and **2s → 3d** are E1-forbidden even though energy conservation alone would allow them.
2. **[Core]** Why can **σ⁻** light drive **\|2p, +1⟩ → \|3d, 0⟩** (and **\|3s, 0⟩**) upward in absorption, yet cannot trigger stimulated emission **\|2p, +1⟩ → \|1s, 0⟩** downward?
3. **[Core]** Switch to **Coherent EM wave** mode at *B* = 0 (`2p → 3d` at H<sub>α</sub>, `30 cyc`, `Power = 1`): why does driving **2p,+1 + σ⁻** populate **both** *3d,0* and *3s,0* (unlike the **Single photon** demo "Allowed upward σ⁻: 2p,+1 → 3d,0" above, whose animation shows only the selected *3d,0* channel, ending at 100%)?
4. **[Core]** What does *f* = 0.416 for Lyman-α tell you about the line?
5. **[Core]** Why do hydrogen's **3s** and **3p** levels have very different lifetimes?
6. **[Stretch]** (Uses Chapter 2.) How would turning on *B*<sub>*z*</sub> change the degeneracy of *3d,0* and *3s,0* from question 3?
7. **[Stretch]** Why does *x*-polarized light drive both Δ*m* = +1 and Δ*m* = −1 from 1s, and what is ⟨*L*<sub>*z*</sub>⟩ in the resulting state? (See [The φ-integral for π, σ⁺ and σ⁻ light](tut:04#box-phi-integral).)
8. **[Stretch]** Combine the angular factor 1/√3 with the radial integral 1.2903 *a*₀ to get ⟨2p₀\|*z*\|1s⟩, and check that its square equals 1/3 × 1.2903². Then put the radial integral 1.2903 (not ⟨2p₀\|*z*\|1s⟩) and the angular factor 1/3 into the atomic-unit decay-rate formula of §4.2 (ω₀ = 3/8 Ha) to recover Γ for Lyman-α in s⁻¹.

### Pen-and-Paper Practice
- **P1 [Core].** Use the Rydberg formula to predict the wavelength of the Balmer H<sub>β</sub> line (*n* = 4 → 2).
- **P2 [Core].** Which of these hydrogen transitions are E1-allowed: 2p → 1s, 3d → 1s, 3d → 2p, 4f → 3d, 3s → 2s?
- **P3 [Core].** A dye solution (ε = 5.0 × 10⁴ L mol⁻¹ cm⁻¹ at its absorption peak) is 1.0 × 10⁻⁵ M in a 1.00 cm cuvette. What is the absorbance, and what fraction of the light gets through?

<details>
<summary>Answers</summary>

- **1.** Every hydrogen orbital has parity (−1)<sup>*l*</sup>. 1s → 2s has Δ*l* = 0 (same parity), and 2s → 3d has Δ*l* = 2 (same parity again). In both cases the integrand of **d**<sub>21</sub> is odd under **r** → −**r**, so the integral vanishes even though the energy difference is fine.
- **2.** σ⁻ always changes *m* by −1 in absorption and +1 in stimulated emission. Absorbing upward from *m* = +1 lands on *m* = 0, which exists in both 3d and 3s. Stimulated emission downward to 1s would need *m* = +2, which an *s* orbital cannot have, so the coupling is exactly zero.
- **3.** At *B*<sub>*z*</sub> = 0, both \|3d, 0⟩ and \|3s, 0⟩ satisfy Δ*l* = ±1 with Δ*m* = −1 from \|2p, +1⟩, and in this spinless model they have the same energy, so a classical field tuned to H<sub>α</sub> couples both at once. (In a real atom, fine structure from the electron's spin splits 3s from 3d slightly.)
- **4.** *f* = 0.416 means Lyman-α is a strong, fully allowed line. Because the oscillator strengths of all transitions out of the ground state add up to 1, this one line carries about 42% of hydrogen's total absorption. Weak, partly forbidden bands have *f* ~ 10⁻³–10⁻⁵, so Lyman-α is hundreds to tens of thousands of times stronger.
- **5.** **3s** can only decay to 2p (*A* = 6.317 × 10⁶ s⁻¹), so its lifetime is 1/*A* = 158 ns. **3p** has the same kind of route to 2s (*A* = 2.246 × 10⁷ s⁻¹) but also a much faster one to 1s (*A* = 1.673 × 10⁸ s⁻¹), so Γ<sub>tot</sub> ≈ 1.90 × 10⁸ s⁻¹ and τ(3p) ≈ 5.3 ns, about 30 times shorter than τ(3s).
- **6.** Even for *B*<sub>*z*</sub> ≠ 0, both *m* = 0 levels get zero linear Zeeman shift (0 · *B*<sub>*z*</sub>/2) and stay exactly degenerate with the app's default linear Zeeman term. The much smaller diamagnetic *B*<sub>*z*</sub>² term (sized in [Chapter 2, §2.2](tut:02#normal-zeeman) and treated fully in [Chapter 9](tut:09); off by default in the app) mixes the two states (about 84% : 16%) and splits them slightly. By contrast, 2p,+1 + σ⁺ → 3d,+2 shifts by +*B*<sub>*z*</sub>/2 and has no *m* = +2 *s*-orbital partner.
- **7.** *x* = *r* sin θ cos φ = *r* sin θ (*e*<sup>*i*φ</sup> + *e*<sup>−*i*φ</sup>)/2 contains the turn numbers *m*<sub>γ</sub> = +1 and −1 with equal weight, so the light is an equal superposition of σ⁺ and σ⁻ and drives Δ*m* = +1 and −1 equally. The result is the standing orbital 2p<sub>*x*</sub> = (−\|2p, +1⟩ + \|2p, −1⟩)/√2, whose ⟨*L*<sub>*z*</sub>⟩ = ½(+1) + ½(−1) = 0 in units of *ħ*.
- **8.** ⟨2p₀\|*z*\|1s⟩ = 1.2903/√3 *a*₀ ≈ 0.745 *a*₀, so \|*d*\|² ≈ 0.5549 *a*₀² (this is the 1/3 times 1.2903²). Then *A* = (4/3)(1/137.036)³(3/8)³(0.5549) ≈ 1.516 × 10⁻⁸ atomic units of rate; dividing by the atomic unit of time, 2.4189 × 10⁻¹⁷ s, gives Γ ≈ 6.27 × 10⁸ s⁻¹ (τ ≈ 1.6 ns).
- **P1.** 1/λ = 109,737 × (1/4 − 1/16) ≈ 20,576 cm⁻¹, so λ ≈ **486 nm** (blue-green).
- **P2.** Allowed (Δ*l* = ±1): **2p → 1s, 3d → 2p, 4f → 3d**. Forbidden: 3d → 1s (Δ*l* = 2) and 3s → 2s (Δ*l* = 0).
- **P3.** Abs = ε*c*ℓ = 5.0 × 10⁴ × 1.0 × 10⁻⁵ × 1.00 = **0.50**. Transmitted fraction = 10<sup>−0.50</sup> ≈ **32%**.

</details>

## References {#references}

Original papers and accessible reviews cited in this chapter. Links open the paper through its DOI, or a scan of the journal issue where the paper has no DOI.

- L. Allen, M. W. Beijersbergen, R. J. C. Spreeuw, and J. P. Woerdman, "Orbital angular momentum of light and the transformation of Laguerre-Gaussian laser modes," *Phys. Rev. A* 45, 8185 (1992). [doi:10.1103/PhysRevA.45.8185](https://doi.org/10.1103/PhysRevA.45.8185)
- J. J. Balmer, "Notiz über die Spectrallinien des Wasserstoffs" [Note on the spectral lines of hydrogen], *Ann. Phys.* 261, 80 (1885). [doi:10.1002/andp.18852610506](https://doi.org/10.1002/andp.18852610506)
- R. A. Beth, "Mechanical detection and measurement of the angular momentum of light," *Phys. Rev.* 50, 115 (1936). [doi:10.1103/PhysRev.50.115](https://doi.org/10.1103/PhysRev.50.115)
- P. A. M. Dirac, "The quantum theory of the emission and absorption of radiation," *Proc. R. Soc. Lond. A* 114, 243 (1927). [doi:10.1098/rspa.1927.0039](https://doi.org/10.1098/rspa.1927.0039)
- A. Einstein, "Zur Quantentheorie der Strahlung" [On the quantum theory of radiation], *Phys. Z.* 18, 121 (1917). [scan](https://archive.org/details/per_physikalische-zeitschrift_physikalische-zeitschrift_1917-03-15_6)
- R. C. Hilborn, "Einstein coefficients, cross sections, f values, dipole moments, and all that," *Am. J. Phys.* 50, 982 (1982). [doi:10.1119/1.12937](https://doi.org/10.1119/1.12937)
- W. Kuhn, "Über die Gesamtstärke der von einem Zustande ausgehenden Absorptionslinien" [On the total strength of the absorption lines originating from one state], *Z. Phys.* 33, 408 (1925). [doi:10.1007/BF01328322](https://doi.org/10.1007/BF01328322)
- O. Laporte, "Die Struktur des Eisenspektrums" [The structure of the iron spectrum], *Z. Phys.* 23, 135 (1924). [doi:10.1007/BF01327582](https://doi.org/10.1007/BF01327582)
- G. N. Lewis and M. Kasha, "Phosphorescence and the triplet state," *J. Am. Chem. Soc.* 66, 2100 (1944). [doi:10.1021/ja01240a030](https://doi.org/10.1021/ja01240a030)
- M. Planck, "Ueber das Gesetz der Energieverteilung im Normalspectrum" [On the law of energy distribution in the normal spectrum], *Ann. Phys.* 309, 553 (1901). [doi:10.1002/andp.19013090310](https://doi.org/10.1002/andp.19013090310)
- F. Reiche and W. Thomas, "Über die Zahl der Dispersionselektronen, die einem stationären Zustand zugeordnet sind" [On the number of dispersion electrons associated with a stationary state], *Z. Phys.* 34, 510 (1925). [doi:10.1007/BF01328494](https://doi.org/10.1007/BF01328494)
- J. R. Rydberg, "On the structure of the line-spectra of the chemical elements," *Phil. Mag.* 29, 331 (1890). [doi:10.1080/14786449008619945](https://doi.org/10.1080/14786449008619945)
- W. Thomas, "Über die Zahl der Dispersionselektronen, die einem stationären Zustande zugeordnet sind (Vorläufige Mitteilung)" [On the number of dispersion electrons associated with a stationary state (preliminary communication)], *Naturwissenschaften* 13, 627 (1925). [doi:10.1007/BF01558908](https://doi.org/10.1007/BF01558908)
- V. Weisskopf and E. Wigner, "Berechnung der natürlichen Linienbreite auf Grund der Diracschen Lichttheorie" [Calculation of the natural line width on the basis of Dirac's theory of light], *Z. Phys.* 63, 54 (1930). [doi:10.1007/BF01336768](https://doi.org/10.1007/BF01336768)
- W. L. Wiese and J. R. Fuhr, "Accurate atomic transition probabilities for hydrogen, helium, and lithium," *J. Phys. Chem. Ref. Data* 38, 565 (2009). [doi:10.1063/1.3077727](https://doi.org/10.1063/1.3077727)
