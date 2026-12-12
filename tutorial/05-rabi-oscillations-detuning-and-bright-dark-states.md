# 5. Coherent EM Pulses: Rabi Oscillations, Detuning, Bright/Dark States & Field Ionization

Einstein's rate equations (coefficients *A*<sub>21</sub>, *B*<sub>12</sub>, *B*<sub>21</sub>; Chapter 4) describe an atom in **broadband, incoherent** light, such as thermal light. When you switch the simulator to **Coherent EM wave**, the atom is driven instead by a **coherent** laser or radio-frequency (RF) pulse. Coherent light has a single frequency and a steady phase, like a pure tone rather than noise. Incoherent light can at best make the two populations of a two-level atom equal. Coherent light can do much more. It drives reversible **Rabi oscillations**, can move the whole population into the upper level, prepares exact superpositions, and flips quantum states by interference ([Rabi 1937](https://doi.org/10.1103/PhysRev.51.652); [Hocker & Tang 1968](https://doi.org/10.1103/PhysRevLett.21.591)). Too strong a pulse, though, tears the electron out of the atom altogether (§5.5). [Coherent and incoherent light](tut:05#box-coherent-light) shows why their pushes add up in step.

> **In a Nutshell:**
> - A steady, coherent laser does not just "excite" an atom. It pushes population **up and back down** in a smooth cycle called **Rabi oscillation**.
> - The outcome depends on the **pulse area** Θ, which grows with field strength × duration: Θ = π moves everything to the upper level, Θ = π/2 makes a 50/50 mix, and Θ = 2π brings it all back.
> - A **detuned** laser, one that misses the atom's resonance, moves less population. The farther off, the less gets excited.
> - In a magnetic field one shell's sublevels form a three-level **ladder** that one pulse can turn over (§5.4).
> - Light of a given polarization sees only one combination of the upper orbitals, the **bright state**; the rest are **dark states**.
> - Too strong a field **ionizes** the atom. Power ≤ 1 and the **1π** button are ionization-safe.
> - **Why chemists care:** pulsed NMR and EPR use exactly this coherent control of two levels.
>
> **First read:** read each section's main text, its **Level 1 · Picture** boxes and its demos; leave the Level 2 and 3 boxes and the "(app details)" boxes for later. <!-- lint-ignore: level-ref -->

<details>
<summary>Level 1 · Picture: coherent and incoherent light {#box-coherent-light}</summary>

Thermal light is a jumble of frequencies with random phases. A coherent pulse lasts a time *T*. A sin²(π*t*/*T*) **envelope** (the smooth outline of the pulse, Chapter 3) switches it on and off gently. Because the pushes of a coherent field keep a fixed timing, their effects on the electron's wave add up in step instead of averaging into a steady rate.

</details>

<details>
<summary>Level 1 · Picture: the chapter's take-aways in more detail {#box-ch5-takeaways}</summary>

- **Pulse area.** NMR spectrometers use the same idea: their "90° pulse" is Θ = π/2 and their "180° pulse" is Θ = π.
- **Detuning.** If the laser frequency misses the atom's resonance (the laser is **detuned**), the population cycles faster but never moves over completely.
- **Ladders.** In a magnetic field the sublevels of one shell form an evenly spaced three-level **ladder**. One pulse at the Larmor frequency drives both steps at once, and turning the whole ladder over takes √2 times the pulse area of a two-level flip: the mathematics of NMR on a spin-1 nucleus (§5.4).
- **Bright and dark states.** Light of a given polarization couples to only one combination of the upper orbitals, the **bright state**. Combinations it cannot "see" are **dark states**. A state that is part bright and part dark can behave surprisingly: linearly polarized light can flip *m* = +1 to *m* = −1.
- **Ionization.** At Power ≤ 1 (and with the **1π** button) the app's pulses are ionization-safe; above Power 1 the electron can escape. The threshold field drops steeply for larger orbitals, as 1/*n*⁴ (a classical estimate, §5.5).
- **Chemistry, and what the model leaves out.** Pulsed NMR and EPR use exactly this coherent control of two levels. So do lasers, which need more population in the upper level than in the lower one, and coherent-control spectroscopy, which steers molecules with shaped light pulses. This chapter treats one electron in hydrogen. It ignores spontaneous decay and **dephasing** (the gradual loss of a fixed phase between the two amplitudes) during the pulse. Real molecules lose that phase faster and have many more levels ([Chapter 7](tut:07) lists what the model leaves out).

Pictures and derivations sit in collapsible **Level 1 · Picture** → **Level 2 · Key idea** → **Level 3 · Full derivation** boxes. The highlighted results (the formula sin²(Θ/2) for *P*₂, the Bloch sphere, the generalized Rabi formula) and the demos matter more than the derivations, and you can skip the two "(app details)" boxes of §5.1 at first: [How the unit field and the reference duration are chosen (app details)](tut:05#box-app-theta-details) and [Wavepacket, Duration and Power controls (app details)](tut:05#box-app-controls). <!-- lint-ignore: level-ref -->

</details>

---

## 5.1 Two-Level Rabi Oscillations & Pulse Area Θ

**Controls used in this chapter:** set the mode to **Coherent EM wave**; [Controls used in this chapter (app details)](tut:05#box-ch5-controls) lists the rest.

<details>
<summary>Controls used in this chapter (app details) {#box-ch5-controls}</summary>

**Controls used in this chapter:** set the mode to **Coherent EM wave**. Then choose a transition in the **Central frequency (transition energy)** menu, a **Polarization**, a **Duration** (in optical cycles), a **Power** and a **Detuning**. The Θ readout beside the Power slider shows the pulse area Θ (defined below), and the **1π** button sets an ionization-safe π-pulse (Θ = π). [How the App Sets Θ](tut:05#ch5-app-theta) explains Duration and Power, [Pulse Shapes and the Detuning Control](tut:05#ch5-detuning-control) explains Detuning, and [Chapter 7](tut:07) (§7.2) covers the canvas and viewing controls.

</details>

A laser tuned to one spectral line drives only the two levels whose energy gap matches its photon energy: a **two-level system**. The light moves the electron between them at the **Rabi frequency**, which grows with the field strength and the transition dipole of Chapter 4. The outcome depends on the **pulse area** Θ, the running total of that rate over the pulse. After a resonant pulse of any shape, the upper level holds the fraction *P*₂ = sin²(Θ/2): a **π-pulse** moves everything up, and a **2π-pulse** brings it all back. The app's 1s → 2p π-pulse lasts 54 optical cycles at a peak field of about 5 × 10⁹ V/m ([Pulse area is the area under the Rabi-rate curve](tut:05#box-area-picture); [The Bloch sphere](tut:05#box-bloch-sphere); [Two levels, one laser, and a turning arrow](tut:05#box-two-level-picture)).

<details>
<summary>Level 1 · Picture: pulse area is the area under the Rabi-rate curve {#box-area-picture}</summary>

While the pulse is on, the swing between the two levels advances at a rate proportional to the field envelope at each moment. The total angle turned, the **pulse area**, is simply the **area under that curve**. A smooth sin² bump is symmetric about its half-height: the crest sticking up above half-height exactly fills the dips below it, so its average height is half the peak and its area is half the peak rate times the pulse duration.

<details>
<summary>Level 2 · Key idea: pulse area Θ = ½ Ω<sub>R</sub>T for a sin² pulse</summary>

With the envelope ℰ(*t*) = ℰ₀ sin²(π*t*/*T*), the Rabi frequency at time *t* is Ω<sub>R</sub> sin²(π*t*/*T*), where Ω<sub>R</sub> = *d* ℰ₀ is its peak value. The identity below splits the sin² bump into a constant half-height plus a cosine that runs through exactly one full cycle during the pulse:

> sin²(π*t*/*T*) = ½ [1 − cos(2π*t*/*T*)]

The cosine's positive and negative halves cancel over the pulse, so only the constant half survives in the running total:

> Θ = ∫₀<sup>*T*</sup> Ω<sub>R</sub> sin²(π*t*/*T*) *dt* = ½ Ω<sub>R</sub> *T* &nbsp;&nbsp; (a.u.)

Full algebra: [Evaluating ∫ sin² = T/2](tut:05#box-area-sin2).

<details>
<summary>Level 3 · Full derivation: evaluating ∫ sin² = T/2 {#box-area-sin2}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*θ</sup> = cos θ + *i* sin θ), sin²*x* + cos²*x* = 1, and the integral ∫ cos(*at*) *dt* = sin(*at*)/*a*.

**Step 1 — the double-angle identity.** Square Euler's formula: *e*<sup>*i*2*x*</sup> = (cos *x* + *i* sin *x*)² = cos²*x* − sin²*x* + 2*i* sin *x* cos *x*. The real part gives cos 2*x* = cos²*x* − sin²*x* = (1 − sin²*x*) − sin²*x* = 1 − 2 sin²*x*, so sin²*x* = (1 − cos 2*x*)/2. Averaged over a full period cos 2*x* gives zero, so sin² averages to ½.

**Step 2 — the pulse area.** Θ = ∫₀<sup>*T*</sup> Ω<sub>R</sub> sin²(π*t*/*T*) *dt*. Substitute sin²*x* = (1 − cos 2*x*)/2 with *x* = π*t*/*T*:

> ∫₀<sup>*T*</sup> sin²(π*t*/*T*) *dt* = ½ ∫₀<sup>*T*</sup> 1 *dt* − ½ ∫₀<sup>*T*</sup> cos(2π*t*/*T*) *dt* = *T*/2 − ½ [ (*T*/2π) sin(2π*t*/*T*) ]₀<sup>*T*</sup> = *T*/2 − 0

because sin 2π = sin 0 = 0 (the cosine runs through one full period, so its positive and negative parts cancel). Hence Θ = Ω<sub>R</sub>*T*/2.

**Check:** with *T* = 1, sample sin²(π*t*) at the midpoints *t* = 1/8, 3/8, 5/8, 7/8 of four equal slices: 0.1464, 0.8536, 0.8536, 0.1464. Their average is exactly 0.5000, so the area is *T*/2. A flat pulse of the same peak would turn twice as far, Ω<sub>R</sub>*T*, as the half-height picture says. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: the Bloch sphere {#box-bloch-sphere}</summary>

> **The Bloch Sphere Picture (NMR & Quantum Optics Intuition):** Draw the two-level state as an arrow on a unit sphere, pointing **North** for \|1⟩ and **South** for \|2⟩. The arrow's latitude sets the populations (50/50 on the equator) and its longitude the relative phase of *c*₁ and *c*₂ (how far the phase of one amplitude runs ahead of the other; [Feynman et al. 1957](https://doi.org/10.1063/1.1722572)). A resonant pulse turns the arrow steadily about a horizontal axis, and Θ is the angle turned. Θ = π/2 stops on the equator: an equal superposition whose charge cloud oscillates most strongly. This is the NMR 90° pulse, which tips nuclear spins sideways. The tipped spins then precess and give the signal an NMR spectrometer records ([Bloch 1946](https://doi.org/10.1103/PhysRev.70.460); [Hahn 1950](https://doi.org/10.1103/PhysRev.80.580)). Θ = π flips the arrow to the South Pole (\|2⟩). Θ = 2π completes a full 360° turn back North. The arrow looks unchanged, but the state has picked up an overall minus sign (*c*₁ = cos π = −1). An electron or proton spin (spin ½) picks up the same sign when it is rotated by 360° ([Rauch et al. 1975](https://doi.org/10.1016/0375-9601%2875%2990798-7); [Werner et al. 1975](https://doi.org/10.1103/PhysRevLett.35.1053)). On its own this sign is invisible; §5.2 shows how to see it. To watch the arrow turn, open the figure in [Two levels, one laser, and a turning arrow](tut:05#box-two-level-picture).

<details>
<summary>Level 2 · Key idea: three milestone pulse areas {#box-milestones}</summary>

Three milestone pulse areas stand out:
- Θ = π/2 (`Duration = 27 cyc, Power = 1` on `1s → 2p`): *P*₁ = ½, *P*₂ = ½ — creates an exact **50/50 coherent superposition** whose charge cloud keeps oscillating at ω₀ after the pulse ends (Chapter 1's quantum beat)!
- Θ = π (`Duration = 54 cyc, Power = 1`): *P*₂ = 1 — **complete population inversion**, everything in the upper level. (Starting in the upper level instead, stimulated emission moves everything down.)
- Θ = 2π (`Duration = 199 cyc, Power = 1`, about 4 *T*<sub>ref</sub>, because beyond *T*<sub>ref</sub> Θ grows only about as √Duration; or `Duration = 54, Power = 4`, which shows a ~2.4% continuum-loss warning): *P*₁ = 1, *P*₂ = 0. The atom returns completely to its initial state, but *multiplied by* cos(π) = −1! This minus sign is real. You can observe it when part of the wavefunction is a **dark state**, a part the light cannot reach (§5.2).

</details>

</details>

<details>
<summary>Level 1 · Picture: two levels, one laser, and a turning arrow {#box-two-level-picture}</summary>

- The laser's field shakes the electron at ω<sub>L</sub>. The superposition of \|1⟩ and \|2⟩ has a charge cloud that itself oscillates at the Bohr frequency ω₀ (Chapter 1's beating). When ω<sub>L</sub> = ω₀, every push arrives in step, like pushing a child's swing at its natural rhythm, so amplitude flows steadily from \|1⟩ into \|2⟩.
- As \|2⟩ fills, the cloud's oscillation dies away; once everything is in \|2⟩ there is no superposition left to oscillate. The drive keeps going, so the oscillation re-forms with the opposite timing, and now the same field pushes *against* it. That is **stimulated emission** (Chapter 4): the field takes the energy back out and the amplitude flows back down. Up, down, up, down: that is the Rabi oscillation, at angular frequency Ω<sub>R</sub> = *d* ℰ (stronger field or larger dipole → faster flopping).
- The two amplitudes push each other back and forth like two coupled pendulums: *c*₁ drives *c*₂, and *c*₂ drives *c*₁ back. The amplitudes swing slowly: *c*₁ repeats exactly only after Θ has grown by 4π. A population is an amplitude squared, and squaring makes it repeat twice as often. So the populations go up and back down once every time Θ grows by 2π, and the amplitude formulas contain Θ/2 rather than Θ.

```figure
{"kind": "rabi-bloch", "caption": "Drag the Rabi frequency slider and watch P₂ follow sin²(Θ/2) while the Bloch arrow turns from the north pole to the south pole and back: Θ = π/2 puts the arrow on the equator, Θ = π at the south pole and Θ = 2π back at the north pole.", "detuning": 0}
```

<details>
<summary>Level 2 · Key idea: the two-level model, the Rabi frequency and the pulse area {#box-two-level-model}</summary>

Hydrogen has infinitely many levels. A laser tuned to one spectral line, however, drives only the two levels whose energy gap matches its photon energy. Every other level is far off resonance and barely responds. So we keep just two levels, a **two-level system**: \|1⟩ and \|2⟩ (orbitals ψ₁, ψ₂), with energies *E*₁ < *E*₂. Their **Bohr frequency** is ω₀ = *E*₂ − *E*₁ (atomic units, *ħ* = 1). It is the angular frequency of light whose photon energy matches the gap, and also the beat frequency of a \|1⟩ + \|2⟩ superposition (§1.3). The laser has angular frequency ω<sub>L</sub> and polarization vector **ε**. Its field strength rises and falls smoothly with the envelope ℰ(*t*), whose peak value is ℰ₀ (Chapter 3). **Resonance** means ω<sub>L</sub> = ω₀. Write the electron's state as Chapter 1's superposition, but with coefficients *c*₁(*t*) and *c*₂(*t*) that the light can change:

> Ψ(**r**, *t*) = *c*₁(*t*) *e*<sup>−*iE*₁*t*</sup> ψ₁(**r**) + *c*₂(*t*) *e*<sup>−*iE*₂*t*</sup> ψ₂(**r**) &nbsp;&nbsp; (a.u.)

Without light, *c*₁ and *c*₂ would stay constant. Only the phase clocks *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> would turn (each level's own rotating factor, the internal clock of Chapter 1). So everything the light does shows up as a change in *c*₁ and *c*₂. The **populations**, the probabilities of finding the electron in each level, are *P*₁ = \|*c*₁\|² and *P*₂ = \|*c*₂\|². The light moves amplitude between the levels at a rate called the **Rabi frequency** Ω<sub>R</sub>(*t*) = *d* ℰ(*t*), where *d* is the transition dipole of Chapter 4. On resonance, the Schrödinger equation then reduces to two coupled equations. This needs one approximation, the **rotating-wave approximation (RWA)**. It keeps only the half of the oscillating field that turns in step with the atom and drops the half that turns against it ([The Rotating-Wave Approximation (RWA)](tut:05#rwa) explains why this is safe):

> *ċ*₁(*t*) = −(*i*/2) Ω<sub>R</sub>(*t*) *c*₂(*t*), &nbsp;&nbsp; *ċ*₂(*t*) = −(*i*/2) Ω<sub>R</sub>(*t*) *c*₁(*t*) &nbsp;&nbsp; (a.u.)

Here the dot means *d*/*dt*. Each equation says that one amplitude changes at a rate proportional to the *other* amplitude: the light feeds amplitude from each level into the other. In Ω<sub>R</sub>(*t*) = *d* ℰ(*t*), the dipole *d* = \|⟨ψ₂\| **r**·**ε** \|ψ₁⟩\| measures how strongly light of this polarization grips the transition (Chapter 4). ℰ(*t*) is the full amplitude of the oscillating field, exactly as defined in Chapter 3. (In SI units Ω<sub>R</sub> = *e d* ℰ/*ħ*.) The ½ in the equations comes from splitting the field's cosine into two halves, of which the RWA keeps one. Define the **pulse area** Θ(*t*) = ∫₀<sup>*t*</sup> Ω<sub>R</sub>(*t*′) *dt*′: the running total of Ω<sub>R</sub> over the pulse, much as a distance is the running total of a speed. It is the total angle through which the drive has turned the state so far (the Bloch sphere below shows this angle). Starting from *c*₁(0) = 1, *c*₂(0) = 0:

> *c*₁(*t*) = cos(Θ(*t*) / 2), &nbsp;&nbsp; *c*₂(*t*) = −*i* sin(Θ(*t*) / 2), &nbsp;&nbsp; *P*₂ = sin²(Θ / 2)

**Meaning:** population swings smoothly between the two levels, and on resonance only the accumulated area Θ matters, not the detailed pulse shape ([Gibbs 1973](https://doi.org/10.1103/PhysRevA.8.446)). (The factor −*i* is a quarter-turn phase: the upper amplitude grows 90° out of step with the lower one.) Pulses are named after their area: a **π-pulse** (Θ = π) moves all of the population from \|1⟩ to \|2⟩ (or back), and a **2π-pulse** completes the round trip.

For the sin²(π*t*/*T*) envelope, whose average over [0, *T*] is ½, the total area at a **fixed** peak field ℰ₀ is Θ = ½ *d* ℰ₀ *T* ([Pulse area is the area under the Rabi-rate curve](tut:05#box-area-picture)). One **optical cycle** is one oscillation of the light, so a pulse of *N* cycles lasts *T* = 2π*N*/ω₀, and a π-pulse needs a peak Rabi frequency of 2π/*T* = ω₀/*N*. For a 54-cycle π-pulse on 1s → 2p (the app's standard π-pulse for this line), that is under 2% of ω₀. It needs a peak field of about 5 × 10⁹ V/m, an intensity of about 3 × 10¹² W/cm². That field is only about 1% of the atomic unit of field (5.1 × 10¹¹ V/m, [Chapter 7](tut:07)). The intensity, though, is some 10¹³ times that of sunlight (about 0.1 W/cm²). How the app chooses ℰ₀ for each Duration is explained in [How the App Sets Θ](tut:05#ch5-app-theta).
The derivation is in [From the Schrödinger equation to P₂ = sin²(Θ/2)](tut:05#box-rabi-rwa).

</details>

<details>
<summary>Level 2 · Key idea: rotating-wave approximation and P₂ = sin²(Θ/2) {#box-rabi-rwa-key}</summary>

Put the two-level Ψ into the time-dependent Schrödinger equation *i* ∂Ψ/∂*t* = [*Ĥ*₀ + **r**·**ℰ**(*t*)] Ψ, where *Ĥ*₀ is the field-free hydrogen Hamiltonian (*Ĥ*₀ψ<sub>*k*</sub> = *E*<sub>*k*</sub>ψ<sub>*k*</sub>) and **r**·**ℰ** is the dipole energy of Chapter 4 in the field vector **ℰ**(*t*). The *Ĥ*₀ part exactly cancels the time derivative of the phase clocks *e*<sup>−*iE*<sub>*k*</sub>*t*</sup>, so only the light can change *c*₁ and *c*₂. Projecting onto ψ₂ (multiply by ψ₂<sup>∗</sup> and integrate) leaves only the light's coupling to ψ₁, because no single orbital has a permanent dipole:

> *i* *ċ*₂ = *e*<sup>+*i*ω₀*t*</sup> ⟨2\| **r**·**ℰ**(*t*) \|1⟩ *c*₁ &nbsp;&nbsp; (a.u.)

Here ⟨2\|…\|1⟩ = ∫ ψ₂<sup>∗</sup> (…) ψ₁ *d*³*r*, and projecting onto ψ₁ gives the mirror equation for *c*₁. The real field is the sum of two pieces rotating in opposite directions (**ε**<sup>∗</sup> is the complex conjugate of the polarization vector):

> **ℰ**(*t*) = ½ ℰ(*t*) ( **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> + **ε**<sup>∗</sup> *e*<sup>+*i*ω<sub>L</sub>*t*</sup> )

Multiplied by *e*<sup>+*i*ω₀*t*</sup>, the first piece leaves the slow phase *e*<sup>−*i*Δω*t*</sup>, with **detuning** Δω = ω<sub>L</sub> − ω₀; the second spins at ω₀ + ω<sub>L</sub> ≈ 2ω₀ and averages away, so the RWA drops it. With the Rabi frequency Ω<sub>R</sub>(*t*) = *d* ℰ(*t*), *d* = \|⟨2\|**r**·**ε**\|1⟩\| (the matrix element's constant phase is absorbed into *c*₂, which changes no population):

> *i* *ċ*₁ = ½ Ω<sub>R</sub> *e*<sup>+*i*Δω*t*</sup> *c*₂, &nbsp;&nbsp; *i* *ċ*₂ = ½ Ω<sub>R</sub> *e*<sup>−*i*Δω*t*</sup> *c*₁ &nbsp;&nbsp; (a.u.)

On resonance (Δω = 0), measure time with the pulse area Θ(*t*) = ∫₀<sup>*t*</sup> Ω<sub>R</sub>(*t*′)*dt*′ instead of *t*. The equations become *dc*₁/*d*Θ = −(*i*/2)*c*₂ and *dc*₂/*d*Θ = −(*i*/2)*c*₁, a harmonic oscillator in Θ, and the start values *c*₁(0) = 1, *c*₂(0) = 0 pick one solution:

> *d*²*c*₁/*d*Θ² = −¼ *c*₁ &nbsp; ⇒ &nbsp; *c*₁ = cos(Θ/2), &nbsp;&nbsp; *c*₂ = −*i* sin(Θ/2), &nbsp;&nbsp; *P*₂ = sin²(Θ/2)

For the sin²(π*t*/*T*) envelope, sin² averages to ½ over the pulse, so the total area is Θ(*T*) = ½*d*ℰ₀*T*. Full algebra: [From the Schrödinger equation to P₂ = sin²(Θ/2)](tut:05#box-rabi-rwa).

<details>
<summary>Level 3 · Full derivation: from the Schrödinger equation to P₂ = sin²(Θ/2) {#box-rabi-rwa}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (complex conjugates, polar form *z* = \|*z*\| *e*<sup>*i*φ</sup>, and Re *z* = (*z* + *z*<sup>∗</sup>)/2), [T3 · First-order linear ODEs](tut:08#T3) (the phase clocks *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> solve *i ċ* = *E c*), [T4 · Coupled 2×2 ODEs & 3×3 eigenvalues](tut:08#T4) (a coupled 2×2 system becomes the oscillator *ẍ* = −ω²*x*), [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (bra-kets, matrix elements, orthonormality), and the single-variable product and chain rules.

Shorthand: ⟨2\|…\|1⟩ means ⟨ψ₂\|…\|ψ₁⟩ = ∫ ψ₂<sup>∗</sup> (…) ψ₁ *d*³*r*. The light adds the dipole energy **r**·**ℰ**(*t*) of Chapter 4 to the Hamiltonian, where **ℰ**(*t*) is the field vector.

**Step 1 — Substitute the two-level Ψ into the Schrödinger equation.** Insert it into *i* ∂Ψ/∂*t* = [*Ĥ*₀ + **r**·**ℰ**(*t*)] Ψ:

> *i* ∂/∂*t* [ *c*₁*e*<sup>−*iE*₁*t*</sup>ψ₁ + *c*₂*e*<sup>−*iE*₂*t*</sup>ψ₂ ] = [ *Ĥ*₀ + **r**·**ℰ**(*t*) ] [ *c*₁*e*<sup>−*iE*₁*t*</sup>ψ₁ + *c*₂*e*<sup>−*iE*₂*t*</sup>ψ₂ ] &nbsp;&nbsp; (a.u.)

**Step 2 — Left side, product rule.** For each term, *i* *d*/*dt* (*c*<sub>*k*</sub> *e*<sup>−*iE*<sub>*k*</sub>*t*</sup>) = *i* *ċ*<sub>*k*</sub> *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> + *i*(−*iE*<sub>*k*</sub>) *c*<sub>*k*</sub> *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> = (*i* *ċ*<sub>*k*</sub> + *E*<sub>*k*</sub>*c*<sub>*k*</sub>) *e*<sup>−*iE*<sub>*k*</sub>*t*</sup>, using *i* · (−*i*) = 1. (ψ<sub>*k*</sub> does not depend on time.)

**Step 3 — Right side.** *Ĥ*₀ψ<sub>*k*</sub> = *E*<sub>*k*</sub>ψ<sub>*k*</sub>, so the *Ĥ*₀ part gives *E*<sub>*k*</sub>*c*<sub>*k*</sub>*e*<sup>−*iE*<sub>*k*</sub>*t*</sup>ψ<sub>*k*</sub>, exactly the second term of step 2. These cancel on both sides, leaving:

> *i* *ċ*₁ *e*<sup>−*iE*₁*t*</sup> ψ₁ + *i* *ċ*₂ *e*<sup>−*iE*₂*t*</sup> ψ₂ = *c*₁ *e*<sup>−*iE*₁*t*</sup> (**r**·**ℰ**) ψ₁ + *c*₂ *e*<sup>−*iE*₂*t*</sup> (**r**·**ℰ**) ψ₂ &nbsp;&nbsp; (a.u.)

**Step 4 — Project onto ψ₂.** Multiply both sides by ψ₂<sup>∗</sup> and integrate over all space. Use orthonormality, ⟨2\|1⟩ = 0 and ⟨2\|2⟩ = 1, and the fact that a single orbital has no permanent dipole, ⟨2\|**r**\|2⟩ = **0** (\|ψ₂\|² is even under **r** → −**r** while **r** is odd: the parity argument of Chapter 4, §4.3). Only two terms survive:

> *i* *ċ*₂ *e*<sup>−*iE*₂*t*</sup> = *c*₁ *e*<sup>−*iE*₁*t*</sup> ⟨2\| **r**·**ℰ** \|1⟩ &nbsp; ⇒ &nbsp; *i* *ċ*₂ = *e*<sup>+*i*ω₀*t*</sup> ⟨2\| **r**·**ℰ**(*t*) \|1⟩ *c*₁ &nbsp;&nbsp; (a.u.)

(multiply by *e*<sup>+*iE*₂*t*</sup> and use *E*₂ − *E*₁ = ω₀).

**Step 5 — Project onto ψ₁.** Proceed the same way (multiply by ψ₁<sup>∗</sup>, integrate, now ⟨1\|1⟩ = 1, ⟨1\|2⟩ = 0, ⟨1\|**r**\|1⟩ = **0**, and multiply by *e*<sup>+*iE*₁*t*</sup>):

> *i* *ċ*₁ = *e*<sup>−*i*ω₀*t*</sup> ⟨1\| **r**·**ℰ**(*t*) \|2⟩ *c*₂ &nbsp;&nbsp; (a.u.)

**Step 6 — Write the field as two rotating pieces.** The field is **ℰ**(*t*) = ℰ(*t*) Re(**ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup>). Since Re *z* = (*z* + *z*<sup>∗</sup>)/2,

> **ℰ**(*t*) = ½ ℰ(*t*) ( **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> + **ε**<sup>∗</sup> *e*<sup>+*i*ω<sub>L</sub>*t*</sup> )

For real **ε** (linear polarization) this is just ℰ(*t*) **ε** cos(ω<sub>L</sub>*t*), by cos *x* = (*e*<sup>*ix*</sup> + *e*<sup>−*ix*</sup>)/2. The atom is far smaller than the wavelength, so the field is the same across it and comes out of the integral (the **dipole approximation**).

**Step 7 — Insert into steps 4 and 5.**

> *i* *ċ*₂ = ½ ℰ(*t*) [ ⟨2\|**r**·**ε**\|1⟩ *e*<sup>+*i*(ω₀ − ω<sub>L</sub>)*t*</sup> + ⟨2\|**r**·**ε**<sup>∗</sup>\|1⟩ *e*<sup>+*i*(ω₀ + ω<sub>L</sub>)*t*</sup> ] *c*₁ &nbsp;&nbsp; (a.u.)

> *i* *ċ*₁ = ½ ℰ(*t*) [ ⟨1\|**r**·**ε**<sup>∗</sup>\|2⟩ *e*<sup>−*i*(ω₀ − ω<sub>L</sub>)*t*</sup> + ⟨1\|**r**·**ε**\|2⟩ *e*<sup>−*i*(ω₀ + ω<sub>L</sub>)*t*</sup> ] *c*₂ &nbsp;&nbsp; (a.u.)

**Step 8 — Rotating-wave approximation.** The (ω₀ + ω<sub>L</sub>) terms spin at about twice the optical frequency and average away; drop them. With the **detuning** Δω = ω<sub>L</sub> − ω₀ (so ω₀ − ω<sub>L</sub> = −Δω):

> *i* *ċ*₂ = ½ ℰ(*t*) ⟨2\|**r**·**ε**\|1⟩ *e*<sup>−*i*Δω*t*</sup> *c*₁, &nbsp;&nbsp; *i* *ċ*₁ = ½ ℰ(*t*) ⟨1\|**r**·**ε**<sup>∗</sup>\|2⟩ *e*<sup>+*i*Δω*t*</sup> *c*₂ &nbsp;&nbsp; (a.u.)

**Step 9 — The two matrix elements are complex conjugates.** Take the complex conjugate of ⟨2\|**r**·**ε**\|1⟩. The conjugate of a product is the product of the conjugates, and **r** is real:

> ⟨2\|**r**·**ε**\|1⟩<sup>∗</sup> = ∫ ψ₂ (**r**·**ε**<sup>∗</sup>) ψ₁<sup>∗</sup> *d*³*r* = ∫ ψ₁<sup>∗</sup> (**r**·**ε**<sup>∗</sup>) ψ₂ *d*³*r* = ⟨1\|**r**·**ε**<sup>∗</sup>\|2⟩

So both equations contain the same number, once plain and once conjugated.

**Step 10 — One real Rabi frequency.** Write ⟨2\|**r**·**ε**\|1⟩ = *d* *e*<sup>*i*φ<sub>d</sub></sup> in polar form (*d* ≥ 0 is its size, φ<sub>d</sub> its phase), so ⟨1\|**r**·**ε**<sup>∗</sup>\|2⟩ = *d* *e*<sup>−*i*φ<sub>d</sub></sup>. Absorb the constant phase into the upper amplitude: write the old *c*₂ as *e*<sup>*i*φ<sub>d</sub></sup> times a new *c*₂ (this does not change \|*c*₂\|², so no population changes). Both phases cancel, and with Ω<sub>R</sub>(*t*) = *d* ℰ(*t*):

> *i* *ċ*₁ = ½ Ω<sub>R</sub> *e*<sup>+*i*Δω*t*</sup> *c*₂, &nbsp;&nbsp; *i* *ċ*₂ = ½ Ω<sub>R</sub> *e*<sup>−*i*Δω*t*</sup> *c*₁ &nbsp;&nbsp; (a.u.)

Both equations share the **same** Ω<sub>R</sub>, thanks to step 9.

**Step 11 — On resonance.** At Δω = 0 the exponentials become 1. Divide by *i* (1/*i* = −*i*):

> *ċ*₁ = −(*i*/2) Ω<sub>R</sub>(*t*) *c*₂, &nbsp;&nbsp; *ċ*₂ = −(*i*/2) Ω<sub>R</sub>(*t*) *c*₁ &nbsp;&nbsp; (a.u.)

**Step 12 — Constant Ω<sub>R</sub>: a harmonic oscillator.** Differentiate *ċ*₁ = −(*i*Ω<sub>R</sub>/2) *c*₂ once more and insert the *ċ*₂ equation:

> *c̈*₁ = −(*i*Ω<sub>R</sub>/2) *ċ*₂ = −(*i*Ω<sub>R</sub>/2)(−*i*Ω<sub>R</sub>/2) *c*₁ = (*i*²Ω<sub>R</sub>²/4) *c*₁ = −(Ω<sub>R</sub>/2)² *c*₁ &nbsp;&nbsp; (a.u.)

This is the mass-on-a-spring equation *ẍ* = −ω²*x* with ω = Ω<sub>R</sub>/2, so *c*₁ = *A* cos(Ω<sub>R</sub>*t*/2) + *B* sin(Ω<sub>R</sub>*t*/2). The start values *c*₁(0) = 1 and *ċ*₁(0) = −(*i*Ω<sub>R</sub>/2)*c*₂(0) = 0 give *A* = 1 and *B* = 0. Then, using 1/(−*i*) = *i*, *c*₂ = *ċ*₁/(−*i*Ω<sub>R</sub>/2) = (2*i*/Ω<sub>R</sub>) · (−(Ω<sub>R</sub>/2) sin(Ω<sub>R</sub>*t*/2)) = −*i* sin(Ω<sub>R</sub>*t*/2).

**Step 13 — Time-varying Ω<sub>R</sub>(*t*): use Θ as the clock.** By the fundamental theorem of calculus, *d*Θ/*dt* = Ω<sub>R</sub>(*t*), so the chain rule gives *dc*/*d*Θ = *ċ*/Ω<sub>R</sub>. Dividing both equations of step 11 by Ω<sub>R</sub>:

> *dc*₁/*d*Θ = −(*i*/2) *c*₂, &nbsp;&nbsp; *dc*₂/*d*Θ = −(*i*/2) *c*₁

These have constant coefficients, with Θ in the place of Ω<sub>R</sub>*t*. Repeating step 12 gives *d*²*c*₁/*d*Θ² = −¼ *c*₁, and the start values at Θ = 0 (that is, *t* = 0) give *c*₁ = cos(Θ/2), *c*₂ = −*i* sin(Θ/2). So *P*₂ = \|*c*₂\|² = sin²(Θ/2): only the area matters, not the pulse shape.

**Step 14 — Area of a sin² pulse.** With Ω<sub>R</sub>(*t*) = *d* ℰ₀ sin²(π*t*/*T*) and sin² *u* = (1 − cos 2*u*)/2, Θ(*T*) = *d* ℰ₀ ∫₀<sup>*T*</sup> ½ (1 − cos(2π*t*/*T*)) *dt* = *d* ℰ₀ (*T*/2 − 0) = ½ *d* ℰ₀ *T*, because the cosine integrates to zero over one full period.

**Check:** put the result back into step 11 with the chain rule. *ċ*₁ = −½ Ω<sub>R</sub> sin(Θ/2), and −(*i*/2) Ω<sub>R</sub> *c*₂ = −(*i*/2)(−*i*) Ω<sub>R</sub> sin(Θ/2) = (*i*²/2) Ω<sub>R</sub> sin(Θ/2) = −½ Ω<sub>R</sub> sin(Θ/2) ✓. Likewise *ċ*₂ = −(*i*/2) Ω<sub>R</sub> cos(Θ/2) = −(*i*/2) Ω<sub>R</sub> *c*₁ ✓, and \|*c*₁\|² + \|*c*₂\|² = cos²(Θ/2) + sin²(Θ/2) = 1 ✓. Numerically, stepping the step-11 equations through a sin² pulse whose peak is chosen so that ½ *d* ℰ₀ *T* = π gives *P*₂(*T*) = 1.000000, and with ½ *d* ℰ₀ *T* = π/2 it gives 0.500000, exactly sin²(Θ/2). ✓

</details>

</details>

</details>

### The Rotating-Wave Approximation (RWA) {#rwa}
These formulas use the **rotating-wave approximation (RWA)**: of the two halves of the light's field, it keeps the one turning in step with the atom and drops the one whose pushes average away. The error is under 2% here ([Two halves of the field, one in step with the atom](tut:05#box-rwa-picture)).

<details>
<summary>Level 1 · Picture: two halves of the field, one in step with the atom {#box-rwa-picture}</summary>

The relative phase of the atom's two amplitudes turns at the Bohr frequency ω₀. One half of the field turns along with it. Seen from the atom, that half changes only slowly, at the difference between the two frequencies. This difference is the **detuning** Δω = ω<sub>L</sub> − ω₀ (Chapter 3 uses Δω for a pulse's bandwidth; in this chapter Δω means the detuning). The other half turns against the atom's phase, at the fast sum ω₀ + ω<sub>L</sub> ≈ 2ω₀. Its pushes average to nearly zero over every optical cycle. Dropping that fast **counter-rotating** half is the **Rotating-Wave Approximation (RWA)**. It works very well when two conditions hold (≪ means "much smaller than"). The laser must be near resonance, \|Δω\| ≪ ω₀, and the drive must be weak, Ω<sub>R</sub> ≪ ω₀. The corrections are then of order Ω<sub>R</sub>/ω₀ or smaller: under 2% for the 54-cycle π-pulse above ([Bloch & Siegert 1940](https://doi.org/10.1103/PhysRev.57.522)). The simulator itself does not need the RWA, since it integrates the full oscillating field; the RWA formulas of this chapter are the model that explains what it shows.

<details>
<summary>Level 2 · Key idea: the field as two counter-rotating halves {#box-rwa-key}</summary>

A linearly polarized field ℰ(*t*) cos(ω<sub>L</sub>*t*) can be split with Euler's formula, cos *x* = (*e*<sup>*ix*</sup> + *e*<sup>−*ix*</sup>)/2 ([T1 · Complex numbers & Euler's formula](tut:08#T1)), into two halves of equal size that rotate in opposite directions in the complex plane:

> ℰ(*t*) cos(ω<sub>L</sub>*t*) = ½ ℰ(*t*) ( *e*<sup>−*i*ω<sub>L</sub>*t*</sup> + *e*<sup>+*i*ω<sub>L</sub>*t*</sup> )

The atom's upper amplitude carries the phase clock *e*<sup>+*i*ω₀*t*</sup> relative to the lower one. Multiplied by it, the first half leaves the slow phase *e*<sup>−*i*Δω*t*</sup>, while the second spins at ω₀ + ω<sub>L</sub> and averages away. [Rotating-wave approximation and P₂ = sin²(Θ/2)](tut:05#box-rabi-rwa-key) carries this through the two-level equations.

</details>

</details>

### How the App Sets Θ {#ch5-app-theta}

The Θ readout grows as the square root of Power. At each line's **reference duration** *T*<sub>ref</sub> (54 cycles for `1s → 2p`), Power 1 gives the shortest **ionization-safe** π-pulse, keeping the estimated chance of ionization below about 0.6%. Higher Power can ionize; the **1π** button picks a safe setting ([Power, Duration and the pulse area](tut:05#box-power-duration)).

<details>
<summary>Level 1 · Picture: Power, Duration and the pulse area {#box-power-duration}</summary>

Because Θ ∝ ℰ₀ *T* and ℰ₀ ∝ √Power (the intensity, and so the Power, grows as the field squared, [§3.4](tut:03#bandwidth)):
- Doubling the Rabi frequency Ω<sub>R</sub> ∝ ℰ₀ takes **4× the Power**. Changing the **Duration** *T* leaves ℰ₀ and Ω<sub>R</sub> unchanged, but only up to *T*<sub>ref</sub>. Beyond *T*<sub>ref</sub> the app caps ℰ₀ at the ionization-safe field, which falls as the pulse gets longer.
- Doubling the pulse area Θ ∝ ℰ₀ *T* takes **4× the Power** at fixed Duration. At fixed Power it takes **2× the Duration** for pulses up to *T*<sub>ref</sub>, but about **4× the Duration** beyond *T*<sub>ref</sub>, where Θ grows only about as √Duration.

</details>

<details>
<summary>How the unit field and the reference duration are chosen (app details) {#box-app-theta-details}</summary>

The Θ readout beside the Power slider shows the pulse area Θ = ½ *d* ℰ₀ *T* from the result above. It grows as √Power: Power sets the intensity, and the field grows as the square root of the intensity (Chapter 3). Every transition has a **reference duration** *T*<sub>ref</sub>. It is the shortest π-pulse that stays **ionization-safe**: the estimated chance of knocking the electron out of the atom stays below about 0.6%. For `1s → 2p`, *T*<sub>ref</sub> = 54 cycles. At Power = 1 the field stays fixed up to *T*<sub>ref</sub>, so Θ grows in step with Duration and reaches π there. Beyond *T*<sub>ref</sub> the app lowers the field, roughly as 1/√Duration, because a longer pulse has more time to ionize the atom. Θ grows as field × Duration, so it now grows only as √Duration, and doubling it takes about 4× the Duration. Power > 1 can ionize the atom, freeing the electron into the **continuum** of unbound states above the ionization energy; the note beneath the controls warns when this happens. The **1π** button picks a safe Power and lengthens the Duration if needed.

The Θ readout is the pulse area Θ = ½ *d* ℰ₀ *T* of the result above, with peak field ℰ₀ = √Power × ℰ<sub>unit</sub>. So Θ grows as √Power, while the intensity grows as Power (intensity ∝ ℰ₀², Chapter 3). The unit field ℰ<sub>unit</sub> is chosen so that a pulse at Power ≤ 1 barely **ionizes** the atom, that is, barely knocks the electron out into the **continuum** of unbound states above the ionization energy (13.6 eV from 1s):
- Each line has a reference Duration *T*<sub>ref</sub>, the **shortest ionization-safe π-pulse**: the shortest Duration whose resonant π-pulse keeps the estimated continuum loss below ~0.6%. (The estimate covers one-photon ionization of every populated shell, computed from exact Coulomb continuum waves, plus a guard against absorbing several photons at once.) For `1s → 2p`, *T*<sub>ref</sub> = 54 cycles; weak lines and lines to high-*n* (Rydberg) levels need longer (the Duration slider reaches 400 cycles); the M1 Zeeman lines of §5.4 use *T*<sub>ref</sub> = 10 cycles.
- Up to *T*<sub>ref</sub> (at zero detuning), ℰ<sub>unit</sub> is the field ℰ<sub>π,ref</sub> of a resonant π-pulse lasting exactly *T*<sub>ref</sub>, so at Power = 1, Θ = π × Duration/*T*<sub>ref</sub> grows **linearly** with Duration.
- Longer than *T*<sub>ref</sub>, ℰ<sub>unit</sub> is clamped to the ionization-safe field ℰ<sub>safe</sub>, and that safe level itself **falls** (roughly as 1/√Duration, because a longer pulse has more time to ionize). So Θ ∝ field × Duration grows only about as √Duration, and doubling Θ at fixed Power takes about **4×** the Duration (2π near 4 *T*<sub>ref</sub>, around 199 cycles for `1s → 2p`).

In one formula, for a polarization that matches the transition, Θ = π √Power · (Duration / *T*<sub>ref</sub>) · (ℰ<sub>unit</sub> / ℰ<sub>π,ref</sub>) with ℰ<sub>unit</sub> = min(ℰ<sub>π,ref</sub>, ℰ<sub>safe</sub>). Power > 1 exceeds the safe level, and the note beneath the controls warns about continuum loss. The **1π** button always picks Power ≤ 1 and stretches the Duration when needed.

</details>

Three pulse areas stand out ([Three milestone pulse areas](tut:05#box-milestones)): a π/2-pulse leaves a 50/50 superposition whose charge cloud keeps oscillating, a π-pulse puts everything in the upper level (**population inversion**), and a 2π-pulse returns the atom to its start with a hidden minus sign (§5.2).

```demo
{
  "label": "π/2 pulse: prepare beating 1s + 2p,0 dipole",
  "caption": "27-cycle z-polarized pulse at Power = 1 (Θ = 0.50π): leaves ~50% |1s⟩ and ~50% |2p,0⟩ beating continuously afterward.",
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
    "duration": 27,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

```demo
{
  "label": "π pulse: full Rabi inversion 1s → 2p,+1",
  "caption": "54-cycle σ⁺ sin² pulse at Power = 1 (Θ = 1.00π at T_ref, the shortest ionization-safe π-pulse for this line): transfers ~99% to |2p,+1⟩ with only ~0.5% continuum loss.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 60,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": "sp",
    "duration": 54,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

```demo
{
  "label": "2π pulse: a full Rabi cycle 1s → 2p,0 → 1s",
  "caption": "199-cycle z-polarized pulse at Power = 1 (Θ = 2.00π, near 4 T_ref): the atom is driven up into |2p,0⟩ and back down, ending ~99.5% in |1s⟩ with ~0.5% continuum loss. The return carries a global minus sign that cannot be seen in this demo; §5.2 shows how to reveal it.",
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
    "duration": 199,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

### Pulse Shapes and the Detuning Control {#ch5-detuning-control}

The two light modes use different pulse shapes. The **Detuning** slider moves the light's frequency above (**blue-detuned**) or below (**red-detuned**) the atom's resonance, in units of the pulse's spectral width `bw` ([Detuning on an energy-level sketch](tut:05#box-detuning-picture)). §5.3 shows what detuning does to the Rabi oscillation.

<details>
<summary>Pulse shapes and the detuning unit (app details) {#box-pulse-shapes}</summary>

The app's two light modes ([Chapter 3](tut:03), §3.2) use different pulse shapes, and each measures the detuning in its own unit `bw`.

In both modes, ℰ₀ denotes the **peak electric-field amplitude** (reached at *t* = *T* for **Single photon**, or at *t* = *T*/2 for **Coherent EM wave**).

| Mode | Field envelope ℰ(*t*) on (0, *T*) | Detuning unit `bw` (angular frequency) |
| :--- | :--- | :--- |
| **Single photon** | ℰ₀ *e*<sup>+Γ<sub>sim</sub>(*t*−*T*)/2</sup> (cuts off abruptly at *t* = *T*) | Γ<sub>sim</sub>/2: the half width at half maximum of the photon's Lorentzian spectrum |
| **Coherent EM wave** | ℰ₀ sin²(π*t*/*T*) (smooth turn-on and turn-off) | 2π/*T*: a rough scale, from Δω · *T* ~ 2π; the exact FWHM of the spectrum (intensity at each frequency) is ≈ 1.44 `bw` ≈ 9.05/*T* (Δν ≈ 1.44/*T* in ordinary frequency, [T8](tut:08#T8)) |

The Single photon envelope is the time-reverse of spontaneous emission ([Chapter 6](tut:06), §6.1). Details on the compressed rate Γ<sub>sim</sub> and how the controls differ between the two modes are in [Wavepacket, Duration and Power controls (app details)](tut:05#box-app-controls).

The **Detuning** slider sets a dimensionless number `det` from −2.5 to +2.5, and the app uses ω<sub>L</sub> = ω₀ + `det` · `bw`, with the unit `bw` from the table. The readout beside the slider shows the resulting energy shift *ħ*(ω<sub>L</sub> − ω₀) in eV or meV.

</details>

<details>
<summary>Wavepacket, Duration and Power controls (app details) {#box-app-controls}</summary>

- **Time compression and the Wavepacket row:** Real atomic lifetimes span millions of optical cycles, so animating every real cycle would take hours. For Lyman-α, the UI **Wavepacket** row prints the physical spontaneous-emission rate from Weisskopf–Wigner theory (the standard theory of spontaneous emission): Γ<sub>tot</sub> = 6.27 × 10⁸ s⁻¹, linewidth 99.8 MHz, τ = 1/Γ = 1.60 ns, *N* ≈ 3.94 × 10⁶ cycles. The simulator computes and prints these exact physical values. It renders the wavepacket **time-compressed**, though, with Γ<sub>sim</sub> = 5/*T* over a wavepacket of *T* = 24 cycles. That is ~8.2 × 10⁵ times broader than the physical Γ for Lyman-α, and up to ~10⁸ times for higher-shell transitions. Both the plotted envelope and the detuning unit `bw` = Γ<sub>sim</sub>/2 use **Γ<sub>sim</sub>**, *not* the physical Γ shown in **Wavepacket**.
- **Duration, Power and mode controls:** The **Duration** (`4–400` cycles) and **Power** (`0.01–16`) sliders and the **`1π`** button appear only in **Coherent EM wave** mode. In **Single photon** mode one photon carries exactly one quantum, so there is no Duration or Power to set: the animation shows the outcome where the photon is absorbed, the note reports the real odds, and those two sliders are replaced by **Wavepacket** and **Branch match**. In either mode you can click **Match** beside the polarization chips to set the polarization that matches the selected transition.

</details>

<details>
<summary>Level 1 · Picture: detuning on an energy-level sketch {#box-detuning-picture}</summary>

**Detuning.** The light's carrier frequency ω<sub>L</sub> need not equal the atom's Bohr frequency ω₀ (\|*E*₂ − *E*₁\|/*ħ* in SI units, or just \|*E*₂ − *E*₁\| in atomic units). As introduced in [The Rotating-Wave Approximation (RWA)](tut:05#rwa), the detuning Δω = ω<sub>L</sub> − ω₀ measures how far the carrier sits from resonance: a laser above the line (Δω > 0) is **blue-detuned**, and one below it (Δω < 0) is **red-detuned**.

Draw the atom's two orbitals as two energy levels, the lower \|1⟩ and the upper \|2⟩, a gap *ħ*ω₀ apart. Light drives the electron upward when the energy *ħ*ω<sub>L</sub> of its photons matches that gap. When it does not, the light is detuned: its photons miss the gap by *ħ*Δω, where Δω is the detuning. In the sketch below the laser sits below the gap, so Δω is negative and the light is red-detuned. The decay rate Γ of the upper level is drawn too, but it is ignored for the short pulses of this chapter. (The figure writes the detuning as Δ.)

```figure
{"kind": "two-level-diagram", "caption": "Two levels |1⟩ and |2⟩ separated by ħω₀. The laser photon ħω_L misses the gap by ħΔ, where Δ = ω_L − ω₀ is the detuning (written Δω in the text); in the drawn case Δ < 0, so the laser is red-detuned (below resonance). The decay Γ of the upper level is ignored for short pulses."}
```

</details>

---

## 5.2 Bright & Dark States: Why a 2π Linear Pulse Flips *m* = +1 → −1

The note beneath the Coherent EM controls says: *"2π flips phase/m across dark & bright states."* This section explains that note. The key is the minus sign that a 2π pulse leaves on a two-level state (§5.1).

Suppose the atom begins in **\|2p, +1⟩**, and we shine **x-polarized** light resonant with **2p ↔ 1s**.

*x*-polarized light pushes the electron back and forth along *x*. Acting on the round 1s cloud, a push along *x* can only stretch it into the 2p dumbbell along *x*. It cannot produce the dumbbell along *y*. So the light connects 1s only to the *x*-aligned orbital.

We call that *x*-aligned orbital, 2p<sub>*x*</sub>, the **bright state**: the light can "see" it. The perpendicular orbital 2p<sub>*y*</sub> has zero transition dipole along *x* with 1s (Chapter 4), so *x*-polarized light cannot touch it: it is a **dark state**, a name from experiments where atoms stop absorbing and their fluorescence goes dark ([Alzetta et al. 1976](https://doi.org/10.1007/BF02749417); review: [Arimondo 1996](https://doi.org/10.1016/S0079-6638%2808%2970531-6)). For any polarization, the bright state is the one combination of upper orbitals that the light connects to the lower state, and every combination perpendicular to it is dark.

The app's Θ readout always refers to the bright state's own two-level Rabi cycle.

The starting state \|2p, +1⟩ is an equal mix of the bright and dark states. A 2π pulse sends the bright half down to 1s and back, and it returns with its sign flipped, while the dark half simply waits. Recombined, the two halves make \|2p, −1⟩. So linearly polarized light reverses the electron's circulation, with no magnetic field at all, and the light field carries the angular momentum away ([A polarizer for orbitals](tut:05#box-bright-dark-picture); [How a 2π pulse flips m = +1 into m = −1](tut:05#box-mflip-key)).

<details>
<summary>Level 1 · Picture: a polarizer for orbitals {#box-bright-dark-picture}</summary>

Polarizing sunglasses pass light that vibrates one way and block light that vibrates the perpendicular way. *x*-polarized light acts like such a polarizer on the electron's cloud: it passes only the part of the 2p cloud that is a dumbbell along *x* (the bright state) and is blind to the part that is a dumbbell along *y* (the dark state). The starting cloud, circulating around *z*, is an equal mix of the two.

During a 2π pulse the bright half makes a full round trip through the 1s level and returns with its sign flipped, while the dark half simply waits. This is like an interferometer in which only one of the two arms flips the sign of its wave: the two halves recombine differently, and the result is the cloud circulating the opposite way. Nothing about either half's probability changed, yet the combination did.

```figure
{"kind": "orbital-axis-eigenstates", "caption": "The bright state is the m = 0 cell of the L_x row (the 2p_x dumbbell along x) and the dark state is the m = 0 cell of the L_y row (the 2p_y dumbbell along y); lobes are colored indigo (+) and red (−). Click either cell to see how it is built from the m_l = ±1 orbitals."}
```

**Where does the −2*ħ* go?** Recall from [Chapter 3](tut:03) and §4.4 that *x*-polarized light is an equal mix of σ⁺ and σ⁻. Going down, \|2p, +1⟩ → \|1s, 0⟩ is stimulated emission of a σ⁺ photon (Δ*m* = −1). Coming back up, \|1s, 0⟩ → \|2p, −1⟩ is absorption of a σ⁻ photon (Δ*m* = −1 again). The light field gains one σ⁺ photon and loses one σ⁻ photon, carrying away +2*ħ* in total, so angular momentum is conserved.

<details>
<summary>Level 2 · Key idea: how a 2π pulse flips m = +1 into m = −1 {#box-mflip-key}</summary>

The note beneath the Coherent EM controls says: *"2π flips phase/m across dark & bright states."* This section explains that note. The key is the minus sign a 2π pulse leaves on a two-level state: *c*₁ = cos(Θ/2) = −1 at Θ = 2π.

That orbital is the combination \|bright⟩ = (1/√2)(\|2p, +1⟩ − \|2p, −1⟩) = −\|2p<sub>*x*</sub>⟩. We call it the **bright state**: the light can "see" it. The perpendicular combination \|dark⟩ = (1/√2)(\|2p, +1⟩ + \|2p, −1⟩) = −*i*\|2p<sub>*y*</sub>⟩ has zero transition dipole along *x* with \|1s, 0⟩ (Chapter 4), so *x*-polarized light cannot touch it: it is a **dark state**. (The name comes from coherent population trapping, where two laser fields leave atoms in a state that absorbs neither and the fluorescence goes dark: [Alzetta et al. 1976](https://doi.org/10.1007/BF02749417); review: [Arimondo 1996](https://doi.org/10.1016/S0079-6638%2808%2970531-6).)

Three notes:
- The factors −1 and −*i* come from the sign convention for 2p<sub>*x*</sub> and 2p<sub>*y*</sub> in [§1.2](tut:01#condon-shortley). An overall factor like these never changes any probability.
- The same two orbitals are the states with *m* = 0 about the *x* axis and about the *y* axis, from [§1.2 · Choosing a quantization axis](tut:01#axis-eigenstates).
- For any polarization, the bright state is the one combination of upper orbitals that the light connects to the lower state. Every combination perpendicular to it (with zero overlap) is dark.

Decompose the initial state \|2p, +1⟩ in terms of \|bright⟩ and \|dark⟩ (add the two definitions and divide by √2):

> \|2p, +1⟩ = (1/√2)( \|bright⟩ + \|dark⟩ )

Now apply a **2π** *x*-polarized pulse (Θ = 2.00π):
- The dark component \|dark⟩ does not couple to the laser and stays +\|dark⟩, unchanged.
- The bright component \|bright⟩ cycles down to \|1s, 0⟩ at Θ = π and back up at Θ = 2π, picking up cos(π) = −1 to become *minus* \|bright⟩!

Recombine them at *t* = *T*:

> (1/√2)( −\|bright⟩ + \|dark⟩ ) = ½(−\|2p, +1⟩ + \|2p, −1⟩ + \|2p, +1⟩ + \|2p, −1⟩) = \|2p, −1⟩

So a 2π pulse of linearly polarized light changes the electron's *L*<sub>*z*</sub> by −2*ħ* (from +*ħ* to −*ħ*), with no magnetic field at all! It does this by routing the bright half of the wavefunction down through \|1s, 0⟩ and back, with a −1 phase flip.

</details>

</details>

For the 2p → 1s line, the app's reference duration *T*<sub>ref</sub> is 100 cycles ([How the App Sets Θ](tut:05#ch5-app-theta)). A 2π pulse needs about 4× that, so the demo below uses the slider maximum of 400 cycles. It takes a while to run.

```demo
{
  "label": "2π bright/dark m-flip: 2p,+1 → 2p,-1 via x-pol",
  "caption": "400-cycle x-polarized pulse at Power = 1 (Θ = 2.01π: beyond T_ref = 100 cycles the ionization-safe field falls as the pulse gets longer, so Θ grows only about as √Duration): amplitude dips into 1s and transfers ~99.8% into |2p,-1⟩ with only ~0.2% continuum loss!",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 80,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "2|1|1|0",
    "pol": "x",
    "duration": 400,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

---

## 5.3 Detuning & Off-Resonant Rabi Suppression

When the laser is detuned (§5.1), its pushes slip out of step with the atom's own oscillation. The **generalized Rabi formula** ([Rabi 1937](https://doi.org/10.1103/PhysRev.51.652)) shows two effects. The population cycles faster, and less of it ever reaches the upper level: the peak transfer is only half when the detuning equals the Rabi frequency, and a tenth at three times it. The peak follows the Lorentzian line shape of Chapter 3 ([Pushing a swing slightly out of rhythm](tut:05#box-detuning-swing)).

A stronger drive cannot push the resonant peak above 100%: the line **saturates**. It still widens the range of laser frequencies that excite the atom. This is **power broadening**, and it is why strongly driven spectral lines look wider.

A smooth pulse far off resonance hands the atom back as it fades: the red-detuned demo below returns ~99% to \|1s⟩ ([A slow pulse far off resonance hands the atom back](tut:05#box-adiabatic-return)). Because hydrogen has more than two levels, a short pulse detuned *toward* a neighbouring line can also leak into it, as the blue-detuned demo does into 3p ([Bandwidth and nearby lines](tut:05#box-nearby-lines)).

<details>
<summary>Level 1 · Picture: pushing a swing slightly out of rhythm {#box-detuning-swing}</summary>


If you push a swing a little faster or slower than its natural rhythm, your pushes start in step but soon arrive at the wrong moment and take energy back out. The swing never gets as high, and the build-up and give-back cycle repeats faster. On the Bloch sphere, detuning tilts the rotation axis away from the equator, so the arrow sweeps a smaller cone and never reaches the South Pole. (The figure's detuning Δ is the Δω of the text, in the same units as its Rabi Ω.)

```figure
{"kind": "rabi-bloch", "caption": "The figure starts at Δ = Ω, so the red dashed ceiling is 50%: the P₂ curve oscillates faster but never passes ½, and the readout shows the generalized Rabi frequency. Slide the detuning to 0 to restore full transfer, or move it further out and watch the ceiling fall.", "detuning": 1}
```

<details>
<summary>Level 2 · Key idea: the generalized Rabi formula and power broadening {#box-gen-rabi-formula}</summary>

Recall from §5.1 that the detuning Δω = ω<sub>L</sub> − ω₀ measures how far the laser frequency sits above (blue-detuned, Δω > 0) or below (red-detuned, Δω < 0) the atom's Bohr frequency ω₀. With Δω ≠ 0, the light's pushes slip out of step with the atom's own oscillation, by a full cycle every 2π/\|Δω\|. For a constant-amplitude pulse starting in \|1⟩, the two-level equations with this slip included give the **generalized Rabi formula** ([Rabi 1937](https://doi.org/10.1103/PhysRev.51.652); derived in [Deriving the generalized Rabi formula](tut:05#box-gen-rabi)):

> *P*₂(*t*) = [ Ω<sub>R</sub>² / (Ω<sub>R</sub>² + Δω²) ] sin²( ½ √(Ω<sub>R</sub>² + Δω²) *t* ) &nbsp;&nbsp; (a.u.)

**Check at resonance:** with Δω = 0 the prefactor is Ω<sub>R</sub>²/Ω<sub>R</sub>² = 1 and the formula becomes sin²(Ω<sub>R</sub>*t*/2) = sin²(Θ/2), since Θ = Ω<sub>R</sub>*t* for a constant field. That is exactly the result of §5.1.

Notice two effects of detuning:
1. The oscillation speeds up to the **generalized Rabi frequency** Ω̃ = √(Ω<sub>R</sub>² + Δω²).
2. The peak transfer probability shrinks by the **Lorentzian factor** Ω<sub>R</sub>² / (Ω<sub>R</sub>² + Δω²). This is the peaked Lorentzian shape of Chapter 3, §3.4 ([T8](tut:08#T8)): highest at resonance, and half as high at Δω = ±Ω<sub>R</sub>. The reason is that the driving field drifts out of step with the atom's natural Bohr beat ω₀. It pulls probability partway up, then stimulates it right back down before reaching 100%. A stronger drive (larger Ω<sub>R</sub>) cannot push the resonant peak above 100%: the line **saturates**. It still raises the off-resonant wings, though, so the range of laser frequencies that excite the atom widens. This is **power broadening**, and it is why strongly driven spectral lines look wider.

</details>

<details>
<summary>Level 2 · Key idea: rotating frame and the generalized Rabi frequency Ω̃ {#box-rotating-frame}</summary>

Start from the detuned RWA equations *i* *ċ*₁ = ½ Ω<sub>R</sub> *e*<sup>+*i*Δω*t*</sup> *c*₂ and *i* *ċ*₂ = ½ Ω<sub>R</sub> *e*<sup>−*i*Δω*t*</sup> *c*₁ (from [Rotating-wave approximation and P₂ = sin²(Θ/2)](tut:05#box-rabi-rwa-key)) with a constant Rabi frequency Ω<sub>R</sub>. Their trouble is the explicit time dependence: the slip *e*<sup>±*i*Δω*t*</sup> between laser and atom. Remove it with a **rotating frame**, the quantum version of watching a merry-go-round while riding on it: we measure each phase relative to a clock that turns with the laser instead of with the atom, so the laser looks frozen. Concretely, give each level half of the detuning phase, which defines the **rotating-frame amplitudes** *b*₁, *b*₂ (same sizes as *c*₁, *c*₂, so the same populations):

> *c*₁ = *b*₁ *e*<sup>+*i*Δω*t*/2</sup>, &nbsp;&nbsp; *c*₂ = *b*₂ *e*<sup>−*i*Δω*t*/2</sup>

The equations for *b*₁, *b*₂ have constant coefficients; the detuning now acts like an energy offset of ±Δω/2 on the two levels:

> *i* *ḃ*₁ = (Δω/2)*b*₁ + ½Ω<sub>R</sub>*b*₂, &nbsp;&nbsp; *i* *ḃ*₂ = ½Ω<sub>R</sub>*b*₁ − (Δω/2)*b*₂ &nbsp;&nbsp; (a.u.)

Differentiating the second equation once more and eliminating *b*₁ gives a harmonic oscillator, now at the faster **generalized Rabi frequency** Ω̃:

> *b̈*₂ = −(Ω̃/2)² *b*₂, &nbsp;&nbsp; Ω̃ = √(Ω<sub>R</sub>² + Δω²) &nbsp;&nbsp; (a.u.)

Starting in \|1⟩, *b*₂(0) = 0 and the second equation gives the initial slope *ḃ*₂(0) = −*i*Ω<sub>R</sub>/2. A sine of angular frequency Ω̃/2 with that slope has amplitude Ω<sub>R</sub>/Ω̃, smaller than 1:

> *P*₂(*t*) = (Ω<sub>R</sub>² / Ω̃²) sin²(Ω̃ *t* / 2) &nbsp;&nbsp; (a.u.)

Full algebra: [Deriving the generalized Rabi formula](tut:05#box-gen-rabi).

<details>
<summary>Level 3 · Full derivation: deriving the generalized Rabi formula {#box-gen-rabi}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (\|*e*<sup>*i*θ</sup>\| = 1 and *e*<sup>*iA*</sup>*e*<sup>*iB*</sup> = *e*<sup>*i*(*A*+*B*)</sup>), [T3 · First-order linear ODEs](tut:08#T3) (*d*/*dt* *e*<sup>*kt*</sup> = *k e*<sup>*kt*</sup>, also for imaginary *k*), [T4 · Coupled 2×2 ODEs & 3×3 eigenvalues](tut:08#T4) (reducing a coupled 2×2 system to *ẍ* = −ω²*x* and fixing the two constants from the start values), the single-variable product rule, and the detuned RWA equations of step 10 of [From the Schrödinger equation to P₂ = sin²(Θ/2)](tut:05#box-rabi-rwa).

Start from step 10 of [From the Schrödinger equation to P₂ = sin²(Θ/2)](tut:05#box-rabi-rwa) with constant Ω<sub>R</sub>: *i* *ċ*₁ = ½ Ω<sub>R</sub> *e*<sup>+*i*Δω*t*</sup> *c*₂ and *i* *ċ*₂ = ½ Ω<sub>R</sub> *e*<sup>−*i*Δω*t*</sup> *c*₁, with *c*₁(0) = 1, *c*₂(0) = 0.

**Step 1 — Remove the time-dependent phases.** Write *c*₁ = *b*₁ *e*<sup>+*i*Δω*t*/2</sup> and *c*₂ = *b*₂ *e*<sup>−*i*Δω*t*/2</sup> (so \|*b*<sub>*k*</sub>\| = \|*c*<sub>*k*</sub>\|). By the product rule, *i* *ċ*₁ = *i*(*ḃ*₁ + (*i*Δω/2) *b*₁) *e*<sup>*i*Δω*t*/2</sup> = (*i* *ḃ*₁ − (Δω/2) *b*₁) *e*<sup>*i*Δω*t*/2</sup>, and the right side is ½ Ω<sub>R</sub> *e*<sup>+*i*Δω*t*</sup> *b*₂ *e*<sup>−*i*Δω*t*/2</sup> = ½ Ω<sub>R</sub> *b*₂ *e*<sup>*i*Δω*t*/2</sup>. In the same way, *i* *ċ*₂ = (*i* *ḃ*₂ + (Δω/2) *b*₂) *e*<sup>−*i*Δω*t*/2</sup> and its right side is ½ Ω<sub>R</sub> *e*<sup>−*i*Δω*t*</sup> *b*₁ *e*<sup>+*i*Δω*t*/2</sup> = ½ Ω<sub>R</sub> *b*₁ *e*<sup>−*i*Δω*t*/2</sup>. Cancelling the common exponentials:

> *i* *ḃ*₁ = (Δω/2) *b*₁ + ½ Ω<sub>R</sub> *b*₂, &nbsp;&nbsp; *i* *ḃ*₂ = ½ Ω<sub>R</sub> *b*₁ − (Δω/2) *b*₂ &nbsp;&nbsp; (a.u.)

Now every coefficient is constant. At *t* = 0 the exponentials equal 1, so *b*₁(0) = 1 and *b*₂(0) = 0.

**Step 2 — Differentiate the second equation.** Differentiate it once and multiply by *i*: *i*·*i* *b̈*₂ = ½ Ω<sub>R</sub> (*i* *ḃ*₁) − (Δω/2)(*i* *ḃ*₂). Insert both equations of step 1 on the right; the *b*₁ terms cancel:

> −*b̈*₂ = ½Ω<sub>R</sub>[(Δω/2)*b*₁ + ½Ω<sub>R</sub>*b*₂] − (Δω/2)[½Ω<sub>R</sub>*b*₁ − (Δω/2)*b*₂] = ¼(Ω<sub>R</sub>² + Δω²) *b*₂ &nbsp;&nbsp; (a.u.)

So *b̈*₂ = −(Ω̃/2)² *b*₂ with Ω̃ = √(Ω<sub>R</sub>² + Δω²): a harmonic oscillator again.

**Step 3 — Start values.** The general solution is *b*₂ = *A* cos(Ω̃*t*/2) + *C* sin(Ω̃*t*/2), and *b*₂(0) = 0 gives *A* = 0. The second equation of step 1 at *t* = 0 reads *i* *ḃ*₂(0) = ½ Ω<sub>R</sub> · 1 − (Δω/2) · 0, so *ḃ*₂(0) = −*i* Ω<sub>R</sub>/2. Since *ḃ*₂(0) = *C* Ω̃/2, *C* = −*i* Ω<sub>R</sub>/Ω̃.

**Step 4 — Population.** *P*₂ = \|*c*₂\|² = \|*b*₂\|² = \|*C*\|² sin²(Ω̃*t*/2) = (Ω<sub>R</sub>²/Ω̃²) sin²(Ω̃*t*/2), the generalized Rabi formula.

**Check:** at Δω = 0, Ω̃ = Ω<sub>R</sub> and the formula is sin²(Ω<sub>R</sub>*t*/2) = sin²(Θ/2), the resonant result ✓. For Δω = Ω<sub>R</sub>, Ω̃ = √2 Ω<sub>R</sub> and the peak is ½, first reached at *t* = π/Ω̃ ≈ 2.2214/Ω<sub>R</sub>; stepping the original *c*₁, *c*₂ equations numerically with Ω<sub>R</sub> = 1, Δω = 1 gives *P*₂ = 0.500000 at that time ✓. For large detuning the peak Ω<sub>R</sub>²/(Ω<sub>R</sub>² + Δω²) falls off like (Ω<sub>R</sub>/Δω)² → 0; Δω = 3Ω<sub>R</sub> already gives 1/10. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: a slow pulse far off resonance hands the atom back {#box-adiabatic-return}</summary>

A smooth sin²(π*t*/*T*) pulse shows the same suppression, plus one extra effect: far off resonance, almost nothing is left in the upper level once the pulse is over. To see when this happens, recall the pulse's rough spectral width `bw` = 2π/*T* ([Pulse Shapes and the Detuning Control](tut:05#ch5-detuning-control); the time–bandwidth rule is in [§3.4](tut:03#bandwidth)). For an *N*-cycle pulse, `bw` is about ω₀/*N*: about 10% of ω₀ for 10 cycles and about 2% for 54 cycles. The Detuning slider counts in multiples of `bw`. For the 54-cycle π-pulse, 1.5 `bw` is 0.28 eV. Suppose the detuning lies well outside the pulse's width, about 1.5 `bw` or more for a π-pulse. Then the field turns on and off slowly compared with 1/\|Δω\|, the time it takes the light to drift about one radian out of step with the atom. The atom follows the light's slowly changing pull instead of being jerked, so it is only partly excited during the pulse. As the field fades, it hands the atom back to the lower level. The atom ends close to where it started: the red-detuned demo below returns ~99% to \|1s⟩.

</details>

<details>
<summary>Level 1 · Picture: bandwidth and nearby lines {#box-nearby-lines}</summary>

> **Real-Atom Caution — Bandwidth and Nearby Lines (Not Blue Detuning Alone):** Hydrogen has **more than two levels**, so a detuned pulse can also reach another line. It leaks only when the detuning points *toward* a neighbouring line **and** the pulse is short enough that its bandwidth (`bw` ≈ ω₀/*N*, larger for shorter pulses) reaches it. For `1s → 2p` the nearest neighbour is `1s → 3p`, on the blue side at 12.09 eV.
> - **Short pulse, blue-detuned:** take `1s → 2p` (10.204 eV) and a short 10-cycle pulse, whose `bw` is 10% = 1.02 eV. Blue-detuning by `+1.5 bw` puts the laser at **11.73 eV**, only 0.36 eV from `1s → 3p`. The simulator solves the full multi-level time-dependent Schrödinger equation (TDSE), so it shows population leaking into `3p,+1`. The leak is about 1% at Power = 1 and about 4% at Power = 4 (blue-detuned demo below), and it grows with Power.
> - **Long pulse, blue-detuned:** on the 54-cycle pulse, `bw` is 1.9% = 0.19 eV. The same `+1.5 bw` lands only 0.28 eV above 2p (at 10.49 eV), about 1.6 eV below 3p, so the atom stays two-level. Blue detuning alone does not cause a leak; the pulse must also be short enough for its bandwidth to bridge the gap.
> - **Red-detuned:** red detuning from 1s moves *away* from every higher line, because no line from 1s lies below `2p`, so even a 10-cycle pulse at `−1.5 bw` stays two-level. On the safe 54-cycle π-pulse below, `−1.5 bw` (**9.92 eV**) gives a clean two-level off-resonant flop back to `1s` (~99%).

</details>


```demo
{
  "label": "Off-resonant red-detuned pulse (Detuning = −1.5 bw)",
  "caption": "Same Θ = π pulse parameters red-detuned by −1.5 bw (9.92 eV, away from 3p): population flops partway up and returns ~99% to |1s⟩.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 60,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": "sp",
    "duration": 54,
    "detuning": -1.5,
    "power": 1,
    "fire": true
  }
}
```

```demo
{
  "label": "Blue-detuned short pulse leaks into 3p (Detuning = +1.5 bw, 10 cycles)",
  "caption": "10-cycle σ⁺ pulse at Power = 4, blue-detuned by +1.5 bw (11.73 eV, only 0.36 eV from 1s → 3p): the run ends with ~94% in |1s⟩ and ~4% in |3p,+1⟩ (plus ~1% in |2p,+1⟩ and ~0.5% in |4p,+1⟩), because the short pulse's bandwidth reaches 3p. At Power = 1 about 1% reaches 3p, while a 54-cycle pulse at the same detuning leaves 3p below 0.05%.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 60,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": "sp",
    "duration": 10,
    "detuning": 1.5,
    "power": 4,
    "fire": true
  }
}
```

---

## 5.4 Three-Level Ladders in a Magnetic Field: Zeeman E1 & M1 Resonance

The same ideas work for three levels at once. A static magnetic field *B*<sub>*z*</sub> ([Chapter 2](tut:02)) shifts each sublevel's energy by *mB*<sub>*z*</sub>/2. Sublevels whose *m* differ by 1 then form an equally spaced **ladder**: neighbouring rungs are one Larmor frequency, *B*<sub>*z*</sub>/2, apart, the rate at which the orbit's angular momentum precesses about the field. A wave at exactly that frequency is therefore resonant with *both* steps at once, and it drives three levels together.

In hydrogen 2s and 2p have the same energy, so without a field no line exists inside the second shell. A field opens two ladders there: an **M1 ladder** of the three 2p sublevels, driven by an oscillating *magnetic* field, and an **E1 ladder** \|2p, +1⟩ ↔ \|2s, 0⟩ ↔ \|2p, −1⟩, driven by light's electric field. Both turn like a **spin-1**, as in deuterium NMR or triplet EPR ([Hydrogen's ladders inside one shell](tut:05#box-intra-shell)).

<details>
<summary>Level 1 · Picture: hydrogen's ladders inside one shell {#box-intra-shell}</summary>

Without the field, such transitions inside one shell do not exist. In our spinless model at *B*<sub>*z*</sub> = 0, **2s** and **2p** have exactly the same energy, *E*₂ = −1/8 Ha. A transition between them would need a photon of zero energy, so there is no spectral line to drive. *(In real hydrogen two tiny effects left out here, fine structure and the ~1.06 GHz Lamb shift ([Lamb & Retherford 1947](https://doi.org/10.1103/PhysRev.72.241)), split 2s and 2p slightly even at zero field; [Chapter 1](tut:01) mentions both.)* This 2s/2p tie is special to one-electron hydrogen. In many-electron atoms, shielding puts *s* below *p* by electronvolts (sodium's yellow 589 nm line is 3s ↔ 3p), so the evenly spaced E1 ladder below does not exist there. A field *B*<sub>*z*</sub> ≠ 0 shifts the *m* = ±1 sublevels by ±*B*<sub>*z*</sub>/2 and leaves **\|2s, 0⟩** and **\|2p, 0⟩** together at *E*₂. The gaps of size *B*<sub>*z*</sub>/2 that open up give two ladders inside the second shell:
- an **M1 ladder**, \|2p, +1⟩ ↔ \|2p, 0⟩ ↔ \|2p, −1⟩: the three sublevels of 2p, driven by an oscillating *magnetic* field **B**₁(*t*);
- an **E1 ladder**, \|2p, +1⟩ ↔ \|2s, 0⟩ ↔ \|2p, −1⟩: driven by the oscillating *electric* field of light.

Three levels that behave exactly like an angular momentum of size *l* = 1 (*m* = +1, 0, −1) form a **spin-1** system. "Spin-1" is the general name for any angular momentum 1. In the M1 ladder it is the orbital *l* = 1 of the 2p shell, not the electron's own spin; the E1 ladder follows the same mathematics because its two steps are spaced and coupled equally. The same mathematics describes other spin-1 systems that chemists meet: a deuterium nucleus in NMR (its nuclear spin is 1), or a molecule in a **triplet** state in EPR (two unpaired electrons with parallel spins). In each case the pulse area plays the role of the NMR flip angle. **SU(2)** is the mathematicians' name for the group of quantum rotations, so "spin-1 SU(2)" simply means "a three-level system that rotates exactly like an *l* = 1 angular momentum" ([Majorana 1932](https://doi.org/10.1007/BF02960953); [Bloch & Rabi 1945](https://doi.org/10.1103/RevModPhys.17.237)).

</details>


### The M1 Ladder: Magnetic Resonance Inside the 2p Subshell

NMR and EPR spectrometers flip spins with a small oscillating magnetic field from a coil; an RF or microwave field does the same to the orbit. **σ⁺** turns with the Larmor precession, so it stays in step ([Magnetic resonance on the orbit](tut:05#box-m1-picture)). Turning \|2p, +1⟩ fully over into \|2p, −1⟩ takes √2 times a two-level flip's area: `Duration = 10 cyc`, `Power = 2` ([The ladder as an arrow being tipped over](tut:05#box-ch2-ladder-arrow)). The demo uses a toy field; in lab fields the resonance sits at about 14 GHz per tesla ([Why NMR coils, not light, drive M1 in practice](tut:05#box-m1-real-light)).

<details>
<summary>Level 1 · Picture: magnetic resonance on the orbit {#box-m1-picture}</summary>

NMR and EPR spectrometers flip spins in a static field *B*<sub>*z*</sub> by adding a small oscillating field **B**₁(*t*), made by a coil and perpendicular to *z* ([Bloch et al. 1946](https://doi.org/10.1103/PhysRev.69.127); [Purcell et al. 1946](https://doi.org/10.1103/PhysRev.69.37)). A radio-frequency (RF) or microwave field does the same to the orbit's angular momentum **L**. This tutorial calls the magnetic-dipole (**M1**) transitions it drives **intra-orbital** Zeeman transitions: they stay inside one subshell (one *n* and *l*). The coupling energy is the orbital magnet's energy −**μ** · **B**₁ ([Chapter 2](tut:02#magnetism-primer), and the M1 summary in [Chapter 4](tut:04)).

Why σ⁺? For *B*<sub>*z*</sub> > 0, **L** precesses counterclockwise at ω<sub>Larmor</sub> ([Chapter 2](tut:02#magnetism-primer)), the same sense as σ⁺. A field turning *with* the precession stays in step with **L** and keeps tipping it, like pushing a swing at the right moment every time: that is resonance ([Rabi 1937](https://doi.org/10.1103/PhysRev.51.652)). A σ⁻ field turns the opposite way, so relative to the precessing **L** it spins at 2ω<sub>Larmor</sub> and its pushes nearly cancel, leaving only a tiny off-resonant wobble. The app's coupling readout counts only the part of the field that turns in step with the precession, so for σ⁻ it reports no coupling.

**`Single photon` mode is different.** It models one step only. It shows only the branch in which that step happens, here the one in which the photon is emitted; the app does not compute the odds of that branch. So the M1 step ends at **100% \|2p, 0⟩** and never continues into \|2p, −1⟩.

<details>
<summary>Level 2 · Key idea: the M1 coupling and the ladder matrix M {#box-m1-coupling}</summary>

The coupling energy of the orbital magnet in the oscillating field is:

> *Ĥ*<sub>M1</sub>(*t*) = ½ **B**₁(*t*) · **L̂** &nbsp;&nbsp; (a.u.)

**L̂** only turns an orbital's angular pattern; it never changes the radial shape or *l*. So M1 couples only sublevels of one (*n*, *l*) subshell, and a **B**₁ perpendicular to *z* changes *m* by ±1. States with *l* = 0 have **L** = **0**, so they have no M1 transitions. When a `Zeeman M1` transition is selected, the **Polarization** sliders set the direction of **B**₁(*t*) instead of **ℰ**(*t*). With **σ⁺** (for *B*<sub>*z*</sub> > 0) the field drives **\|2p, +1⟩ ↔ \|2p, 0⟩ ↔ \|2p, −1⟩**. *(In the transition menu, the two intra-shell options appear as `2p → 2s (Δm=-1, Zeeman E1)` and `2p → 2p (m: 1→0, Zeeman M1)`.)*

Ride a merry-go-round that turns along with the circularly polarized **B**₁ field and the field looks frozen: on resonance it stands still along *x*, and the Zeeman splitting drops out of the picture (the rotating-frame idea of [Rotating frame and the generalized Rabi frequency Ω̃](tut:05#box-rotating-frame)). All that remains is a coupling proportional to *L*<sub>*x*</sub>. We write it as a table of "which level is connected to which", a 3×3 matrix ([T4](tut:08#T4)), listing the levels in the order +1, 0, −1. In that order, ½ *L*<sub>*x*</sub> is

> ½ *L*<sub>*x*</sub> = (1 / 2√2) *M*, &nbsp;&nbsp; *M* = [ [0, 1, 0], [1, 0, 1], [0, 1, 0] ] &nbsp;&nbsp; (a.u.)

Row *k* of *M* lists the levels that level *k* is coupled to: each level talks only to its neighbours (the 1s), never directly from *m* = +1 to *m* = −1 (the 0s).

</details>

</details>

<details>
<summary>Level 1 · Picture: the ladder as an arrow being tipped over {#box-ch2-ladder-arrow}</summary>

In a two-level pair, the drive moves amplitude back and forth along a single rung. In a three-level ladder, the middle level \|2p, 0⟩ is coupled to **both** neighbours at once, so amplitude passes through it on the way from top to bottom. If the two rungs were flipped one after the other, the trip from top to bottom would take two single-rung flips, twice the pulse area. Because the middle level hands amplitude on while it is still receiving it, the two steps overlap, and the whole trip takes only √2 (about 1.41) times the pulse area of a single-rung flip.

The three levels together behave like one arrow. Think of the electron's angular momentum as an arrow: pointing up the *z*-axis in the *m* = +1 level and down in the *m* = −1 level. The σ⁺ pulse tips the arrow smoothly through the rotation angle β. Tipping by 90° lays the arrow on its side. Its average *z*-component is then zero, but a sideways arrow is not the middle level on its own: it is a superposition with half in the middle level and a quarter at each end. (In the M1 case this sideways arrow is the \|2p, *m*<sub>*x*</sub> = +1⟩ state of [§2.3](tut:02#larmor-superpositions).) Tipping by 180° turns it completely upside down, putting 100% into *m* = −1: that is the √2-times-longer trip.

```figure
{"kind": "rabi-bloch", "caption": "This figure shows an isolated two-level pair, not the three-level ladder. The arrow starts at |1⟩ (north pole) and a π-pulse turns it fully to |2⟩ (south pole); the curve is the population of |2⟩. In a three-level ladder the same kind of turning is √2 times slower, and the populations follow the spin-1 formulas of this section.", "detuning": 0}
```

<details>
<summary>Level 2 · Key idea: why the 3-level ladder rotates at β = Θ/√2 {#box-spin1-key}</summary>

**Why Θ = √2 π, not π, for the full flip?** The app's Θ readout is computed for a *single* rung, as if one neighbouring pair (say \|2p, +1⟩ ↔ \|2p, 0⟩) were an isolated two-level system. For such a lone pair, Θ = π would be a complete flip. In the ladder, both rungs are driven at once with equal strength. The amplitude has two rungs to cross instead of one, so the flip needs more area than π. It needs less than 2π, though, because the middle level passes amplitude on while it is still receiving it. The exact factor is √2, which comes from the three-level coupling pattern ([Eigenvalues and populations of the ladder matrix M](tut:05#box-spin1-ladder)). Turning **L** completely upside down, from \|2p, +1⟩ to \|2p, −1⟩, therefore needs Θ = √2 π ≈ 1.414π. In the app that is `Duration = 10 cyc` and `Power = 2`, which gives 100.0% transfer into \|2p, −1⟩. Put another way, the ladder turns through an angle β = Θ/√2, and the full flip is β = π. The E1 ladder of the next subsection obeys the same √2.

In the rotating frame, the three amplitudes *c* = (*c*<sub>+1</sub>, *c*<sub>0</sub>, *c*<sub>−1</sub>) obey *i ċ* = *g M c*, the three-level version of the resonant two-level equations of §5.1, where *g* is the coupling on a single rung. An isolated pair driven this way would Rabi-flop at 2*g* (its equations would read *i ċ*₁ = *g c*₂, *i ċ*₂ = *g c*₁, so ½Ω<sub>R</sub> = *g*), which is how the UI defines the pulse area, Θ = ∫ 2*g* *dt*. The ladder's natural rates are the **eigenvalues** λ of *M*: the numbers for which *M v* = λ*v* has a nonzero solution *v* (an **eigenvector**, a combination of levels that *M* only rescales). They solve (*I* is the 3×3 identity matrix):

> det(*M* − λ*I*) = −λ(λ² − 2) = 0 &nbsp; ⇒ &nbsp; λ = 0, ±√2

So *L*<sub>*x*</sub> = *M*/√2 has the exact *l* = 1 eigenvalues 0, ±1 (the three possible values of *m* along *x*), and the drive is *g M* = √2 *g L*<sub>*x*</sub>. A coupling proportional to *L*<sub>*x*</sub> acts like a magnetic field along *x*: it makes the angular momentum precess about the *x* axis (Chapter 2's Larmor precession), here at angular speed √2 *g*. The total angle turned is

> β = √2 ∫ *g* *dt* = Θ/√2

To follow the flip, split the start state into the three eigenvectors of *M*, *v*<sub>+</sub> = ½(1, √2, 1), *v*<sub>0</sub> = (1/√2)(1, 0, −1) and *v*<sub>−</sub> = ½(1, −√2, 1) (amplitudes in \|2p,+1⟩, \|2p,0⟩, \|2p,−1⟩, for λ = √2, 0, −√2):

> \|2p, +1⟩ = ½ *v*<sub>+</sub> + (1/√2) *v*<sub>0</sub> + ½ *v*<sub>−</sub>

Because the drive only rescales an eigenvector, each piece evolves like a stationary state and picks up only its own phase: *e*<sup>−*i*β</sup>, 1 and *e*<sup>+*i*β</sup>. Adding them back and squaring gives the spin-1 populations:

> *P*<sub>+1</sub> = cos⁴(β/2), &nbsp;&nbsp; *P*<sub>0</sub> = ½ sin²β, &nbsp;&nbsp; *P*<sub>−1</sub> = sin⁴(β/2)

At β = π (Θ = √2 π), *P*<sub>−1</sub> = 1 and the flip is 100% complete. Full algebra: [Eigenvalues and populations of the ladder matrix M](tut:05#box-spin1-ladder).

<details>
<summary>Level 3 · Full derivation: eigenvalues and populations of the ladder matrix M {#box-spin1-ladder}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*β</sup> + *e*<sup>−*i*β</sup> = 2 cos β and *e*<sup>−*i*β</sup> − *e*<sup>*i*β</sup> = −2*i* sin β), [T3 · First-order linear ODEs](tut:08#T3) (*i ḟ* = λ*f* gives *f* = *e*<sup>−*i*λ*t*</sup>), [T4 · Coupled 2×2 ODEs & 3×3 eigenvalues](tut:08#T4) (expanding 3×3 determinants, solving det(*M* − λ*I*) = 0, and splitting a start state into eigenvectors that each spin at their own rate), [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (eigenvalues and stationary-state phases), the chain rule, and the rotating-frame ladder equation of [Why the 3-level ladder rotates at β = Θ/√2](tut:05#box-spin1-key): *i ċ* = *g*(*t*) *M c* for the amplitudes *c* = (*c*<sub>+1</sub>, *c*<sub>0</sub>, *c*<sub>−1</sub>), with single-rung coupling *g* and pulse area Θ = ∫ 2*g* *dt*.

**Step 1 — Set up the eigenvalue equation.** Eigenvalues λ solve det(*M* − λ*I*) = 0, where *I* is the 3×3 identity matrix:

> *M* − λ*I* = [ [−λ, 1, 0], [1, −λ, 1], [0, 1, −λ] ]

**Step 2 — Expand along the first row.** Multiply each entry by its 2×2 minor, with signs +, −, +:

> det(*M* − λ*I*) = (−λ) · det[ [−λ, 1], [1, −λ] ] − 1 · det[ [1, 1], [0, −λ] ] + 0 · (…)

**Step 3 — The 2×2 determinants.** Using det[[*a*, *b*], [*c*, *d*]] = *ad* − *bc*: det[[−λ, 1], [1, −λ]] = λ² − 1 and det[[1, 1], [0, −λ]] = −λ − 0 = −λ.

**Step 4 — Combine.** det(*M* − λ*I*) = (−λ)(λ² − 1) − (−λ) = −λ³ + λ + λ = −λ³ + 2λ = −λ(λ² − 2).

**Step 5 — Roots.** λ = 0 or λ² = 2, so λ = 0, +√2, −√2. Spot check: *M* (1, √2, 1) = (√2, 2, √2) = √2 · (1, √2, 1).

**Step 6 — Meaning.** Since ½ *L*<sub>*x*</sub> = *M*/(2√2), the eigenvalues of *L*<sub>*x*</sub> = *M*/√2 are 0 and ±1: the three possible values of *m* along *x*, just as they must be for *l* = 1.

**Step 7 — Eigenvectors and the start state.** Multiplying *M* onto each column verifies the normalized eigenvectors, written as (amplitude in \|2p,+1⟩, \|2p,0⟩, \|2p,−1⟩):

> *v*<sub>+</sub> = ½(1, √2, 1) for λ = √2, &nbsp;&nbsp; *v*<sub>0</sub> = (1/√2)(1, 0, −1) for λ = 0, &nbsp;&nbsp; *v*<sub>−</sub> = ½(1, −√2, 1) for λ = −√2

The start state \|2p,+1⟩ = (1, 0, 0) equals ½*v*<sub>+</sub> + (1/√2)*v*<sub>0</sub> + ½*v*<sub>−</sub>: the first components add to ¼ + ½ + ¼ = 1, the second to (√2/4) + 0 − (√2/4) = 0, the third to ¼ − ½ + ¼ = 0.

**Step 8 — Each eigenvector only picks up a phase.** Try *c*(*t*) = *v f*(*t*) with *M v* = λ*v* in *i ċ* = *g M c*: the left side is *i ḟ v*, the right side *g f M v* = λ *g f v*, so *i ḟ* = λ *g*(*t*) *f*. Measure time with *s*(*t*) = ∫₀<sup>*t*</sup> *g dt*′ instead (the chain rule gives *df*/*ds* = *ḟ*/*g*): then *i df*/*ds* = λ*f*, whose solution with *f*(0) = 1 is *f* = *e*<sup>−*i*λ*s*</sup> (T3), just like *e*<sup>−*iEt*</sup> for a stationary state. Define β = √2 *s*; since Θ = ∫ 2*g* *dt* = 2*s*, this is β = Θ/√2. So *v*<sub>±</sub> (λ = ±√2) gets *e*<sup>∓*i*β</sup> and *v*<sub>0</sub> (λ = 0) gets 1. Because the equation is linear, the sum of the three evolving pieces solves it too, and at *t* = 0 that sum is the start state of step 7.

**Step 9 — Add back up.** Adding the three pieces component by component, with *e*<sup>*i*β</sup> + *e*<sup>−*i*β</sup> = 2 cos β and *e*<sup>−*i*β</sup> − *e*<sup>*i*β</sup> = −2*i* sin β:

> amplitude in \|2p,+1⟩ = ¼ *e*<sup>−*i*β</sup> + ½ + ¼ *e*<sup>*i*β</sup> = ½(1 + cos β) = cos²(β/2)

> amplitude in \|2p,0⟩ = (√2/4)(*e*<sup>−*i*β</sup> − *e*<sup>*i*β</sup>) = −(*i*/√2) sin β

> amplitude in \|2p,−1⟩ = ¼ *e*<sup>−*i*β</sup> − ½ + ¼ *e*<sup>*i*β</sup> = −½(1 − cos β) = −sin²(β/2)

(using 1 ± cos β = 2 cos²(β/2) or 2 sin²(β/2)).

**Step 10 — Populations.** Squaring the three amplitudes gives the spin-1 rotation populations:

> *P*<sub>+1</sub> = cos⁴(β/2), &nbsp;&nbsp; *P*<sub>0</sub> = ½ sin²β, &nbsp;&nbsp; *P*<sub>−1</sub> = sin⁴(β/2)

**Check:** with sin β = 2 sin(β/2) cos(β/2), the populations sum to cos⁴ + 2 sin² cos² + sin⁴ = (cos² + sin²)² = 1 at every β (all taken at β/2). At β = π/2 (mid-flip) they are (¼, ½, ¼), so the middle level peaks at *P*<sub>0</sub> = ½; at β = π everything sits in \|2p,−1⟩. Numerically, diagonalizing *M* and evolving (1, 0, 0) to β = π/3 gives populations (0.5625, 0.3750, 0.0625), the same as cos⁴(π/6) = 9/16, ½ sin²(π/3) = 3/8 and sin⁴(π/6) = 1/16. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: why NMR coils, not light, drive M1 in practice {#box-m1-real-light}</summary>

Why is this hard with real light? In a light wave the magnetic field is weak: *B*₁ = ℰ/*c*. So an M1 coupling μ<sub>B</sub>*B*₁ is only about 1/270 of a typical E1 coupling *ea*₀ℰ. (The ratio is α/2, where α ≈ 1/137 is the fine-structure constant.) NMR and EPR coils avoid this by producing **B**₁ directly. The app sets the `Power` scale separately for each line, so the M1 demo looks as fast as the E1 one.

In molecules and complexes, the electric fields of the neighboring atoms largely "quench" the electron's orbital angular momentum, so EPR there addresses mainly the electron's *spin*. (NMR is different again: it flips *nuclear* spins.)

The demo below uses *B*<sub>*z*</sub> = 0.1 a.u. (≈ 23.5 kT, far beyond any laboratory magnet), so it switches on the **Toy range** of the field slider by itself. In a laboratory field the ladder flips in exactly the same way, only at a much lower frequency: the orbital ladder runs at about 14 GHz per tesla, so about 280 GHz at 20 T (millimetre waves, the short-wavelength end of the microwave range). For comparison, a free-electron spin (*g* ≈ 2) runs at about 28 GHz per tesla. That is why the most common EPR spectrometers, which use 9 GHz microwaves ("X-band"), work at roughly 0.33 T. This model has no electron spin, so it does not reproduce EPR spectra.

</details>


```demo
{
  "label": "Exact SU(2) M1 flip: 2p,+1 → 2p,0 → 2p,-1",
  "caption": "At B_z = 0.1 a.u., watch |2p, 0⟩ peak near mid-pulse before emptying 100% into |2p, -1⟩ at Θ = 1.41π.",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0.1,
  "tilt": 75,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "2|1|2|1|-1",
    "pol": "sp",
    "duration": 10,
    "detuning": 0,
    "power": 2,
    "fire": true
  }
}
```

### The E1 Ladder: Light Drives 2p, +1 → 2s, 0 → 2p, −1

Light's oscillating electric field drives the E1 ladder. At the demo's field its three levels are equally spaced, 1.36 eV apart, and equally coupled. **σ⁺** light pushes population *down* it by stimulated emission. At 13 cycles, `Power = 0.5` gives a 50% / 25% / 25% split, `Power = 1` falls short (about 64.5% at the bottom), and `Power = 2` moves 100% into \|2p, −1⟩ ([The E1 ladder's equal steps](tut:05#box-e1-ladder)).

In `Single photon` mode the E1 step stops at **100% \|2s, 0⟩**, for the same reason as the M1 step.

<details>
<summary>Level 1 · Picture: the E1 ladder's equal steps {#box-e1-ladder}</summary>

The oscillating electric field **ℰ**(*t*) of light drives **E1 (electric-dipole)** transitions. Because \|2s, 0⟩ and \|2p, 0⟩ stay degenerate, only the Δ*m* = ±1 steps have a nonzero frequency. At *B*<sub>*z*</sub> = 0.1 a.u. (~23.5 kT), **\|2p, +1⟩** sits +1.36 eV (+0.05 Ha) above **\|2s, 0⟩**, while **\|2p, −1⟩** sits 1.36 eV (0.05 Ha) below **\|2s, 0⟩**.

- **Direction of the population flow:** **σ⁺** light tuned to ω₀ = ω<sub>Larmor</sub> is resonant with both steps at once. It drives an **equally spaced three-level ladder**, `|2p,+1⟩ ↔ |2s,0⟩ ↔ |2p,-1⟩`, with equal couplings. Each σ⁺ photon carries +1 unit of angular momentum. When the atom hands such a photon to the light by stimulated emission, its own *m* drops by 1. So, starting from the top rung \|2p, +1⟩, the wave pushes population *down* the ladder, from *m* = +1 to 0 to −1. The transition menu marks this line `stim. emit`.

<details>
<summary>Level 2 · Key idea: equal spacing, equal coupling and the spin-1 populations {#box-e1-key}</summary>

In our simplified linear-Zeeman model (dropping ⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>², which would shift the spacing by ~10% at *B*<sub>*z*</sub> = 0.1 a.u.):
- **Equal spacing:** \|2s, 0⟩ lies **exactly halfway** between \|2p, +1⟩ and \|2p, −1⟩, so the three levels are equally spaced by *B*<sub>*z*</sub>/2.
- **Resonance:** both gaps are *B*<sub>*z*</sub>/2, so both steps share one transition frequency, ω₀ = ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2. Resonant light turns at exactly the Larmor frequency.
- **Equal coupling:** the strength of a light-driven step is measured by its **transition dipole** (Chapter 4). Both steps have the same transition dipole for circular light, **3.00 a.u.**, so light drives them equally. *(Side note: \|⟨2s, 0\| **r** · **ε**<sub>+</sub><sup>∗</sup> \|2p, +1⟩\| = 3.00 *a*₀, whereas \|⟨2s, 0\|*x*\|2p, +1⟩\| = 3/√2 ≈ 2.12 *a*₀.)*

In **Coherent EM wave** mode, each line has a reference duration ([How the App Sets Θ](tut:05#ch5-app-theta)). For this line it is `13 cyc`, its shortest ionization-safe π-pulse. At that duration, `Power = 1` is calibrated to Θ = π. The field amplitude grows as √Power, so Θ = π√Power at `13 cyc`.

This ladder has the same equal couplings as the M1 ladder, so it turns in the same way: through the angle β = Θ/√2 (see [the ladder as an arrow being tipped over](tut:05#box-ch2-ladder-arrow)). Moving everything from top to bottom means β = π. That needs √2 more field amplitude than a π-pulse, i.e. `Power = 2`. The populations after the pulse are the spin-1 formulas of [Why the 3-level ladder rotates at β = Θ/√2](tut:05#box-spin1-key):

> *P*<sub>+1</sub> = cos⁴(β/2), &nbsp;&nbsp; *P*<sub>0</sub> = ½ sin²β, &nbsp;&nbsp; *P*<sub>−1</sub> = sin⁴(β/2), &nbsp;&nbsp; β = Θ/√2

where *P*<sub>+1</sub>, *P*<sub>0</sub>, *P*<sub>−1</sub> are the populations of \|2p, +1⟩, \|2s, 0⟩, \|2p, −1⟩ (they add up to 1, since ½ sin²β = 2 sin²(β/2) cos²(β/2)). The three cases below are exactly these formulas:
- **Half-power (`Power = 0.5`, Θ = π/√2, tipping angle β = π/2):** A 13-cycle **Coherent EM wave** **σ⁺** pulse moves the population into an exact **50% / 25% / 25%** split (~50% \|2s, 0⟩, ~25% \|2p, +1⟩, ~25% \|2p, −1⟩). Check: cos⁴(π/4) = (1/√2)⁴ = ¼, ½ sin²(π/2) = ½, sin⁴(π/4) = ¼.
- **Power = 1 (`13 cyc`): a π-pulse for an isolated pair falls short of the full flip** (Θ = π in `Coherent EM wave`, β = π/√2 ≈ 127°): the ladder turns past the halfway point but not all the way over, ending at ~3.9% \|2p, +1⟩, ~31.7% \|2s, 0⟩, and ~64.5% \|2p, −1⟩. Check: β = π/√2 ≈ 2.221 rad (127.3°), β/2 ≈ 1.111 rad; cos(β/2) ≈ 0.444 gives cos⁴ ≈ 0.039; sin β ≈ 0.796 gives ½ sin²β ≈ 0.317; sin(β/2) ≈ 0.896 gives sin⁴ ≈ 0.645.
- **Double power (`Power = 2`, Θ = √2 π ≈ 1.41π, tipping angle β = π in `Coherent EM wave`):** Transfers **100%** cleanly from \|2p, +1⟩ right through \|2s, 0⟩ into \|2p, −1⟩! Check: sin⁴(π/2) = 1, the other two are 0. *(App details: at 13 cyc, Power = 2 triggers the panel's conservative Power > 1 multiphoton caution, though this resonant σ⁺ pulse stays 100% bound with zero ionization; or set Duration = 19 cyc, Power = 0.94 to stay below Power = 1.)*

</details>

</details>

<details>
<summary>How demo presets name transitions (app details)</summary>

Demo presets store each transition as `n₁|l₁|n₂|l₂|Δm`; for example, `2|1|2|0|-1` is the 2p → 2s step with Δ*m* = −1. This is only a storage format; you pick transitions from the menu in the UI.

</details>

```demo
{
  "label": "Zeeman intra-shell E1 ladder: 2p,+1 → 2s,0 (half-power peak)",
  "caption": "At B_z = 0.1 a.u., |2s,0⟩ sits midway between |2p,+1⟩ and |2p,-1⟩ in our linear-Zeeman model. A 13-cyc, Power = 0.5 σ⁺ pulse (Θ = π/√2) puts ~50% into |2s,0⟩ and ~25% each into |2p,±1⟩!",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0.1,
  "tilt": 45,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "2|1|2|0|-1",
    "pol": "sp",
    "duration": 13,
    "detuning": 0,
    "power": 0.5,
    "fire": true
  }
}
```

---

## 5.5 Too Strong a Pulse: Field Ionization (ℰ<sub>OBI</sub> = 1/(16*n*⁴)) {#obi}

[How the App Sets Θ](tut:05#ch5-app-theta) warned that Power > 1 can knock the electron out of the atom; this section explains why. **Ionization** removes the electron from the atom (13.6 eV for 1s, the ionization energy from general chemistry). The freed electron is in the **continuum**: unbound states with energy above zero, whose energies form a continuous range instead of discrete levels. Once the probability that is no longer in any of the bound orbitals the app tracks reaches 2.5%, the population readout adds a `continuum / higher n` line that reports it. Most of it is ionized electron, plus a little in shells too high to list.

Light can ionize in two ways. The electron can absorb photons whose total energy exceeds the ionization energy (**photoionization**; with several photons, **multiphoton ionization**). Or, in a strong enough field, the field itself can pull the electron out (**field ionization**). Field ionization is the subject of this section; the app's demos show both.

Why does high **Power**, or a pulse squeezed into too few cycles, tear the electron out? A strong field tilts the electron's energy landscape, and above a threshold field the electron rolls out over the lowered barrier. This **over-the-barrier ionization (OBI)** threshold, 1/(16*n*⁴) atomic units of field, is about 3.2 × 10¹⁰ V/m for 1s, the peak field of a 1.4 × 10¹⁴ W/cm² laser. It falls steeply with *n*, so **Rydberg** atoms ionize in very weak fields. It is a classical estimate ([A tilted landscape](tut:05#box-tilted-landscape); [Rydberg atoms ionize in very weak fields](tut:05#box-rydberg)).

<details>
<summary>Level 1 · Picture: a tilted landscape {#box-tilted-landscape}</summary>

- Without a field, the electron sits in a funnel-shaped well dug by the nucleus's pull, deepest at the nucleus. Its energy *E*<sub>*n*</sub> is like a waterline partway down the funnel. To escape, it would have to climb all the way up to energy 0.
- A steady field adds a straight ramp that **tilts the whole landscape**. On the downhill side, the funnel wall now rises only to a finite **hilltop** (the barrier) and then falls away forever.
- A stronger field tilts harder and lowers the hilltop. When the hilltop sinks to the waterline *E*<sub>*n*</sub>, the electron spills over: that is over-the-barrier ionization.
- A larger orbital (bigger *n*) has its waterline much closer to the top: only 3.4 eV below it for the second shell, against 13.6 eV for 1s. It also reaches farther out, where the tilt has pushed the landscape down more. So a far gentler tilt is enough, which is where the steep 1/*n*⁴ comes from.

In **Coherent EM wave** mode, why does raising **Power**, or squeezing a pulse into too few optical cycles, tear the electron out of the atom? Squeezing a π-pulse into a short time *T* demands a strong peak field ℰ₀ ([How the App Sets Θ](tut:05#ch5-app-theta)). A strong field tilts the electron's energy landscape. On one side, the nucleus's pull then leaves only a finite barrier. Above a threshold field, the top of that barrier drops below the orbital's energy, and the electron can simply roll out.

The field is in atomic units: 1 a.u. of field = 5.142 × 10¹¹ V/m. For the ground state (*n* = 1) the threshold is 1/16 a.u. ≈ 3.2 × 10¹⁰ V/m. That is the peak field of a laser of intensity about 1.4 × 10¹⁴ W/cm² (using *I* = ½*c*ε₀ℰ₀², [Chapter 3, §3.4](tut:03)). Below this field the electron can still escape slowly by **tunnelling**, the quantum leak through a barrier it does not have the energy to climb. Above it, the electron does not need to tunnel: it can spill straight over the lowered barrier ([Augst et al. 1989](https://doi.org/10.1103/PhysRevLett.63.2212)).

This is a classical estimate. It treats the field as steady, but a laser field reverses direction twice every optical cycle. If the field flips back before the electron can get away, the electron does not roll out. The estimate also uses the field-free energy *E*<sub>*n*</sub> and so ignores the **Stark shift**, the shift of the level's own energy caused by the field (the Stark effect of [Chapter 1, §1.2](tut:01#condon-shortley)), and it ignores tunnelling. It marks roughly where ionization becomes easy in a slow field, not a sharp cutoff.

```figure
{"kind": "tilted-coulomb", "n": 2, "caption": "The Coulomb well along the field axis, tilted by the field. Raise the field until the barrier top drops to the n = 2 level line: above 1/256, about 0.0039 a.u., the level line and the electron dot turn red."}
```

<details>
<summary>Level 2 · Key idea: barrier top U<sub>max</sub> = −2√ℰ₀ and ℰ<sub>OBI</sub> = 1/(16n⁴)</summary>

*Notation:* ℰ₀ is the peak electric-field amplitude of the pulse (printed as E₀ in the app's readouts and in a few places below). *E*<sub>*n*</sub> = −1/(2*n*²) is always the **energy** of shell *n*, with the nucleus held fixed. Both are in **atomic units** ([Chapter 1, §1.1](tut:01); the conversions are collected in [Chapter 7](tut:07)): 1 hartree = 27.2 eV, so *E*<sub>1</sub> = −½ hartree = −13.6 eV. The result, derived in [Finding the barrier top and classical caveats](tut:05#box-obi-derivation), is the **over-the-barrier ionization (OBI)** threshold field:

> ℰ<sub>OBI</sub>(*n*) = 1 / (16 *n*⁴) &nbsp;&nbsp; (a.u.)

Point the field so that the potential runs downhill toward +*z* (for the negative electron that means a field pointing along −*z*; the mirror-image choice just puts the barrier at *z* = −1/√ℰ₀ instead). Along that axis (*z* > 0 is the distance from the nucleus in Bohr radii *a*₀, atomic units), the electron's potential energy *U* is the Coulomb well plus a straight ramp of slope ℰ₀:

> *U*(*z*) = −1/*z* − ℰ₀*z* &nbsp;&nbsp; (a.u.)

The barrier top is where the slope vanishes, *dU*/*dz* = 1/*z*² − ℰ₀ = 0, at *z*<sub>top</sub> = 1/√ℰ₀. Putting that back into *U* gives the barrier height:

> *U*<sub>max</sub> = −2 √ℰ₀ &nbsp;&nbsp; (a.u.)

Setting *U*<sub>max</sub> equal to shell *n*'s energy *E*<sub>*n*</sub> = −1/(2*n*²) gives the classical threshold:

> ℰ<sub>OBI</sub>(*n*) = 1 / (16 *n*⁴) &nbsp;&nbsp; (a.u.)

This classical 1D estimate omits the Stark shift of the level, tunnelling, and the field's oscillation (a laser field reverses every half cycle); the full **Coherent EM wave** TDSE solver ([Chapter 6, §6.4](tut:06#solvers)) includes all three automatically. Full algebra: [Finding the barrier top and classical caveats](tut:05#box-obi-derivation).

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
- **Stark shift:** the field also moves the level itself, and Step 4 used the field-free *E*<sub>*n*</sub>. The 1s level is pushed slightly down, so it needs a somewhat stronger field: by a quoted second-order result ([Waller 1926](https://doi.org/10.1007/BF01397605)) the shift is −(9/4)ℰ₀² Ha, only −0.24 eV at ℰ₀ = 1/16, and solving −2√ℰ₀ = −½ − (9/4)ℰ₀² numerically raises the 1s threshold by about 4%, to ≈ 0.065 a.u. In *n* ≥ 2 some states move up and some down. The real threshold is therefore shifted a little from 1/(16*n*⁴), in either direction.
- **Tunnelling:** a quantum electron can leak *through* the barrier before the hilltop reaches the waterline, so real ionization starts somewhat earlier (at lower fields) than the classical threshold.
- **Oscillating field:** a laser field reverses direction twice per optical cycle, so the barrier appears alternately on the +*z* and −*z* sides. The static picture holds only while the field changes slowly compared with the electron's own motion.
- **Bottom line:** ℰ<sub>OBI</sub> = 1/(16*n*⁴) is a classical **estimate** of where ionization becomes easy, not a sharp law. The app's **Coherent EM wave** TDSE solver does not use this formula: it computes the electron's actual response, so Stark shifts, tunnelling and multiphoton ionization are all included automatically.

**Check:** for *n* = 2, ℰ<sub>OBI</sub> = 1/256, so *z*<sub>top</sub> = √256 = 16 *a*₀ and *U*<sub>max</sub> = −2/16 = −1/8 Ha, which is exactly *E*₂ = −1/(2 · 4) = −1/8 Ha. For *n* = 1, ℰ<sub>OBI</sub> = 1/16 gives *z*<sub>top</sub> = 4 *a*₀ and *U*<sub>max</sub> = −2 · ¼ = −½ Ha = *E*₁. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: Rydberg atoms ionize in very weak fields {#box-rydberg}</summary>

The 1/*n*⁴ scaling is steep. For *n* = 1, ℰ<sub>OBI</sub> = 1/16 ≈ 0.0625 a.u.; for *n* = 3, ℰ<sub>OBI</sub> = 1/1296 ≈ 7.72 × 10⁻⁴ a.u., over 80 times lower. This is why highly excited **Rydberg** atoms (very large *n*) are field-ionized by very weak fields. For *n* = 30 the classical threshold 1/(16 × 30⁴) ≈ 7.7 × 10⁻⁸ a.u. is only about 4 × 10⁴ V/m, some 800,000 (30⁴) times weaker than for the ground state.

</details>

### Ionization in Coherent EM Wave Mode

At `Power ≤ 1` these pulses are ionization-safe. Above it, part of the electron ionizes, mainly by absorbing photons: the pulse lifts it to 2p and one more 10.2 eV photon frees it. This **resonance-enhanced multiphoton ionization (REMPI)** is how chemists ionize chosen molecules for mass spectrometry ([Johnson 1975](https://doi.org/10.1063/1.430366); [What happens at Power 1 and at Power 16](tut:05#box-power16)). Load the **`Power = 1`** demo, then the **`Power = 16`** demo: only the second shows the `continuum / higher n` line, climbing to ~7%.

<details>
<summary>Level 1 · Picture: what happens at Power 1 and at Power 16 {#box-power16}</summary>

**Coherent EM wave mode at Power 1 or below.** This mode solves the full TDSE on a grid of points in space ([Chapter 6, §6.4](tut:06#solvers)), so it includes the continuum. As [How the App Sets Θ](tut:05#ch5-app-theta) explains, `Power = 1` at each line's reference duration *T*<sub>ref</sub> (54 cycles for `1s → 2p` at zero field) is the shortest ionization-safe π-pulse (estimated continuum loss at most ~0.6%), and the **`1π`** button keeps `Power ≤ 1` by stretching Duration (up to 400 cycles) when needed. In a magnetic field, each Δ*m* component of the light counts with its Zeeman-shifted photon energy.

**Coherent EM wave mode above Power 1.** Raising **Power** above 1 pushes ℰ₀ past the safe field. The pulse then drives real **photoionization**: probability flows into `continuum / higher n`, and the note gives an estimate of the loss. Take the **Strong-field ionization** demo below (`1s → 2p` at 10.204 eV, `Duration = 54`, `Power = 16`). Its peak field ℰ₀ reaches about 10× ℰ<sub>OBI</sub>(2), yet only a few percent ionize. The part still in 1s is below its own, much higher threshold (ℰ₀ is only about 0.6 ℰ<sub>OBI</sub>(1)). For the part in *n* = 2, the field reverses every 0.2 fs, faster than that electron can travel out (one classical orbit takes about 1.2 fs). So ionization happens mainly by absorbing photons. Once part of the electron is in *n* = 2, it is bound by only 3.401 eV, so one more 10.204 eV photon is enough to free it, as in the **photoelectric effect** ([Einstein 1905](https://doi.org/10.1002/andp.19053220607)). In total, two photons carry the electron from 1s past the 13.6 eV threshold, using the real 2p level as a stepping stone. This is **resonance-enhanced multiphoton ionization (REMPI)**, which chemists use to ionize chosen molecules for mass spectrometry ([Johnson 1975](https://doi.org/10.1063/1.430366)).
Load the **`Power = 1`** demo first and then the **`Power = 16`** demo. At `Power = 1` the `continuum / higher n` line never appears, because the loss stays below its 2.5% display threshold; at `Power = 16` it appears and climbs to ~7%.

</details>


**Single photon mode** never ionizes: a real photon's field is far too weak, and [Chapter 6, §6.2](tut:06#time-compression) explains why its time-compressed stand-in is kept bound too.

```demo
{
  "label": "Ionization-safe π-pulse (1s,0 → 2p, Power = 1)",
  "caption": "The same 1s → 2p pulse and Duration = 54 as the Power = 16 demo, but at Power = 1: a Θ = π pulse at the ionization-safe field. The continuum loss stays so small (the app's estimate is about 0.6% or less, below the 2.5% display threshold) that the continuum / higher n line never appears.",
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

### Quick Self-Check (Try in the Controls)
1. **[Stretch]** Check directly from *c*₁ = cos(Θ/2), *c*₂ = −*i* sin(Θ/2) that \|*c*₁\|² + \|*c*₂\|² = 1 holds at *every* time *t* (probability conservation).
2. **[Core]** In the **2π *m*-flip**, what happens if you accidentally drive **\|2p, +1⟩** with **z-polarized** light at the `2p ↔ 1s` frequency instead of **x-polarized** light? Why does *m* = +1 stay completely untouched? (Hint: check the Δ*m* = 0 selection rule!)
3. **[Core]** What made the 10-cycle blue-detuned pulse (`+1.5 bw` on `1s → 2p`) leak into 3p, and would a 54-cycle pulse at `+1.5 bw` leak too?
4. **[Core]** Set `1s → 2p`, σ⁺ light, `Power = 4` and `Duration = 54`, then predict before you run it: what does the Θ readout show, and what ends up in the upper level?
5. **[Core]** *(The §5.4 demos fire a pulse as soon as you load them. For this question and the next, set the state back to \|2p, +1⟩ first.)* Start in **\|2p, +1⟩** with `B_z = 0.1 a.u.`, for example from the setup of the "Exact SU(2) M1 flip" demo. Pick **`2p → 2p (m: 1→0, Zeeman M1)`** in the transition menu, then switch the polarization from **σ⁺** to **σ⁻**. Why does the panel now report no *resonant* M1 coupling? And why is σ⁻ strongly suppressed, but not exactly zero, in the full dynamics? *(Hint: for `B_z > 0`, Larmor precession is counterclockwise. Compare the turning sense of σ⁺ and σ⁻ with it, and note the 2ω<sub>Larmor</sub> mismatch.)*
6. **[Core]** Starting from **\|2p, +1⟩** with `B_z = 0.1 a.u.` and the settings of the "Zeeman intra-shell E1 ladder" demo (`2p → 2s (Δm=-1, Zeeman E1)`, `σ⁺`, `13 cyc`), increase **Power** from `0.5` to `2` before firing. Just like the M1 spin-1 flip, what state takes nearly 100% of the population at `Power = 2`?
7. **[Core]** Load **Ionization-safe π-pulse (1s,0 → 2p, Power = 1)** and then **Strong-field ionization (1s,0 → 2p, Power = 16)** (§5.5). Does the `continuum / higher n` line appear in the population readout for each, and why do the two runs differ?

### Pen-and-Paper Practice
- **P1.** **[Core]** A resonant pulse gives Θ = π/3. What fraction of the population ends up in the upper level?
- **P2.** **[Core]** A laser is detuned from resonance by exactly its Rabi frequency (Δω = Ω<sub>R</sub>). For a constant-amplitude pulse, what is the largest excited-state population you can ever reach?
- **P3.** **[Core]** Start in \|2p, +1⟩ and apply a resonant *x*-polarized pulse with Θ = π (the bright state's area) instead of 2π. What are the populations of \|1s, 0⟩, \|2p, +1⟩ and \|2p, −1⟩ afterward?
- **P4.** **[Core]** In the §5.4 spin-1 flip, halfway through, when the angular-momentum arrow lies on its side, what are the populations of \|2p, +1⟩, \|2p, 0⟩ and \|2p, −1⟩?
- **P5.** **[Stretch]** Using the populations *P*<sub>+1</sub> = cos⁴(β/2), *P*<sub>0</sub> = ½ sin²β and *P*<sub>−1</sub> = sin⁴(β/2) of [Why the 3-level ladder rotates at β = Θ/√2](tut:05#box-spin1-key), what are the three populations at β = π/3?
- **P6.** **[Core]** Using ℰ<sub>OBI</sub>(*n*) = 1/(16*n*⁴), compute ℰ<sub>OBI</sub> for *n* = 1, 2, 3, and 4 in atomic units and in V/m (1 a.u. = 5.142 × 10¹¹ V/m). Why is the excited *n* = 4 shell stripped ~256× more easily than the ground state *n* = 1?
- **P7.** **[Stretch]** A static field ℰ₀ = 0.0025 a.u. points along −*z*. Where along the +*z* axis is the barrier top, how high is it (in Ha and eV), and which shells *n* lie above it classically? What is the field in V/m?

<details>
<summary>Answers</summary>

- **1.** \|*c*₁\|² + \|*c*₂\|² = cos²(Θ/2) + \|−*i*\|² sin²(Θ/2) = cos²(Θ/2) + sin²(Θ/2) = 1 at every Θ(*t*), so probability is conserved throughout the pulse.
- **2.** *z*-polarized light only drives Δ*m* = 0. From \|2p, +1⟩ that would need a 1s state with *m* = +1, which does not exist, so the coupling is exactly zero and the atom is untouched.
- **3.** Leakage into 3p needs **both** a detuning toward the `1s → 3p` line (blue, here) **and** a pulse short enough that its bandwidth reaches it. A 10-cycle pulse has `bw` ≈ ω₀/10 ≈ 1.02 eV, so `+1.5 bw` puts the laser at 11.73 eV, only 0.36 eV below the 1s → 3p line (12.09 eV) and well inside that bandwidth. The TDSE therefore also drives 1s → 3p and leaks population into \|3p, +1⟩ (about 1% at Power = 1 and about 4% at Power = 4 in the app), more than the off-resonant 2p level itself receives at Power = 1. A 54-cycle pulse has `bw` ≈ 0.19 eV, so `+1.5 bw` is only about 0.28 eV above 2p (10.49 eV) and roughly 1.6 eV below 3p; it stays essentially two-level (3p stays below 0.05% in the app). Red detuning from 1s moves away from all higher shells, since no 1s line lies below 2p, so neither a 10-cycle nor a 54-cycle red-detuned pulse leaks into 3p, and the red-detuned demo (54 cycles at `−1.5 bw`, 9.92 eV, Power = 1) returns ~99% to \|1s⟩.
- **4.** The Θ readout shows 2.00π (√4 times π, since Θ grows as √Power), so the pulse is a 2π-pulse and the atom returns to \|1s⟩ with essentially nothing left in the upper level. Because Power > 1 exceeds the ionization-safe field, the app warns of about 2.4% continuum loss, and the run ends with ~97.5% in \|1s⟩. To reach 2π without the warning, keep Power = 1 and stretch the Duration instead, to about 199 cycles (near 4 *T*<sub>ref</sub>, because beyond *T*<sub>ref</sub> Θ grows only as √Duration).
- **5.** For *B*<sub>*z*</sub> > 0 the Larmor precession is counterclockwise, the same sense as σ⁺. A magnetic field rotating *with* the precession looks stationary in the rotating frame and can tip **L** steadily: that is resonance. A σ⁻ field rotates the *opposite* way, so in the rotating frame it spins at 2ω<sub>Larmor</sub> and its push averages out. The panel's coupling readout counts only the co-rotating, resonant part of the coupling (the rotating-wave approximation of §5.1), so for σ⁻ it reports zero coupling (a selection-rule mismatch), and in `Single photon` mode it also disables **Send photon**. In exact dynamics only a tiny off-resonant wobble remains.
- **6.** **\|2p, −1⟩**. At `Power = 2` the pulse area is Θ = √2 π, which is exactly the full π rotation of the three-level ladder (rotation angle Θ/√2 = π), so the population passes through \|2s, 0⟩ and ends 100% in \|2p, −1⟩.
- **7.** At Power = 1 the `continuum / higher n` line never appears: this is the shortest ionization-safe π-pulse, with an estimated continuum loss below about 0.6% (well below the app's 2.5% threshold for showing that line). At Power = 16 the field is 4 times the safe field (ℰ₀ ≈ 10× ℰ<sub>OBI</sub>(2)), the electron cycles through 2p, and a second 10.204 eV photon lifts it above the ionization threshold (REMPI), so the `continuum / higher n` line appears and rises to ~7% (and the note beneath the controls warns that Power > 1 exceeds the safe field). The only change between the two demos is the Power, which sets the peak field.
- **P1.** *P*₂ = sin²(π/6) = (½)² = **25%**.
- **P2.** The peak is Ω<sub>R</sub>²/(Ω<sub>R</sub>² + Δω²) = 1/2 = **50%**, reached when ½√2 Ω<sub>R</sub>*t* = π/2.
- **P3.** \|2p, +1⟩ = (\|bright⟩ + \|dark⟩)/√2. A π-pulse sends the whole bright half down to \|1s, 0⟩ and leaves the dark half alone, so **50%** ends in \|1s, 0⟩ and 50% stays in \|dark⟩ = (\|2p, +1⟩ + \|2p, −1⟩)/√2, which splits as **25%** in \|2p, +1⟩ and **25%** in \|2p, −1⟩.
- **P4.** On its side, the arrow gives populations of **¼** in \|2p, +1⟩, **½** in \|2p, 0⟩ and **¼** in \|2p, −1⟩ (the middle level peaks at one half).
- **P5.** *P*<sub>+1</sub> = cos⁴(π/6) = (√3/2)⁴ = **9/16**, *P*<sub>0</sub> = ½ sin²(π/3) = ½ · ¾ = **3/8**, *P*<sub>−1</sub> = sin⁴(π/6) = (½)⁴ = **1/16**; they sum to 9/16 + 6/16 + 1/16 = 1.
- **P6.** ℰ<sub>OBI</sub> = 1/16, 1/256, 1/1296, 1/4096 a.u. for *n* = 1–4, i.e. about 3.2 × 10¹⁰, 2.0 × 10⁹, 4.0 × 10⁸, and 1.3 × 10⁸ V/m. The ratio between *n* = 1 and *n* = 4 is 4⁴ = **256**: a larger orbital is both less tightly bound (13.6 eV for 1s, only 0.85 eV for *n* = 4) and reaches farther out, where a given field lowers the barrier more.
- **P7.** The barrier top is at *z*<sub>top</sub> = 1/√ℰ₀ = 1/0.05 = **20 *a*₀**, with height *U*<sub>max</sub> = −2√ℰ₀ = **−0.1 Ha ≈ −2.7 eV**. Shell energies *E*<sub>*n*</sub> = −1/(2*n*²) are −0.5 Ha (*n* = 1) and −0.125 Ha (*n* = 2), both below the top, so those shells stay bound classically; *E*₃ = −0.056 Ha and every higher shell lie above it and can spill over. The same follows from the thresholds: ℰ<sub>OBI</sub>(2) = 0.0039 > 0.0025 > ℰ<sub>OBI</sub>(3) = 0.00077 a.u. In SI the field is 0.0025 × 5.142 × 10¹¹ ≈ **1.3 × 10⁹ V/m**.

</details>

## References {#references}

Original papers and accessible reviews cited in this chapter. Links open the paper through its DOI.

- G. Alzetta, A. Gozzini, L. Moi, and G. Orriols, "An experimental method for the observation of r.f. transitions and laser beat resonances in oriented Na vapour," *Nuovo Cimento B* 36, 5 (1976). [doi:10.1007/BF02749417](https://doi.org/10.1007/BF02749417)
- E. Arimondo, "Coherent population trapping in laser spectroscopy," *Prog. Opt.* 35, 257 (1996). [doi:10.1016/S0079-6638(08)70531-6](https://doi.org/10.1016/S0079-6638%2808%2970531-6)
- S. Augst, D. Strickland, D. D. Meyerhofer, S. L. Chin, and J. H. Eberly, "Tunneling ionization of noble gases in a high-intensity laser field," *Phys. Rev. Lett.* 63, 2212 (1989). [doi:10.1103/PhysRevLett.63.2212](https://doi.org/10.1103/PhysRevLett.63.2212)
- F. Bloch and A. Siegert, "Magnetic resonance for nonrotating fields," *Phys. Rev.* 57, 522 (1940). [doi:10.1103/PhysRev.57.522](https://doi.org/10.1103/PhysRev.57.522)
- F. Bloch and I. I. Rabi, "Atoms in variable magnetic fields," *Rev. Mod. Phys.* 17, 237 (1945). [doi:10.1103/RevModPhys.17.237](https://doi.org/10.1103/RevModPhys.17.237)
- F. Bloch, "Nuclear induction," *Phys. Rev.* 70, 460 (1946). [doi:10.1103/PhysRev.70.460](https://doi.org/10.1103/PhysRev.70.460)
- F. Bloch, W. W. Hansen, and M. Packard, "Nuclear induction," *Phys. Rev.* 69, 127 (1946). [doi:10.1103/PhysRev.69.127](https://doi.org/10.1103/PhysRev.69.127)
- A. Einstein, "Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt" [On a heuristic point of view concerning the production and transformation of light], *Ann. Phys.* 322, 132 (1905). [doi:10.1002/andp.19053220607](https://doi.org/10.1002/andp.19053220607)
- R. P. Feynman, F. L. Vernon, and R. W. Hellwarth, "Geometrical representation of the Schrödinger equation for solving maser problems," *J. Appl. Phys.* 28, 49 (1957). [doi:10.1063/1.1722572](https://doi.org/10.1063/1.1722572)
- H. M. Gibbs, "Incoherent resonance fluorescence from a Rb atomic beam excited by a short coherent optical pulse," *Phys. Rev. A* 8, 446 (1973). [doi:10.1103/PhysRevA.8.446](https://doi.org/10.1103/PhysRevA.8.446)
- E. L. Hahn, "Spin echoes," *Phys. Rev.* 80, 580 (1950). [doi:10.1103/PhysRev.80.580](https://doi.org/10.1103/PhysRev.80.580)
- G. B. Hocker and C. L. Tang, "Observation of the optical transient nutation effect," *Phys. Rev. Lett.* 21, 591 (1968). [doi:10.1103/PhysRevLett.21.591](https://doi.org/10.1103/PhysRevLett.21.591)
- P. M. Johnson, "Multiphoton ionization spectroscopy: A new state of benzene," *J. Chem. Phys.* 62, 4562 (1975). [doi:10.1063/1.430366](https://doi.org/10.1063/1.430366)
- W. E. Lamb and R. C. Retherford, "Fine structure of the hydrogen atom by a microwave method," *Phys. Rev.* 72, 241 (1947). [doi:10.1103/PhysRev.72.241](https://doi.org/10.1103/PhysRev.72.241)
- E. Majorana, "Atomi orientati in campo magnetico variabile" [Oriented atoms in a variable magnetic field], *Nuovo Cimento* 9, 43 (1932). [doi:10.1007/BF02960953](https://doi.org/10.1007/BF02960953)
- E. M. Purcell, H. C. Torrey, and R. V. Pound, "Resonance absorption by nuclear magnetic moments in a solid," *Phys. Rev.* 69, 37 (1946). [doi:10.1103/PhysRev.69.37](https://doi.org/10.1103/PhysRev.69.37)
- I. I. Rabi, "Space quantization in a gyrating magnetic field," *Phys. Rev.* 51, 652 (1937). [doi:10.1103/PhysRev.51.652](https://doi.org/10.1103/PhysRev.51.652)
- H. Rauch et al., "Verification of coherent spinor rotation of fermions," *Phys. Lett. A* 54, 425 (1975). [doi:10.1016/0375-9601(75)90798-7](https://doi.org/10.1016/0375-9601%2875%2990798-7)
- I. Waller, "Der Starkeffekt zweiter Ordnung bei Wasserstoff und die Rydbergkorrektion der Spektra von He und Li⁺" [The second-order Stark effect in hydrogen and the Rydberg correction of the spectra of He and Li⁺], *Z. Phys.* 38, 635 (1926). [doi:10.1007/BF01397605](https://doi.org/10.1007/BF01397605)
- S. A. Werner, R. Colella, A. W. Overhauser, and C. F. Eagen, "Observation of the phase shift of a neutron due to precession in a magnetic field," *Phys. Rev. Lett.* 35, 1053 (1975). [doi:10.1103/PhysRevLett.35.1053](https://doi.org/10.1103/PhysRevLett.35.1053)

