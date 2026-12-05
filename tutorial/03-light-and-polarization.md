# 3. Light, Polarization & Time-Dependent Fields

To understand how laser pulses and single photons drive chemical spectroscopy and electronic transitions, we first need a clear picture of the light wave itself: why an atom feels it as a uniform field that oscillates in time, and how three complex numbers (the **polarization vector**) say whether the electric field **ℰ**(*t*) swings along a line, turns in a circle, or traces an ellipse.

*(Notation: in this chapter the script letter **ℰ** always means an **electric field** and *E* always means an **energy**, such as a photon energy *E* = *hν* or a level *E*<sub>*n*</sub>. The app's readouts print the peak field ℰ₀ as "E0". Every box marked **Level 1 · Picture** gives the physical picture without algebra, a **Level 2 · Key idea** box inside it gives the argument in a few key equations, and a **Level 3 · Full derivation** box works through every algebraic step starting from the tools you need, linking to the [Math Toolkit](tut:08).)* <!-- lint-ignore: level-ref -->

> **In a Nutshell:**
> - Light is an oscillating **electric field** (plus a companion magnetic field whose push on the electron is about 137 times weaker) traveling at *c*. Its photon energy is *E* = *hν* = *hc*/λ.
> - An atom is thousands of times smaller than a UV or visible wavelength, so across the atom the light's field is just a **uniform field that oscillates in time**. This is the **electric dipole approximation**.
> - **Polarization** is the direction in which the field oscillates: along a line (linear), or rotating in a circle (circular σ⁺/σ⁻). Circular light carries angular momentum and picks out which *m* the atom ends up in (Chapter 4).
> - Brighter light means a larger field. The **population** of the target orbital (the probability of finding the electron there) moves at a rate set by the field **amplitude**, which grows only as the **square root** of intensity.

> **First read:** §3.0 if electric fields are new to you, then the main text of §3.1 (why the field is uniform across the atom), "Linear Polarization" in §3.2, §3.3 (circular light and why linear light is a sum of σ⁺ and σ⁻), and in §3.4 the opening time–bandwidth rule and "Pulse Area, Intensity & the Power Slider". §3.2's complex-polarization algebra and the bandwidth derivations in §3.4 can wait.

---

## 3.0 Electricity & Light Primer (What You Need from Physics) {#light-primer}

- **Coulomb's law and the electric field:** two charges *q*₁, *q*₂ a distance *r* apart push or pull on each other with a force of size \|*q*₁*q*₂\|/(4πε₀*r*²) and have potential energy *U* = *q*₁*q*₂/(4πε₀*r*), where ε₀ = 8.854 × 10⁻¹² F/m is the vacuum permittivity. For the electron and proton (*q* = −*e* and +*e*), *U* = −*e*²/(4πε₀*r*): this is hydrogen's potential from Chapter 1. Every charge surrounds itself with an **electric field ℰ**: an arrow at each point giving the force per unit charge that another charge placed there would feel, so a charge *q* feels **F** = *q***ℰ** (units of ℰ: V/m). For scale, the proton's field one Bohr radius away is 5.14 × 10¹¹ V/m.
- **Uniform field = tilted potential:** in a uniform field ℰ along *z* the voltage (electric potential) falls steadily, *V* = −ℰ*z*, so a charge *q* has potential energy *U* = *qV* = −*q*ℰ*z*. For the electron (*q* = −*e*) that is *U* = +*e*ℰ*z*: the field tilts the energy landscape uphill toward +*z* and pulls the electron cloud toward −*z*.
- **Electric dipole moment:** a charge distribution with separated + and − charge has dipole moment **d** = Σ *q*<sub>*i*</sub>**r**<sub>*i*</sub> (units C·m, or debye: 1 D = 3.336 × 10⁻³⁰ C·m). Physicists' **d** points from the negative toward the positive charge, opposite to the crossed arrow many general-chemistry books draw. In a field its energy is *U* = −**d** · **ℰ**, lowest when the dipole lines up with the field (as polar molecules do). The electron at position **r** relative to the proton has **d** = −*e***r**.
- **Light is a traveling electromagnetic wave:** oscillating electric (**ℰ**) and magnetic (**B**) fields, perpendicular to each other and to the direction of travel, moving at *c* = 2.998 × 10⁸ m/s. At a fixed point the field swings back and forth ν times per second (the **frequency**, in Hz); at a fixed instant neighboring crests are a **wavelength** λ apart. The wave moves one wavelength per cycle, so *c* = λν. Each photon carries energy *E* = *hν* = *hc*/λ (Planck's constant *h* = 6.626 × 10⁻³⁴ J·s); a handy form is *E* in eV ≈ 1239.84 / (λ in nm).
- **Brightness is intensity:** the **intensity** *I* of light is the energy it delivers per second per unit area (W/cm²). It grows as the **square** of the field's peak value ℰ₀, the wave's **amplitude** (§3.4).
- **The spectrum and the chemistry it probes:**

| Region | Wavelength | Photon energy | What it does to molecules |
| :--- | :--- | :--- | :--- |
| Radio (NMR) | ~1 m | ~1.2 × 10⁻⁶ eV | Flips nuclear spins in a magnet |
| Microwave (EPR, rotation) | ~1 cm | ~10⁻⁴ eV | Flips electron spins; rotates molecules |
| Infrared | ~3 μm | ~0.4 eV | Excites bond vibrations |
| Visible | 400–700 nm | 1.8–3.1 eV | Excites valence electrons (color) |
| Ultraviolet | 10–400 nm | 3–120 eV | Excites and ionizes valence electrons (H Lyman-α at 121.57 nm, real atom) |
| X-ray | ~0.1 nm | ~10⁴ eV | Ejects core electrons; diffraction |

---

## 3.1 Electromagnetic Waves & the Electric Dipole Approximation {#dipole-approximation}

### Classical EM Wave Essentials
Light is a coupled electromagnetic wave characterized by frequency ν (Hz), angular frequency ω<sub>L</sub> = 2πν, wavelength λ, spectroscopic wavenumber ν̃ = 1/λ (in cm⁻¹ for IR/UV spectroscopy—convert λ to cm first using 1 cm = 10⁷ nm, so ν̃ = 10⁷/λ<sub>nm</sub>), and angular wavenumber *k* = 2π/λ (radians per unit length, distinct from cycles-per-cm ν̃). These obey *c* = λν and photon energy *E*<sub>photon</sub> = *h*ν = *hc*/λ ≈ 1239.84 eV·nm / λ<sub>nm</sub>.

> **Notation & Bookkeeping Alerts:**
> - **ω<sub>L</sub> means light/laser frequency here:** Subscript **L** stands for *light/laser* (ω<sub>L</sub> = 2πν), kept distinct from Chapter 2's Larmor precession frequency **ω<sub>Larmor</sub>** = *B*<sub>*z*</sub>/2 (atomic units).
> - **Real fields vs. complex wavefunctions:** For the quantum wavefunction Ψ(**r**, *t*), the complex phase is essential physics: it is what drives probability flow (Chapter 1). The classical electric field **ℰ** and its companion magnetic field **B**₁, by contrast, are purely **real** physical vectors. We write complex exponentials *e*<sup>*i*(**k**·**r** − ω<sub>L</sub>*t*)</sup> only as an algebraic bookkeeping trick to bundle amplitudes and phase delays together, taking the real part `Re[...]` at the end.

Before writing the wave equations, note the three symbols that describe the beam:
- **Wavevector** **k** = *k* **k̂**: Points along the wave's unit propagation direction **k̂**, with magnitude *k* = 2π/λ.
- **Complex polarization vector** **ε**: A unit vector (\|**ε**\|² = 1) specifying the direction and relative phases of **ℰ**'s oscillation (explained in §3.2).
- **Pulse envelope ℰ(*t*) ≥ 0:** The non-negative, time-varying amplitude curve (plain ℰ, not bold) shaping the pulse on and off over duration *T*, peaking at amplitude ℰ₀ (§3.4).

Three rules from classical electrodynamics govern how light acts on an atom:

**1. Transverse fields** (**k** · **ε** = 0): Both **ℰ** and its companion magnetic field **B**₁ oscillate perpendicular to the wave's propagation direction **k̂** and perpendicular to each other.

**2. Wave representation:** A plane-wave pulse traveling along **k** takes the form:

> **ℰ**(**r**, *t*) = ℰ(*t*) Re[ **ε** *e*<sup>*i*(**k**·**r** − ω<sub>L</sub>*t*)</sup> ]

For a wave travelling along *x* (so **k** · **r** = *kx*), each field component is a cosine of (*kx* − ω<sub>L</sub>*t*), shifted by a fixed phase, and such a wave moves at speed ω<sub>L</sub>/*k* = λν = *c*. (Strictly, the envelope travels with the wave and depends on *t* − **k̂** · **r**/*c*; light crosses an atom in about a thousandth of an optical cycle, so at the atom we simply write ℰ(*t*).)

<details>
<summary>Level 1 · Picture: why cos(kx − ωt) is a wave moving at speed ω/k</summary>

Sit on one crest of the wave and ride along with it. A crest is a place where the cosine has a fixed value, so the angle inside the cosine stays the same for you. As time grows, −ω<sub>L</sub>*t* gets more negative, so *kx* must grow to compensate: you move toward +*x*. The faster the phase turns (big ω<sub>L</sub>) and the longer the waves (small *k*), the faster you travel.

<details>
<summary>Level 2 · Key idea: following a crest</summary>

A crest of ℰ ∝ cos(*kx* − ω<sub>L</sub>*t*) is a point where the angle inside the cosine (the **phase**) stays fixed. Holding it constant and solving for the crest's position *x* gives straight-line motion:

> *kx* − ω<sub>L</sub>*t* = constant &nbsp; ⇒ &nbsp; *x* = (ω<sub>L</sub>/*k*) *t* + constant/*k*

so the crest moves at the **phase velocity** ω<sub>L</sub>/*k*. With ω<sub>L</sub> = 2πν (angular frequency) and *k* = 2π/λ (angular wavenumber) the 2π's cancel, and for light in vacuum this speed is *c*:

> ω<sub>L</sub>/*k* = λν = *c*

A plus sign, cos(*kx* + ω<sub>L</sub>*t*), gives a wave moving toward −*x* instead. Full algebra: [Following a crest step by step](tut:03#box-crest).

<details>
<summary>Level 3 · Full derivation: following a crest step by step {#box-crest}</summary>

**You need:** the definitions ω<sub>L</sub> = 2πν and *k* = 2π/λ from §3.1, and solving a linear equation for one unknown.

**Step 1 — the wave.** Take the wave travelling along *x*: ℰ ∝ cos(*kx* − ω<sub>L</sub>*t*).

**Step 2 — a crest keeps its phase.** A crest is where the cosine equals +1, so the angle inside it stays fixed as the crest moves: *kx* − ω<sub>L</sub>*t* = constant.

**Step 3 — solve for *x*.** Add ω<sub>L</sub>*t* to both sides and divide by *k*: *x* = (ω<sub>L</sub>/*k*) *t* + constant/*k*. This is motion at constant speed ω<sub>L</sub>/*k*.

**Step 4 — insert the definitions.** ω<sub>L</sub>/*k* = (2πν)/(2π/λ) = λν.

**Step 5 — identify the speed.** For light in vacuum this speed is *c*, so *c* = ω<sub>L</sub>/*k* = λν.

**Step 6 — the opposite direction.** With cos(*kx* + ω<sub>L</sub>*t*), Step 2 reads *kx* + ω<sub>L</sub>*t* = constant, and Step 3 gives *x* = −(ω<sub>L</sub>/*k*) *t* + constant/*k*: a wave moving toward −*x*.

**Check:** in one period 1/ν the crest moves (ω<sub>L</sub>/*k*)(1/ν) = λν/ν = λ, exactly one wavelength, as a travelling wave must. For Lyman-α (λ = 121.5 nm), ν = *c*/λ ≈ 2.47 × 10¹⁵ Hz, a period of about 0.41 fs. ✓

</details>

</details>

</details>

**3. Companion magnetic field** (**B**₁ = (**k̂** × **ℰ**) / *c*): In vacuum, *B*₁ = ℰ/*c*. On a bound electron of charge −*e* moving at speed *v*, the magnetic Lorentz force (Chapter 2) has magnitude at most *evB*₁ = (*v*/*c*)(*e*ℰ), so the magnetic-to-electric force ratio is at most *vB*₁/ℰ = *v*/*c*. For hydrogen's electron, *v*/*c* ≈ α ≈ 1/137 (where α = *e*²/(4πε₀*ħc*) ≈ 1/137.036 is the dimensionless **fine-structure constant**): the Bohr-model speed is *v*₁ = α*c*, about 0.7% of light speed, and the 1s root-mean-square speed has the same value. Because this ratio does not depend on the light's frequency, **electric-dipole (E1)** transitions (driven by **ℰ**) beat **magnetic-dipole (M1)** transitions (driven by **B**₁) by orders of magnitude whenever E1 is allowed—including low-frequency Zeeman E1 transitions such as 2p ↔ 2s in Chapter 2. M1 takes over only for **intra-orbital Zeeman transitions** inside one (*n*, *l*) subshell (Δ*n* = 0, Δ*l* = 0, e.g., 2p,+1 ↔ 2p,0 when *B*<sub>*z*</sub> ≠ 0), because **E1 needs Δ*l* = ±1, a change of parity, which is impossible inside one subshell** (Chapter 4). An orbital's **parity** says whether it keeps its sign (*s*, *d*: even) or flips it (*p*, *f*: odd) when every point is reflected through the nucleus to the opposite side. In NMR/EPR spectrometers, an RF coil or microwave cavity applies such an oscillating **B**₁(*t*) directly.

<details>
<summary>Level 1 · Picture: how fast does the electron move?</summary>

The electron's speed is set by a balance: the proton's electric pull bends its path, and quantization fixes its minimum angular momentum. Together they pin the electron's speed to a tiny fraction—about 1/137 (the fine-structure constant α)—of the speed of light. That small ratio is why magnetic forces from light are about 137 times weaker than electric ones on an atom.

<details>
<summary>Level 2 · Key idea: the Bohr speed v₁ = αc</summary>

In the Bohr model the lowest orbit (radius *r*, speed *v*, electron mass *m*<sub>e</sub>) obeys two conditions. The Coulomb pull supplies the centripetal force, and the angular momentum is one quantum *ħ*:

> *e*²/(4πε₀*r*²) = *m*<sub>e</sub>*v*²/*r*, &nbsp;&nbsp; *m*<sub>e</sub>*vr* = *ħ* &nbsp;&nbsp; (SI)

Dividing one by the other cancels both *m*<sub>e</sub> and *r*, and comparing with the fine-structure constant α = *e*²/(4πε₀*ħc*) gives

> *v*₁ = *e*²/(4πε₀*ħ*) = α*c* ≈ 2.19 × 10⁶ m/s &nbsp;&nbsp; (SI)

In atomic units *v*₁ = 1 and *c* = 1/α ≈ 137, and the quantum 1s state has the same root-mean-square speed. Full algebra: [The Bohr speed step by step](tut:03#box-bohr-speed).

<details>
<summary>Level 3 · Full derivation: the Bohr speed step by step {#box-bohr-speed}</summary>

**You need:** Newton's second law for circular motion (centripetal force *m*<sub>e</sub>*v*²/*r*), Coulomb's law from §3.0, angular momentum *L* = *m*<sub>e</sub>*vr* for a circular orbit ([T9 · Cross product & angular momentum](tut:08#T9)), and, for the quantum check in Step 5, the 1s energy *E*₁ = −½ Ha with the **virial theorem** for a Coulomb potential, which says the mean kinetic energy of a bound eigenstate is minus its total energy, ⟨*K*⟩ = −*E* ([the virial theorem by stretching the orbital](tut:08#box-t6-virial)).

Use the Bohr model for the lowest orbit (radius *r*, speed *v*), SI units.

**Step 1 — force balance.** Coulomb force = mass × centripetal acceleration: *e*²/(4πε₀*r*²) = *m*<sub>e</sub>*v*²/*r*. Multiplying by *r* gives *m*<sub>e</sub>*v*²*r* = *e*²/(4πε₀).

**Step 2 — quantized angular momentum.** Angular momentum is one quantum: *m*<sub>e</sub>*vr* = *ħ*.

**Step 3 — divide.** Dividing Step 1 by Step 2 gives (*m*<sub>e</sub>*v*²*r*)/(*m*<sub>e</sub>*vr*) = *v* on the left, so *v*₁ = *e*²/(4πε₀*ħ*).

**Step 4 — compare with α.** Since α = *e*²/(4πε₀*ħc*), *v*₁ = α*c* ≈ *c*/137 ≈ 2.19 × 10⁶ m/s.

**Step 5 — atomic units and the quantum 1s state.** In atomic units *v*₁ = 1 and *c* = 1/α ≈ 137. The quantum 1s state agrees: by the virial theorem its mean kinetic energy is ⟨*K*⟩ = −*E*₁ = ½ Ha, so ½⟨*v*²⟩ = ½ (with *m*<sub>e</sub> = 1) and the root-mean-square speed is 1 a.u. = α*c*.

**Check:** with *e* = 1.602 × 10⁻¹⁹ C, ε₀ = 8.854 × 10⁻¹² F/m and *ħ* = 1.0546 × 10⁻³⁴ J·s, *e*²/(4πε₀*ħ*) = 2.188 × 10⁶ m/s, and α*c* = (2.998 × 10⁸ m/s)/137.036 = 2.188 × 10⁶ m/s: the two agree. ✓

</details>

</details>

</details>

### Why the Electric Dipole Approximation Holds
**The result.** Hydrogen's ultraviolet and visible lines have wavelengths thousands of times the Bohr radius *a*₀ = 0.0529 nm: about 2,300 *a*₀ for Lyman-α (1s → 2p, 121.6 nm) and 12,400 *a*₀ for the red Balmer-α line (*n* = 2 → 3, 656.3 nm). What matters is the angle the wave's phase turns through across one Bohr radius, *ka*₀ = 2π*a*₀/λ, which must be much smaller than 1 radian: it is 0.0027 for Lyman-α. So across the atom the position factor *e*<sup>*i* **k**·**r**</sup> changes by less than 1% over the 1s cloud and by a few percent at most over an excited orbital, and we set it to 1. The light then acts as a **uniform** field that only oscillates in time,

> **ℰ**(*t*) = ℰ(*t*) Re( **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> )

and an electron of charge −*e* at displacement **r** from the nucleus has **electric dipole moment** **d** = −*e***r** and potential energy *U* = −**d** · **ℰ**(*t*) = +*e* **r** · **ℰ**(*t*)—which is why this long-wavelength limit is called the **electric dipole approximation**. For a field along *z* this is just §3.0's tilted potential +*e*ℰ*z*, now rocking back and forth at the light's frequency.

<details>
<summary>Level 1 · Picture: a cork on a long ocean swell</summary>

A cork floating on a swell hundreds of metres long does not feel the shape of the wave; it just rises and falls as a whole. The atom is the cork: a Lyman-α wavelength (121.5 nm) is about 2300 times the Bohr radius (0.0529 nm), and the red Balmer-α wavelength (656 nm) about 12,400 times, so every part of the electron cloud feels the same field at the same moment.

<details>
<summary>Level 2 · Key idea: putting in the numbers for Lyman-α</summary>

For hydrogen's **1s → 2p** Lyman-α ultraviolet transition (clamped-nucleus Δ*E* = 10.204 eV, so λ ≈ 121.5 nm; real finite-proton-mass hydrogen has NIST λ = 121.57 nm, Chapter 7), the phase angle the wave turns through across one Bohr radius *a*₀ ≈ 0.0529 nm is the dimensionless number

> *ka*₀ = 2π *a*₀ / λ ≈ 2π × 0.0529 / 121.5 ≈ 0.0027 ≪ 1

For such a small angle θ (in radians) the position-dependent factor is 1 plus a tiny correction, *e*<sup>*i*θ</sup> ≈ 1 + *i*θ, so *e*<sup>*i* **k**·**r**</sup> varies by less than **0.3%** over one Bohr radius and under ~1% across the 1s diameter 2*a*₀ (about 2.7% across the larger 2p cloud, roughly 10 *a*₀ wide). For the visible Balmer-α line (λ = 656.3 nm), *ka*₀ ≈ 0.0005, so even across the *n* = 3 cloud (about 25 *a*₀ wide) the change is only ~1.3%. Setting the factor to 1 leaves a field that is the same everywhere in the atom, and the dipole energy then follows from **d** = −*e***r**:

> *U* = −**d** · **ℰ**(*t*) = +*e* **r** · **ℰ**(*t*)

The real error is smaller still. The first correction multiplies the dipole coupling, which flips sign under reflection through the nucleus, by *i* **k**·**r**, which also flips sign, so the product is even (parity-keeping). It therefore adds nothing to an allowed, parity-changing line such as 1s → 2p; it only drives very weak "forbidden" lines such as 1s → 3d, of order (*ka*₀)² ~ 10⁻⁵ times weaker. This **r** · **ℰ** way of writing the interaction is called the **length form**; an equivalent **velocity form** built from Chapter 2's vector potential **A** gives the same transition rates. The app uses the length form.

Full algebra: [The dipole approximation in numbers](tut:03#box-dipole-numbers).

<details>
<summary>Level 3 · Full derivation: the dipole approximation in numbers {#box-dipole-numbers}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*θ</sup> = cos θ + *i* sin θ), the small-angle values cos θ ≈ 1 − θ²/2 ≈ 1 and sin θ ≈ θ for θ in radians, and *E*<sub>photon</sub> ≈ 1239.84 eV·nm / λ<sub>nm</sub> and ν̃ = 10⁷/λ<sub>nm</sub> from §3.1.

At first glance, a field that depends on position **r** (measured from the origin **r** = **0** at the nucleus) looks complicated. Plug in real numbers.

**Step 1 — the wavelength.** Hydrogen's **1s → 2p** Lyman-α line has clamped-nucleus Δ*E* = ⅜ Ha = 10.204 eV, so λ = 1239.84/10.204 ≈ 121.5 nm (wavenumber ν̃ ≈ 82,303 cm⁻¹). Real hydrogen with a finite proton mass has Δ*E* = 10.199 eV, giving the NIST λ = 121.57 nm (ν̃ = 82,259 cm⁻¹); `electron_orbitals.html` uses the clamped-nucleus levels.

**Step 2 — the phase angle across the atom.** With the Bohr radius *a*₀ ≈ 0.0529 nm, the wave's phase advances across one Bohr radius by

> *ka*₀ = 2π *a*₀ / λ ≈ 2π × 0.0529 / 121.5 ≈ 0.0027

**Step 3 — the small-angle expansion.** For small θ, *e*<sup>*i*θ</sup> = cos θ + *i* sin θ ≈ 1 + *i*θ. With θ = **k**·**r**, *e*<sup>*i* **k**·**r**</sup> ≈ 1 + *i* **k**·**r** + …, and the correction *i*θ has size 0.27% at \|**r**\| = *a*₀. From one side of the 1s orbital to the other (diameter 2*a*₀) the phase changes by 2*ka*₀ ≈ 0.0055, still under 1%.

**Step 4 — drop the position dependence.** Setting *e*<sup>*i* **k**·**r**</sup> ≈ 1 across the atom turns Re[**ε** *e*<sup>*i*(**k**·**r** − ω<sub>L</sub>*t*)</sup>] into Re[**ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup>], which no longer depends on **r**: a uniform field oscillating in time.

**Step 5 — the dipole energy.** The energy of a dipole in a field is *U* = −**d** · **ℰ**, and the electron (charge −*e* at **r**) has **d** = −*e***r**, so *U* = −(−*e***r**) · **ℰ**(*t*) = +*e* **r** · **ℰ**(*t*): two minus signs make a plus.

**Check:** λ/*a*₀ = 121.5/0.0529 ≈ 2300, the "2300 Bohr radii" of the cork picture, and *ka*₀ = 2π/2300 ≈ 0.0027. Evaluating directly, \|*e*<sup>0.0027*i*</sup> − 1\| = 0.0027 to four digits, so the linear approximation is essentially exact here. ✓

</details>

</details>

</details>

Whenever a pulse runs, watch the vector gizmo in the bottom-left corner of the canvas—it plots the normalized 3D field **ℰ**(*t*)/ℰ₀ (or **B**₁(*t*)/*B*₁,₀ during an intra-orbital M1 Zeeman pulse), so the arrow shrinks and grows with ℰ(*t*)/ℰ₀! Because it uses the same **Tilt** viewing projection as the orbital, at `Tilt = 0°` the *y*-axis points directly into and out of the screen—so circular σ⁺/σ⁻ motion in the *xy*-plane looks purely flat left–right until you tilt up toward `Tilt = 90°`.

---

## 3.2 Deriving Real Oscillations from Complex Polarization **ε**

Why do physicists and spectroscopists describe polarization with **complex** numbers, even though **ℰ**(*t*) is real? Because complex exponentials encode both **amplitude** and **phase delay** in one compact vector before we take `Re[...]`:

> **ε** = ε<sub>*x*</sub> **x̂** + ε<sub>*y*</sub> **ŷ** + ε<sub>*z*</sub> **ẑ**, &nbsp;&nbsp; where &nbsp; ε<sub>*j*</sub> = \|ε<sub>*j*</sub>\| *e*<sup>*i*χ<sub>*j*</sub></sup>

Here **x̂**, **ŷ**, **ẑ** are the Cartesian unit vectors along the *x*, *y*, *z* axes, and the index *j* ∈ {*x*, *y*, *z*} runs over all three axes (with amplitude \|ε<sub>*j*</sub>\| and phase angle χ<sub>*j*</sub>, Greek "chi", entered in degrees in the UI sliders; we avoid φ because φ is the orbitals' azimuthal angle). The polarization panel automatically normalizes your slider amplitudes so that \|ε<sub>*x*</sub>\|² + \|ε<sub>*y*</sub>\|² + \|ε<sub>*z*</sub>\|² = 1.

**The result.** Each component of the real field is a cosine with its own amplitude and its own delay, exactly the formula evaluated inside `electron_orbitals.html`:

> ℰ<sub>*j*</sub>(*t*) = ℰ(*t*) \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>)

<details>
<summary>Level 1 · Picture: each component is a turning arrow and its shadow</summary>

Think of each complex field component as an arrow turning steadily in the complex plane. Taking the real part means looking only at its horizontal shadow, which swings smoothly back and forth as a cosine. The phase angle χ<sub>*j*</sub> simply sets where the arrow starts, shifting *when* that axis reaches its peak.

```figure
{"kind": "euler-phasor", "caption": "The horizontal shadow of the turning arrow is the cosine. Taking Re[...] keeps only this shadow, and a phase just changes the starting angle.", "omega": 1}
```

*(Quick check—why does subtracting the phase angle act as a **phase delay**? An axis with 0° phase peaks right at the start of the cycle, whereas an axis with 90° phase reaches its peak a quarter-cycle **later**.)*

<details>
<summary>Level 2 · Key idea: taking the real part</summary>

The component's fixed phase *e*<sup>*i*χ<sub>*j*</sub></sup> and the turning factor *e*<sup>−*i*ω<sub>L</sub>*t*</sup> merge into one arrow of length \|ε<sub>*j*</sub>\| at angle −(ω<sub>L</sub>*t* − χ<sub>*j*</sub>), and Euler's formula splits that arrow into its horizontal and vertical shadows:

> ε<sub>*j*</sub> *e*<sup>−*i*ω<sub>L</sub>*t*</sup> = \|ε<sub>*j*</sub>\| [ cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) − *i* sin(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) ]

Taking the real part Re(·) keeps only the horizontal shadow, and multiplying by the real envelope ℰ(*t*) gives the result quoted in the main text:

> ℰ<sub>*j*</sub>(*t*) = ℰ(*t*) Re(ε<sub>*j*</sub> *e*<sup>−*i*ω<sub>L</sub>*t*</sup>) = ℰ(*t*) \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>)

Full algebra: [Taking the real part step by step](tut:03#box-real-part).

<details>
<summary>Level 3 · Full derivation: taking the real part step by step {#box-real-part}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) — a complex number *z* = \|*z*\| *e*<sup>*i*θ</sup> has length \|*z*\| and angle θ; multiplying two such numbers multiplies the lengths and adds the angles; Euler's formula *e*<sup>*i*θ</sup> = cos θ + *i* sin θ; and Re(*z*) = \|*z*\| cos θ is the horizontal shadow.

**Step 1 — combine the two exponentials.** Exponents add when you multiply:

> ε<sub>*j*</sub> *e*<sup>−*i*ω<sub>L</sub>*t*</sup> = \|ε<sub>*j*</sub>\| *e*<sup>*i*χ<sub>*j*</sub></sup> *e*<sup>−*i*ω<sub>L</sub>*t*</sup> = \|ε<sub>*j*</sub>\| *e*<sup>−*i*(ω<sub>L</sub>*t* − χ<sub>*j*</sub>)</sup>

**Step 2 — apply Euler's formula.** Use it with θ = ω<sub>L</sub>*t* − χ<sub>*j*</sub>. Replacing θ by −θ flips the sign of the sine only (cos is even, sin is odd), so *e*<sup>−*i*θ</sup> = cos θ − *i* sin θ:

> \|ε<sub>*j*</sub>\| *e*<sup>−*i*(ω<sub>L</sub>*t* − χ<sub>*j*</sub>)</sup> = \|ε<sub>*j*</sub>\| [ cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) − *i* sin(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) ]

**Step 3 — take the real part.** Re(·) drops the imaginary *i* sin term. Multiplying by the real envelope ℰ(*t*) (which passes straight through Re because it is real) gives ℰ<sub>*j*</sub>(*t*) = ℰ(*t*) \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>).

**Check:** at *t* = 0 the formula gives \|ε<sub>*j*</sub>\| cos(−χ<sub>*j*</sub>) = \|ε<sub>*j*</sub>\| cos χ<sub>*j*</sub>, which is exactly Re(ε<sub>*j*</sub>), as it must be when the turning factor equals 1. For χ<sub>*y*</sub> = 90° the *y* component peaks when ω<sub>L</sub>*t* = 90°, a quarter-cycle after the 0° component: the phase delay of the picture. ✓

</details>

</details>

</details>

**Convention: the factor ½.** Because the real part of a complex number is half of it plus its conjugate, Re *z* = (*z* + *z*\*)/2, the same real field can be written as two counter-rotating halves:

> **ℰ**(*t*) = ½ ℰ(*t*) [ **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> + **ε**\* *e*<sup>+*i*ω<sub>L</sub>*t*</sup> ] &nbsp;&nbsp; (a.u.)

often abbreviated "+ c.c." (complex conjugate). Chapter 5 uses exactly this split: near resonance only the **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> half drives absorption. In this tutorial ℰ₀ is the peak of the envelope, which is the **peak** field of linearly polarized light (circular light with the same ℰ₀ and the same intensity turns at constant length ℰ₀/√2, §3.3). Some textbooks write the field as ℰ₀(**ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> + c.c.) without the ½, so their ℰ₀ is half of ours; check which is meant before comparing field strengths, intensities, or Rabi frequencies between sources.

### Linear Polarization (*x*, *y*, *z*)
Suppose all active components have phase 0°, or a mix of 0° and 180°. A 180° phase simply flips the sign of that axis, because cos(ω<sub>L</sub>*t* − 180°) = −cos(ω<sub>L</sub>*t*); this allows tilted mixtures like (−**x̂** + **ẑ**)/√2. Then every axis oscillates in lockstep: **ℰ**(*t*) = ℰ(*t*) cos(ω<sub>L</sub>*t*) **n̂**. The field vector simply oscillates back and forth along the straight unit vector **n̂** (**linear polarization**):
- **z (π-polarization):** **ℰ**(*t*) points along the quantization axis **ẑ** (requiring **k** · **ẑ** = 0, so the wave travels in the *xy*-plane, perpendicular to *z*; in spectroscopy π stands for *parallel* to the *z* quantization axis, unrelated to π molecular orbitals).
- **x or y (σ-type linear polarization, transverse to *z*):** **ℰ**(*t*) oscillates in the *xy*-plane (σ comes from the German *senkrecht*, meaning *perpendicular* to *z*—unrelated to σ molecular orbitals). Remember from Rule 1 that *all* vacuum EM waves (including *z*-polarized light) are transverse to **k** (**k** · **ε** = 0): an *x*-polarized beam only needs **k** · **x̂** = 0, so it can travel along ±*z*, ±*y*, or any direction in the *yz*-plane (whereas circular σ⁺/σ⁻ light in the *xy*-plane must travel parallel to ±*z*).

```demo
{
  "label": "Linear z (π) oscillation (Tilt = 0°)",
  "caption": "In an edge-on xz view (Tilt = 0°), the ℰ(t) arrow oscillates purely up and down along the z-axis.",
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
  "label": "Linear x oscillation (Tilt = 90°)",
  "caption": "Looking down the z-axis (Tilt = 90°), ℰ(t) oscillates left–right along ±x, shaping a 2p_x orbital.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 90,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": "x",
    "duration": 54,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

---

## 3.3 Circular (σ⁺, σ⁻) & Elliptical Polarization

Now plug a **±90° quarter-cycle phase shift** (χ<sub>*y*</sub> = 90°, or 270° ≡ −90°) into our formula ℰ<sub>*j*</sub>(*t*) ∝ \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) with equal amplitudes \|ε<sub>*x*</sub>\| = \|ε<sub>*y*</sub>\| = 1/√2:

#### 1. σ⁺ Preset (`x = 1 at 0°`, `y = 1 at 90°`)
> **ε**<sub>+</sub> = (**x̂** + *e*<sup>*i*π/2</sup> **ŷ**)/√2 = (**x̂** + *i* **ŷ**) / √2

Since cos(ω<sub>L</sub>*t* − 90°) = +sin(ω<sub>L</sub>*t*), the real electric field is:

> **ℰ**(*t*) = (ℰ(*t*)/√2) [ cos(ω<sub>L</sub>*t*) **x̂** + sin(ω<sub>L</sub>*t*) **ŷ** ]

At ω<sub>L</sub>*t* = 0 it points along +**x̂**; a quarter-cycle later at ω<sub>L</sub>*t* = 90° it points along +**ŷ**—tracing a circle **counterclockwise** when looking down from +*z* onto the *xy*-plane (`Tilt = 90°`)! The arrow never shrinks while it turns: its length stays ℰ(*t*)/√2, because the two components share the envelope (\|**ε**\|² = ½ + ½ = 1). That sharing is why a circular and a linear pulse with the same envelope carry the same intensity (§3.4).

#### 2. σ⁻ Preset (`x = 1 at 0°`, `y = 1 at 270°`)
> **ε**<sub>−</sub> = (**x̂** + *e*<sup>*i*3π/2</sup> **ŷ**)/√2 = (**x̂** − *i* **ŷ**) / √2

Since cos(ω<sub>L</sub>*t* − 270°) = −sin(ω<sub>L</sub>*t*), **ℰ**(*t*) sweeps from +**x̂** toward −**ŷ**—**clockwise** as viewed from +*z* (`Tilt = 90°`)!

**Convention: σ⁺/σ⁻ versus "left" and "right".** Here **σ⁺** and **σ⁻** are defined by the atom's fixed +*z* quantization axis (counterclockwise vs. clockwise as seen from +*z*), whichever way the beam travels; this is the label that decides whether *m* goes up or down on absorption (Chapter 4). Optics and circular-dichroism texts instead name the handedness relative to the beam's direction of travel **k̂**, and two opposite conventions are in use. Take a beam travelling along +*z*, so that looking down from +*z* means facing the oncoming light. Its σ⁺ light has **positive helicity**: the field turns counterclockwise to the receiver, and its angular momentum (+*ħ* per photon) points along the beam. The traditional optics convention (handedness judged by a receiver facing the source, with clockwise called "right") calls this light **left-circularly polarized**; the engineering (IEEE) and particle-physics convention (right-hand thumb along the beam) calls it **right-handed**. For a beam travelling along −*z*, the same σ⁺ rotation has negative helicity and both labels swap. Always check which convention a source uses. (Many quantum textbooks also write the σ⁺ unit vector as −(**x̂** + *i***ŷ**)/√2. The extra minus sign is an overall phase that changes no rotation sense and no probability.)

### Linear Light Is a Superposition of Opposite Circular Polarizations
**The result.** Adding and subtracting **ε**<sub>+</sub> and **ε**<sub>−</sub> gives an exact algebraic identity:

> **x̂** = (1/√2)(**ε**<sub>+</sub> + **ε**<sub>−</sub>), &nbsp;&nbsp; **ŷ** = (1/*i*√2)(**ε**<sub>+</sub> − **ε**<sub>−</sub>)

So for a beam travelling along *z*, linearly polarized light literally behaves as a 50/50 coherent superposition of opposite circular **helicities** (senses of rotation about the direction of travel). This is the starting point of **circular dichroism (CD)** spectroscopy, where chiral molecules absorb the left- and right-circular halves of the light differently. Unequal amplitudes with a ±90° delay, or any delay other than 0°, ±90°, or 180°, give **elliptical polarization**: the field's tip traces an ellipse, and **ε**<sub>+</sub> and **ε**<sub>−</sub> get unequal weights. Adding `z amp` tilts the oscillation line (for linear light) or the polarization ellipse into 3D space. For example, setting `x = 1 at 0°` and `y = 0.4 at 90°` gives

> **x̂** + 0.4*i* **ŷ** = (1.4 **ε**<sub>+</sub> + 0.6 **ε**<sub>−</sub>)/√2 &nbsp; ⇒ &nbsp; σ⁺ : σ⁻ = 0.98 : 0.18 ≈ **84.5% : 15.5%**

<details>
<summary>Level 1 · Picture: an ellipse is a big circle plus a small opposite circle</summary>

Two arrows turning in opposite directions add up to a tip that traces an ellipse. If they have equal length, the ellipse squashes flat into a line (linear light). If one is longer, the ellipse is fat and turns the way the longer arrow turns. For `x = 1`, `y = 0.4 at 90°` the counterclockwise (σ⁺) arrow has length 1.4 and the clockwise (σ⁻) arrow length 0.6 (both divided by √2). The share of each helicity is its squared length divided by the total.

```figure
{"kind": "polarization-decomposition", "caption": "An elliptical field with full x-amplitude and 40% quarter-cycle-delayed y-amplitude is the sum of a large counterclockwise circle (1.4) and a small clockwise circle (0.6), so 84 percent of the light is sigma plus and 16 percent is sigma minus."}
```

<details>
<summary>Level 2 · Key idea: decomposing elliptical light into σ⁺ and σ⁻</summary>

Inverting **ε**<sub>±</sub> = (**x̂** ± *i***ŷ**)/√2 writes **x̂** and **ŷ** as equal combinations of σ⁺ and σ⁻, turning the slider setting **x̂** + 0.4*i***ŷ** into:

> **x̂** + 0.4*i* **ŷ** = (1.4 **ε**<sub>+</sub> + 0.6 **ε**<sub>−</sub>) / √2

Because **ε**<sub>+</sub> and **ε**<sub>−</sub> are orthonormal complex unit vectors (unit length, and perpendicular once the complex conjugate is included), their squared coefficients give the helicity weights, which add to the vector's squared length 1² + 0.4² = 1.16; dividing by that total normalizes them:

> σ⁺ : σ⁻ = (1.4)²/2 : (0.6)²/2 = 0.98 : 0.18 ≈ **84.5% : 15.5%**

Full algebra: [The 84 : 16 helicity split](tut:03#box-elliptical-split).

<details>
<summary>Level 3 · Full derivation: the 84 : 16 helicity split {#box-elliptical-split}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (complex conjugate *z*\*, *i*² = −1, *e*<sup>*i*90°</sup> = *i*) and [T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) (orthonormal bases: the squared length of a vector is the sum of its squared components). For complex vectors the squared length uses the conjugate, \|**v**\|² = **v**\* · **v**.

**Step 1 — ε± are orthonormal.** **ε**<sub>+</sub>\* · **ε**<sub>+</sub> = (**x̂** − *i***ŷ**) · (**x̂** + *i***ŷ**)/2 = (1 + 1)/2 = 1, and **ε**<sub>+</sub>\* · **ε**<sub>−</sub> = (**x̂** − *i***ŷ**) · (**x̂** − *i***ŷ**)/2 = (1 + *i*²)/2 = 0 (likewise **ε**<sub>−</sub>\* · **ε**<sub>−</sub> = 1). So **ε**<sub>±</sub> are unit length and perpendicular, and for **v** = *a***ε**<sub>+</sub> + *b***ε**<sub>−</sub> the cross terms vanish: \|**v**\|² = \|*a*\|² + \|*b*\|².

**Step 2 — x̂ and ŷ from ε±.** Add the definitions: **ε**<sub>+</sub> + **ε**<sub>−</sub> = [(**x̂** + *i***ŷ**) + (**x̂** − *i***ŷ**)]/√2 = 2**x̂**/√2 = √2 **x̂**, so **x̂** = (**ε**<sub>+</sub> + **ε**<sub>−</sub>)/√2. Subtract them: **ε**<sub>+</sub> − **ε**<sub>−</sub> = 2*i***ŷ**/√2 = √2 *i* **ŷ**, so **ŷ** = (**ε**<sub>+</sub> − **ε**<sub>−</sub>)/(√2 *i*).

**Step 3 — the slider settings.** `x = 1 at 0°` and `y = 0.4 at 90°` mean ε<sub>*x*</sub> = 1 and ε<sub>*y*</sub> = 0.4 *e*<sup>*i*90°</sup> = 0.4*i*, i.e. the (not yet normalized) vector **x̂** + 0.4*i* **ŷ**.

**Step 4 — substitute.** The *i* in front of **ŷ** cancels the 1/*i* in Step 2:

> **x̂** + 0.4*i* **ŷ** = (**ε**<sub>+</sub> + **ε**<sub>−</sub>)/√2 + 0.4 (**ε**<sub>+</sub> − **ε**<sub>−</sub>)/√2 = [(1 + 0.4) **ε**<sub>+</sub> + (1 − 0.4) **ε**<sub>−</sub>]/√2 = (1.4 **ε**<sub>+</sub> + 0.6 **ε**<sub>−</sub>)/√2

**Step 5 — the weights.** Because **ε**<sub>+</sub> and **ε**<sub>−</sub> are orthonormal (Step 1), each weight is the squared size of its coefficient: σ⁺ gets (1.4)²/2 = 0.98 and σ⁻ gets (0.6)²/2 = 0.18. Dividing by their total 1.16 (what the app's normalization does):

> σ⁺: 0.98/1.16 = 0.845, &nbsp;&nbsp; σ⁻: 0.18/1.16 = 0.155

so the light is about **84% σ⁺ and 16% σ⁻**. Because σ⁺ drives 1s → \|2p, +1⟩ and σ⁻ drives 1s → \|2p, −1⟩ equally strongly, the excited population splits in about the same ratio, which the elliptical-polarization demo of this section reproduces.

**Check:** the two weights add to 0.98 + 0.18 = 1.16, the original squared length 1² + \|0.4*i*\|² = 1.16, as Step 1 requires. And for linear *x* light (`y = 0`) the same recipe gives coefficients 1 and 1, i.e. a 50 : 50 split, matching **x̂** = (**ε**<sub>+</sub> + **ε**<sub>−</sub>)/√2. ✓

</details>

</details>

</details>

```demo
{
  "label": "Observe σ⁺ circular field (counterclockwise)",
  "caption": "From above (Tilt = 90°), the ℰ(t) arrow sweeps counterclockwise, spinning the electron cloud into |2p, +1⟩.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 90,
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
  "label": "Observe σ⁻ circular field (clockwise)",
  "caption": "With y phase at 270°, ℰ(t) sweeps clockwise, exciting |2p, -1⟩ instead.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 90,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": "sm",
    "duration": 54,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

```demo
{
  "label": "Elliptical polarization (x = 1, y = 0.4 at 90°)",
  "caption": "The ℰ(t) tip traces an ellipse counterclockwise, producing ~84% |2p,+1⟩ / ~15% |2p,-1⟩ (the 84% : 16% helicity split) with only ~0.4% lost to the continuum.",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 90,
  "speed": 1.5,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "wave",
    "transition": "1|0|2|1",
    "pol": [[1, 0], [0.4, 90], [0, 0]],
    "duration": 54,
    "detuning": 0,
    "power": 1,
    "fire": true
  }
}
```

Whereas the first five demos run in **Coherent EM wave** mode, the final demo below previews **Single photon** mode (§3.4) to excite a clean 45°-tilted *p* orbital with **ε** = (−**x̂** + **ẑ**)/√2. Why does that produce 0.5\|2p,+1⟩ − 0.5\|2p,−1⟩ + (1/√2)\|2p,0⟩? Recall from [Chapter 1 (§1.2)](tut:01#condon-shortley) that under the Condon–Shortley sign convention, −\|2p<sub>*x*</sub>⟩ = (\|2p,+1⟩ − \|2p,−1⟩)/√2 corresponds to spatial lobe −*x*, so adding \|2p,0⟩ (+*z*) aligns the excited orbital along −**x̂** + **ẑ** (transition selection rules are derived in Chapter 4). Notice also that after the pulse, the UI readout shows a common 270° (`−i`) global phase from resonant excitation, which cannot be observed: **270°** on \|2p,+1⟩ and \|2p,0⟩, and **90°** on \|2p,−1⟩, which preserves the 180° relative sign flip.

```demo
{
  "label": "Tilted 3D polarization (−x + z)/√2",
  "caption": "Previewing Single photon mode: combining x (180°) and z (0°) excites 0.5|2p,+1⟩ − 0.5|2p,-1⟩ + (1/√2)|2p,0⟩ (with a common 270° global phase: 270° on m=+1,0 and 90° on m=-1).",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 25,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "interaction": {
    "mode": "photon",
    "transition": "1|0|2|1",
    "pol": [[1, 180], [0, 0], [1, 0]],
    "detuning": 0,
    "fire": true
  }
}
```

---

## 3.4 Envelopes, Spectral Bandwidth & Intensity

**The result (time–bandwidth rule, quoted).** A finite pulse of duration *T* cannot be purely monochromatic (single-frequency): the shorter the pulse, the wider its spread of frequencies, its **bandwidth** Δω. Roughly,

> Δω · *T* ~ 2π &nbsp;&nbsp; (equivalently Δν · *T* ~ 1), &nbsp;&nbsp; so a pulse of *N* optical cycles has Δω/ω<sub>L</sub> ~ 1/*N*

A 10-cycle pulse has a spectral width of about 10% of its center frequency. Multiplying by *ħ* (Δ*E* = *ħ*Δω) gives Δ*E* · *T* ~ 2π*ħ* = *h*, the energy–time relation, often quoted as Δ*E* · Δ*t* ≳ *ħ*. *(The exact constant—1, ½, 2π—depends on how "width" is defined, e.g. full width vs. standard deviation; Heisenberg's ħ/2 uses standard deviations. Read all of these as order-of-magnitude rules.)* Laser data sheets use a precise version: with both widths measured as the **full width at half maximum (FWHM)** of the intensity, a smooth Gaussian pulse has Δν · Δ*t* = 2 ln 2/π ≈ 0.441, and the app's sin² pulse of total length *T* has a spectral FWHM of about 1.44/*T* (so a 10-cycle sin² pulse is about 14% wide). A second quoted result: a wave whose amplitude **decays exponentially**, *e*<sup>−Γ*t*/2</sup> (so its intensity decays at the rate Γ), has a **Lorentzian** spectrum ∝ 1/[(ω − ω₀)² + (Γ/2)²], with full width Γ at half maximum. Both come from Fourier analysis ([T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8)).

<details>
<summary>Level 1 · Picture: short pulses need many frequencies</summary>

A pure frequency is a wave that never starts and never stops. To build a finite pulse that turns on and off, you combine waves of slightly different frequencies that line up in the middle and **cancel** each other at the edges. To drift out of step and cancel within a shorter time, those waves must differ more widely in frequency—so fewer optical cycles always mean a broader spread of frequencies.

A slowly decaying wave (like an excited atom emitting light) is almost a pure frequency, with a narrow spectrum whose width is set by its decay rate. Its spectral shape is the **Lorentzian**, which has broader "wings" than a bell curve.

```figure
{"kind": "fourier-pulse", "caption": "Drag the duration slider. Fewer cycles in time give a wider spectrum: the readout shows that width times duration stays roughly constant.", "cycles": 10, "envelope": "sin2"}
```

```figure
{"kind": "fourier-pulse", "caption": "An exponentially decaying wave, the time-reverse of the single-photon envelope, has a Lorentzian spectrum whose width equals the decay rate.", "cycles": 10, "envelope": "exp"}
```

<details>
<summary>Level 2 · Key idea: two-frequency bandwidth estimate and exponential decay</summary>

The simplest "pulse" is two equal waves with angular frequencies ω₁ and ω₂. Their sum is a fast **carrier** at the average frequency ω̄ = (ω₁ + ω₂)/2 inside a slow **envelope** set by the gap Δω = ω₁ − ω₂:

> cos(ω₁*t*) + cos(ω₂*t*) = 2 cos(Δω *t*/2) cos(ω̄ *t*)

The envelope's central bump runs between its first zeros at *t* = ±π/Δω, so it lasts *T* ≈ 2π/Δω. Filling the band Δω with many frequencies removes the repeated beats and leaves a single pulse with roughly the same width–duration product; an *N*-cycle pulse lasts *T* = 2π*N*/ω<sub>L</sub>, which gives

> Δω · *T* ≈ 2π, &nbsp;&nbsp; Δω/ω<sub>L</sub> ≈ 1/*N*

For a wave that starts at *t* = 0 and fades as *e*<sup>−Γ*t*/2</sup> (decay rate Γ, centre frequency ω₀), the amount of each frequency ω is found by integrating the wave against *e*<sup>*i*ω*t*</sup>; its squared size is the Lorentzian, with full width Γ at half maximum:

> \|∫₀<sup>∞</sup> *e*<sup>−Γ*t*/2</sup> *e*<sup>−*i*ω₀*t*</sup> *e*<sup>*i*ω*t*</sup> *dt*\|² = 1 / [(ω − ω₀)² + (Γ/2)²]

Full algebra: [The two-frequency estimate of Δω · T ~ 2π](tut:03#box-two-frequency) and [The Lorentzian from an exponential decay](tut:03#box-lorentzian).

<details>
<summary>Level 3 · Full derivation: the two-frequency estimate of Δω · T ~ 2π {#box-two-frequency}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (cos *x* = Re *e*<sup>*ix*</sup>, *e*<sup>*iA*</sup>*e*<sup>*iB*</sup> = *e*<sup>*i*(*A*+*B*)</sup>, and cos *x* = (*e*<sup>*ix*</sup> + *e*<sup>−*ix*</sup>)/2), and, for Step 4 only, the statement of [T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8) that a continuous band of frequencies of width Δω builds a single pulse of duration of order 2π/Δω (quoted, not derived here).

**Step 1 — the sum-to-product identity.** Write ω̄ = (ω₁ + ω₂)/2 and Δω = ω₁ − ω₂, so ω₁ = ω̄ + Δω/2 and ω₂ = ω̄ − Δω/2. Then

> *e*<sup>*i*ω₁*t*</sup> + *e*<sup>*i*ω₂*t*</sup> = *e*<sup>*i*ω̄*t*</sup> (*e*<sup>*i*Δω*t*/2</sup> + *e*<sup>−*i*Δω*t*/2</sup>) = 2 cos(Δω *t*/2) *e*<sup>*i*ω̄*t*</sup>

Taking the real part of both sides gives cos(ω₁*t*) + cos(ω₂*t*) = 2 cos(Δω *t*/2) cos(ω̄ *t*).

**Step 2 — carrier and envelope.** The fast factor cos(ω̄ *t*) is the carrier. The slow factor cos(Δω *t*/2) is an envelope: it is largest at *t* = 0 and first reaches zero at Δω *t*/2 = π/2, i.e. at *t* = π/Δω.

**Step 3 — the width–duration product.** So the "bump" around *t* = 0 runs from −π/Δω to +π/Δω and lasts *T* ≈ 2π/Δω. Rearranged: Δω · *T* ≈ 2π.

**Step 4 — many frequencies.** With only two frequencies the bump repeats forever (beats). Filling the band Δω with many frequencies removes the repeats and leaves a single pulse, but the width–duration product stays of order 2π.

**Step 5 — per cycle.** For *N* cycles, *T* = *N* × (2π/ω<sub>L</sub>), so Δω/ω<sub>L</sub> ≈ 2π/(ω<sub>L</sub>*T*) = 1/*N*.

**Check:** with ω₁ = 1.1, ω₂ = 0.9 and *t* = 1 (any units), cos 1.1 + cos 0.9 = 0.4536 + 0.6216 = 1.0752, and 2 cos 0.1 cos 1.0 = 2 × 0.9950 × 0.5403 = 1.0752. And *N* = 10 gives Δω/ω<sub>L</sub> ≈ 10%, the 10-cycle figure quoted at the start of §3.4. ✓

</details>

<details>
<summary>Level 3 · Full derivation: the Lorentzian from an exponential decay {#box-lorentzian}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (squared modulus \|*a* − *ib*\|² = *a*² + *b*² for real *a*, *b*, and \|*e*<sup>*i*θ</sup>\| = 1) and [T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8) (the spectral amplitude at frequency ω is ∫ *f*(*t*) *e*<sup>*i*ω*t*</sup> *dt*), plus ∫ *e*<sup>*st*</sup> *dt* = *e*<sup>*st*</sup>/*s* for a complex constant *s*.

**Step 1 — the decaying wave.** Take a wave that starts at *t* = 0 and decays: *f*(*t*) = *e*<sup>−Γ*t*/2</sup> *e*<sup>−*i*ω₀*t*</sup> for *t* ≥ 0.

**Step 2 — the spectral amplitude.** Multiply by *e*<sup>*i*ω*t*</sup> and integrate; the exponents add:

> *A*(ω) = ∫₀<sup>∞</sup> *f*(*t*) *e*<sup>*i*ω*t*</sup> *dt* = ∫₀<sup>∞</sup> *e*<sup>*st*</sup> *dt*, &nbsp;&nbsp; *s* = *i*(ω − ω₀) − Γ/2

**Step 3 — evaluate.** An exponential integrates to itself divided by its rate: *A* = [*e*<sup>*st*</sup>/*s*]₀<sup>∞</sup>. At *t* = ∞ the term vanishes because \|*e*<sup>*st*</sup>\| = *e*<sup>−Γ*t*/2</sup> → 0 for Γ > 0; at *t* = 0 it is 1/*s*. So *A* = 0 − 1/*s* = 1/[Γ/2 − *i*(ω − ω₀)].

**Step 4 — squared size.** Multiply by the complex conjugate: \|Γ/2 − *i*(ω − ω₀)\|² = (Γ/2)² + (ω − ω₀)², so

> \|*A*(ω)\|² = 1 / [(ω − ω₀)² + (Γ/2)²]

the Lorentzian.

**Check:** at resonance ω = ω₀ the peak height is 4/Γ²; at ω − ω₀ = ±Γ/2 it falls to 1/[2(Γ/2)²] = 2/Γ² (exact half-maximum), confirming the full width at half maximum is Γ. ✓

</details>

</details>

</details>

In both modes below, ℰ₀ denotes the **peak electric-field amplitude** (reached at *t* = *T* for **Single photon**, or at *t* = *T*/2 for **Coherent EM wave**).

| Mode | Field envelope ℰ(*t*) on (0, *T*) | Detuning unit `bw` (angular frequency) |
| :--- | :--- | :--- |
| **Single photon** | ℰ₀ *e*<sup>+Γ<sub>sim</sub>(*t*−*T*)/2</sup> (cuts off abruptly at *t* = *T*) | Γ<sub>sim</sub>/2: the half width at half maximum of the photon's Lorentzian spectrum |
| **Coherent EM wave** | ℰ₀ sin²(π*t*/*T*) (smooth turn-on and turn-off) | 2π/*T*: a rough scale, from Δω · *T* ~ 2π; the exact FWHM of the power spectrum is ≈ 1.44 `bw` ≈ 9.05/*T* (Δν ≈ 1.44/*T* in ordinary frequency, [T8](tut:08#T8)) |

- **Why the Single photon envelope rises exponentially and why Γ<sub>sim</sub> ≠ physical Γ:** When an atom emits spontaneously, the field amplitude of the emitted light decays exponentially as *e*<sup>−Γ*t*/2</sup>. Reversing that decay in time gives the rising *e*<sup>+Γ(*t*−*T*)/2</sup> shape with an abrupt cutoff at *t* = *T*, which is the ideal pulse shape for absorption in free space, provided the photon also converges on the atom from all directions like a time-reversed emitted wave (100% for a two-level line like Lyman-α; capped by the **branching ratio**, the fraction of the upper level's decays that return to the starting level, when it has several decay channels; Chapter 6). Because real atomic lifetimes span millions of optical cycles (e.g., for Lyman-α the UI **Wavepacket** row prints the physical spontaneous-emission rate from Weisskopf–Wigner theory, Γ<sub>tot</sub> = 6.27 × 10⁸ s⁻¹, linewidth 99.8 MHz, τ = 1/Γ = 1.60 ns, *N* ≈ 3.94 × 10⁶ cycles), animating every real cycle would take hours. Instead, the simulator computes and prints the exact physical Γ, τ, and *N*, while rendering the wavepacket **time-compressed** with Γ<sub>sim</sub> = 5/*T* over a wavepacket of *T* = 24 cycles (~8.2 × 10⁵× broader than physical Γ for Lyman-α, and up to ~10⁸× across higher-shell transitions). Both the plotted envelope and the detuning scale `bw` = Γ<sub>sim</sub>/2 use **Γ<sub>sim</sub>**, *not* the physical Γ displayed in **Wavepacket**.
- **Detuning & mode controls:** The **detuning** is how far the light's **carrier frequency** ω<sub>L</sub> (the fast oscillation inside the envelope) sits from the atom's resonance. The dimensionless **Detuning** slider multiplier `det` (from `−2.5` to `+2.5`) shifts the carrier frequency ω<sub>L</sub> = ω₀ + (`det`) · `bw` in multiples of `bw` around the Bohr resonance ω₀ = \|*E*₂ − *E*₁\|/*ħ* **(SI units)**—or \|*E*₂ − *E*₁\| in **Hartree atomic units** (*ħ* = 1, Chapter 7)—while the UI readout beside the slider shows the resulting energy shift *ħ*(ω<sub>L</sub> − ω₀) in eV or meV. Notice that the **Duration** and **Power** (`0.01–16`, with a **`1π`** shortcut that sets `Power` for Θ = π, never above 1; if the chosen Duration is too short for an ionization-safe π-pulse, it also lengthens the Duration) sliders appear only when **Coherent EM wave** is selected; in **Single photon** mode, one photon carries exactly one quantum, so there is nothing to set: the animation shows the branch where the photon is absorbed, the note reports the real odds, and the two sliders are replaced by **Wavepacket** and **Branch match** (and you can click **Match** beside the polarization chips to auto-set the polarization matching the selected transition).

### Pulse Area, Intensity & the Power Slider
**The result.** In Chapter 5 we derive the **Rabi flip angle (pulse area)** Θ, which measures how far a coherent pulse rotates the electron between initial and target orbitals (Θ = π transfers 100% population in an ideal two-level atom; Θ = 2π drives a full round-trip back to the initial state with a −1 phase flip). For a sin²(π*t*/*T*) pulse,

> Θ = ½ Ω<sub>R</sub> *T* ∝ ℰ₀ *T*, &nbsp;&nbsp; *I* = ½ *c* ε₀ ℰ<sub>0,SI</sub>² = ℰ<sub>0,a.u.</sub>² × 3.50945 × 10¹⁶ W/cm²

where Ω<sub>R</sub> ∝ ℰ₀ is the peak **Rabi frequency** (the rate, in radians per unit time, at which resonant light at the pulse's peak swings the electron between the two orbitals) and *I* is the cycle-averaged irradiance (intensity). The same formula holds for linear, circular, and elliptical light, because \|**ε**\|² = 1 shares the envelope among the components. The intensity is displayed next to the **Power** slider (`Power` scales *I* linearly). The field in atomic units is ℰ<sub>0,a.u.</sub> = ℰ<sub>0,SI</sub> / (5.14221 × 10¹¹ V/m), since 1 a.u. of field = *E*<sub>h</sub>/(*ea*₀) ≈ 5.14221 × 10¹¹ V/m (Chapter 7), the proton's own field at one Bohr radius. For scale, noon sunlight (about 0.1 W/cm²) corresponds to a field of roughly 1 kV/m, about 5 × 10⁸ times weaker: ordinary light only gently rocks an atom, and fields near 1 a.u. need intense laser pulses near 10¹⁶ W/cm².

A field is **ionization-safe** if it keeps the estimated loss of the electron to the continuum (ionization) below about 1%. A shorter π-pulse (Θ = π) needs a stronger field, so each line has a **reference Duration** *T*<sub>ref</sub>: the shortest π-pulse whose peak field is still ionization-safe (54 cycles for `1s → 2p`).

Because the Schrödinger dipole interaction +*e* **r** · **ℰ**(*t*) couples directly to electric-field **amplitude** ℰ₀ ∝ √*I* ∝ √`Power` rather than intensity *I*:
- Doubling the **coherent oscillation rate** (Rabi frequency Ω<sub>R</sub> ∝ ℰ₀) takes **4× the Power**. Changing **Duration** *T* leaves ℰ₀ and Ω<sub>R</sub> unchanged only up to *T*<sub>ref</sub>; beyond *T*<sub>ref</sub> the app clamps ℰ₀ to the ionization-safe field, which falls as the pulse gets longer (Chapter 5).
- Doubling the **flip angle / pulse area** (Θ ∝ ℰ₀ *T*) takes either **4× the Power** at fixed Duration *or*, at fixed Power, **2× the Duration** for pulses up to *T*<sub>ref</sub> but about **4× the Duration** beyond *T*<sub>ref</sub> (there Θ grows only about as √Duration, Chapter 5).

<details>
<summary>Level 1 · Picture: pulse area is the area under the Rabi-rate curve</summary>

While the pulse is on, the population turns at a rate proportional to the field envelope at each moment. The total angle turned, the **pulse area**, is simply the **area under that curve**. A smooth sin² bump is symmetric about its half-height: the crest sticking up above half-height exactly fills the dips below it, so its average height is half the peak and its area is half the peak rate times the pulse duration.

Intensity is energy delivered per second per unit area. Because the energy stored in an electric field grows as the field strength **squared** (just as the energy of a stretched spring grows as the stretch squared), doubling the field requires four times the intensity—4× the Power.

<details>
<summary>Level 2 · Key idea: pulse area Θ = ½ Ω<sub>R</sub>T and intensity I = ½cε₀ℰ₀²</summary>

Because sin²(π*t*/*T*) = ½[1 − cos(2π*t*/*T*)] runs through one full cosine cycle whose positive and negative halves cancel, its average over (0, *T*) is exactly ½:

> Θ = ∫₀<sup>*T*</sup> Ω<sub>R</sub> sin²(π*t*/*T*) *dt* = ½ Ω<sub>R</sub> *T*

The energy stored per unit volume in an electric field ℰ is ½ε₀ℰ². In a vacuum EM wave (*B* = ℰ/*c*) the magnetic field stores an equal amount, so *u* = ε₀ℰ² in total. Cycle-averaging cos² gives ⟨*u*⟩ = ½ε₀ℰ₀² (for any polarization, since \|**ε**\|² = 1), and multiplying by light speed *c* gives the energy crossing unit area per second, the irradiance:

> *I* = *c* ⟨*u*⟩ = ½ *c* ε₀ ℰ₀² &nbsp;&nbsp; (SI)

Full algebra: [Evaluating ∫ sin² = T/2 and I = ½cε₀ℰ₀²](tut:03#box-area-intensity).

<details>
<summary>Level 3 · Full derivation: evaluating ∫ sin² = T/2 and I = ½cε₀ℰ₀² {#box-area-intensity}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*θ</sup> = cos θ + *i* sin θ and *e*<sup>*iA*</sup>*e*<sup>*iB*</sup> = *e*<sup>*i*(*A*+*B*)</sup>), sin²*x* + cos²*x* = 1, the integral ∫ cos(*at*) *dt* = sin(*at*)/*a*, the real field components ℰ<sub>*j*</sub> = ℰ₀ \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) with \|ε<sub>*x*</sub>\|² + \|ε<sub>*y*</sub>\|² + \|ε<sub>*z*</sub>\|² = 1 from §3.2, and two facts from electromagnetism: the field energy per unit volume *u* = ½ε₀ℰ² + *B*²/(2μ₀) and *c*² = 1/(ε₀μ₀), with μ₀ the magnetic constant.

**Step 1 — the double-angle identities.** Square Euler's formula: *e*<sup>*i*2*x*</sup> = (cos *x* + *i* sin *x*)² = cos²*x* − sin²*x* + 2*i* sin *x* cos *x*. The real part gives cos 2*x* = cos²*x* − sin²*x* = (1 − sin²*x*) − sin²*x* = 1 − 2 sin²*x*, so sin²*x* = (1 − cos 2*x*)/2 and likewise cos²*x* = (1 + cos 2*x*)/2. Averaged over a full period cos 2*x* gives zero, so both sin² and cos² average to ½.

**Step 2 — the pulse area.** Θ = ∫₀<sup>*T*</sup> Ω<sub>R</sub> sin²(π*t*/*T*) *dt*. Substitute sin²*x* = (1 − cos 2*x*)/2 with *x* = π*t*/*T*:

> ∫₀<sup>*T*</sup> sin²(π*t*/*T*) *dt* = ½ ∫₀<sup>*T*</sup> 1 *dt* − ½ ∫₀<sup>*T*</sup> cos(2π*t*/*T*) *dt* = *T*/2 − ½ [ (*T*/2π) sin(2π*t*/*T*) ]₀<sup>*T*</sup> = *T*/2 − 0

because sin 2π = sin 0 = 0 (the cosine runs through one full period, so its positive and negative parts cancel). Hence Θ = Ω<sub>R</sub>*T*/2.

**Step 3 — field energy (SI units).** The energy stored per unit volume in the fields is *u* = ½ε₀ℰ² + *B*²/(2μ₀).

**Step 4 — the magnetic half equals the electric half.** In a light wave *B* = ℰ/*c*, and *c*² = 1/(ε₀μ₀), so *B*²/(2μ₀) = ℰ²/(2μ₀*c*²) = ½ε₀ℰ². Hence *u* = ε₀ℰ².

**Step 5 — the cycle average, for any polarization.** The squared field is ℰ² = ℰ<sub>*x*</sub>² + ℰ<sub>*y*</sub>² + ℰ<sub>*z*</sub>² = ℰ₀² Σ<sub>*j*</sub> \|ε<sub>*j*</sub>\|² cos²(ω<sub>L</sub>*t* − χ<sub>*j*</sub>). Over one cycle each cos² averages to ½ (Step 1), whatever its phase χ<sub>*j*</sub>, and the weights \|ε<sub>*j*</sub>\|² add to 1, so the cycle-averaged energy density is ⟨*u*⟩ = ½ε₀ℰ₀².

**Step 6 — energy flow.** This energy moves at speed *c*, so the energy crossing a unit area each second (the power per unit area) is *I* = *c*⟨*u*⟩ = ½*c*ε₀ℰ₀².

**Step 7 — the numerical factor.** For ℰ₀ = 1 a.u. = 5.14221 × 10¹¹ V/m: *I* = ½ × (2.998 × 10⁸ m/s) × (8.854 × 10⁻¹² F/m) × (5.14221 × 10¹¹ V/m)² ≈ 3.509 × 10²⁰ W/m² = 3.509 × 10¹⁶ W/cm² (1 m² = 10⁴ cm²).

**Check:** the factor matches the 3.50945 × 10¹⁶ W/cm² quoted with the Power slider, and doubling ℰ₀ quadruples *I*, matching `Power` ∝ ℰ₀². For the pulse area, a sin² pulse of peak rate Ω<sub>R</sub> turns exactly half as far as a flat pulse of the same peak and length (Ω<sub>R</sub>*T*), as the half-height picture says. ✓

</details>

</details>

</details>

---

### Quick Self-Check
1. **[Core]** Using *ka*₀ = 2π*a*₀/λ, explain why infrared vibrational radiation (λ ≈ 3000 nm) satisfies the electric-dipole approximation even better than UV Lyman-α (~121.5 nm), while hard X-rays (λ ~ 0.1 nm) break it.
2. **[Core]** With `x = 1 at 0°` and `y = 1 at 270°`, plug χ<sub>*y*</sub> = 270° into cos(ω<sub>L</sub>*t* − χ<sub>*y*</sub>) to verify which direction **ℰ**(*t*) points at ω<sub>L</sub>*t* = 90° and 180°. *(Recall that the envelope ℰ(*t*) > 0 throughout the pulse, so the signs of the cosines directly give the direction of the field.)*
3. **[Core]** If a 54-cycle coherent `1s → 2p` pulse gives Θ = π at `Power = 1`, what **Power** gives Θ = 2π in the same 54 cycles?

### Pen-and-Paper Practice
- **P1 [Core].** A UV-Vis spectrometer reports an absorption at 254 nm. What is the photon energy in eV, and the wavenumber in cm⁻¹?
- **P2 [Core].** A laser pulse lasts 10 fs at a wavelength of 800 nm. About how many optical cycles is that, and roughly what fraction of its center frequency is its spectral width?

<details>
<summary>Answers</summary>

- **1.** *ka*₀ = 2π*a*₀/λ: for λ = 3000 nm, *ka*₀ ≈ 1.1 × 10⁻⁴, about 25 times smaller than for Lyman-α (2.7 × 10⁻³), so the field is even more uniform across the atom. For hard X-rays (λ ≈ 0.1 nm), *ka*₀ ≈ 3: the field changes sign *within* the atom, so it cannot be treated as uniform.
- **2.** At ω<sub>L</sub>*t* = 90°: ℰ<sub>*x*</sub> ∝ cos 90° = 0 and ℰ<sub>*y*</sub> ∝ cos(90° − 270°) = cos(−180°) = −1, so **ℰ** points along **−y**. At 180°: ℰ<sub>*x*</sub> ∝ −1 and ℰ<sub>*y*</sub> ∝ cos(−90°) = 0, so **ℰ** points along **−x**. Going +*x* → −*y* → −*x* is **clockwise** viewed from +*z*: σ⁻.
- **3.** **Power = 4.** Θ ∝ ℰ₀ *T* and ℰ₀ ∝ √Power, so doubling Θ at fixed duration needs twice the field, i.e. four times the power. Power above 1 exceeds the ionization-safe field, so the readout warns about continuum loss; alternatively keep Power = 1 and stretch the Duration (to about 4 × 54 ≈ 216 cycles, because beyond *T*<sub>ref</sub> Θ grows only as √Duration; Chapter 5).
- **P1.** *E* = 1239.84/254 ≈ **4.88 eV**; ν̃ = 10⁷/254 ≈ **39,400 cm⁻¹**.
- **P2.** One cycle at 800 nm lasts λ/*c* = 800 × 10⁻⁹ / 2.998 × 10⁸ ≈ 2.67 fs, so 10 fs is about **3.7 cycles**. Using Δν · *T* ~ 1 (a pulse of *N* cycles has relative width ~1/*N*), the spectral width is about 1/3.7 ≈ **25–30%** of the center frequency: a very broadband pulse. (Laser makers quote 10 fs as an intensity FWHM; for a Gaussian pulse the precise rule Δν · Δ*t* ≈ 0.441 gives Δν ≈ 44 THz, about 12% of the 375 THz carrier, or roughly 94 nm. Same order of magnitude, as promised; the rough rule overestimates because the FWHM is shorter than the pulse's full length.)

</details>
