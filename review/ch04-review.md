# Chapter 4 prose review — proposal

File: `tutorial/04-light-electron-interactions-einstein-and-angular-momentum.md` (line numbers refer to the file at commit d6b4f29).

Checked numbers (numpy):
- *r*·*R*₁₀*R*₂₁ ∝ *r*²*e*<sup>−3*r*/2</sup> peaks at 4/3 *a*₀; *r*³*R*₁₀*R*₂₁ ∝ *r*⁴*e*<sup>−3*r*/2</sup> peaks at 8/3 ≈ 2.67 *a*₀, and 69.6% of it lies in 1–4 *a*₀ (text says "about 70%" ✓).
- Radial integrals 1s↔3p = 0.51669 *a*₀, 1s↔4p = 0.30458 *a*₀ ✓.
- ⟨2p₀\|*z*\|1s⟩ = 0.7449 *a*₀ → 1.893 D ✓. ⟨*r*⟩(2p) = 5, ⟨*r*⟩(3d) = 10.5 ✓. 3d,0 → 2p,+1 branching = (1/15)/(6/15) = 1/6 ≈ 17% ✓.
- App: `em-note` for stimulated emission says "Its probability is not computed: stimulated emission involves two photons, outside the single-excitation cascade model" (`electron_orbitals.html` ~line 3607) ✓.

No anchor is renamed or deleted. One new anchor is added (item 5).

---

## Items

### 1. In a Nutshell, selection-rule bullet (line 9) — other (factual) + sentence
**Problem:** Justifies Δ*l* = ±1 by parity alone; parity only makes Δ*l* odd (±3 also flips parity). The one unit of angular momentum is what limits \|Δ*l*\| ≤ 1. Also one 60-word sentence with three parentheses.

**Before:**
> \> - **Selection rules:** Δ*l* = ±1 (the orbital's **parity**, even or odd under **r** → −**r**, must flip; see §4.3) and Δ*m* = 0, ±1 (angular momentum), plus Δ*S* = 0 for spin in molecules (light does not flip the electron spin). Each photon carries one unit *ħ* of angular momentum; its component along *z* is +*ħ* for σ⁺, −*ħ* for σ⁻ (the two circular polarizations of [Chapter 3](tut:03)) and 0 for π (*z*-linear) light.

**After:**
> \> - **Selection rules (§4.3):** Δ*l* = ±1 and Δ*m* = 0, ±1. Each photon carries one unit *ħ* of angular momentum, so *l* can change by at most one. The orbital's **parity** (even or odd when every point is sent through the nucleus, **r** → −**r**) must also flip, which rules out Δ*l* = 0. Together these leave Δ*l* = ±1. The photon's angular-momentum component along *z* is +*ħ* for σ⁺, −*ħ* for σ⁻ (the two circular polarizations of [Chapter 3](tut:03)) and 0 for π (*z*-linear) light; in absorption, Δ*m* equals it. In molecules there is also Δ*S* = 0: light does not flip the electron spin.

### 2. §4.1 opening paragraph (line 19) — sentence + order
**Problem:** First sentence is 50 words with a nested parenthesis; *Ĥ*₀ is defined in the middle of a long sentence that also introduces atomic units. "Chapter 3 §3.1" is not a link.

**Before:** the whole paragraph "In an oscillating electric field **ℰ**(*t*), an electron of charge … in atomic units (*e* = *ħ* = *m*<sub>e</sub> = 1) the equation reads:"

**After:**
> Light's electric field **ℰ**(*t*) oscillates in time, and [§3.1](tut:03#dipole-approximation) showed that it is practically uniform across the atom. In this field the electron (charge *q* = −*e*) gains a potential energy *U* = −*q***r** · **ℰ**(*t*) = +*e* **r** · **ℰ**(*t*), where **r** is the electron's position measured from the nucleus. Adding this energy to Chapter 1's time-dependent Schrödinger equation gives the **electric-dipole (E1)** coupling: light acts on the atom through its electric field (previewed in [Chapter 2](tut:02)). In the equation, *Ĥ*₀ is the field-free hydrogen Hamiltonian of Chapter 1: the energy operator, kinetic energy plus the −1/*r* attraction to the nucleus. In atomic units (*e* = *ħ* = *m*<sub>e</sub> = 1) it reads:

### 3. §4.1, M1 pointer (line 23) — sentence + order
**Problem:** "is collected in the callout" is vague; must match item 20 (callout moves to the end of §4.3).

**Before:** `A much weaker magnetic route, M1, is collected in the callout *Magnetic-dipole (M1) transitions in a nutshell* in §4.3.`

**After:** `Light can also act through its much weaker magnetic field (**magnetic-dipole**, or M1, transitions); see the callout *Magnetic-dipole (M1) transitions in a nutshell* at the end of §4.3.`

### 4. §4.1, splitting the integral (lines 39–42) — order + jargon
**Problem:** *R*<sub>*nl*</sub> and *Y*<sub>*l*</sub><sup>*m*</sup> are used on line 39 and in item 1 but only explained inside item 2. The *r*³ appears with no reason for a tier-1 reader. Item 2 ends with "the zoom box … which sits inside the Picture box …" instead of naming and linking the box (AGENTS §5).

**Before:** line 39 through the end of item 2 (line 42).

**After:**
> Each hydrogen orbital is a radial part times an angular shape, as in Chapter 1: ψ<sub>*nlm*</sub> = *R*<sub>*nl*</sub>(*r*) *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ). In spherical coordinates a small volume is *d*³*r* = *r*² sin θ *dr* *d*θ *d*φ. So this 3D integral separates cleanly into two pieces:
>
> 1. **Radial dipole integral:** ∫₀<sup>∞</sup> *r*³ *R*<sub>*n*₂*l*₂</sub>(*r*) *R*<sub>*n*₁*l*₁</sub>(*r*) *dr*. The *r*³ is *r*² from the volume of a thin spherical shell times one more *r* from the dipole. This piece sets the **size** of the coupling. For **1s ↔ 2p** it equals 256/(81√6) ≈ **1.2903 *a*₀** (worked out in [Splitting the integral and evaluating the 1s–2p radial part](tut:04#box-radial-dipole)).
> 2. **Angular integral:** it compares the two angular shapes after multiplying by one unit of direction **r̂** (**r̂** = **r**/*r*, the unit vector pointing along **r**). It decides **whether** the coupling is zero (the **selection rules** of §4.3). When it is not zero, it supplies a simple geometric factor. The integral is written out in [Factoring the dipole integral into radial and angular parts](tut:04#box-dipole-factoring).

### 5. Level 2 summary (line 95) — other (needed by item 4)
**Before:** `<summary>Level 2 · Key idea: factoring the dipole integral into radial and angular parts</summary>`
**After:** `<summary>Level 2 · Key idea: factoring the dipole integral into radial and angular parts {#box-dipole-factoring}</summary>`

### 6. §4.1 Example and "Where the 1/√3 comes from" (lines 44–46) — order + sentence
**Problem:** The example uses 1/√3 and points into a Level 3 check before the main text explains it in the next paragraph (detail before claim, reversed). "Their squared angular couplings add up to 1 and are shared equally" is hard to parse.

**After (replaces both paragraphs, explanation first):**
> **Where a factor 1/√3 comes from.** From 1s, the squared angular couplings into the 2p orbitals add up to 1. No direction in space is special, so each of the three directions *x*, *y*, *z* gets an equal share, 1/3. *z*-polarized light uses only the *z* direction, so for 1s → 2p₀ the squared angular factor is 1/3 and the factor itself is 1/√3 ≈ 0.577. The same "one direction out of three" returns in §4.2; the integral itself is done in the check of [Parity of the spherical harmonics and the **r** → −**r** relabelling](tut:04#box-parity-rule).
>
> **Example.** For 1s → 2p₀ with *z*-polarized light, ⟨2p₀\|*z*\|1s⟩ = 1.2903 *a*₀/√3 = 128√2/243 *a*₀ ≈ **0.745 *a*₀**. Times the electron's charge, that is a dipole of about 1.9 debye (1 *e a*₀ = 2.54 D), close to the permanent dipole moment of a water molecule (1.85 D).

### 7. Level 1 · Picture: what the transition dipole measures, third bullet (line 88) — other (factual)
**Problem:** "the product of the two radial functions, weighted by the extra distance factor *r*" peaks at 4/3 *a*₀, not 2.7 *a*₀. The 2.67 *a*₀ peak needs *r*³*R*₁₀*R*₂₁.

**Before:** `- For 1s → 2p, the **radial integrand** (the product of the two radial functions, weighted by the extra distance factor *r*) peaks near 2.7 *a*₀: the coupling is collected mostly a few Bohr radii out, where the 1s cloud thins out and the 2p cloud builds up.`

**After:** `- For 1s → 2p, the **radial integrand** (the two radial functions multiplied together, times *r*³: *r*² from the volume of a thin spherical shell and one more *r* from the distance weighting) peaks near 2.7 *a*₀. So the coupling is collected mostly a few Bohr radii out, where the 1s cloud thins out and the 2p cloud builds up.`

### 8. Spectral series, "Simulator vs. real atom" aside (line 162) — sentence + other
**Problem:** A seven-sentence italic parenthesis, hard to read. "(§7.3)" reads as §7.3 of this chapter.

**After (a callout instead of the italic block; numbers unchanged):**
> \> **Simulator vs. real atom:** 109,737 cm⁻¹ is strictly *R*<sub>∞</sub>, the Rydberg constant for an infinitely heavy, motionless ("clamped") nucleus. The simulator uses this value ([Chapter 7](tut:07) §7.3). Real hydrogen has a proton of finite mass, so its *R*<sub>H</sub> = 109,678 cm⁻¹ is 0.05% smaller.
> \> - Worked example, H<sub>α</sub>: 1/λ = 109,737 × (1/4 − 1/9) ≈ 15,241 cm⁻¹, so λ ≈ 656 nm. With *R*<sub>H</sub> = 109,678 cm⁻¹, λ = 656.47 nm in vacuum. In air it is 656.28 nm, the "656.3 nm" of most tables.
> \> - The simulator's clamped-nucleus wavelengths are a few hundredths of a percent shorter than the real values quoted below: 121.50 nm (Ly-α), 102.52 nm (Ly-β), 656.11 nm (H<sub>α</sub>, vacuum) and 486.01 nm (H<sub>β</sub>, vacuum). The energies in eV below are the simulator's.

(If the linter treats the worked-example line as a display equation needing a unit tag, I will keep it as prose inside the callout and adjust wording minimally.)

### 9. "Why Δ*n* is unrestricted" paragraph (line 169) — sentence + progression
**Problem:** Long first sentence with an IR parenthesis; "0, 1, 2, 3, … are all allowed" lists Δ*n* = 0 without noting it has zero photon energy in field-free hydrogen.

**After:**
> Unlike molecular vibrational IR spectroscopy, **Δ*n* is unrestricted** in electronic transitions. In a vibrating molecule (a harmonic potential), the position *x* links each level only to its two neighbours, which gives the IR rule Δ*v* = ±1. Hydrogen's −1/*r* potential has no such ladder: the radial dipole integral is nonzero for every pair of shells. So any Δ*n* is allowed whenever Δ*l* = ±1. (Δ*n* = 0, as in 2s ↔ 2p, has zero photon energy in hydrogen unless a field splits the levels; see [Chapter 2](tut:02).) The lines still grow weaker as Δ*n* grows, because the radial integral shrinks: it is **1.2903 *a*₀**, **0.5167 *a*₀** and **0.3046 *a*₀** for 1s ↔ 2p, 1s ↔ 3p and 1s ↔ 4p.

### 10. §4.2 opening (line 175) — jargon
**Problem:** "thermal blackbody radiation" is not glossed.

**Before:** `… analyzed a two-level atom bathed in thermal blackbody radiation at temperature *T*<sub>th</sub>. The symbols:`
**After:** `… analyzed a two-level atom bathed in **blackbody radiation**: the thermal light that fills a closed, hot cavity at temperature *T*<sub>th</sub>, like the glow inside an oven. The symbols:`

### 11. Einstein's relations, "Meaning" (line 193) — sentence
**Before:** `**Meaning:** absorption and stimulated emission are the same process run in opposite directions (equally strong per quantum state), and once you know how strongly a line absorbs you also know how fast its upper level emits spontaneously.`
**After:** `**Meaning:** absorption and stimulated emission are the same process run in opposite directions, equally strong per quantum state. And once you know how strongly a line absorbs, you also know how fast its upper level emits spontaneously.`
(The italic ν-convention note that follows is unchanged.)

### 12. Level 1 · Picture: detailed balance, second clue (line 206) — other (logic) + sentence
**Problem:** "At low temperature there is very little light to push atoms down, yet the atoms that were pushed up must still come back down at the rate Planck's law demands" is muddled. The real reason spontaneous emission is needed holds at every finite temperature: the lower level is more crowded per state, so light pushes more atoms up than down.

**After:**
> \- **Any finite temperature:** each lower-floor state is more crowded than each upper-floor state, so light pushes more atoms up than it pushes down. Light alone cannot keep the balance. A third route down that needs no light, spontaneous emission, must make up the difference. Planck's law says exactly how much light there is at each temperature, and matching to it fixes how big *A*<sub>21</sub> must be.

### 13. "What this means in practice" (line 268) — sentence + jargon
**Problem:** NMR sentence is 45 words with a parenthesis; "spin–lattice and spin–spin relaxation familiar from NMR" is not familiar to a first-year student; "population inversion" is the standard term but unnamed.

**After:**
> **What this means in practice:** *A*<sub>21</sub>/*B*<sub>21</sub> grows as ω³, and *A*<sub>21</sub> itself scales as ω₀³ times \|**d**<sub>21</sub>\|². So at comparable dipole strength, decay speeds up steeply with frequency. At high frequency (UV), spontaneous emission is fast, so excited states live only nanoseconds. At radio frequencies (NMR), spontaneous emission is practically absent: the frequency is low and the nuclear magnetic dipole is tiny. Nuclear spins relax instead through their surroundings, the spin–lattice (*T*₁) and spin–spin (*T*₂) relaxation of NMR. Stimulated emission has its own payoff: the emitted photon is an identical clone of the incoming one, which is the principle of laser action. A laser needs more atoms in the upper level than in the lower one (a **population inversion**), which ordinary thermal populations never give.

### 14. UV-Vis callout (lines 271–272) — jargon
- `(including into the ionization continuum)` → `(including those that ionize the atom)`
- `(ν̃ in cm⁻¹)` → `(ν̃ is the wavenumber in cm⁻¹, as in [Chapter 3](tut:03))`

### 15. Spontaneous-decay subsection, opening (line 275) — sentence + progression
**Problem:** One paragraph of four long sentences; the last (≈55 words) defines Γ inside a parenthesis right before two heavy equations, with no plain-words statement of the result for tier 1.

**After:**
> Why does an excited atom in total darkness emit at all? The answer comes from **quantum electrodynamics (QED)**, the quantum theory of light. Even empty space holds every possible light wave (each one is called a **mode**) in its lowest-energy state. These **vacuum fluctuations** nudge an excited atom into emitting. **Weisskopf–Wigner theory** is the QED calculation of the resulting rate and of the exponential decay it produces. Einstein's relation gives the same rate without QED: compute *B*<sub>21</sub> from the Schrödinger equation and multiply by *ħ*ω₀³/(π²*c*³) (see [*B*₁₂ from the Schrödinger equation and *A*₂₁ from Einstein's relation](tut:04#box-a21-from-b12)).
>
> **In words:** the decay rate grows as the cube of the transition frequency times the square of the transition dipole. The **decay rate** Γ is the probability per second that the excited atom emits; it equals *A*<sub>21</sub> when there is a single way down. For one upper sublevel decaying into one lower level:

(The two displayed formulas and the "Here:" list are unchanged.)

### 16. App paragraph and Lyman-α numbers (lines 288–295) — order + sentence
**Problem:** The 70-word app sentence (line 288) interrupts between the formula and its worked example, and line 295's last sentence repeats it. "Natural oscillations" is unclear. "Doppler and collision broadening" is unglossed.

**Change:** delete line 288 at its current place; then
- line 293 `- Natural oscillations *N* ≈ 3.94 × 10⁶ cycles!` → `- Optical cycles in one lifetime: *N* = ω₀/(2πΓ) ≈ 3.94 × 10⁶`
- line 295 → 
> A short lifetime means a broad line: the natural linewidth is Δν = Γ/2π, the time–bandwidth trade-off of [T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8). In real spectra this natural width is normally hidden under Doppler and collision broadening (the spread caused by the atoms' thermal motion and by collisions).
>
> In `electron_orbitals.html`, the **Single photon** panel shows these quantities for the selected transition. It uses the upper level's total decay rate Γ<sub>tot</sub>, summed over all its downward channels:
> - the total decay rate Γ<sub>tot</sub> and the natural lifetime τ = 1/Γ<sub>tot</sub>;
> - the linewidth Δν = Γ<sub>tot</sub>/2π (the line's full width at half height, in Hz);
> - the number of optical cycles *N* = ω₀/(2πΓ<sub>tot</sub>) that fit into one lifetime;
> - the **branching ratio** Γ<sub>*b*</sub>/Γ<sub>tot</sub> of the selected channel *b*: the fraction of decays that go that way.

### 17. App-details box (line 399) — other (factual, same issue as item 18)
**Before:** `The animation shows the branch where the photon is absorbed (or stimulates emission), ending 100% in the target, while the note reports how likely that absorption really is (Chapter 6, §§6.1–6.3).`
**After:** `The animation shows the branch where the photon is absorbed (or stimulates emission), ending 100% in the target. For absorption, the note reports how likely that branch really is (Chapter 6, §§6.1–6.3). For stimulated emission it gives no odds: that process involves two photons, which the app's single-photon model does not cover.`

### 18. §4.4 demo intro (line 597) — other (factual error, important)
**Problem:** Says the note gives the real probability for every demo; for the stimulated-emission demo the app says the probability is not computed. "Forbidden chirality" is unglossed jargon (see item 26).

**After:**
> The demos below run in **Single photon** mode (see [Chapter 3](tut:03) and [Chapter 6](tut:06)). The animation always shows the branch in which the photon is absorbed or stimulates emission, so each demo ends 100% in the target level. For absorption, the note under the animation gives the real probability of that branch. For stimulated emission it gives none, because that process involves two photons and lies outside the app's single-photon model. The "Forbidden handedness" demo is loaded but deliberately not fired, because its coupling is zero.

### 19. §4.3 "Meaning" (line 411) — progression
**Problem:** Calls **r** "odd under turning space inside out" before parity is defined (line 414); "so *l* must change" skips the parity step.

**After:**
> **Meaning:** an electric-dipole photon carries exactly one unit of angular momentum. So *l* can change by at most one, and *m* changes by the photon's own *z*-component (σ⁺, σ⁻ and π are the circular and *z*-linear polarizations of [Chapter 3](tut:03); the physical picture follows in §4.4). The dipole coupling **r** also changes sign when space is turned inside out (**r** → −**r**). This forces the orbital's parity to flip (subsection 1 below), so *l* cannot stay the same. Together these leave Δ*l* = ±1.

### 20. Move the M1 callout (lines 497–504) — order
**Problem:** The M1 callout sits between the parity subsection and the Δ*m* subsection, interrupting the E1 selection-rule argument. Proposed: move it unchanged to the end of §4.3, after the Level 1/2/3 boxes of subsection 2 and before the `---` that opens §4.4. Item 3 updates the pointer to "at the end of §4.3".

Also, inside it: `It matters only when *B*<sub>*z*</sub> ≠ 0 splits the *m* sublevels of one subshell: an oscillating magnetic field can then drive transitions *within one subshell* (Δ*n* = 0, Δ*l* = 0; the technical word is "intra-orbital").` → `It matters only when *B*<sub>*z*</sub> ≠ 0 splits the *m* sublevels of one subshell. An oscillating magnetic field can then drive transitions *within one subshell* (Δ*n* = 0, Δ*l* = 0), called "intra-orbital" transitions.`

### 21. Name the Laporte rule where it is derived (end of line 419) — jargon
**Problem:** The heading says "Parity (Laporte) Rule" but "Laporte" is only explained in the chemistry callout later.
**Add after "…tut:04#box-parity-rule)." on line 419:** ` Chemists call this parity rule the **Laporte rule** and apply it to molecules (see *Chemistry connection* after the boxes below).`

### 22. §4.3 subsection 2, opening line (line 507) — jargon
**Problem:** "Azimuthal" (heading) and φ are not re-glossed in this chapter.
**Before:** `Look at the φ-dependence of the Cartesian components of **r** = (*x*, *y*, *z*) in spherical coordinates:`
**After:** `The **azimuthal angle** φ measures how far around the *z*-axis a point sits. Look at how the components of **r** = (*x*, *y*, *z*) depend on φ:`

### 23. §4.3 subsection 2, result paragraph (line 512) — sentence
**Problem:** Three long sentences (one 70 words) stacking the result, two parentheses and the stimulated-emission reversal.

**After:**
> Each orbital carries a phase factor *e*<sup>*im*φ</sup> that turns *m* times as you go once around the *z*-axis (Chapter 1). The φ-integral is zero unless the turns of the two orbitals and of the light cancel. **Result:** π light (along *z*) gives Δ*m* = 0. σ⁺ absorption (**r** · **ε**<sub>+</sub> ∝ *x* + *iy*) gives Δ*m* = +1, and σ⁻ absorption (**r** · **ε**<sub>−</sub> ∝ *x* − *iy*) gives Δ*m* = −1. Here **ε**<sub>±</sub> = (**x̂** ± *i***ŷ**)/√2 are the circular polarization vectors of Chapter 3 §3.3; σ⁺ turns counterclockwise seen from +*z*. In stimulated emission the emitted photon is a copy of the incoming one and carries its angular momentum away. So the atom's *m* changes the opposite way: σ⁺ light drives Δ*m* = −1 on the way down (§4.4).

### 24. §4.4 opening (line 586) — sentence + jargon
**Problem:** Long sentences with a parenthesis inside; "just as the three 2p orbitals are the electron's" is imprecise (the real 2p<sub>x,y,z</sub> are not *m* states); *m*<sub>γ</sub> is used in main text but defined only in a Level 2 box; "azimuthal integrals" → plainer.

**After:**
> Those φ-integrals express a conservation law. A photon is a **spin-1** particle: its spin component along a chosen axis can take three values, +*ħ*, 0 and −*ħ*, like the three *m* values of a p orbital. (Along its own direction of travel, only +*ħ* and −*ħ* occur; those are the two circular polarizations.) Write the photon's *z*-component as *m*<sub>γ</sub>*ħ*. The three polarization vectors of §4.3 carry the three values, just as \|2p, +1⟩, \|2p, 0⟩ and \|2p, −1⟩ do for the electron: **ε**<sub>+</sub> (σ⁺) has *m*<sub>γ</sub> = +1, **ẑ** (π) has *m*<sub>γ</sub> = 0, and **ε**<sub>−</sub> (σ⁻) has *m*<sub>γ</sub> = −1. Whatever *z*-angular momentum the photon brings in or carries away, the atom's *L*<sub>*z*</sub> must make up.

### 25. §4.4 bullets (lines 592, 594, 595) — sentence + order
**Line 592, after:**
>   - **Stimulated emission (2p → 1s):** Remember what stimulated emission means. The incoming σ⁺ photon (+*ħ*) passes on unchanged, and a **second, identical σ⁺ photon** joins it. That second photon carries another +*ħ* away, and the atom must supply it, so its *L*<sub>*z*</sub> **drops by *ħ*** (Δ*m* = −1). That is why σ⁺ light stimulates emission from **\|2p, +1⟩ → \|1s, 0⟩**. **σ⁻ light cannot stimulate emission from \|2p, +1⟩ down to 1s:** sending off a −*ħ* photon would leave the atom with *m* = +2, and an *s* orbital has only *m* = 0.

**Line 594, after (claim before reason, travel direction no longer presented as the cause):**
> \- **z (π) light** carries **0** angular momentum along *z*. Light polarized along *z* travels perpendicular to *z* (in some direction in the *xy*-plane) and has no angular momentum along *z* to give. So Δ*m* = 0. The photon still brings one unit of angular momentum (it raises *l* from 0 to 1), but none of it along *z*, so ⟨*L*<sub>*z*</sub>⟩ stays 0.

**Line 595, after ("standing orbital" glossed):**
> \- **x or y linear light** is a 50/50 superposition of σ⁺ and σ⁻: **x̂** = (**ε**<sub>+</sub> + **ε**<sub>−</sub>)/√2 and **ŷ** = (**ε**<sub>+</sub> − **ε**<sub>−</sub>)/(*i*√2). It excites *m* = +1 and *m* = −1 equally. The result is a standing orbital, 2p<sub>*x*</sub> for *x* light or 2p<sub>*y*</sub> for *y* light, which does not circulate, so ⟨*L*<sub>*z*</sub>⟩ = 0.

### 26. Demo lead-in and label (lines 599, 683–684) — sentence + jargon
- Line 599 `Watch the transferred angular momentum spin up, and spin down, the probability flow, made visible by the Bohmian dots of Chapter 1:` → `In each demo, watch the Bohmian dots of Chapter 1, which trace the probability flow. The photon's angular momentum sets them circling, or stops them:`
- Line 683 label `"Forbidden chirality: 2p,+1 with σ⁻ → 1s (blocked)"` → `"Forbidden handedness: 2p,+1 with σ⁻ → 1s (blocked)"` ("chirality" is never defined and means molecular handedness to chemists).
- Line 684 caption `… so coupling vanishes!` → `… so the coupling vanishes.`

### 27. Level 2 detuning cross-reference (line 309) — progression
**Problem:** "as in Chapters 5 and 8" points forward; detuning Δ = ω<sub>L</sub> − ω₀ is already defined in Chapter 3 ([detuning on an energy-level sketch](tut:03#box-detuning-picture)).
**Before:** `(light frequency minus atomic frequency, as in Chapters 5 and 8)` **After:** `(light frequency minus atomic frequency, as defined in [Chapter 3](tut:03))`

### 28. Self-check 6 and its answer (lines 753, 770) — progression
**Problem:** "(Uses Chapters 2 and 9.)" makes a question depend on a later chapter. Chapter 2 §2.2 already sizes the B² term, so Chapter 2 suffices.
- Line 753 `(Uses Chapters 2 and 9.)` → `(Uses Chapter 2.)`
- Line 770 `(Chapter 2 §2.2, Chapter 9; off by default in the app)` → `(sized in Chapter 2 §2.2 and treated fully in Chapter 9; off by default in the app)`

---

## Not changed (checked and judged fine)
- Dirac cheat sheet, matrix-element definition, oscillator strength, branching ratio, debye (Ch. 3), fine-structure constant (Ch. 3), detailed balance, Einstein coefficients: all defined at or before first use.
- [Core] self-checks 1–5 and P1–P3 are answerable from main text and Level 1 boxes (Q3 from the last paragraph of §4.4).
- Level 3 boxes: no forward references; You-need lines use the correct T-labels.

## Cross-chapter (not edited here)
- **Chapter 7 §7.3 has no anchor.** Chapter 4 (and others) can only write "[Chapter 7](tut:07) §7.3". Suggest the Chapter 7 session add `{#model-scope}` (or similar) to `## 7.3 What Is Exact vs. What Is Approximated`, after which Chapter 4 items 8 and the chemistry callout (line 495) could link `tut:07#model-scope`.
- **Chapter 6 is already correct** on the stimulated-emission odds (line 512: "Stimulated emission (two photons) is shown the same way, without odds."); items 17–18 bring Chapter 4 in line with it. No action needed there.
