# 3. Light, Polarization & Time-Dependent Fields

Laser pulses and single photons drive the electronic transitions that spectroscopy measures. To understand them, we first need a clear picture of the light wave itself. This chapter explains why an atom feels light as a uniform field that oscillates in time. It also shows how three complex numbers, the **polarization vector**, say whether the electric field **ℰ**(*t*) swings along a line, turns in a circle, or traces an ellipse. A **complex number** can be pictured as an arrow with a size and a direction; its shadow on the horizontal axis gives the real field.

*(How to read the levels: the main text is Level 1; read all of it. A **Level 1 · Optional** box, closed until you open it, adds a picture, worked numbers or a caveat without algebra. A **Level 2 · Key idea** box, right after the sentence it explains, gives the argument in a few key equations. A **Level 3 · Full derivation** box inside it works through every algebraic step, starting from the tools you need and linking to the [Math Toolkit](tut:08).)* <!-- lint-ignore: level-ref -->

> **In a Nutshell:**
> - Light is an oscillating **electric field** (plus a companion magnetic field whose push on the electron is about 137 times weaker) traveling at *c*. Its photon energy is *E* = *hν* = *hc*/λ.
> - An atom is thousands of times smaller than a UV or visible wavelength, so across the atom the light's field is just a **uniform field that oscillates in time**. This is the **electric dipole approximation**.
> - **Polarization** is the direction in which the field oscillates: along a line (linear), or rotating in a circle (circular σ⁺/σ⁻). Circular light carries angular momentum and picks out which *m* the atom ends up in (Chapter 4).
> - Brighter light means a larger field. The **population** of the target orbital is the probability of finding the electron there. It moves at a rate set by the field **amplitude**, which grows only as the **square root** of intensity (Chapter 5).

> **First read:** §3.0 if electric fields are new to you, then the main text of §3.1 (why the field is uniform across the atom) and "Linear Polarization" in §3.2. Then read §3.3 (circular light, and why linear light is a sum of σ⁺ and σ⁻) and, in §3.4, the opening time–bandwidth rule and "Intensity & the Power Slider". §3.2's complex-polarization algebra and the bandwidth derivations in §3.4 can wait.

---

## 3.0 Electricity & Light Primer (What You Need from Physics) {#light-primer}

*(Notation: in this chapter the script letter **ℰ** always means an **electric field**, and *E* always means an **energy**, such as a photon energy *hν* or a level *E*<sub>*n*</sub>. The app's readouts print the peak field ℰ₀ as "E0".)*

- **Coulomb's law and the electric field:** two charges push or pull each other with a force that weakens as the square of their distance. The electron–proton attraction is hydrogen's potential from Chapter 1. Every charge surrounds itself with an **electric field ℰ** (units: V/m). At each point it is an arrow giving the force per unit charge that another charge placed there would feel. For scale, the proton's field one Bohr radius away is 5.14 × 10¹¹ V/m.
- **A uniform field tilts the energy landscape:** in a **uniform** field (equal, parallel arrows everywhere) pointing along +*z*, the electron's energy rises toward +*z*. So the field pulls the electron cloud toward −*z*.
- **Electric dipole moment:** separated + and − charge form a **dipole moment d** (in debye). In a field ℰ its energy is *U* = −*d*ℰ cos θ, where θ is the angle between the dipole and the field. It is lowest, *U* = −*d*ℰ, when the dipole lines up with the field, as polar molecules do.
- **Light is a traveling electromagnetic wave:** oscillating electric and magnetic fields moving at the speed of light, *c* ≈ 2.998 × 10⁸ m/s ([Maxwell 1865](https://doi.org/10.1098/rstl.1865.0008)). At a fixed point the field swings back and forth ν times per second; this is the **frequency**, in Hz. At a fixed instant, neighboring crests are a **wavelength** λ apart. The wave moves one wavelength per cycle, so frequency times wavelength is *c*. Each photon carries energy *E* = *hν* = *hc*/λ, where *h* is Planck's constant, 6.626 × 10⁻³⁴ J·s. A handy form is *E* in eV ≈ 1239.84 / (λ in nm) ([Planck 1901](https://doi.org/10.1002/andp.19013090310); [Einstein 1905](https://doi.org/10.1002/andp.19053220607)).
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

<details>
<summary>Level 2 · Key idea: Coulomb's law, the tilted potential and the dipole energy {#box-primer-formulas}</summary>

- **Coulomb's law and the electric field:** two charges *q*₁ and *q*₂ a distance *r* apart push or pull on each other with a force of size \|*q*₁*q*₂\|/(4πε₀*r*²). Their potential energy is *U* = *q*₁*q*₂/(4πε₀*r*), where ε₀ = 8.854 × 10⁻¹² F/m is the vacuum permittivity. For the electron and proton (*q* = −*e* and +*e*), *U* = −*e*²/(4πε₀*r*): this is hydrogen's potential from Chapter 1. Every charge surrounds itself with an **electric field ℰ**. It is an arrow at each point giving the force per unit charge that another charge placed there would feel, so a charge *q* feels **F** = *q***ℰ** (units of ℰ: V/m). For scale, the proton's field one Bohr radius away is 5.14 × 10¹¹ V/m.
- **Uniform field = tilted potential:** in a uniform field ℰ along *z* the voltage (electric potential) falls steadily, *V* = −ℰ*z*, so a charge *q* has potential energy *U* = *qV* = −*q*ℰ*z*. For the electron (*q* = −*e*) that is *U* = +*e*ℰ*z*: the field tilts the energy landscape uphill toward +*z* and pulls the electron cloud toward −*z*.
- **Electric dipole moment:** a charge distribution with separated + and − charge has dipole moment **d** = Σ *q*<sub>*i*</sub>**r**<sub>*i*</sub> (units C·m, or debye: 1 D = 3.336 × 10⁻³⁰ C·m). Physicists' **d** points from the negative toward the positive charge, opposite to the crossed arrow many general-chemistry books draw. In a field its energy is *U* = −**d** · **ℰ**, lowest when the dipole lines up with the field (as polar molecules do). The electron at position **r** relative to the proton has **d** = −*e***r**.

</details>

Pictures: [Field arrows, tilted landscapes and dipoles](tut:03#box-primer-picture).

<details>
<summary>Level 1 · Optional: field arrows, tilted landscapes and dipoles {#box-primer-picture}</summary>

Picture the electric field as a weather map of wind arrows: at every point an arrow shows which way, and how hard, a small positive charge placed there would be pushed. Around the proton the arrows point straight outward and grow longer as you come closer.

For the electron, a uniform field along +*z* acts like a tilted table whose downhill side is −*z*. A light wave rocks this tilt back and forth, of order 10¹⁵ times per second for visible and ultraviolet light.

A dipole in a field behaves like a compass needle: it turns until it lines up with the arrows, because that is its lowest-energy position. Physicists' **d** points from the negative toward the positive charge, opposite to the crossed arrow many general-chemistry books draw.

</details>

---

## 3.1 Electromagnetic Waves & the Electric Dipole Approximation {#dipole-approximation}

### Classical EM Wave Essentials
Besides the frequency ν and wavelength λ of §3.0, infrared and UV spectroscopists count how many crests fit into one centimeter. This is the **wavenumber** ν̃ in cm⁻¹, which is 10⁷ divided by the wavelength in nm. Physicists like to count in radians instead of whole cycles. So they also use an *angular* frequency ω<sub>L</sub>, which is 2π times the frequency ν. Likewise the *angular* wavenumber *k* is 2π times the number of crests per unit length, that is, 2π divided by λ. The L stands for light or laser; it is not Chapter 2's Larmor frequency.

<details>
<summary>Level 2 · Key idea: wave quantities and complex bookkeeping {#box-wave-bookkeeping}</summary>

The quantities used from here on are:

- **Frequency** ν (in Hz) and **angular frequency** ω<sub>L</sub> = 2πν (radians per second): how fast the field swings at a fixed point.
- **Wavelength** λ: the distance between neighboring crests.
- **Spectroscopic wavenumber** ν̃ = 1/λ, in cm⁻¹ for IR and UV spectroscopy: convert λ to cm first using 1 cm = 10⁷ nm, so ν̃ = 10⁷/λ<sub>nm</sub>.
- **Angular wavenumber** *k* = 2π/λ (radians per unit length): the phase the wave advances per unit distance, distinct from the cycles-per-cm ν̃.

The two vector symbols that describe the beam:
- **Wavevector** **k** = *k* **k̂**: Points along the wave's unit propagation direction **k̂**, with magnitude *k*, the angular wavenumber 2π/λ.
- **Complex polarization vector** **ε**: three complex numbers, one each for *x*, *y*, *z*, giving the direction and relative timing of the field along each axis; it has unit length, \|**ε**\|² = 1 (explained in §3.2).

These obey *c* = λν and the photon energy *E*<sub>photon</sub> = *h*ν = *hc*/λ ≈ 1239.84 eV·nm / λ<sub>nm</sub> (§3.0).

*(Units: the equations below are in SI units where marked, and otherwise in **Hartree atomic units**, a system in which *ħ*, *m*<sub>e</sub>, *e* and 4πε₀ are all set to 1, so that 1 Ha ≈ 27.2 eV is the unit of energy; see [Chapter 7](tut:07) and [Where the bohr and the hartree come from](tut:07#box-ch7-units). The app also treats the nucleus as infinitely heavy, the **clamped-nucleus** approximation, so its energy levels differ from real hydrogen by about one part in two thousand.)*

In these symbols the first of the three rules below reads **k** · **ε** = 0: both **ℰ** and its companion magnetic field **B**₁ oscillate perpendicular to the wave's propagation direction **k̂** and perpendicular to each other.

> **Notation & Bookkeeping Alerts:**
> - **ω<sub>L</sub> means light/laser frequency here:** Subscript **L** stands for *light/laser* (ω<sub>L</sub> = 2πν), kept distinct from Chapter 2's Larmor precession frequency **ω<sub>Larmor</sub>** = *B*<sub>*z*</sub>/2 (atomic units).
> - **Real fields vs. complex wavefunctions:** For the quantum wavefunction Ψ(**r**, *t*), the complex phase is real physics: it drives probability flow (Chapter 1). The light's electric field **ℰ** and its companion magnetic field **B**₁ are different. They are ordinary **real** vectors. (The subscript 1 keeps the light's oscillating magnetic field apart from the steady field **B** of Chapter 2, as in NMR.) We write them with complex exponentials *e*<sup>*i*(**k**·**r** − ω<sub>L</sub>*t*)</sup> only as bookkeeping, because one complex number holds both an amplitude and a phase delay; we take the real part `Re[...]` at the end. If complex exponentials are new to you: *e*<sup>*i*θ</sup> is a unit arrow turned by angle θ, and its horizontal shadow, written Re[...], is cos θ (see [T1 · Complex numbers & Euler's formula](tut:08#T1); the turning-arrow picture is in §3.2).

</details>

Light often comes in pulses. Inside a pulse the field swings back and forth very fast, but the size of the swings rises and falls slowly. That slow outline is the pulse's **envelope** ℰ(*t*) (plain ℰ, not bold). It switches the pulse on and off over a duration *T* and peaks at the amplitude ℰ₀. The fast swing inside it is the **carrier**, at frequency ω<sub>L</sub>. A picture is in [The language of light waves](tut:03#box-wave-language).

<details>
<summary>Level 1 · Optional: the language of light waves {#box-wave-language}</summary>

Think of a long row of buoys bobbing on a swell. How often each buoy bobs is the frequency, how far apart neighboring crests are is the wavelength, and how many crests fit into a centimeter is the wavenumber. A pulse is a short stretch of swell on a calm sea: the waves grow, peak and die away, and the outline of their heights is the envelope.

</details>

Three rules from classical electrodynamics govern how light acts on an atom:

**1. Transverse fields:** both the electric field and its companion magnetic field oscillate perpendicular to the direction the wave travels, and perpendicular to each other.

**2. Wave representation:** for a wave travelling along *x*, the field at position *x* and time *t* swings as a cosine, cos(*kx* − ω<sub>L</sub>*t*), and the crests travel at the speed of light ([Why cos(kx − ωt) is a wave moving at speed ω/k](tut:03#box-crest-picture)).

<details>
<summary>Level 2 · Key idea: following a crest</summary>

A **plane-wave** pulse (a wave whose crests are flat sheets moving in one direction, here along **k**) takes the form:

> **ℰ**(**r**, *t*) = ℰ(*t*) Re[ **ε** *e*<sup>*i*(**k**·**r** − ω<sub>L</sub>*t*)</sup> ]

For a wave travelling along *x* (so **k** · **r** = *kx*), each field component is a cosine of (*kx* − ω<sub>L</sub>*t*), shifted by a fixed phase, and such a wave moves at speed ω<sub>L</sub>/*k* = λν = *c*. (Strictly, the envelope travels with the wave and depends on *t* − **k̂** · **r**/*c*; light crosses an atom in about a thousandth of an optical cycle, so at the atom we simply write ℰ(*t*).)

A crest of ℰ ∝ cos(*kx* − ω<sub>L</sub>*t*) is a point where the angle inside the cosine (the **phase**) stays fixed. Holding it constant and solving for the crest's position *x* gives straight-line motion:

> *kx* − ω<sub>L</sub>*t* = constant &nbsp; ⇒ &nbsp; *x* = (ω<sub>L</sub>/*k*) *t* + constant/*k*

so the crest moves at the **phase velocity** ω<sub>L</sub>/*k*. With ω<sub>L</sub> = 2πν (angular frequency) and *k* = 2π/λ (angular wavenumber) the 2π's cancel, and for light in vacuum this speed is *c*:

> ω<sub>L</sub>/*k* = λν = *c*

A plus sign, cos(*kx* + ω<sub>L</sub>*t*), gives a wave moving toward −*x* instead. Full algebra: [Following a crest step by step](tut:03#box-crest).

<details>
<summary>Level 3 · Full derivation: following a crest step by step {#box-crest}</summary>

**You need:** the definitions ω<sub>L</sub> = 2πν and *k* = 2π/λ from [wave quantities and complex bookkeeping](tut:03#box-wave-bookkeeping), and solving a linear equation for one unknown.

**Step 1 — the wave.** Take the wave travelling along *x*: ℰ ∝ cos(*kx* − ω<sub>L</sub>*t*).

**Step 2 — a crest keeps its phase.** A crest is where the cosine equals +1, so the angle inside it stays fixed as the crest moves: *kx* − ω<sub>L</sub>*t* = constant.

**Step 3 — solve for *x*.** Add ω<sub>L</sub>*t* to both sides and divide by *k*: *x* = (ω<sub>L</sub>/*k*) *t* + constant/*k*. This is motion at constant speed ω<sub>L</sub>/*k*.

**Step 4 — insert the definitions.** ω<sub>L</sub>/*k* = (2πν)/(2π/λ) = λν.

**Step 5 — identify the speed.** For light in vacuum this speed is *c*, so *c* = ω<sub>L</sub>/*k* = λν.

**Step 6 — the opposite direction.** With cos(*kx* + ω<sub>L</sub>*t*), Step 2 reads *kx* + ω<sub>L</sub>*t* = constant, and Step 3 gives *x* = −(ω<sub>L</sub>/*k*) *t* + constant/*k*: a wave moving toward −*x*.

**Check:** in one period 1/ν the crest moves (ω<sub>L</sub>/*k*)(1/ν) = λν/ν = λ, exactly one wavelength, as a travelling wave must. For Lyman-α (λ = 121.5 nm), ν = *c*/λ ≈ 2.47 × 10¹⁵ Hz, a period of about 0.41 fs. ✓

</details>

</details>

<details>
<summary>Level 1 · Optional: why cos(kx − ωt) is a wave moving at speed ω/k {#box-crest-picture}</summary>

Sit on one crest of the wave and ride along with it. A crest is a place where the cosine has a fixed value, so the angle inside the cosine stays the same for you. As time grows, −ω<sub>L</sub>*t* gets more negative, so *kx* must grow to compensate: you move toward +*x*. The faster the phase turns (big ω<sub>L</sub>) and the longer the waves (small *k*), the faster you travel.

</details>

**3. Companion magnetic field:** we call it **B**₁; the subscript 1 keeps it apart from the steady field **B** of Chapter 2. Its strength is ℰ/*c*, so its force on a charge moving at speed *v* is at most (*v*/*c*) times the electric force. The electron moves at only about 1/137 of the speed of light, *v*/*c* ≈ 1/137. So the magnetic push is about 137 times weaker than the electric push ([How fast does the electron move?](tut:03#box-electron-speed)).

<details>
<summary>Level 2 · Key idea: the magnetic push is v/c times the electric push {#box-magnetic-push}</summary>

The light's companion magnetic field is **B**₁ = (**k̂** × **ℰ**) / *c*. In vacuum, *B*₁ = ℰ/*c*. Take a bound electron of charge −*e* moving at speed *v*. The magnetic Lorentz force on it (Chapter 2) is at most *evB*₁ = (*v*/*c*)(*e*ℰ), so the magnetic force is at most *v*/*c* times the electric force. For hydrogen's electron, *v*/*c* ≈ α ≈ 1/137. Here α = *e*²/(4πε₀*ħc*) ≈ 1/137.036 is the dimensionless **fine-structure constant**, introduced by [Sommerfeld 1916](https://doi.org/10.1002/andp.19163561702). The Bohr-model speed is *v*₁ = α*c*, about 0.7% of light speed, and the quantum 1s electron's typical speed has the same value. So the magnetic push of the light is about 137 times weaker than its electric push, whatever the light's frequency.

</details>

<details>
<summary>Level 2 · Key idea: the Bohr speed v₁ = αc</summary>

In the Bohr model the lowest orbit (radius *r*, speed *v*, electron mass *m*<sub>e</sub>) obeys two conditions ([Bohr 1913](https://doi.org/10.1080/14786441308634955)). The Coulomb pull supplies the centripetal force, and the angular momentum is one quantum *ħ*:

> *e*²/(4πε₀*r*²) = *m*<sub>e</sub>*v*²/*r*, &nbsp;&nbsp; *m*<sub>e</sub>*vr* = *ħ* &nbsp;&nbsp; (SI)

Multiplying the force balance by *r*² gives *m*<sub>e</sub>*v*²*r* = *e*²/(4πε₀); dividing that by *m*<sub>e</sub>*vr* = *ħ* cancels both *m*<sub>e</sub> and *r*, and comparing with the fine-structure constant α = *e*²/(4πε₀*ħc*) gives

> *v*₁ = *e*²/(4πε₀*ħ*) = α*c* ≈ 2.19 × 10⁶ m/s &nbsp;&nbsp; (SI)

In atomic units *v*₁ = 1 and *c* = 1/α ≈ 137, and the quantum 1s state has the same root-mean-square speed. Full algebra: [The Bohr speed step by step](tut:03#box-bohr-speed).

<details>
<summary>Level 3 · Full derivation: the Bohr speed step by step {#box-bohr-speed}</summary>

**You need:** Newton's second law for circular motion (centripetal force *m*<sub>e</sub>*v*²/*r*), Coulomb's law from §3.0, angular momentum *L* = *m*<sub>e</sub>*vr* for a circular orbit ([T9 · Cross product & angular momentum](tut:08#T9)), and, for the quantum check in Step 5, the 1s energy *E*₁ = −½ Ha with the **virial theorem** for a Coulomb potential, which says the mean kinetic energy of a bound eigenstate is minus its total energy, ⟨*K*⟩ = −*E* ([the virial theorem by stretching the orbital](tut:08#box-t6-virial)).

Use the Bohr model for the lowest orbit (radius *r*, speed *v*), SI units.

**Step 1 — force balance.** Coulomb force = mass × centripetal acceleration: *e*²/(4πε₀*r*²) = *m*<sub>e</sub>*v*²/*r*. Multiplying both sides by *r*² gives *m*<sub>e</sub>*v*²*r* = *e*²/(4πε₀).

**Step 2 — quantized angular momentum.** Angular momentum is one quantum: *m*<sub>e</sub>*vr* = *ħ*.

**Step 3 — divide.** Dividing Step 1 by Step 2 gives (*m*<sub>e</sub>*v*²*r*)/(*m*<sub>e</sub>*vr*) = *v* on the left, so *v*₁ = *e*²/(4πε₀*ħ*).

**Step 4 — compare with α.** Since α = *e*²/(4πε₀*ħc*), *v*₁ = α*c* ≈ *c*/137 ≈ 2.19 × 10⁶ m/s.

**Step 5 — atomic units and the quantum 1s state.** In atomic units *v*₁ = 1 and *c* = 1/α ≈ 137. The quantum 1s state agrees: by the virial theorem its mean kinetic energy is ⟨*K*⟩ = −*E*₁ = ½ Ha, so ½⟨*v*²⟩ = ½ (with *m*<sub>e</sub> = 1) and the root-mean-square speed is 1 a.u. = α*c*.

**Check:** with *e* = 1.602 × 10⁻¹⁹ C, ε₀ = 8.854 × 10⁻¹² F/m and *ħ* = 1.0546 × 10⁻³⁴ J·s, *e*²/(4πε₀*ħ*) = 2.188 × 10⁶ m/s, and α*c* = (2.998 × 10⁸ m/s)/137.036 = 2.188 × 10⁶ m/s: the two agree. ✓

</details>

</details>

<details>
<summary>Level 1 · Optional: how fast does the electron move? {#box-electron-speed}</summary>

The 1s electron does not circle the proton: its orbital angular momentum is zero ([Why the dots are not Bohr orbits](tut:01#box-bohm-views)). Its typical speed comes from its average kinetic energy, 13.6 eV. A particle with the electron's mass and that kinetic energy moves at about 2.19 × 10⁶ m/s, which is 1/137 of the speed of light. The number 1/137 is the **fine-structure constant** α.

The old **Bohr model** gives the same speed by a different route. It puts the electron on a circular orbit, held by the proton's pull, with one unit *ħ* of angular momentum. The orbit is wrong, but its speed matches.

</details>

The rate of a transition grows as the *square* of the push that drives it, so the 137-fold weakness of the magnetic push is squared in the rate. Transitions driven by the magnetic field are called **magnetic-dipole (M1)** transitions. Those driven by the electric field **ℰ** are **electric-dipole (E1)** transitions. M1 transitions are very roughly 137², or 10⁴–10⁵, times slower than E1 ones. So whenever an E1 transition is allowed, it wins by orders of magnitude, even for low-frequency Zeeman transitions such as 2s ↔ 2p in a magnetic field (Chapter 5, §5.4). M1 takes over only where E1 is impossible, as in NMR and EPR ([When the magnetic push matters](tut:03#box-m1)).

<details>
<summary>Level 1 · Optional: when the magnetic push matters {#box-m1}</summary>

An orbital's **parity** says whether it keeps its sign (*s*, *d*: even) or flips it (*p*, *f*: odd) when every point is reflected through the nucleus to the opposite side. E1 needs Δ*l* = ±1, which changes the parity (Chapter 4 derives this rule). That is impossible inside one subshell, the set of orbitals with the same *n* and *l*. So M1 matters for transitions inside one (*n*, *l*) subshell, with no change in *n* or *l*, for example 2p, +1 ↔ 2p, 0 when *B*<sub>*z*</sub> ≠ 0. This tutorial calls these **intra-orbital Zeeman transitions**. NMR and EPR use the same magnetic driving on spins instead of orbitals: a radio-frequency (RF) coil or a microwave cavity applies an oscillating **B**₁(*t*) that flips nuclear spins (NMR) or electron spins (EPR) between their Zeeman levels (Chapter 5, §5.4).

</details>

### Why the Electric Dipole Approximation Holds
**The result.** Hydrogen's ultraviolet and visible wavelengths are thousands of times the size of the atom: Lyman-α (1s → 2p, 121.6 nm) is about 2,300 Bohr radii long. What matters is the angle the wave's phase turns through across one Bohr radius *a*₀, *ka*₀ = 2π*a*₀/λ. It must be much smaller than 1 radian, and it is 0.0027 for Lyman-α. So the field changes by less than 1% across the 1s cloud. The atom therefore feels a **uniform** field that only oscillates in time.

The light then acts on the electron only through its dipole energy (§3.0), so this long-wavelength limit is called the **electric dipole approximation**. The electron (charge −*e*) at displacement **r** from the nucleus forms a dipole **d** = −*e***r**. For a field along +*z*, only the *z* part of that dipole counts, which is −*ez* for the electron at height *z*. Its dipole energy is then *U* = −(−*ez*)ℰ = +*e*ℰ*z*. This is §3.0's tilted potential, now rocking back and forth at the light's frequency. The same holds for molecules far smaller than the wavelength, so it covers UV-Vis spectroscopy, but it fails for X-rays ([A cork on a long ocean swell](tut:03#box-cork)).

<details>
<summary>Level 2 · Key idea: putting in the numbers for Lyman-α</summary>

For hydrogen's **1s → 2p** Lyman-α ultraviolet transition (clamped-nucleus Δ*E* = 10.204 eV, so λ ≈ 121.5 nm; real hydrogen, whose proton is not infinitely heavy, has the measured λ = 121.57 nm (NIST tables, Chapter 7)), the phase angle the wave turns through across one Bohr radius *a*₀ ≈ 0.0529 nm is the dimensionless number

> *ka*₀ = 2π *a*₀ / λ ≈ 2π × 0.0529 / 121.5 ≈ 0.0027 ≪ 1

For such a small angle θ (in radians) the position-dependent factor is 1 plus a tiny correction, *e*<sup>*i*θ</sup> ≈ 1 + *i*θ, so *e*<sup>*i* **k**·**r**</sup> varies by less than **0.3%** over one Bohr radius and under ~1% across the 1s diameter 2*a*₀ (about 2.7% across the larger 2p cloud, roughly 10 *a*₀ wide). For the visible Balmer-α line (λ = 656.3 nm), *ka*₀ ≈ 0.0005, so even across the *n* = 3 cloud (about 25 *a*₀ wide) the change is only ~1.3%. We can therefore drop the position dependence, setting the factor *e*<sup>*i* **k**·**r**</sup> to 1. The light then acts as a **uniform** field that only oscillates in time:

> **ℰ**(*t*) = ℰ(*t*) Re( **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> )

An electron of charge −*e* at displacement **r** from the nucleus has the **electric dipole moment** **d** = −*e***r**. In this uniform field its potential energy is:

> *U* = −**d** · **ℰ**(*t*) = +*e* **r** · **ℰ**(*t*) &nbsp;&nbsp; (SI)

Because the light acts only through this dipole energy, the long-wavelength limit is called the **electric dipole approximation**. For a field along *z* this is just §3.0's tilted potential +*e*ℰ*z*, now rocking back and forth at the light's frequency.

The real error is smaller still. The first correction multiplies the dipole coupling, which flips sign under reflection through the nucleus, by *i* **k**·**r**, which also flips sign, so the product is even (parity-keeping). It therefore adds nothing to an allowed, parity-changing line such as 1s → 2p; it only drives very weak "forbidden" lines such as 1s → 3d, of order (*ka*₀)² ~ 10⁻⁵ times weaker. This **r** · **ℰ** way of writing the interaction is called the **length form**; an equivalent **velocity form** built from Chapter 2's vector potential **A** gives the same transition rates ([Göppert-Mayer 1931](https://doi.org/10.1002/andp.19314010303)). The app uses the length form.

Full algebra: [The dipole approximation in numbers](tut:03#box-dipole-numbers).

<details>
<summary>Level 3 · Full derivation: the dipole approximation in numbers {#box-dipole-numbers}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*θ</sup> = cos θ + *i* sin θ), the small-angle values cos θ ≈ 1 − θ²/2 ≈ 1 and sin θ ≈ θ for θ in radians, and *E*<sub>photon</sub> ≈ 1239.84 eV·nm / λ<sub>nm</sub> and ν̃ = 10⁷/λ<sub>nm</sub> from [wave quantities and complex bookkeeping](tut:03#box-wave-bookkeeping).

At first glance, a field that depends on position **r** (measured from the origin **r** = **0** at the nucleus) looks complicated. Plug in real numbers.

**Step 1 — the wavelength.** Hydrogen's **1s → 2p** Lyman-α line has clamped-nucleus Δ*E* = ⅜ Ha = 10.204 eV, so λ = 1239.84/10.204 ≈ 121.5 nm (wavenumber ν̃ ≈ 82,303 cm⁻¹). Real hydrogen with a finite proton mass has Δ*E* = 10.199 eV, giving the NIST λ = 121.57 nm (ν̃ = 82,259 cm⁻¹); `electron_orbitals.html` uses the clamped-nucleus levels.

**Step 2 — the phase angle across the atom.** With the Bohr radius *a*₀ ≈ 0.0529 nm, the wave's phase advances across one Bohr radius by

> *ka*₀ = 2π *a*₀ / λ ≈ 2π × 0.0529 / 121.5 ≈ 0.0027

**Step 3 — the small-angle expansion.** For small θ, *e*<sup>*i*θ</sup> = cos θ + *i* sin θ ≈ 1 + *i*θ. With θ = **k**·**r**, *e*<sup>*i* **k**·**r**</sup> ≈ 1 + *i* **k**·**r** + …, and the correction *i*θ has size 0.27% at \|**r**\| = *a*₀. From one side of the 1s orbital to the other (diameter 2*a*₀) the phase changes by 2*ka*₀ ≈ 0.0055, still under 1%.

**Step 4 — drop the position dependence.** Setting *e*<sup>*i* **k**·**r**</sup> ≈ 1 across the atom turns Re[**ε** *e*<sup>*i*(**k**·**r** − ω<sub>L</sub>*t*)</sup>] into Re[**ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup>], which no longer depends on **r**: a uniform field oscillating in time.

**Step 5 — the dipole energy.** The energy of a dipole in a field is *U* = −**d** · **ℰ**, and the electron (charge −*e* at **r**) has **d** = −*e***r**, so *U* = −(−*e***r**) · **ℰ**(*t*) = +*e* **r** · **ℰ**(*t*): two minus signs make a plus.

**Check:** λ/*a*₀ = 121.6/0.0529 ≈ 2300, the "2,300 Bohr radii" of §3.1, and *ka*₀ = 2π/2300 ≈ 0.0027. Evaluating directly, \|*e*<sup>0.0027*i*</sup> − 1\| = 0.0027 to four digits, so the linear approximation is essentially exact here. ✓

</details>

</details>

<details>
<summary>Level 1 · Optional: a cork on a long ocean swell {#box-cork}</summary>

A cork floating on a swell hundreds of metres long does not feel the shape of the wave; it just rises and falls as a whole. The atom is the cork. Even the red Balmer-α wavelength (656 nm, the *n* = 2 → 3 line) is about 12,400 Bohr radii (*a*₀ = 0.0529 nm). So every part of the electron cloud feels the same field at the same moment. Across an excited orbital, much larger than 1s, the field still changes by a few percent at most. Even a large molecule such as a protein (a few nm across) is far smaller than UV-Vis wavelengths (200–700 nm).

</details>

---

## 3.2 Complex Polarization **ε** & Linear Light

Why do physicists and spectroscopists describe polarization with **complex** numbers, even though **ℰ**(*t*) is real? Because a complex number holds two things at once: an **amplitude** (how big the swing is) and a **phase delay** (how late that axis reaches its peak). The **polarization vector** **ε** holds one such number for each axis *x*, *y* and *z*, and you set its amplitudes and phase angles with the app's polarization sliders.

Each component, labeled by its axis *j* (*x*, *y* or *z*), has an amplitude \|ε<sub>*j*</sub>\| and a phase angle χ<sub>*j*</sub> (Greek "chi"), which you enter in degrees with the sliders. We avoid the letter φ because φ is already the orbitals' azimuthal angle. The polarization panel automatically rescales your slider amplitudes so that their squares add up to 1. Inside the envelope, each component of the real field then swings as a cosine with its own amplitude and its own delay, ℰ<sub>*j*</sub>(*t*) ∝ \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>). This is exactly how the app computes the field.

<details>
<summary>Level 2 · Key idea: taking the real part</summary>

We bundle all three axes into one vector before taking `Re[...]`:

> **ε** = ε<sub>*x*</sub> **x̂** + ε<sub>*y*</sub> **ŷ** + ε<sub>*z*</sub> **ẑ**, &nbsp;&nbsp; where &nbsp; ε<sub>*j*</sub> = \|ε<sub>*j*</sub>\| *e*<sup>*i*χ<sub>*j*</sub></sup>

Here **x̂**, **ŷ**, **ẑ** are unit vectors along the *x*, *y*, *z* axes, and the index *j* stands for *x*, *y* or *z*.

The component's fixed phase *e*<sup>*i*χ<sub>*j*</sub></sup> and the turning factor *e*<sup>−*i*ω<sub>L</sub>*t*</sup> merge into one arrow of length \|ε<sub>*j*</sub>\| at angle −(ω<sub>L</sub>*t* − χ<sub>*j*</sub>), and Euler's formula splits that arrow into its horizontal and vertical shadows:

> ε<sub>*j*</sub> *e*<sup>−*i*ω<sub>L</sub>*t*</sup> = \|ε<sub>*j*</sub>\| [ cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) − *i* sin(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) ]

Taking the real part Re(·) keeps only the horizontal shadow, and multiplying by the real envelope ℰ(*t*) gives the result, exactly the formula evaluated inside `electron_orbitals.html`:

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

Subtracting the phase angle makes it a **phase delay**. An axis with 0° phase peaks right at the start of the cycle, whereas an axis with 90° phase reaches its peak a quarter-cycle **later**. A picture of how the complex numbers become these cosines is in [Each component is a turning arrow and its shadow](tut:03#box-turning-arrow).

<details>
<summary>Level 1 · Optional: each component is a turning arrow and its shadow {#box-turning-arrow}</summary>

Think of each complex field component as an arrow turning steadily in the complex plane. Taking the real part means looking only at its horizontal shadow, which swings smoothly back and forth as a cosine. The phase angle χ<sub>*j*</sub> simply sets where the arrow starts, shifting *when* that axis reaches its peak. The same cosine is also the sum of two half-length arrows turning in opposite directions: their vertical shadows cancel and their horizontal shadows add. That is where the factor ½ in the different textbook conventions comes from.

```figure
{"kind": "euler-phasor", "caption": "The horizontal shadow of the turning arrow is the cosine. Taking Re[...] keeps only this shadow, and a phase just changes the starting angle.", "omega": 1}
```

</details>

### Linear Polarization (*x*, *y*, *z*)
Suppose every axis has phase 0°, or some have 180°, which just flips that axis. Then all axes swing in lockstep, and the field swings back and forth along one fixed line. This is **linear polarization**. The labels come from spectroscopy and are unrelated to π and σ molecular orbitals:
- **z (π-polarization, π for *parallel* to *z*):** the field swings along the quantization axis *z*. This is the atom's chosen *z*-direction, which defines *m* ([§1.2](tut:01#axis-eigenstates)) and is the direction a magnetic field points (Chapter 2).
- **x or y (σ-type linear polarization, σ from the German *senkrecht*, *perpendicular* to *z*):** the field swings in the *xy*-plane.

<details>
<summary>Level 2 · Key idea: lockstep cosines and transverse beams {#box-linear-formulas}</summary>

Suppose every nonzero component has phase 0°, or some have 0° and others 180°. A 180° phase simply flips the sign of that axis, because

> cos(ω<sub>L</sub>*t* − 180°) = −cos(ω<sub>L</sub>*t*)

this allows tilted combinations such as (−**x̂** + **ẑ**)/√2. Then every axis oscillates in lockstep, and the field simply swings back and forth along one fixed unit vector **n̂**:

> **ℰ**(*t*) = ℰ(*t*) cos(ω<sub>L</sub>*t*) **n̂** &nbsp;&nbsp; (a.u.)

For π light **ℰ**(*t*) points along the quantization axis **ẑ**. Because the field must be perpendicular to the direction of travel (**k** · **ẑ** = 0), the wave travels in the *xy*-plane. For *x* or *y* light **ℰ**(*t*) oscillates in the *xy*-plane. By Rule 1, every light wave in vacuum is transverse (**k** · **ε** = 0), including *z*-polarized light. An *x*-polarized beam only needs **k** · **x̂** = 0, so it can travel along ±*z*, ±*y*, or any direction in the *yz*-plane.

</details>

Starting from 1s, linear *x* light excites 2p<sub>*x*</sub>. That orbital is a 50:50 superposition of \|2p, +1⟩ and \|2p, −1⟩ (see [§1.2](tut:01#condon-shortley) for how *p*<sub>*x*</sub> is built from *m* = ±1). §3.3 shows why linear light produces exactly this superposition. A rope picture, which way such beams travel, and the formulas are in [Linear light swings along one line](tut:03#box-linear).

<details>
<summary>Level 1 · Optional: linear light swings along one line {#box-linear}</summary>

Shake one end of a long rope up and down and every bit of it moves along the same vertical line: that is linear polarization. Shake it sideways and the line is horizontal. If two helpers shake along *x* and along *z* exactly in step, or exactly half a cycle apart, their motions add up to a swing along one tilted line. An example is the 45° line between −*x* and +*z*.

Light always swings across its direction of travel, never along it. So a *z*-polarized (π) wave travels in the *xy*-plane, and an *x*-polarized beam can travel along ±*z*, ±*y*, or any direction in the *yz*-plane. Circular σ⁺/σ⁻ light in the *xy*-plane, by contrast, must travel along ±*z*.

</details>

The demos use the app's two ways of shining light on the atom. **Coherent EM wave** mode simulates a classical light wave: a smooth pulse whose Duration and Power you choose. It shows everything the pulse does, including a small fraction of the electron that may leak into the **continuum**, the free-electron states above the ionization limit. **Single photon** mode simulates one photon. One photon is either absorbed or not, so the animation shows only the outcome in which it is absorbed, at 100%. Showing only one chosen outcome is called **post-selection**. A text note reports the real odds of absorption.

When a pulse runs in the demos below, watch the **vector gizmo** (a small 3D arrow plot) in the bottom-left corner of the canvas. It plots the light's electric field divided by its peak value (or the light's magnetic field during an M1 pulse, §3.1), so the arrow shrinks and grows with the envelope. How it looks at different **Tilt** settings is in [Watching a pulse in the app](tut:03#box-watching).

<details>
<summary>Level 1 · Optional: watching a pulse in the app {#box-watching}</summary>

In symbols the gizmo shows **ℰ**(*t*)/ℰ₀, or **B**₁(*t*)/*B*₁,₀ during an M1 pulse. It uses the same **Tilt** viewing control as the orbital: `Tilt = 0°` is an edge-on view of the *xz*-plane, with the *y*-axis pointing directly into and out of the screen, and `Tilt = 90°` looks down the *z*-axis. So circular σ⁺/σ⁻ motion in the *xy*-plane (§3.3) looks purely flat left–right until you tilt up toward `Tilt = 90°`. The canvas controls are described in [Chapter 7](tut:07).

</details>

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

Polarization matters to chemists because of the dipole energy *U* = −*d*ℰ cos θ (§3.0). A molecule absorbs most when the field is parallel to its **transition dipole** (the shift of charge that accompanies the transition, Chapter 4) and least when the field is perpendicular to it. Polarized-light spectroscopy exploits this.

---

## 3.3 Circular (σ⁺, σ⁻) & Elliptical Polarization

Now give the *x* and *y* components equal amplitudes and delay *y* by a quarter cycle. The field arrow then keeps a constant length and turns in a circle: **circular polarization**.

#### 1. σ⁺ Preset (`x = 1 at 0°`, `y = 1 at 90°`)
The *y* component swings as cos(ω<sub>L</sub>*t* − 90°) = sin(ω<sub>L</sub>*t*). The panel rescales the two equal amplitudes to 1/√2 each (§3.2), so the tip of the field sits at (cos ω<sub>L</sub>*t*, sin ω<sub>L</sub>*t*) times ℰ(*t*)/√2. Its length stays ℰ(*t*)/√2, because cos² + sin² = 1. The field turns from +*x* to +*y*: a circle traced **counterclockwise** when you look down from +*z* onto the *xy*-plane (`Tilt = 90°`; [A circle from two delayed swings](tut:03#box-circle)).

<details>
<summary>Level 2 · Key idea: the σ⁺ and σ⁻ polarization vectors {#box-sigma-vectors}</summary>

Now plug a **±90° quarter-cycle phase shift** (χ<sub>*y*</sub> = 90°, or 270°, which is the same angle as −90°) into our formula ℰ<sub>*j*</sub>(*t*) ∝ \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) with equal amplitudes \|ε<sub>*x*</sub>\| = \|ε<sub>*y*</sub>\| = 1/√2:

For the σ⁺ preset (`x = 1 at 0°`, `y = 1 at 90°`):

> **ε**<sub>+</sub> = (**x̂** + *e*<sup>*i*π/2</sup> **ŷ**)/√2 = (**x̂** + *i* **ŷ**) / √2

Here *e*<sup>*i*π/2</sup> = *e*<sup>*i*90°</sup> = *i* ([T1](tut:08#T1)).

Since cos(ω<sub>L</sub>*t* − 90°) = +sin(ω<sub>L</sub>*t*), the real electric field is:

> **ℰ**(*t*) = (ℰ(*t*)/√2) [ cos(ω<sub>L</sub>*t*) **x̂** + sin(ω<sub>L</sub>*t*) **ŷ** ]

At ω<sub>L</sub>*t* = 0 it points along +**x̂**. A quarter-cycle later, at ω<sub>L</sub>*t* = 90°, it points along +**ŷ**. So it traces a circle **counterclockwise** when you look down from +*z* onto the *xy*-plane (`Tilt = 90°`). Within each cycle the arrow keeps the same length, ℰ(*t*)/√2, because cos² + sin² = 1. The factor 1/√2 is there because the two components share the envelope (\|**ε**\|² = ½ + ½ = 1). That sharing is why a circular and a linear pulse with the same envelope carry the same intensity (§3.4).

For the σ⁻ preset (`x = 1 at 0°`, `y = 1 at 270°`):

> **ε**<sub>−</sub> = (**x̂** + *e*<sup>*i*3π/2</sup> **ŷ**)/√2 = (**x̂** − *i* **ŷ**) / √2

Since cos(ω<sub>L</sub>*t* − 270°) = −sin(ω<sub>L</sub>*t*), **ℰ**(*t*) sweeps from +**x̂** toward −**ŷ**—**clockwise** as viewed from +*z* (`Tilt = 90°`).

Many quantum textbooks also write the σ⁺ unit vector as −(**x̂** + *i***ŷ**)/√2; the extra minus sign is an overall phase that changes no rotation sense and no probability.

</details>

<details>
<summary>Level 1 · Optional: a circle from two delayed swings {#box-circle}</summary>

Picture two helpers moving the tip of the field arrow: one swings it along *x*, the other along *y* a quarter-cycle later. When the *x* swing is at its peak, the *y* swing is passing through zero, and a quarter-cycle later the roles swap. Together they carry the tip steadily around a circle instead of along a line. Make the *y* helper three quarters of a cycle late instead (270°, the same as a quarter-cycle early) and the circle runs the other way.

As one swing shrinks the other grows, so the arrow never changes length. Because the two axes share the envelope, a circular and a linear pulse with the same envelope carry the same intensity (§3.4).

</details>

#### 2. σ⁻ Preset (`x = 1 at 0°`, `y = 1 at 270°`)
A 270° delay (the same angle as −90°) makes the field sweep from +*x* toward −*y*: **clockwise** as viewed from +*z* (`Tilt = 90°`).

**Convention: σ⁺/σ⁻ versus "left" and "right".** σ⁺ and σ⁻ are defined by the atom's +*z* axis, not by the beam direction. A σ⁺ photon carries +*ħ* of angular momentum along *z*, so absorbing it raises *m* by 1; σ⁻ lowers it by 1 (Chapter 4 gives the rule). Optics and circular-dichroism books instead say "left" and "right"; [σ⁺ and σ⁻ versus left and right](tut:03#box-handedness) translates between the conventions.

<details>
<summary>Level 1 · Optional: σ⁺ and σ⁻ versus left and right {#box-handedness}</summary>

This can be skipped on a first read. Two opposite "left"/"right" conventions are in use, so check which one a source uses. Both conventions start from the **helicity**: the sense of rotation of the field about the direction of travel. For a beam travelling along +*z*, σ⁺ light has **positive helicity**: a receiver facing the oncoming light sees the field turn counterclockwise, and its angular momentum (+*ħ* per photon) points along the beam ([Poynting 1909](https://doi.org/10.1098/rspa.1909.0060); [Beth 1936](https://doi.org/10.1103/PhysRev.50.115)). The two conventions name that same light as follows:

| Beam direction | σ⁺ helicity | Traditional optics (receiver facing the source, clockwise = "right") | IEEE and particle physics (right-hand thumb along the beam) |
| :--- | :--- | :--- | :--- |
| along +*z* | positive | left-circularly polarized | right-handed |
| along −*z* | negative | both labels swap: right-circularly polarized | both labels swap: left-handed |

</details>

### Linear Light Is a Superposition of Opposite Circular Polarizations
**The result.** For a beam travelling along *z*, linearly polarized light is an equal superposition, in the sense of Chapter 1, of σ⁺ and σ⁻ light. These are the two opposite senses of rotation, added with a fixed relative phase. This is the starting point of **circular dichroism (CD)** spectroscopy, where chiral molecules absorb the left- and right-circular halves of the light differently.

The *x* and *y* slider settings decide the shape of the field's path:
- equal *x* and *y* amplitudes with a ±90° delay give a circle (σ⁺ or σ⁻);
- any amplitudes with a delay of 0° or 180° (or with one component equal to zero) give a straight line, the linear polarization of §3.2;
- everything else, including unequal amplitudes with a ±90° delay, gives **elliptical polarization**: the field's tip traces an ellipse.

The *z* amplitude slider adds a third component and tilts the line or ellipse out of the *xy*-plane. Elliptical light is an unequal superposition of σ⁺ and σ⁻. For example, `x = 1 at 0°`, `y = 0.4 at 90°` is about **84.5% σ⁺ and 15.5% σ⁻** ([An ellipse is a big circle plus a small opposite circle](tut:03#box-ellipse)).

```figure
{"kind": "polarization-decomposition", "caption": "Any field in the xy-plane is a counterclockwise arrow (green, σ⁺) plus a clockwise arrow (orange, σ⁻), laid tip to tail on the left. At first the y amplitude is 0.4 with a 90° delay: the circles have radii 0.7 and 0.3, and the squares of the radii give 84.5% σ⁺ and 15.5% σ⁻. The sliders set the y amplitude and its delay; the x amplitude stays 1."}
```

**Predict, then check with the sliders.** Raise `y amplitude` to 1 at a 90° delay: which circle disappears? Change the delay to 270°: which one disappears now? Then set the delay to 0°. The two circles are equal, and the two arrows, turning opposite ways, add up to a field that only swings along a line: linear light.

<details>
<summary>Level 2 · Key idea: decomposing elliptical light into σ⁺ and σ⁻</summary>

Adding and subtracting **ε**<sub>+</sub> and **ε**<sub>−</sub> gives an exact algebraic identity:

> **x̂** = (1/√2)(**ε**<sub>+</sub> + **ε**<sub>−</sub>), &nbsp;&nbsp; **ŷ** = (1/*i*√2)(**ε**<sub>+</sub> − **ε**<sub>−</sub>)

A 90° phase is a factor *i*, so the setting `x = 1 at 0°`, `y = 0.4 at 90°` is the vector **x̂** + 0.4*i* **ŷ**. Substituting the identity gives coefficients 1 ± 0.4, that is 1.4 for σ⁺ and 0.6 for σ⁻, each divided by √2:

> **x̂** + 0.4*i* **ŷ** = (1.4 **ε**<sub>+</sub> + 0.6 **ε**<sub>−</sub>) / √2

Because **ε**<sub>+</sub> and **ε**<sub>−</sub> are orthonormal complex unit vectors (unit length, and perpendicular once the complex conjugate is included), the squared coefficients are the shares of σ⁺ and σ⁻. They add to the vector's squared length 1² + 0.4² = 1.16, and dividing by that total turns them into percentages:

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

<details>
<summary>Level 1 · Optional: an ellipse is a big circle plus a small opposite circle {#box-ellipse}</summary>

Two arrows turning in opposite directions add up to a tip that traces an ellipse. If they have equal length, the ellipse squashes flat into a line (linear light). If one is longer, the ellipse is fat and turns the way the longer arrow turns. For `x = 1`, `y = 0.4 at 90°` the counterclockwise (σ⁺) arrow is half the sum of the two amplitudes long, 0.7. The clockwise (σ⁻) arrow is half their difference, 0.3. When the *x* swing peaks, both arrows point along +*x* and add up to 1. A quarter-cycle later they point opposite ways along *y* and leave 0.7 − 0.3 = 0.4. The figure in the main text above shows these lengths as the radii of its two circles. The coefficients on the σ⁺ and σ⁻ unit vectors are 1.4/√2 and 0.6/√2, the same 7 : 3 ratio. The share of each helicity is its squared length divided by the total.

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
  "caption": "The ℰ(t) tip traces an ellipse counterclockwise, producing ~84% |2p,+1⟩ / ~15% |2p,-1⟩ (the 84% : 16% helicity split) with only ~0.4% lost to the continuum (free-electron states above the ionization limit).",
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

Starting from 1s, light polarized along any 3D direction excites the *p* orbital pointing along that direction. The final demo shows this for **ε** = (−**x̂** + **ẑ**)/√2, a direction tilted 45° out of the *z*-axis. The first five demos run in **Coherent EM wave** mode. This last one previews **Single photon** mode (introduced in §3.2; full physics in [Chapter 6](tut:06)), which animates only the outcome in which the photon is absorbed. Why the excited orbital lines up with the light is in [Tilted light excites a tilted orbital](tut:03#box-tilted).

<details>
<summary>Level 1 · Optional: tilted light excites a tilted orbital {#box-tilted}</summary>

The tilted demo produces 0.5\|2p,+1⟩ − 0.5\|2p,−1⟩ + (1/√2)\|2p,0⟩. Why does that produce an orbital along the light? Recall from [Chapter 1 (§1.2)](tut:01#condon-shortley) that with the Condon–Shortley sign convention, (\|2p,+1⟩ − \|2p,−1⟩)/√2 = −\|2p<sub>*x*</sub>⟩, an orbital whose positive lobe points along −*x*. Adding \|2p,0⟩, whose positive lobe points along +*z*, lines the excited orbital up along −**x̂** + **ẑ**. (Chapter 4 derives the selection rules behind this.)

*(Optional aside, can be skipped on a first read: after the pulse, the readout shows phases of **270°** on \|2p,+1⟩ and \|2p,0⟩ and **90°** on \|2p,−1⟩. That is one common phase of 270° on every term, a factor `−i` produced by resonant excitation, and it cannot be observed. The 180° difference keeps the minus sign of the \|2p,−1⟩ term.)*

</details>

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

**Convention: the factor ½.** In this tutorial ℰ₀ is the peak of the envelope. For linearly polarized light it is also the **peak** field, while circular light with the same ℰ₀ and the same intensity turns at the constant length ℰ₀/√2. Some textbooks use a field amplitude half as large as ours. Check which one a source means before comparing field strengths, intensities, or Rabi frequencies (how fast light swings the electron between orbitals, [Chapter 5](tut:05)). The origin of the ½ is in [Two counter-rotating halves and the factor ½](tut:03#box-two-halves).

<details>
<summary>Level 2 · Key idea: two counter-rotating halves and the factor ½ {#box-two-halves}</summary>

The real part of any complex number *z* is half of it plus its complex conjugate,

> Re *z* = (*z* + *z*\*)/2

so the same real field can be written as two counter-rotating halves, one turning with *e*<sup>−*i*ω<sub>L</sub>*t*</sup> and one with *e*<sup>+*i*ω<sub>L</sub>*t*</sup>:

> **ℰ**(*t*) = ½ ℰ(*t*) [ **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> + **ε**\* *e*<sup>+*i*ω<sub>L</sub>*t*</sup> ] &nbsp;&nbsp; (a.u.)

The second half is often abbreviated "+ c.c." (complex conjugate). Each half carries half of the peak field: this is the origin of the factor ½ in the textbook convention. Some textbooks instead write the field as ℰ₀(**ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> + c.c.), where "c.c." means the *complex conjugate* of the first term. Their ℰ₀ is half of ours. Chapter 5 uses exactly this split: near resonance only the **ε** *e*<sup>−*i*ω<sub>L</sub>*t*</sup> half drives absorption.

</details>

---

## 3.4 Envelopes, Spectral Bandwidth & Intensity {#bandwidth}

The two light modes of §3.2 give their pulses different envelopes (§3.1). **Coherent EM wave** mode turns the field on and off smoothly with a sin²(π*t*/*T*) bump of duration *T*. **Single photon** mode uses an envelope that rises exponentially and stops abruptly at *T*: an excited atom's exponential decay run backwards ([Stobińska et al. 2009](https://doi.org/10.1209/0295-5075/86/14007); [Aljunid et al. 2013](https://doi.org/10.1103/PhysRevLett.111.103001); [Chapter 6](tut:06)). The exact shapes and the detuning unit are in [Pulse Shapes and the Detuning Control](tut:05#ch5-detuning-control).

**The result (time–bandwidth rule, quoted).** A pulse that lasts only a finite time *T* cannot contain just one frequency. The shorter the pulse, the wider its spread of frequencies around its center frequency. This spread is the pulse's **bandwidth** Δω ([Gabor 1946](https://doi.org/10.1049/ji-3-2.1946.0074)). Roughly, bandwidth times duration is a fixed number, so a pulse of *N* optical cycles has a spectral width of about 1/*N* of its center frequency. A 10-cycle pulse has a spectral width of about 10% of its center frequency.

```figure
{"kind": "fourier-pulse", "caption": "Drag the duration slider. Fewer cycles in time give a wider spectrum: the readout shows that width times duration stays roughly constant.", "cycles": 10, "envelope": "sin2"}
```

So femtosecond (10⁻¹⁵ s) laser pulses always contain a broad band of colors. The 1/*N* rule is good only to a factor of 2–3, because pulse length and width can be measured in different ways. For a 10 fs pulse at 800 nm (about 3.7 cycles) it gives about 27%, roughly 200 nm. The precise rule for a smooth laser pulse gives about 12%, roughly 100 nm (see P2 below). Read backwards, the same rule shapes spectral lines. A slowly decaying wave (like an excited atom emitting light) is almost a pure frequency, with a narrow spectrum whose width is set by its decay rate. So a short-lived excited state gives a broad spectral line: **lifetime broadening**. The line's shape is the **Lorentzian**, which has broader "wings" than a bell curve. It is the shape of the natural line of an isolated atom, and also of lines broadened by collisions in a gas (pressure broadening). Converting frequency to energy turns the same rule into the energy–time relation: energy spread times duration is about Planck's constant *h*. Why short pulses need many frequencies is pictured in [Short pulses need many frequencies](tut:03#box-short-pulses).

```figure
{"kind": "fourier-pulse", "caption": "An exponentially decaying wave, the time-reverse of the single-photon envelope, has a Lorentzian spectrum whose width equals the decay rate.", "cycles": 10, "envelope": "exp"}
```

<details>
<summary>Level 2 · Key idea: two-frequency bandwidth estimate and exponential decay</summary>

The time–bandwidth rule of §3.4, in symbols, reads

> Δω · *T* ~ 2π &nbsp;&nbsp; (equivalently Δν · *T* ~ 1), &nbsp;&nbsp; so a pulse of *N* optical cycles has Δω/ω<sub>L</sub> ~ 1/*N*

Multiplying by *ħ* (Δ*E* = *ħ*Δω) gives Δ*E* · *T* ~ 2π*ħ* = *h*, the energy–time relation, often quoted as Δ*E* · Δ*t* ≳ *ħ*. *(The exact constant—1, ½, 2π—depends on how "width" is defined, e.g. full width vs. standard deviation; Heisenberg's ħ/2 uses standard deviations ([Heisenberg 1927](https://doi.org/10.1007/BF01397280); [Kennard 1927](https://doi.org/10.1007/BF01391200)). Read all of these as order-of-magnitude rules.)*

**Precise versions (can be skipped on a first read).** Laser data sheets use a precise version: with both widths measured as the **full width at half maximum (FWHM)** of the intensity, a smooth Gaussian pulse has Δν · Δ*t* = 2 ln 2/π ≈ 0.441, and the app's sin² pulse of total length *T* has a spectral FWHM of about 1.44/*T* (so a 10-cycle sin² pulse is about 14% wide). Why is 14% wider than the rough 1/*N* = 10%? Because *T* is the full foot-to-foot length of the tapered sin² pulse. Most of its intensity sits in a shorter central peak, whose FWHM is only about 0.36 *T*. Measured that way, Δν · Δ*t* ≈ 0.52, close to the Gaussian's 0.441 ([T8](tut:08#T8)).

Another quoted result: a wave whose amplitude **decays exponentially**, *e*<sup>−Γ*t*/2</sup> (so its intensity decays at the rate Γ), has a **Lorentzian** spectrum ∝ 1/[(ω − ω₀)² + (Γ/2)²], with full width Γ at half maximum ([Weisskopf & Wigner 1930](https://doi.org/10.1007/BF01336768)). Both results come from Fourier analysis ([T8 · Fourier, time–bandwidth & Lorentzian](tut:08#T8)).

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

<details>
<summary>Level 1 · Optional: short pulses need many frequencies {#box-short-pulses}</summary>

A pure frequency is a wave that never starts and never stops. To build a finite pulse that turns on and off, you combine waves of slightly different frequencies that line up in the middle and **cancel** each other at the edges. To drift out of step and cancel within a shorter time, those waves must differ more widely in frequency—so fewer optical cycles always mean a broader spread of frequencies.

</details>

### Intensity & the Power Slider
Brighter light means a stronger field: the intensity *I* (§3.0) grows as the square of the peak field ℰ₀, for linear, circular and elliptical light alike. In SI units, *I* = ½*c*ε₀ℰ₀², where ε₀ = 8.854 × 10⁻¹² F/m is the vacuum permittivity. With ℰ₀ in V/m this gives *I* in W/m², and 1 W/cm² = 10⁴ W/m². The intensity is displayed next to the **Power** slider (`Power` scales *I* linearly). For scale, noon sunlight (about 0.1 W/cm²) corresponds to a field of roughly 0.9 kV/m. That is about 6 × 10⁸ times weaker than one atomic unit of field (the proton's own field at one Bohr radius, §3.0). Ordinary light only gently rocks an atom; fields near 1 a.u. need intense laser pulses near 10¹⁶ W/cm².

<details>
<summary>Level 2 · Key idea: intensity I = ½cε₀ℰ₀²</summary>

The energy stored per unit volume in an electric field ℰ is ½ε₀ℰ². In a vacuum EM wave (*B* = ℰ/*c*) the magnetic field stores an equal amount, so *u* = ε₀ℰ² in total. Cycle-averaging cos² gives ⟨*u*⟩ = ½ε₀ℰ₀² (for any polarization, since \|**ε**\|² = 1), and multiplying by light speed *c* gives the energy crossing unit area per second, the irradiance ([Poynting 1884](https://doi.org/10.1098/rstl.1884.0016)):

> *I* = *c* ⟨*u*⟩ = ½ *c* ε₀ ℰ₀² &nbsp;&nbsp; (SI)

With the field in V/m, the middle form gives *I* in W/m² (1 W/cm² = 10⁴ W/m²). The right form starts from the field in atomic units and gives W/cm²:

> *I* = ½ *c* ε₀ ℰ<sub>0,SI</sub>² = ℰ<sub>0,a.u.</sub>² × 3.50945 × 10¹⁶ W/cm² &nbsp;&nbsp; (SI)

Here *I* is the intensity averaged over one optical cycle (also called the irradiance). The same formula holds for linear, circular, and elliptical light, because \|**ε**\|² = 1 shares the envelope among the components. The field in atomic units is ℰ<sub>0,a.u.</sub> = ℰ<sub>0,SI</sub> / (5.14221 × 10¹¹ V/m), since 1 a.u. of field = *E*<sub>h</sub>/(*ea*₀) ≈ 5.14221 × 10¹¹ V/m (*E*<sub>h</sub> is the hartree, Chapter 7), the proton's own field at one Bohr radius.

Full algebra: [Evaluating I = ½cε₀ℰ₀²](tut:03#box-area-intensity).

<details>
<summary>Level 3 · Full derivation: evaluating I = ½cε₀ℰ₀² {#box-area-intensity}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>*i*θ</sup> = cos θ + *i* sin θ and *e*<sup>*iA*</sup>*e*<sup>*iB*</sup> = *e*<sup>*i*(*A*+*B*)</sup>), sin²*x* + cos²*x* = 1, the real field components ℰ<sub>*j*</sub> = ℰ₀ \|ε<sub>*j*</sub>\| cos(ω<sub>L</sub>*t* − χ<sub>*j*</sub>) with \|ε<sub>*x*</sub>\|² + \|ε<sub>*y*</sub>\|² + \|ε<sub>*z*</sub>\|² = 1 from §3.2, and two facts from electromagnetism: the field energy per unit volume *u* = ½ε₀ℰ² + *B*²/(2μ₀) and *c*² = 1/(ε₀μ₀), with μ₀ the magnetic constant.

**Step 1 — the double-angle identity.** Square Euler's formula: *e*<sup>*i*2*x*</sup> = (cos *x* + *i* sin *x*)² = cos²*x* − sin²*x* + 2*i* sin *x* cos *x*. The real part gives cos 2*x* = cos²*x* − sin²*x* = cos²*x* − (1 − cos²*x*) = 2 cos²*x* − 1, so cos²*x* = (1 + cos 2*x*)/2. Averaged over a full period, cos 2*x* gives zero, so cos² averages to ½.

**Step 2 — field energy (SI units).** The energy stored per unit volume in the fields is *u* = ½ε₀ℰ² + *B*²/(2μ₀).

**Step 3 — the magnetic half equals the electric half.** In a light wave *B* = ℰ/*c*, and *c*² = 1/(ε₀μ₀), so *B*²/(2μ₀) = ℰ²/(2μ₀*c*²) = ½ε₀ℰ². Hence *u* = ε₀ℰ².

**Step 4 — the cycle average, for any polarization.** Near the peak of the pulse the envelope is ℰ₀ and barely changes during one optical cycle, so the squared field is ℰ² = ℰ<sub>*x*</sub>² + ℰ<sub>*y*</sub>² + ℰ<sub>*z*</sub>² = ℰ₀² Σ<sub>*j*</sub> \|ε<sub>*j*</sub>\|² cos²(ω<sub>L</sub>*t* − χ<sub>*j*</sub>). Over one cycle each cos² averages to ½ (Step 1), whatever its phase χ<sub>*j*</sub>, and the weights \|ε<sub>*j*</sub>\|² add to 1, so the cycle-averaged energy density is ⟨*u*⟩ = ½ε₀ℰ₀².

**Step 5 — energy flow.** This energy moves at speed *c*, so the energy crossing a unit area each second (the power per unit area) is *I* = *c*⟨*u*⟩ = ½*c*ε₀ℰ₀².

**Step 6 — the numerical factor.** For ℰ₀ = 1 a.u. = 5.14221 × 10¹¹ V/m: *I* = ½ × (2.998 × 10⁸ m/s) × (8.854 × 10⁻¹² F/m) × (5.14221 × 10¹¹ V/m)² ≈ 3.509 × 10²⁰ W/m² = 3.509 × 10¹⁶ W/cm² (1 m² = 10⁴ cm²).

**Check:** the factor matches the 3.50945 × 10¹⁶ W/cm² quoted with the Power slider, and doubling ℰ₀ quadruples *I*, matching `Power` ∝ ℰ₀². ✓

</details>

</details>

The atom responds to the field amplitude ℰ₀, not to the intensity: the dipole energy +*e*ℰ*z* (§3.1) grows in proportion to the field. Since ℰ₀ ∝ √*I* ∝ √`Power`, doubling the field takes **4× the Power**. [Chapter 5](tut:05) shows what a resonant pulse of a given field and duration does to the atom, and how the app's pulse-area (Θ) readout and **1π** button use the Power and Duration sliders.

A picture of why the intensity grows as the field squared is in [Why doubling the field takes four times the power](tut:03#box-power-picture).

<details>
<summary>Level 1 · Optional: why doubling the field takes four times the power {#box-power-picture}</summary>

The energy stored in an electric field grows as the field strength **squared**, just as the energy of a stretched spring grows as the stretch squared. The light carries that energy, so its intensity grows as the field squared too.

</details>

---

### Quick Self-Check (Try in the Controls)
1. **[Core]** Use *ka*₀ = 2π*a*₀/λ. Explain why infrared vibrational radiation (λ ≈ 3000 nm) satisfies the electric-dipole approximation even better than UV Lyman-α (~121.5 nm), while hard X-rays (λ ~ 0.1 nm) break it.
2. **[Core]** Take `x = 1 at 0°` and `y = 1 at 270°`. Plug χ<sub>*y*</sub> = 270° into cos(ω<sub>L</sub>*t* − χ<sub>*y*</sub>) to verify which direction **ℰ**(*t*) points at ω<sub>L</sub>*t* = 90° and 180°. *(Recall that the envelope ℰ(*t*) > 0 throughout the pulse, so the signs of the cosines directly give the direction of the field.)*
3. **[Core]** What fractions of σ⁺ and σ⁻ are in linear *x*-polarized light, and which 2p orbital does it excite from 1s?
4. **[Core]** In the app, load the "Linear x oscillation" demo (1s start, `Tilt = 90°`) and then the "Observe σ⁺ circular field" demo. Which \|2p, *m*⟩ state does each pulse produce?
5. **[Core]** In which of the two modes (**Coherent EM wave** or **Single photon**) does the animation show only the branch where the light is absorbed?
6. **[Stretch]** Noon sunlight has an intensity of about 0.1 W/cm². Use *I* = ½*c*ε₀ℰ₀² to find its peak electric field in V/m.
7. **[Stretch]** For a 20-cycle pulse, what is Δω/ω<sub>L</sub>? If the carrier photon has energy 2 eV, roughly how closely spaced can two absorption lines be before the pulse can no longer tell them apart?
8. **[Stretch]** For `x = 1 at 0°` and `y = 0.2 at 90°`, find the σ⁺ : σ⁻ ratio as percentages. Check your answer with the sliders of the §3.3 figure.

### Pen-and-Paper Practice
- **P1 [Core].** A UV-Vis spectrometer reports an absorption at 254 nm. What is the photon energy in eV, and the wavenumber in cm⁻¹?
- **P2 [Core].** A laser pulse lasts 10 fs at a wavelength of 800 nm. About how many optical cycles is that, and roughly what fraction of its center frequency is its spectral width?

<details>
<summary>Answers</summary>

- **1.** *ka*₀ = 2π*a*₀/λ: for λ = 3000 nm, *ka*₀ ≈ 1.1 × 10⁻⁴, about 25 times smaller than for Lyman-α (2.7 × 10⁻³), so the field is even more uniform across the atom. For hard X-rays (λ ≈ 0.1 nm), *ka*₀ ≈ 3: the field changes sign *within* the atom, so it cannot be treated as uniform.
- **2.** At ω<sub>L</sub>*t* = 90°: ℰ<sub>*x*</sub> ∝ cos 90° = 0 and ℰ<sub>*y*</sub> ∝ cos(90° − 270°) = cos(−180°) = −1, so **ℰ** points along **−y**. At 180°: ℰ<sub>*x*</sub> ∝ −1 and ℰ<sub>*y*</sub> ∝ cos(−90°) = 0, so **ℰ** points along **−x**. Going +*x* → −*y* → −*x* is **clockwise** viewed from +*z*: σ⁻.
- **3.** Linear *x* light is a 50 : 50 superposition of σ⁺ and σ⁻ (**x̂** = (**ε**<sub>+</sub> + **ε**<sub>−</sub>)/√2). It excites 2p<sub>*x*</sub> = (−\|2p, +1⟩ + \|2p, −1⟩)/√2, an equal-weight combination of *m* = +1 and *m* = −1.
- **4.** The linear *x* demo gives 2p<sub>*x*</sub>, the 50 : 50 superposition of \|2p, +1⟩ and \|2p, −1⟩ (the dumbbell along *x*). The σ⁺ demo gives \|2p, +1⟩ alone, because a σ⁺ photon raises *m* by 1.
- **5.** **Single photon** mode: it shows the absorbed (post-selected) branch at 100% and reports the real odds in text. **Coherent EM wave** mode is not post-selected.
- **6.** *I* = 0.1 W/cm² = 1000 W/m², so ℰ₀ = √(2*I*/(*c*ε₀)) = √(2000 / (2.998 × 10⁸ × 8.854 × 10⁻¹²)) ≈ **870 V/m** (about 0.9 kV/m).
- **7.** Δω/ω<sub>L</sub> ~ 1/*N* = 1/20 = **5%**. For a 2 eV photon that is about 0.1 eV, so the pulse cannot resolve two lines closer than roughly 0.1 eV (about 800 cm⁻¹); a short pulse is a poor tool for selecting one resonance among close ones.
- **8.** The coefficients are 1 + 0.2 = 1.2 for σ⁺ and 1 − 0.2 = 0.8 for σ⁻, so (with the common factor 1/√2 squared, a divide-by-2) the weights are 1.2²/2 : 0.8²/2 = 0.72 : 0.32, which add to 1.04 = 1² + 0.2². Dividing by that total gives 0.72/1.04 : 0.32/1.04 ≈ **69% : 31%**.
- **P1.** *E* = 1239.84/254 ≈ **4.88 eV**; ν̃ = 10⁷/254 ≈ **39,400 cm⁻¹**.
- **P2.** One cycle at 800 nm lasts λ/*c* = 800 × 10⁻⁹ / 2.998 × 10⁸ ≈ 2.67 fs, so 10 fs is about **3.7 cycles**. Using Δν · *T* ~ 1 (a pulse of *N* cycles has relative width ~1/*N*), the rough rule gives a spectral width of about 1/3.7 ≈ 27% of the center frequency (about 200 nm). Laser makers quote 10 fs as an intensity FWHM; for a smooth (Gaussian) pulse the precise rule Δν · Δ*t* ≈ 0.441 gives Δν ≈ 44 THz, about **12%** of the 375 THz carrier, or roughly 94 nm: a very broadband pulse. The rough rule overestimates by about a factor of 2, within its factor of 2–3, because the FWHM is shorter than the pulse's full length.

</details>

## References {#references}

Original papers and accessible reviews cited in this chapter. Links open the paper through its DOI.

- S. A. Aljunid et al., "Excitation of a single atom with exponentially rising light pulses," *Phys. Rev. Lett.* 111, 103001 (2013). [doi:10.1103/PhysRevLett.111.103001](https://doi.org/10.1103/PhysRevLett.111.103001)
- R. A. Beth, "Mechanical detection and measurement of the angular momentum of light," *Phys. Rev.* 50, 115 (1936). [doi:10.1103/PhysRev.50.115](https://doi.org/10.1103/PhysRev.50.115)
- N. Bohr, "On the constitution of atoms and molecules," *Phil. Mag.* 26, 1 (1913). [doi:10.1080/14786441308634955](https://doi.org/10.1080/14786441308634955)
- A. Einstein, "Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt" [On a heuristic point of view concerning the production and transformation of light], *Ann. Phys.* 322, 132 (1905). [doi:10.1002/andp.19053220607](https://doi.org/10.1002/andp.19053220607)
- D. Gabor, "Theory of communication. Part 1: The analysis of information," *J. Inst. Electr. Eng. III* 93, 429 (1946). [doi:10.1049/ji-3-2.1946.0074](https://doi.org/10.1049/ji-3-2.1946.0074)
- M. Göppert-Mayer, "Über Elementarakte mit zwei Quantensprüngen" [On elementary processes with two quantum jumps], *Ann. Phys.* 401, 273 (1931). [doi:10.1002/andp.19314010303](https://doi.org/10.1002/andp.19314010303)
- W. Heisenberg, "Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik" [On the physical content of quantum-theoretical kinematics and mechanics], *Z. Phys.* 43, 172 (1927). [doi:10.1007/BF01397280](https://doi.org/10.1007/BF01397280)
- E. H. Kennard, "Zur Quantenmechanik einfacher Bewegungstypen" [On the quantum mechanics of simple types of motion], *Z. Phys.* 44, 326 (1927). [doi:10.1007/BF01391200](https://doi.org/10.1007/BF01391200)
- J. C. Maxwell, "A dynamical theory of the electromagnetic field," *Phil. Trans. R. Soc. Lond.* 155, 459 (1865). [doi:10.1098/rstl.1865.0008](https://doi.org/10.1098/rstl.1865.0008)
- M. Planck, "Ueber das Gesetz der Energieverteilung im Normalspectrum" [On the law of energy distribution in the normal spectrum], *Ann. Phys.* 309, 553 (1901). [doi:10.1002/andp.19013090310](https://doi.org/10.1002/andp.19013090310)
- J. H. Poynting, "On the transfer of energy in the electromagnetic field," *Phil. Trans. R. Soc. Lond.* 175, 343 (1884). [doi:10.1098/rstl.1884.0016](https://doi.org/10.1098/rstl.1884.0016)
- J. H. Poynting, "The wave motion of a revolving shaft, and a suggestion as to the angular momentum in a beam of circularly polarised light," *Proc. R. Soc. Lond. A* 82, 560 (1909). [doi:10.1098/rspa.1909.0060](https://doi.org/10.1098/rspa.1909.0060)
- A. Sommerfeld, "Zur Quantentheorie der Spektrallinien" [On the quantum theory of spectral lines], *Ann. Phys.* 356, 1 (1916). [doi:10.1002/andp.19163561702](https://doi.org/10.1002/andp.19163561702)
- M. Stobińska, G. Alber, and G. Leuchs, "Perfect excitation of a matter qubit by a single photon in free space," *EPL* 86, 14007 (2009). [doi:10.1209/0295-5075/86/14007](https://doi.org/10.1209/0295-5075/86/14007)
- V. Weisskopf and E. Wigner, "Berechnung der natürlichen Linienbreite auf Grund der Diracschen Lichttheorie" [Calculation of the natural line width on the basis of Dirac's theory of light], *Z. Phys.* 63, 54 (1930). [doi:10.1007/BF01336768](https://doi.org/10.1007/BF01336768)
