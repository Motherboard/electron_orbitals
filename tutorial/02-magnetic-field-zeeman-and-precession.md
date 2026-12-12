# 2. Magnetic Fields, the Zeeman Effect & Larmor Precession

Turning up the **Field B<sub>z</sub>** slider switches on a uniform magnetic field **B** = *B*<sub>*z*</sub> **ẑ** along the *z*-axis, the **quantization axis** that defines the magnetic quantum number *m* ([§1.2](tut:01#axis-eigenstates)). The field does two things. It **shifts orbital energies** in proportion to *m*, so the 2*l* + 1 orbitals of a subshell (*m* = −*l*, …, +*l*) no longer share one energy: this is the **Zeeman effect** ([Zeeman 1897a](https://doi.org/10.1080/14786449708620985)), which splits spectral lines. It also makes probability **circulate** around the field axis at the **Larmor frequency**. Together they make superposition patterns rotate (§2.3) and open new transitions between orbitals of the same shell, which [Chapter 5](tut:05) drives with resonant pulses (§5.4).

> **In a Nutshell:**
> - An electron with orbital angular momentum is a tiny **current loop**, and therefore a tiny **magnet**. Because the electron is negative, its magnet points *opposite* to **L**.
> - In a field *B*<sub>*z*</sub>, each orbital's energy shifts by *m* × μ<sub>B</sub>*B*<sub>*z*</sub> (where μ<sub>B</sub> is the Bohr magneton, equal to ½ in atomic units): a *p* level splits into three, a *d* level into five (the **Zeeman effect**). This is why *m* is called the "magnetic" quantum number.
> - The field also makes probability **circulate** around the field axis at the **Larmor frequency**. Even a spherical 1s cloud carries a small current that opposes the field: **diamagnetism**, the origin of NMR shielding.
> - A superposition such as 2p<sub>*x*</sub> **rotates** around the field axis at the Larmor frequency, the same *B*<sub>*z*</sub>/2 as the spacing between neighbouring Zeeman levels (§2.3).
> - The field opens **transitions inside one shell** (in hydrogen, e.g. between 2s and 2p, equal in energy without a field). A resonant wave at the matching frequency can drive them ([Chapter 5](tut:05), §5.4).
> - The fields used in the demos (tens of thousands of tesla) are far beyond any lab magnet. They are chosen so the effects show on screen ([Units, the spinless model, and how to read the boxes](tut:02#box-ch2-read-first)).
>
> **First read:** the main text and demos of §2.0–2.3; open a **Level 1 · Picture** box for the picture behind a result. <!-- lint-ignore: level-ref -->

<details>
<summary>Level 1 · Picture: units, the spinless model, and how to read the boxes {#box-ch2-read-first}</summary>

**Atomic units throughout.** Equations use the **Hartree atomic units** of Chapter 1, in which *ħ*, *m*<sub>e</sub>, *e* and 4πε₀ are all set to 1, unless they are marked **(SI)**. Energy is measured in **hartrees** (**Ha**, 1 Ha ≈ 27.2114 eV) and length in Bohr radii (*a*₀ ≈ 0.5292 Å). The atomic unit of magnetic field is huge: **1 a.u. = 2.3505 × 10⁵ T** (CODATA 2018 value, as used by the app; [Tiesinga et al. 2021](https://doi.org/10.1103/RevModPhys.93.025010)).

**Field scales in the demos.** The fields used in the demos (tens of thousands of tesla) are far beyond any lab magnet. They are chosen so the effects are visible on screen. By default the slider stays within ±20 T, a range that laboratory magnets can reach. The demos switch on its **Toy range**, a much wider setting in atomic units that is meant only for visualization.

**Spinless orbital model.** Electron spin is ignored here. The chapter covers only what the field does to the electron's *orbital* motion: the energy shifts (the orbital, or "normal", Zeeman effect) and the currents the field induces (diamagnetism). The spin note in [Laboratory scales and the limits of this model](tut:02#box-ch2-lab-scales) (§2.2) says what real atoms add.

**How to read the boxes.** The main text gives each result and what it means. Click a **Level 1 · Picture** box for the physical picture without algebra, a **Level 2 · Key idea** box inside it for the argument in a few key equations, and a **Level 3 · Full derivation** box for every algebraic step starting from the tools you need (with links to the [Math Toolkit](tut:08)). <!-- lint-ignore: level-ref -->

</details>

---

## 2.0 Magnetism Primer (What You Need from Physics) {#magnetism-primer}

- **Magnetic field and the Lorentz force:** a magnetic field **B** (unit: tesla, T) pushes a *moving* charge at right angles to both its velocity and the field; the **right-hand rule** gives the direction, reversed for the negative electron. The force bends the path but does no work.

```figure
{"kind": "cross-product", "caption": "Let a be the electron velocity v and b the field B. The cross product v × B stands perpendicular to both. For the electron (charge −e) the force points opposite to v × B; either way it only bends the path. Its size is largest at 90 degrees and zero when v is along B.", "angle": 90}
```

- **A current loop is a magnet:** its **magnetic dipole moment** points perpendicular to the loop, and in a field its energy is lowest when the moment lines up with **B**, like a compass needle ([The right-hand rule, current loops and the orbiting electron's magnet](tut:02#box-ch2-current-loop)).
- **An orbiting electron is a current loop:** so an electron with orbital angular momentum **L** is a tiny magnet, pointing *opposite* to **L** because the electron is negative. Its natural unit is the **Bohr magneton**, μ<sub>B</sub> ≈ 9.274 × 10⁻²⁴ J/T (5.788 × 10⁻⁵ eV/T).
- **Preview of the Zeeman effect:** in a field *B*<sub>*z*</sub> that magnet's energy is +*m* μ<sub>B</sub> *B*<sub>*z*</sub>, so orbitals with different *m* now have different energies (derived in §2.2).
- **Torque and precession:** a field also *twists* a magnet toward alignment; because the orbiting electron carries angular momentum, **L** instead wheels around the field like a tilted spinning top: **Larmor precession**, at about 2π × 14.0 GHz per tesla for every orbit and tilt ([Larmor 1897](https://doi.org/10.1080/14786449708621095)). Watch it in [§2.3](tut:02#larmor-superpositions).
- **Lenz's law and diamagnetism:** when a field is switched on, charges circulate so that the field they create *opposes* the change. In atoms this **diamagnetism** makes nuclei "see" slightly less than the applied field: the origin of NMR **chemical shielding**. In aromatic molecules the π electrons' **ring current** moves benzene's protons downfield, to about 7.3 ppm ([A spinning top, Lenz's law and aromatic ring currents](tut:02#box-ch2-precession-lenz)).
- **The vector potential A (used from §2.1 on):** the Schrödinger equation brings in the field through a helper field **A**, the **vector potential**; for a uniform field along *z* it is a whirlpool around the *z*-axis that grows with distance ([The vector potential as a whirlpool](tut:02#box-ch2-vector-potential)). Of the many equivalent choices of **A** (**gauges**) we use the **symmetric gauge**, centred on the nucleus.

<details>
<summary>Level 1 · Picture: the right-hand rule, current loops and the orbiting electron's magnet {#box-ch2-current-loop}</summary>

**The Lorentz force.** To find the direction of **v** × **B**, use the **right-hand rule**: point your fingers along the first vector (**v**), curl them toward the second (**B**), and your thumb gives **v** × **B**. For a negative charge such as the electron, the force points the opposite way. The force is perpendicular to the velocity, so it bends the path but does no work. Typical scales: Earth's field ≈ 50 μT, a fridge magnet ≈ 5 mT, an NMR magnet about 2–28 T.

**A current loop.** A loop of current has a **magnetic dipole moment** that grows with the current and with the area the loop encloses. It points perpendicular to the loop by the right-hand rule (curl your fingers along the conventional current; your thumb gives **μ**). In a field its energy is lowest when **μ** lines up with **B**, like a compass needle.

**An orbiting electron.** An electron circling at speed *v* on a radius *r* passes each point of its circle once every 2π*r*/*v*, so it makes a small current around the area of its orbit. A faster or wider orbit makes a bigger magnet, and also carries more angular momentum, in the same proportion: the magnet is proportional to **L**. Because the electron's charge is negative, the magnet points *opposite* to **L**. Quantum mechanics keeps the same ratio, and the step of the orbital magnet from one *m* to the next is the **Bohr magneton** μ<sub>B</sub>.

<details>
<summary>Level 2 · Key idea: the Lorentz force and the orbital magnetic moment {#box-ch2-orbital-moment-key}</summary>

**Lorentz force.** A magnetic field **B** pushes on a *moving* charge *q* with force

> **F** = *q* **v** × **B** &nbsp;&nbsp; (SI)

(a **cross product**: a vector perpendicular to both **v** and **B**, see [T9 · Cross product & angular momentum](tut:08#T9)). For the electron, *q* = −*e*.

**A current loop is a magnet.** A loop carrying current *I* around area 𝒜 (a script A, used only for this area) has **magnetic dipole moment** μ = *I*𝒜, pointing perpendicular to the loop. In a field, its energy is

> *U* = −**μ** · **B** &nbsp;&nbsp; (SI)

lowest when **μ** lines up with **B**.

**An orbiting electron is a current loop.** An electron (charge −*e*) circling at speed *v* on a radius *r* passes each point of its circle once every 2π*r*/*v*. So it makes a current of size *ev*/(2π*r*) around the area 𝒜 = π*r*², and \|μ\| = *I*𝒜 = *evr*/2. Since its angular momentum is *L* = *m*<sub>e</sub>*vr*, this gives

> **μ** = −(*e*/2*m*<sub>e</sub>) **L** &nbsp;&nbsp; (SI)

The minus sign is there because the electron's charge is negative, so the magnet points *opposite* to **L**. Quantum mechanics keeps the same ratio: with *L*<sub>*z*</sub> = *mħ*, μ<sub>*z*</sub> = −*m* μ<sub>B</sub> (Chapter 1 derives this from the probability current in [The magnetic moment of a probability current](tut:01#box-flow-magnet-key)), where the **Bohr magneton** is μ<sub>B</sub> = *eħ*/(2*m*<sub>e</sub>) = 9.274 × 10⁻²⁴ J/T = 5.788 × 10⁻⁵ eV/T.

**Preview of the Zeeman effect.** Plugging μ<sub>*z*</sub> into *U* = −μ<sub>*z*</sub>*B*<sub>*z*</sub> gives

> *U* = +*m* μ<sub>B</sub> *B*<sub>*z*</sub> &nbsp;&nbsp; (SI)

Orbitals with different *m* now have different energies. §2.2 derives the same result from the Schrödinger equation, in [L̂_z = −i ∂/∂φ and the energy shift](tut:02#box-lz-zeeman).

</details>

</details>

<details>
<summary>Level 1 · Picture: a spinning top, Lenz's law and aromatic ring currents {#box-ch2-precession-lenz}</summary>

**Torque and precession.** A field also *twists* a magnet toward alignment. This twist is the **torque** **μ** × **B**. A compass needle simply swings into line. The orbiting electron, however, carries angular momentum, so the twist instead makes **L** wheel around the field direction. A tilted spinning top does the same: it circles around the vertical instead of falling over. This motion is **Larmor precession**. Its rate is the **Larmor frequency** ω<sub>Larmor</sub> = *eB*/(2*m*<sub>e</sub>) ≈ 2π × 14.0 GHz per tesla, and it is the same for every orbit and every tilt ([Larmor 1897](https://doi.org/10.1080/14786449708621095)). You can watch it in [§2.3](tut:02#larmor-superpositions); the derivation is in [Component proofs, Larmor precession, and parity of L](tut:08#box-t9-larmor).

**Lenz's law and diamagnetism.** When a magnetic field is switched on, charges respond by circulating so that the field they create *opposes* the change. In atoms this induced circulation is **diamagnetism**; it makes nuclei "see" slightly less than the applied field, which is the origin of NMR **chemical shielding**. Aromatic molecules show the effect most strikingly. The field drives the π electrons around the ring, a **ring current**, partly through the field's own term in the current (§2.1) and partly by slightly mixing the orbitals. The ring current's magnet opposes the applied field inside the ring and adds to it just outside. So benzene's protons, which sit outside the ring, appear at about 7.3 ppm in ¹H NMR, downfield of ordinary C=C protons (about 5–6 ppm). In the large ring of [18]annulene the protons pointing *into* the ring appear near −3 ppm, while those on the outside sit near +9 ppm.

</details>

<details>
<summary>Level 1 · Picture: the vector potential as a whirlpool {#box-ch2-vector-potential}</summary>

**The vector potential A.** The Schrödinger equation does not use **B** directly. It uses a helper field **A**, the **vector potential**. Two terms are needed to define it. The **magnetic flux** through a loop measures how much field passes through it; for a flat loop facing a uniform field it is field × area. The **circulation** of **A** around a closed loop is (the part of **A** that points along the path) × (step length), added up all the way round. The defining rule of **A** is that its circulation around any loop equals the flux through that loop (see [curl as circulation around a small loop](tut:08#box-t2-stokes)).

**The result for a uniform field.** For a field along *z*, a whirlpool around the *z*-axis does the job. On a circle of radius ρ<sub>cyl</sub> (the distance from the *z*-axis), **A** points around the circle with size *A*, so its circulation is *A* × 2πρ<sub>cyl</sub>. The flux through the circle is *B*<sub>*z*</sub> × πρ<sub>cyl</sub>². Setting the two equal gives *A* = ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>: **A** swirls around the axis and grows linearly with the distance from it.

**Gauges.** Many different **A** fields describe the same **B**, and picking one is called choosing a **gauge**. Everything measurable (energies, \|ψ\|², the probability current) comes out the same in every gauge. We use the **symmetric gauge**, the whirlpool centred on the nucleus, because it keeps the atom's symmetry around the *z*-axis, so the orbitals keep their *m* labels.

</details>

---

## 2.1 How the Field Enters the Schrödinger Equation: Vector Potential **A** & Probability Flow

**The result.** Quantum mechanics brings in the field through the **vector potential A** of §2.0. The rule that does this, **minimal coupling**, adds **A** to the electron's velocity, because switching on **B** briefly creates an electric field that pushes the electron ([Larmor's theorem, the v × B force, and why A sits inside the momentum](tut:02#box-ch2-larmor-picture)).

The energy then has three terms: the zero-field atom; the **paramagnetic** (or linear Zeeman) term, the orbital magnet's energy from §2.0; and the **diamagnetic** term, always positive and growing with the square of the field. The app keeps the first two by default; the **B² term** checkbox adds the third. [Three energy terms and an added whirl](tut:02#box-ch2-three-terms) gives the formulas. In words:
1. **Zeeman energy shift:** each sublevel shifts by *m* times *B*<sub>*z*</sub>/2 (§2.2).
2. **Added Larmor flow:** the extra **A** turns everything around the *z*-axis at the **Larmor angular frequency**, ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2 in atomic units (*eB*<sub>*z*</sub>/(2*m*<sub>e</sub>) in SI), equal to the Zeeman step.

<details>
<summary>Level 1 · Picture: three energy terms and an added whirl {#box-ch2-three-terms}</summary>

**A** points *around* the *z*-axis (counterclockwise seen from +*z*), and at a distance ρ<sub>cyl</sub> from the axis its size is ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>, exactly the size found in §2.0. So **A** is a gentle whirlpool around the field axis that grows linearly with distance.

Minimal coupling puts **A** into the kinetic energy. Expanding the kinetic energy splits the energy into three terms, and (in atomic units) **A** is added to the velocity of the probability flow, the **probability-current flow** that carries the dots.

The middle term is the orbital magnet's energy −**μ** · **B** from §2.0. It is called the **paramagnetic** (or linear Zeeman) term. The last term is the **diamagnetic** term. It is always positive, and it grows as *B*<sub>*z*</sub>² and with distance from the axis. The word "diamagnetic" names two related things in this chapter. One is this energy term, which grows as *B*<sub>*z*</sub>² and is off by default. The other is the circulation the field induces in the 1s electron, which grows as *B*<sub>*z*</sub> and is always on (see "Two Striking Flow Effects" below). Both come from the same **A**. By default the app keeps the first two terms; the **B² term** checkbox adds the third (§2.2 sizes it; Chapter 9 covers strong fields).

<details>
<summary>Level 2 · Key idea: the Hamiltonian and the flow velocity in a field {#box-ch2-hamiltonian-key}</summary>

For our uniform field we use the symmetric gauge

> **A**(**r**) = ½ (**B** × **r**) = ½ *B*<sub>*z*</sub>(−*y* **x̂** + *x* **ŷ**) = ½ *B*<sub>*z*</sub> ρ<sub>cyl</sub> **φ̂** &nbsp;&nbsp; (a.u.)

Here ρ<sub>cyl</sub> = √(*x*² + *y*²) is the distance from the *z*-axis and **φ̂** is the unit vector pointing *around* the *z*-axis (counterclockwise seen from +*z*).

In a field, the electron's velocity is no longer **p̂**/*m*<sub>e</sub>, where **p̂** is Chapter 1's momentum operator. It is (**p̂** + *e***A**)/*m*<sub>e</sub> instead. The reason is that switching on **B** briefly creates an electric field that pushes the electron. That push changes mass times velocity by *e***A** but leaves the momentum **p̂** unchanged, so afterwards mass times velocity is **p̂** + *e***A**. So the kinetic energy **p̂**²/(2*m*<sub>e</sub>) becomes (**p̂** + *e***A**)²/(2*m*<sub>e</sub>). Expanding the square splits the energy into three terms, and (in atomic units) **A** is added to the velocity of the probability flow:

> *Ĥ* = *Ĥ*₀ + ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub> + ⅛ *B*<sub>*z*</sub>² ρ<sub>cyl</sub>² &nbsp;&nbsp; (a.u.)
>
> *Ĥ* = *Ĥ*₀ + (*e*/2*m*<sub>e</sub>) *B*<sub>*z*</sub> *L̂*<sub>*z*</sub> + (*e*²*B*<sub>*z*</sub>²/8*m*<sub>e</sub>) ρ<sub>cyl</sub>² &nbsp;&nbsp; (SI)
>
> **v**(**r**, *t*) = **J**/\|ψ\|² = Im(∇ψ/ψ) + **A**(**r**) &nbsp;&nbsp; (a.u.)

*Ĥ*₀ = ½**p̂**² − 1/*r* is the zero-field hydrogen Hamiltonian, and *L̂*<sub>*z*</sub> is the *z*-component of orbital angular momentum (on an orbital ψ<sub>*nlm*</sub> its value is *m*, or *mħ* in SI). **J** is the probability current of Chapter 1, and Im(∇ψ/ψ) is Chapter 1's flow velocity, so **v** is the **probability-current flow** that carries the dots. By default the app keeps the first two terms of *Ĥ*.

The two results of §2.1 in symbols:
1. **Zeeman energy shift:** the ½*B*<sub>*z*</sub>*L̂*<sub>*z*</sub> term shifts each sublevel by *m* times *B*<sub>*z*</sub>/2: *E*<sub>*nlm*</sub> = *E*<sub>*n*</sub> + *m* (*B*<sub>*z*</sub> / 2) (§2.2). The step *B*<sub>*z*</sub>/2 equals the Larmor frequency of item 2.
2. **Added Larmor flow:** the extra **A** in the flow velocity turns everything around the *z*-axis at ω<sub>Larmor</sub> = *B*<sub>*z*</sub> / 2 (atomic units), or ω<sub>Larmor</sub> = *eB*<sub>*z*</sub> / (2*m*<sub>e</sub>) (SI units).

Full algebra: [Stored momentum, minimal coupling, Zeeman term, and Larmor flow](tut:02#box-minimal-coupling).

</details>

</details>

<details>
<summary>Level 1 · Picture: Larmor's theorem, the v × B force, and why A sits inside the momentum {#box-ch2-larmor-picture}</summary>

**Larmor's theorem (the merry-go-round analogy).** Take an electron bound by a spherically symmetric Coulomb pull and switch on a weak uniform magnetic field **B**. Larmor's theorem says the new motion is just the old zero-field motion **plus a steady rigid rotation around B** at the Larmor frequency ([Larmor 1897](https://doi.org/10.1080/14786449708621095)).

*Why it works:* imagine standing on a merry-go-round turning around the field axis. Any moving object on a turntable feels a sideways **Coriolis force** perpendicular to its velocity, which has the same geometric shape as the magnetic Lorentz force. A turning frame gives a sideways push of size 2 × mass × (turning rate) × (speed across the field axis). The magnetic push has size charge × field × (the same speed). The speed drops out, so the pushes cancel for motion in any direction when the turning rate is the electron's charge times the field, divided by twice its mass. A free electron (no nucleus) circles in the same field at the **cyclotron frequency**, charge times field divided by mass, so the Larmor rate is exactly **half** the cyclotron frequency.

When the pushes cancel, only a tiny leftover pull toward the field axis remains, proportional to the field squared. On the merry-go-round the electron therefore moves just as if there were no magnetic field; viewed from the lab, that motion is carried around at the Larmor rate.

**Which way does v × B point?** Use the right-hand rule of [§2.0](tut:02#magnetism-primer); its figure shows the cross product. The same rule gives the direction of orbital angular momentum **L** for a circulating electron.

**Why A enters the momentum ("stored momentum").** Switching on a magnet creates an electric field that loops around the field lines (Faraday's law of induction). Picture a charge sitting still while the magnet ramps up. The looping electric field gives it a sideways kick, and the kick grows in step with the vector potential **A**. So the charge's ordinary momentum (mass × velocity) changes during the ramp, while a second quantity, charge × **A**, changes by exactly the opposite amount. Their sum stays fixed; think of charge × **A** as momentum stored in the field. That fixed sum is what quantum mechanics calls the momentum, which is why a magnetic field enters through the momentum (**minimal coupling**).

Apply this to a 1s electron, which has no flow before the field is switched on. Afterwards it drifts smoothly with the whirlpool **A**. That drift is the rigid Larmor whirl of the demo "Rigid Larmor rotation of 1s in B_z > 0" in "Two Striking Flow Effects". It is exactly the diamagnetic current that Lenz's law predicts.

<details>
<summary>Level 2 · Key idea: from minimal coupling to the Zeeman term and Larmor flow</summary>

**Stored momentum.** While the magnet ramps up, the changing vector potential induces an electric field **ℰ** = −∂**A**/∂*t* (Faraday's law written with **A**). Its kick changes the mechanical momentum *m*<sub>e</sub>**v** of a charge *q* by exactly −*q* times the change in **A**, so the sum below never changes. This conserved sum is the **canonical momentum**, and it is the momentum that quantum mechanics writes as **p̂** = −*iħ*∇:

> **p** = *m*<sub>e</sub>**v** + *q***A**, &nbsp; so &nbsp; **v** = (**p̂** − *q***A**)/*m*<sub>e</sub> &nbsp;&nbsp; (SI)

**Minimal coupling.** For the electron in atomic units (*q* = −1, *m*<sub>e</sub> = 1) the kinetic energy ½**v**² becomes ½(**p̂** + **A**)². We take **A** = ½(**B** × **r**). It has the right swirl: its **curl** ∇ × **A**, the circulation of §2.0 per unit loop area, equals **B** (see [circulation, Stokes' theorem, and the enclosed flux](tut:08#box-t2-circulation)). It also has no net outflow (∇ · **A** = 0). Expanding the square then splits the Hamiltonian into three parts: the zero-field atom *Ĥ*₀; the linear Zeeman term, using **A** · **p̂** = ½*B*<sub>*z*</sub>*L̂*<sub>*z*</sub> (*L̂*<sub>*z*</sub> is the *z*-component of angular momentum); and the quadratic diamagnetic term ½**A**² = ⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>²:

> *Ĥ* = ½ (**p̂** + **A**)² − 1/*r* = *Ĥ*₀ + ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub> + ⅛ *B*<sub>*z*</sub>² ρ<sub>cyl</sub>² &nbsp;&nbsp; (a.u.)

**Current and flow.** Repeating Chapter 1's continuity calculation with the extra −*i***A** · ∇ψ term adds \|ψ\|²**A** to the probability current **J** (the real, potential-like ½**A**² term cancels, just as the Coulomb term does):

> **J** = Im(ψ\* ∇ψ) + \|ψ\|² **A**, &nbsp;&nbsp; **v** = **J**/\|ψ\|² = Im(∇ψ/ψ) + **A** &nbsp;&nbsp; (a.u.)

Since **A** = ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>**φ̂**, dividing the tangential speed ½*B*<sub>*z*</sub>ρ<sub>cyl</sub> by the radius ρ<sub>cyl</sub> gives the same angular velocity ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2 at every radius.

**Larmor's theorem.** Classically the same rate appears on the merry-go-round: a frame turning at angular velocity **Ω** adds a Coriolis force −2*m*<sub>e</sub>**Ω** × **v**, and the magnetic force *q***v** × **B** = −*q***B** × **v** has the same shape. They cancel when

> 2*m*<sub>e</sub>**Ω** = −*q***B**, &nbsp; i.e. &nbsp; Ω = *eB*<sub>*z*</sub>/(2*m*<sub>e</sub>) for the electron (*q* = −*e*) &nbsp;&nbsp; (SI)

which is *B*<sub>*z*</sub>/2 in atomic units and half the free-electron cyclotron frequency *eB*<sub>*z*</sub>/*m*<sub>e</sub>. Full algebra: [Stored momentum, minimal coupling, Zeeman term, and Larmor flow](tut:02#box-minimal-coupling).

<details>
<summary>Level 3 · Full derivation: stored momentum, minimal coupling, Zeeman term, and Larmor flow {#box-minimal-coupling}</summary>

**You need:** [T2 · Partial derivatives & ∇](tut:08#T2) (divergence product rule ∇ · (*f***A**) = ∇*f* · **A** + *f* ∇ · **A**, gradient product rule ∇(ψ\*ψ) = ψ\*∇ψ + ψ∇ψ\*, and curl (∇ × **A**)<sub>*z*</sub> = ∂*A*<sub>*y*</sub>/∂*x* − ∂*A*<sub>*x*</sub>/∂*y*), [T9 · Cross product & angular momentum](tut:08#T9) (**x̂** × **ŷ** = **ẑ** cyclically, **b** × **a** = −**a** × **b**, and *L̂*<sub>*z*</sub> = *xp̂*<sub>*y*</sub> − *yp̂*<sub>*x*</sub>), Chapter 1's continuity equation ∂\|ψ\|²/∂*t* + ∇ · **J** = 0 with **J** = Im(ψ\*∇ψ) at zero field, and two quoted classical results: Faraday's law written with the vector potential, **ℰ** = −∂**A**/∂*t* (for a field with no electrostatic part), and the **Coriolis force** −2*m* **Ω** × **v** felt by a mass *m* moving at velocity **v** in a frame that turns at angular velocity **Ω**.

**Step 1 — why A sits inside the momentum (SI).** Let a charge *q* sit almost still at a fixed point while the magnet is switched on. Newton's law with the induced field gives *d*(*m*<sub>e</sub>**v**)/*dt* = *q***ℰ** = −*q* ∂**A**/∂*t*. Because the charge barely moves, ∂**A**/∂*t* at its position is the full rate of change of **A** there, so

> *d*(*m*<sub>e</sub>**v** + *q***A**)/*dt* = 0 &nbsp;&nbsp; (SI)

The **canonical momentum** **p** = *m*<sub>e</sub>**v** + *q***A** is conserved during the switch-on; a charge that started at rest with **A** = **0** ends with *m*<sub>e</sub>**v** = −*q***A**. Quantum mechanics represents the canonical momentum by **p̂** = −*iħ*∇, so the velocity is (**p̂** − *q***A**)/*m*<sub>e</sub> and the kinetic energy ½*m*<sub>e</sub>**v**² becomes (**p̂** − *q***A**)²/(2*m*<sub>e</sub>): this replacement is **minimal coupling**. In atomic units the electron has *q* = −1 and *m*<sub>e</sub> = 1, so the Hamiltonian is

> *Ĥ* = ½ (**p̂** + **A**)² − 1/*r*, &nbsp;&nbsp; **p̂** = −*i*∇ &nbsp;&nbsp; (a.u.)

**Step 2 — check that A gives the right B.** First the cross product, using **ẑ** × **x̂** = **ŷ**, **ẑ** × **ŷ** = −**x̂**, **ẑ** × **ẑ** = 0:

> **B** × **r** = *B*<sub>*z*</sub> **ẑ** × (*x* **x̂** + *y* **ŷ** + *z* **ẑ**) = *B*<sub>*z*</sub>(*x* **ŷ** − *y* **x̂**), &nbsp; so &nbsp; **A** = ½ *B*<sub>*z*</sub> (−*y* **x̂** + *x* **ŷ**) &nbsp;&nbsp; (a.u.)

Now the curl. Because *A*<sub>*z*</sub> = 0 and neither *A*<sub>*x*</sub> nor *A*<sub>*y*</sub> depends on *z*, the *x*- and *y*-components of ∇ × **A** vanish. The *z*-component is (∇ × **A**)<sub>*z*</sub> = ∂*A*<sub>*y*</sub>/∂*x* − ∂*A*<sub>*x*</sub>/∂*y* = ½ *B*<sub>*z*</sub> − (−½ *B*<sub>*z*</sub>) = *B*<sub>*z*</sub>. ✓ The divergence (net outflow) is zero: ∇ · **A** = ∂*A*<sub>*x*</sub>/∂*x* + ∂*A*<sub>*y*</sub>/∂*y* = ½ *B*<sub>*z*</sub>(−∂*y*/∂*x* + ∂*x*/∂*y*) = 0. We will use ∇ · **A** = 0 in Steps 4 and 7.

**Step 3 — expand the square, keeping the order.** **p̂** is a derivative, so it acts on everything to its right. Acting on a wavefunction ψ:

> (**p̂** + **A**)·(**p̂** + **A**)ψ = **p̂**·(**p̂**ψ) + **p̂**·(**A**ψ) + **A**·(**p̂**ψ) + **A**·**A**ψ &nbsp;&nbsp; (a.u.)

so *Ĥ* = ½ **p̂**² + ½(**p̂** · **A** + **A** · **p̂**) + ½ **A**² − 1/*r*.

**Step 4 — the middle terms are equal.** Use the divergence product rule ∇ · (*f***A**) = ∇*f* · **A** + *f* ∇ · **A** (with *f* = ψ) and then ∇ · **A** = 0:

> **p̂** · (**A**ψ) = −*i*∇ · (**A**ψ) = −*i*(∇ · **A**)ψ − *i***A** · (∇ψ) = −*i***A** · ∇ψ = **A** · (**p̂**ψ) &nbsp;&nbsp; (a.u.)

Thus **p̂** · **A** + **A** · **p̂** = 2 **A** · **p̂**.

**Step 5 — A · p̂ is the angular momentum.** Insert the components of **A**:

> **A** · **p̂** = ½ *B*<sub>*z*</sub>(−*y p̂*<sub>*x*</sub> + *x p̂*<sub>*y*</sub>) = ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub> &nbsp;&nbsp; (a.u.)

because the *z*-component of **L̂** = **r** × **p̂** is *L̂*<sub>*z*</sub> = *x p̂*<sub>*y*</sub> − *y p̂*<sub>*x*</sub>.

**Step 6 — the A² term.** **A**² = ¼ *B*<sub>*z*</sub>² (*y*² + *x*²) = ¼ *B*<sub>*z*</sub>² ρ<sub>cyl</sub>², so ½ **A**² = ⅛ *B*<sub>*z*</sub>² ρ<sub>cyl</sub>². Collecting Steps 3–6:

> *Ĥ* = *Ĥ*₀ + ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub> + ⅛ *B*<sub>*z*</sub>² ρ<sub>cyl</sub>² &nbsp;&nbsp; (a.u.)

**Step 7 — the probability current with A.** We redo Chapter 1's continuity derivation, now with the two new **A**-terms. From Steps 4–6, *Ĥ* acting on ψ is

> *Ĥ*ψ = −½ ∇²ψ − *i* **A** · ∇ψ + ½ **A**²ψ − ψ/*r* &nbsp;&nbsp; (a.u.)

The two middle terms, −*i* **A** · ∇ψ and ½ **A**²ψ, are new; the other two are exactly Chapter 1's. Multiply the Schrödinger equation *i* ∂ψ/∂*t* = *Ĥ*ψ by −*i* (since 1/*i* = −*i*):

> ∂ψ/∂*t* = (*i*/2) ∇²ψ − **A** · ∇ψ − (*i*/2) **A**²ψ + *i*ψ/*r* &nbsp;&nbsp; (a.u.)

Take the complex conjugate (**A**, **A**² and 1/*r* are real, so only *i* → −*i* changes):

> ∂ψ\*/∂*t* = −(*i*/2) ∇²ψ\* − **A** · ∇ψ\* + (*i*/2) **A**²ψ\* − *i*ψ\*/*r* &nbsp;&nbsp; (a.u.)

The product rule gives ∂\|ψ\|²/∂*t* = ∂(ψ\*ψ)/∂*t* = ψ\* ∂ψ/∂*t* + ψ ∂ψ\*/∂*t*. Collect the terms in four groups:
- **∇² terms:** (*i*/2)(ψ\*∇²ψ − ψ∇²ψ\*). This is exactly Chapter 1's term, which equals −∇ · Im(ψ\*∇ψ).
- **1/*r* terms:** *i*ψ\*ψ/*r* − *i*ψψ\*/*r* = 0. Any real potential cancels, as in Chapter 1.
- **New term 1, A²:** −(*i*/2)**A**²\|ψ\|² + (*i*/2)**A**²\|ψ\|² = 0. It is real and potential-like, so it cancels too.
- **New term 2, A · ∇:** −ψ\* **A** · ∇ψ − ψ **A** · ∇ψ\* = −**A** · (ψ\*∇ψ + ψ∇ψ\*) = −**A** · ∇\|ψ\|² (the ordinary product rule ∇(ψ\*ψ) = ψ\*∇ψ + ψ∇ψ\*, read backwards).

The last term is not yet a divergence. Use the product rule of Step 4 again with *f* = \|ψ\|²: ∇ · (\|ψ\|²**A**) = ∇\|ψ\|² · **A** + \|ψ\|² ∇ · **A** = **A** · ∇\|ψ\|², since ∇ · **A** = 0. So new term 2 is −∇ · (\|ψ\|²**A**). Altogether

> ∂\|ψ\|²/∂*t* = −∇ · [ Im(ψ\*∇ψ) + \|ψ\|² **A** ] &nbsp;&nbsp; (a.u.)

which is the continuity equation ∂\|ψ\|²/∂*t* + ∇ · **J** = 0 with

> **J** = Im(ψ\* ∇ψ) + \|ψ\|² **A** &nbsp;&nbsp; (a.u.)

Cross-check: the velocity operator is **v**<sub>op</sub> = **p̂**<sub>kin</sub>/*m*<sub>e</sub> = (−*iħ*∇ + *e* **A**)/*m*<sub>e</sub> in SI units, i.e. −*i*∇ + **A** in atomic units, and Re[ψ\*(−*i*∇ + **A**)ψ] gives the same **J**, because Re(−*iz*) = Im(*z*).

**Step 8 — the flow velocity.** Divide by \|ψ\|² = ψ\*ψ. Since ψ\*∇ψ/(ψ\*ψ) = ∇ψ/ψ:

> **v**(**r**, *t*) = **J** / \|ψ\|² = Im(∇ψ / ψ) + **A**(**r**) &nbsp;&nbsp; (a.u.)

In cylindrical form **A** = ½ *B*<sub>*z*</sub> ρ<sub>cyl</sub> **φ̂** (because (−*y*, *x*)/ρ<sub>cyl</sub> is the unit vector **φ̂**). A tangential speed ½*B*<sub>*z*</sub>ρ<sub>cyl</sub> at radius ρ<sub>cyl</sub> is an angular speed (speed ÷ radius) of *B*<sub>*z*</sub>/2 at **every** radius: a rigid rotation at ω<sub>Larmor</sub>.

We call **v**(**r**, *t*) the **probability-current flow** rather than picturing tiny classical electrons on fixed tracks. **J** is a genuine observable of standard quantum mechanics (**J**<sub>elec</sub> = −*e***J** is the physical electric current density). The Bohmian dots simply trace its streamlines: each dot position **X**(*t*) obeys *d***X**/*dt* = **v**(**X**, *t*).

**Step 9 — the classical cross-check: Larmor's theorem (SI).** In a frame turning at angular velocity **Ω**, a moving electron feels the Coriolis force −2*m*<sub>e</sub>**Ω** × **v** on top of the real forces. Reverse the order of the magnetic force with **b** × **a** = −**a** × **b**: *q***v** × **B** = −*q***B** × **v**. The two velocity-dependent forces add to

> −2*m*<sub>e</sub>**Ω** × **v** − *q***B** × **v** = −(2*m*<sub>e</sub>**Ω** + *q***B**) × **v** &nbsp;&nbsp; (SI)

which vanishes for every velocity when **Ω** = −*q***B**/(2*m*<sub>e</sub>). For the electron (*q* = −*e*) this is **Ω** = *e***B**/(2*m*<sub>e</sub>): parallel to **B**, so counterclockwise seen from +*z* when *B*<sub>*z*</sub> > 0, with Ω = *eB*<sub>*z*</sub>/(2*m*<sub>e</sub>), half the free-electron cyclotron frequency *eB*<sub>*z*</sub>/*m*<sub>e</sub>. Two forces remain in the turning frame, both proportional to *B*<sub>*z*</sub>²: the outward centrifugal force *m*<sub>e</sub>Ω²ρ<sub>cyl</sub>, and the magnetic force on the frame's own velocity **Ω** × **r**, which with *q***B** = −2*m*<sub>e</sub>**Ω** is 2*m*<sub>e</sub>Ω²ρ<sub>cyl</sub> pointing inward. Their sum is an inward pull *m*<sub>e</sub>Ω²ρ<sub>cyl</sub>, the force of the potential ½*m*<sub>e</sub>Ω²ρ<sub>cyl</sub>² = *e*²*B*<sub>*z*</sub>²ρ<sub>cyl</sub>²/(8*m*<sub>e</sub>), which is ⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>² in atomic units: the classical partner of the diamagnetic term of Step 6. Up to that, the electron moves in the turning frame exactly as with no field. In atomic units (*e* = *m*<sub>e</sub> = 1), Ω = *B*<sub>*z*</sub>/2, the same rigid rotation as the **A** part of the flow in Step 8.

**Check:** setting *B*<sub>*z*</sub> = 0 sets **A** = **0** and recovers Chapter 1's *Ĥ*₀ and **v** = Im(∇ψ/ψ) identically. The two routes to the Larmor rate also agree numerically: for the 1s demo's *B*<sub>*z*</sub> = 0.6 a.u. = 1.410 × 10⁵ T, *eB*<sub>*z*</sub>/(2*m*<sub>e</sub>) = 1.240 × 10¹⁶ rad/s, and *B*<sub>*z*</sub>/2 = 0.3 a.u. divided by the atomic unit of time (2.419 × 10⁻¹⁷ s) is also 1.240 × 10¹⁶ rad/s. ✓

</details>

</details>

</details>

### Two Striking Flow Effects
**A** adds the same angular speed to every point, a **rigid rotation** like a turntable. For **a single orbital with a definite *m*** (not a superposition like 2p<sub>*x*</sub>), the dots feel this **Larmor whirl** plus the **quantum vortex** of [§1.4](tut:01#probability-current), turning in the sense of *m*, fastest near the *z*-axis ([Two whirlpools on top of each other](tut:02#box-ch2-two-whirlpools)). Two surprising effects follow:
1. **Even a spherically symmetric 1s electron circulates (diamagnetic shielding):** 1s has no swirl of its own, yet its probability circulates rigidly at the Larmor frequency (**counterclockwise** seen from +*z* when *B*<sub>*z*</sub> > 0), while the cloud keeps its shape. This **diamagnetic shielding current** opposes the applied field, as Lenz's law requires; in hydrogen it lowers the field at the proton by about 17.8 parts per million ([Lamb 1941](https://doi.org/10.1103/PhysRev.60.817)).
2. **Counter-rotating zones in *m* = −1:** for *B*<sub>*z*</sub> > 0 the flow is clockwise near the *z*-axis and counterclockwise far out. The two cancel on a **stationary cylinder**, seen from +*z* as a ring of motionless dots, 2.83 *a*₀ from the axis in the "Competing flows" demo.

<details>
<summary>Level 1 · Picture: two whirlpools on top of each other {#box-ch2-two-whirlpools}</summary>

Think of two whirlpools laid on top of each other. The vortex whirlpool is strongest at its core and fades with distance. The Larmor whirlpool is a turntable: it turns at one rate everywhere, so points farther out move faster. Close to the axis the vortex dominates; far away the turntable does. If the two turn in opposite senses (*m* < 0 with *B*<sub>*z*</sub> > 0), there is a distance where they exactly cancel, the stationary cylinder described below.

The vortex turns in the sense of *m*: *m* > 0 means counterclockwise seen from +*z*. The dots feel the sum of the two whirls. This leads to two surprising effects.

**1. Even a spherically symmetric 1s electron circulates (diamagnetic shielding).** The **1s** orbital (*m* = 0, and still *m* = 0 in the field) is real, so the phase part of the flow, the quantum vortex, is zero. The total flow is still not zero, because **A** remains: the flow is the Larmor whirl alone. (Our symmetric gauge puts all of this flow into **A**. Another gauge would split it differently between the phase and **A**, but the total flow, and what the dots do, would be the same.)
- **What you see:** probability circulates rigidly at the Larmor frequency—**counterclockwise** viewed from +*z* when *B*<sub>*z*</sub> > 0, clockwise when *B*<sub>*z*</sub> < 0—while the spherical 1s cloud does not change at all.
- **Why it opposes the field:** four short steps. First, the electron circulates counterclockwise seen from +*z*. Second, the electron is negative, so the conventional current runs **clockwise**. Third, by the right-hand rule a clockwise current makes a small field along −**ẑ** at the nucleus. Fourth, that field opposes the applied field, as Lenz's law (§2.0) requires. The electric current this flow carries is the **diamagnetic shielding current** of a lone atom.
- **Link to NMR:** for the hydrogen atom this current lowers the field at the proton by about 17.8 parts per million (Lamb's formula, quoted; [Lamb 1941](https://doi.org/10.1103/PhysRev.60.817)). In molecules, the NMR shielding σ<sub>NMR</sub> has this diamagnetic part plus a **paramagnetic (Ramsey)** part ([Ramsey 1950](https://doi.org/10.1103/PhysRev.78.699)), which comes from the field mixing excited orbitals into the ground state (orbital mixing); the paramagnetic part often controls differences in chemical shift. An atom in a spherical *s* state, like hydrogen 1s, has only the diamagnetic part.

**2. Counter-rotating zones in *m* = −1.** Take *m* = −1 with *B*<sub>*z*</sub> > 0. Near the *z*-axis the vortex wins, so the flow is clockwise. Far from the axis the Larmor whirl wins, so the flow is counterclockwise. The two cancel on a **stationary cylinder** of radius √(2/*B*<sub>*z*</sub>) in atomic units. For the "Competing flows" demo's *B*<sub>*z*</sub> = 0.25 a.u., that radius is √8 ≈ 2.83 *a*₀. Seen from +*z*, the cylinder appears as a ring in the *xy*-plane where the dots stand still. (`Tilt = 90°` looks straight down the field axis; [Chapter 7](tut:07) explains the Tilt control.) For *B*<sub>*z*</sub> > 0, *m* = −1 is the simplest case where the two flows oppose each other. For *m* > 0 both terms turn counterclockwise, so there is no ring. For *m* = 0 only the Larmor whirl remains. For other negative *m* the ring sits at √(2\|*m*\|/*B*<sub>*z*</sub>).

<details>
<summary>Level 2 · Key idea: the angular speed of a single eigenstate</summary>

A hydrogen eigenstate ψ<sub>*nlm*</sub> ∝ *e*<sup>*im*φ</sup> depends on the angle φ only through its phase *e*<sup>*im*φ</sup>; everything else about it is real. The phase climbs by *m* per radian, and one radian around the axis is a distance ρ<sub>cyl</sub>, so the phase gradient points along **φ̂** (the around-the-axis unit vector) with size *m*/ρ<sub>cyl</sub>. That is Chapter 1's vortex part of the flow:

> Im(∇ψ/ψ) = (*m*/ρ<sub>cyl</sub>) **φ̂** &nbsp;&nbsp; (a.u.)

Adding the φ-component of **A** = ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>**φ̂** gives the tangential speed *v*<sub>φ</sub> of the flow:

> *v*<sub>φ</sub> = *m*/ρ<sub>cyl</sub> + ½*B*<sub>*z*</sub>ρ<sub>cyl</sub> &nbsp;&nbsp; (a.u.)

Angular speed is tangential speed divided by the radius, so the eigenstate's total angular speed around the *z*-axis is:

> *d*φ/*dt* = *v*<sub>φ</sub>/ρ<sub>cyl</sub> = *m*/ρ<sub>cyl</sub>² + *B*<sub>*z*</sub>/2 &nbsp;&nbsp; (a.u.)

Here *m* > 0 means counterclockwise seen from +*z*. The first term, *m*/ρ<sub>cyl</sub>², is the **quantum vortex** of [§1.4](tut:01#probability-current); the second, *B*<sub>*z*</sub>/2, is the **Larmor whirl**, since the term **A** = ½ *B*<sub>*z*</sub> ρ<sub>cyl</sub> **φ̂** adds the same angular velocity ω<sub>Larmor</sub> = *B*<sub>*z*</sub> / 2 to every point.

**The 1s case.** The 1s orbital ψ₁₀₀ is real, so the phase part of the flow is zero: Im(∇ψ/ψ) = 0. The total flow is still not zero, because **A** remains: **v** = **A**. The probability current of this flow is **J**<sub>ind</sub> = \|ψ\|²**A**; the electric current it carries, −**J**<sub>ind</sub> in atomic units, is the diamagnetic shielding current.

**The stationary cylinder.** For *m* = −1 the two terms −1/ρ<sub>cyl</sub>² and +*B*<sub>*z*</sub>/2 cancel on a cylinder around the *z*-axis, which for the "Competing flows" demo's *B*<sub>*z*</sub> = 0.25 a.u. has radius √8 ≈ 2.83 *a*₀:

> ρ<sub>cyl</sub> = √(2/*B*<sub>*z*</sub>) &nbsp;&nbsp; (a.u.)

Full algebra: [Angular speed of a single eigenstate in B_z](tut:02#box-eigenstate-angular-speed).

<details>
<summary>Level 3 · Full derivation: angular speed of a single eigenstate in B<sub>*z*</sub> {#box-eigenstate-angular-speed}</summary>

**You need:** [T5 · Spherical & cylindrical coordinates](tut:08#T5) (ρ<sub>cyl</sub> = √(*x*² + *y*²), the around-the-axis unit vector **φ̂** = (−sin φ, cos φ, 0)), [T2 · Partial derivatives & ∇](tut:08#T2) (gradient product rule ∇(*fg*) = *f*∇*g* + *g*∇*f* and the chain rule), the gradient of the azimuthal angle ∇φ = **φ̂**/ρ<sub>cyl</sub> from [∇φ = φ̂/ρ_cyl with Cartesian derivatives](tut:01#box-grad-phi), and the flow velocity **v** = Im(∇ψ/ψ) + **A** with **A** = ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>**φ̂** from [Stored momentum, minimal coupling, Zeeman term, and Larmor flow](tut:02#box-minimal-coupling).

**Step 1 — split off the phase.** Every hydrogen eigenstate has the form ψ<sub>*nlm*</sub> = *F*(*r*, θ) *e*<sup>*im*φ</sup>, where *F* is the radial function times the θ-part of the spherical harmonic. In the Condon–Shortley convention *F* is real (for example *F* = −*C R*<sub>21</sub>(*r*) sin θ for \|2p, +1⟩).

**Step 2 — the gradient.** The product rule, then the chain rule on *e*<sup>*im*φ</sup> (its derivative with respect to φ is *im e*<sup>*im*φ</sup>):

> ∇ψ = *e*<sup>*im*φ</sup> ∇*F* + *F* · *im e*<sup>*im*φ</sup> ∇φ = *e*<sup>*im*φ</sup> [ ∇*F* + *im F* **φ̂**/ρ<sub>cyl</sub> ] &nbsp;&nbsp; (a.u.)

**Step 3 — divide by ψ.** Wherever *F* ≠ 0, dividing by ψ = *F e*<sup>*im*φ</sup> leaves

> ∇ψ/ψ = ∇*F*/*F* + *i* (*m*/ρ<sub>cyl</sub>) **φ̂** &nbsp;&nbsp; (a.u.)

The first term is real because *F* is real, so Im(∇ψ/ψ) = (*m*/ρ<sub>cyl</sub>) **φ̂**: a flow purely around the *z*-axis.

**Step 4 — add A.** **v** = (*m*/ρ<sub>cyl</sub> + ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>) **φ̂**, so the tangential speed is *v*<sub>φ</sub> = *m*/ρ<sub>cyl</sub> + ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>, with no radial or vertical part.

**Step 5 — angular speed.** A point at distance ρ<sub>cyl</sub> from the axis moving at tangential speed *v*<sub>φ</sub> turns at *d*φ/*dt* = *v*<sub>φ</sub>/ρ<sub>cyl</sub> = *m*/ρ<sub>cyl</sub>² + *B*<sub>*z*</sub>/2.

**Step 6 — the stationary cylinder for *m* = −1.** Setting −1/ρ<sub>cyl</sub>² + *B*<sub>*z*</sub>/2 = 0 gives ρ<sub>cyl</sub>² = 2/*B*<sub>*z*</sub>, so ρ<sub>cyl</sub> = √(2/*B*<sub>*z*</sub>). Inside it the vortex term wins (clockwise for *B*<sub>*z*</sub> > 0); outside it the Larmor term wins (counterclockwise).

**Check:** for *B*<sub>*z*</sub> = 0.25, √(2/0.25) = √8 ≈ 2.83 *a*₀. At ρ<sub>cyl</sub> = 1 *a*₀, *d*φ/*dt* = −1 + 0.125 = −0.875 (clockwise); at ρ<sub>cyl</sub> = 5 *a*₀, −0.04 + 0.125 = +0.085 (counterclockwise), on opposite sides of 2.83 *a*₀ as expected. At *B*<sub>*z*</sub> = 0 the result reduces to Chapter 1's vortex *m*/ρ<sub>cyl</sub>². ✓

</details>

</details>

</details>

```demo
{
  "label": "Rigid Larmor rotation of 1s in B_z > 0 (diamagnetic current)",
  "caption": "With B_z = 0.6 a.u. (~141 kT, chosen for visual timescale), the 1s cloud has no swirl of its own, yet the field makes the probability flow turn rigidly at the Larmor rate ω_Larmor = B_z/2 without changing the shape of the cloud (the diamagnetic shielding current).",
  "states": [{"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0.6,
  "tilt": 80,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

```demo
{
  "label": "Competing flows in |2p,-1⟩ with B_z > 0",
  "caption": "Inner dots (small ρ) swirl clockwise via −1/ρ², while outer dots drift counterclockwise via +B_z/2 around the stationary cylinder ρ_cyl = √(2/B_z) ≈ 2.83 a0.",
  "states": [{"n": 2, "l": 1, "m": -1, "amp": 1, "phaseDeg": 0}],
  "B": 0.25,
  "tilt": 90,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

---

## 2.2 The Orbital (Normal) Zeeman Effect {#normal-zeeman}

**The result.** In the field every hydrogen orbital keeps its shape and stays a stationary state; only its energy shifts, by *m* μ<sub>B</sub>*B*<sub>*z*</sub>, where the Bohr magneton μ<sub>B</sub> is ½ in atomic units. Every (*n*, *l*) subshell splits into **2*l* + 1** equally spaced **Zeeman sublevels** (for *B*<sub>*z*</sub> > 0):
- *m* > 0 shifts **up** in energy (+*mB*<sub>*z*</sub>/2)
- *m* = 0 is **unchanged**
- *m* < 0 shifts **down** in energy (−\|*m*\|*B*<sub>*z*</sub>/2)

Every subshell shows the same pattern, only the number of levels differs, and the spacing is the same for every *n* and *l*. [A compass needle that points the wrong way](tut:02#box-ch2-compass) explains the sign, and [The Zeeman ladder in numbers](tut:02#box-ch2-zeeman-ladder) lists the shifts.

In a spectrum, light changes *m* by 0 or ±1 (Chapter 4). Because every subshell has the same spacing, a line splits into three equally spaced lines: the **normal Zeeman triplet** ([Zeeman 1897b](https://doi.org/10.1080/14786449708621028)). Real atoms with spin show more components (the **anomalous Zeeman effect**), so we call ours the **orbital (normal) Zeeman effect**. [Laboratory scales and the limits of this model](tut:02#box-ch2-lab-scales) says when the clean triplet appears and how big the demo fields are.

The field also settles the choice of quantization axis from [§1.2 · Choosing a quantization axis](tut:01#axis-eigenstates): it picks out *z*, so stationary states must now have a definite *m* about *z*, and states built around *x* or *y* change in time (§2.3).

<details>
<summary>Level 1 · Picture: the Zeeman ladder in numbers {#box-ch2-zeeman-ladder}</summary>

The table lists the shift for each *m*: the 2p subshell uses *m* = −1 … +1 and the 3d subshell uses *m* = −2 … +2. The spacing is the same for every *n* and *l*. (In the third column, 1 Ha ≈ 27.211 eV.)

| *m* | Shift (units of μ<sub>B</sub>*B*<sub>*z*</sub>) | At *B*<sub>*z*</sub> = 0.1 a.u. (linear term only) | At *B*<sub>*z*</sub> = 1 T |
| :--- | :--- | :--- | :--- |
| +2 (3d only) | +2 | +0.10 Ha (+2.72 eV) | +0.116 meV (+28.0 GHz) |
| +1 | +1 | +0.05 Ha (+1.36 eV) | +0.0579 meV (+14.0 GHz) |
| 0 | 0 | 0 | 0 |
| −1 | −1 | −0.05 Ha (−1.36 eV) | −0.0579 meV (−14.0 GHz) |
| −2 (3d only) | −2 | −0.10 Ha (−2.72 eV) | −0.116 meV (−28.0 GHz) |

At 0.1 a.u. the omitted B² term is not small (see [Laboratory scales and the limits of this model](tut:02#box-ch2-lab-scales)); for every 3d sublevel it is even larger than the linear shift.

**The normal Zeeman triplet.** Because every subshell has the same spacing, the energy shift of any spectral line depends only on Δ*m*, the change in *m*, which has just three possible values. A line therefore splits into three equally spaced lines. For example, a p → s line has Δ*m* = −1, 0, +1 (the p level has *m* = −1, 0, +1 and the s level only *m* = 0), so it gives three lines spaced μ<sub>B</sub>*B*<sub>*z*</sub> apart.

**The quantization axis.** At *B*<sub>*z*</sub> = 0 the three axes *x*, *y* and *z* were equivalent. The field picks out *z*. The stationary states, the ones that keep their shape over time, must now have a definite *m* about *z*. States built around *x* or *y* are superpositions of *m* values with different energies, so they change in time. Their patterns rotate around the *z*-axis (2p<sub>*x*</sub>, 2p<sub>*y*</sub>), or their angular momentum precesses around it (\|2p, *m*<sub>*x*</sub> = +1⟩); §2.3 shows both.

</details>

<details>
<summary>Level 1 · Picture: a compass needle that points the wrong way {#box-ch2-compass}</summary>

**Why does *m* > 0 go *up* in energy when the magnetic field points along +*z*?** Because the electron carries **negative** charge, its orbital magnetic dipole moment **μ**<sub>L</sub> points **opposite** to its orbital angular momentum **L**. When *m* > 0, **L** points along +**B**, so the electron's tiny magnet points *antiparallel* to **B**—like a compass needle forced to point backwards. Holding a magnet backwards raises its magnetic potential energy, pushing *m* > 0 levels up and *m* < 0 levels down.

The quantum calculation inside gives the exact same sign and spacing, because the Zeeman term in the Hamiltonian *is* this magnet energy written as an operator.

<details>
<summary>Level 2 · Key idea: why L̂z = −i ∂/∂φ shifts each orbital by m B_z / 2</summary>

Every hydrogen orbital ψ<sub>*nlm*</sub> stays an exact eigenstate of the orbital Zeeman Hamiltonian *Ĥ*₀ + ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub>. Using the chain rule in cylindrical coordinates turns the *z*-component of angular momentum *L̂*<sub>*z*</sub> = *x p̂*<sub>*y*</sub> − *y p̂*<sub>*x*</sub> into a single azimuthal derivative:

> *L̂*<sub>*z*</sub> = −*i* ∂/∂φ &nbsp;&nbsp; (a.u.)

Every hydrogen orbital depends on φ only through *e*<sup>*im*φ</sup>, so differentiating pulls down *im* and −*i*(*im*) = *m*:

> (*Ĥ*₀ + ½ *B*<sub>*z*</sub> *L̂*<sub>*z*</sub>) ψ<sub>*nlm*</sub> = (*E*<sub>*n*</sub> + *m* *B*<sub>*z*</sub> / 2) ψ<sub>*nlm*</sub> &nbsp;&nbsp; (a.u.)

The orbital shape stays untouched; only its energy shifts linearly in *m*:

> *E*<sub>*nlm*</sub> = −1/(2*n*²) + *m* (*B*<sub>*z*</sub> / 2) = *E*<sub>*n*</sub> + *m* μ<sub>B</sub> *B*<sub>*z*</sub> &nbsp;&nbsp; (a.u.)

In atomic units the Bohr magneton is μ<sub>B</sub> = ½. In SI units the same shift is the compass-needle energy of the orbital magnet, with the **Bohr magneton** μ<sub>B</sub> (which is ½ in atomic units):

> Δ*E* = *m* μ<sub>B</sub> *B*<sub>*z*</sub>, &nbsp;&nbsp; μ<sub>B</sub> = *eħ*/(2*m*<sub>e</sub>) = 9.274 × 10⁻²⁴ J/T = 5.788 × 10⁻⁵ eV/T &nbsp;&nbsp; (SI)

Full algebra: [L̂_z = −i ∂/∂φ and the energy shift](tut:02#box-lz-zeeman).

<details>
<summary>Level 3 · Full derivation: L̂z = −i ∂/∂φ and the energy shift {#box-lz-zeeman}</summary>

**You need:** [T2 · Partial derivatives & ∇](tut:08#T2) (multivariable chain rule *df*/*d*φ = (∂*f*/∂*x*)(*dx*/*d*φ) + (∂*f*/∂*y*)(*dy*/*d*φ)) and [T5 · Spherical & cylindrical coordinates](tut:08#T5) (*x* = ρ<sub>cyl</sub> cos φ, *y* = ρ<sub>cyl</sub> sin φ).

**Step 1 — rewrite *L̂*<sub>*z*</sub> as a derivative in φ.** Around the *z*-axis, *x* = ρ<sub>cyl</sub> cos φ and *y* = ρ<sub>cyl</sub> sin φ. Changing φ (with ρ<sub>cyl</sub> and *z* held fixed) moves both *x* and *y*, with *dx*/*d*φ = −ρ<sub>cyl</sub> sin φ = −*y* and *dy*/*d*φ = ρ<sub>cyl</sub> cos φ = *x*. The multivariable chain rule gives:

> ∂/∂φ = (∂*x*/∂φ) ∂/∂*x* + (∂*y*/∂φ) ∂/∂*y* = (−ρ<sub>cyl</sub> sin φ) ∂/∂*x* + (ρ<sub>cyl</sub> cos φ) ∂/∂*y* = −*y* ∂/∂*x* + *x* ∂/∂*y*

**Step 2 — compare with *L̂*<sub>*z*</sub>.** In atomic units (*ħ* = 1), *p̂*<sub>*x*</sub> = −*i* ∂/∂*x* and *p̂*<sub>*y*</sub> = −*i* ∂/∂*y*, so

> *L̂*<sub>*z*</sub> = *xp̂*<sub>*y*</sub> − *yp̂*<sub>*x*</sub> = −*i*(*x* ∂/∂*y* − *y* ∂/∂*x*) = −*i* ∂/∂φ &nbsp;&nbsp; (a.u.)

(in **SI units**, *L̂*<sub>*z*</sub> = −*iħ* ∂/∂φ).

**Step 3 — act on an orbital.** Every hydrogen eigenstate has the form ψ<sub>*nlm*</sub> ∝ *e*<sup>*im*φ</sup> times a function of *r* and θ only. The derivative of *e*<sup>*im*φ</sup> is *im e*<sup>*im*φ</sup>, so:

> *L̂*<sub>*z*</sub> ψ<sub>*nlm*</sub> = −*i* (*im*) ψ<sub>*nlm*</sub> = *m* ψ<sub>*nlm*</sub> &nbsp;&nbsp; (a.u.)

using −*i* · *i* = 1. In SI units the eigenvalue is *mħ*.

**Step 4 — the energy.** *Ĥ*₀ψ<sub>*nlm*</sub> = *E*<sub>*n*</sub>ψ<sub>*nlm*</sub> (Chapter 1) and ½*B*<sub>*z*</sub>*L̂*<sub>*z*</sub>ψ<sub>*nlm*</sub> = ½*B*<sub>*z*</sub>*m*ψ<sub>*nlm*</sub>. Adding: (*Ĥ*₀ + ½*B*<sub>*z*</sub>*L̂*<sub>*z*</sub>)ψ<sub>*nlm*</sub> = (*E*<sub>*n*</sub> + *mB*<sub>*z*</sub>/2)ψ<sub>*nlm*</sub>. The orbital is unchanged; only its energy moves.

**Step 5 — back to SI units.** Restoring constants, ½*B*<sub>*z*</sub>*L̂*<sub>*z*</sub> becomes (*e*/2*m*<sub>e</sub>)*B*<sub>*z*</sub>*L̂*<sub>*z*</sub>, and *L̂*<sub>*z*</sub> → *mħ* gives Δ*E* = *m* (*eħ*/2*m*<sub>e</sub>) *B*<sub>*z*</sub> = *m* μ<sub>B</sub> *B*<sub>*z*</sub>.

**Check:** For *m* = 0, ψ does not depend on φ so *L̂*<sub>*z*</sub>ψ = 0 and the energy shift vanishes. For *m* = +1 at *B*<sub>*z*</sub> = 0.1 a.u., the shift is +0.05 Ha = 0.05 × 27.211 eV = 1.36 eV; and at 1 T, μ<sub>B</sub> × 1 T = 5.788 × 10⁻⁵ eV, i.e. 14.0 GHz after dividing by Planck's constant. ✓

</details>

</details>

</details>

<details>
<summary>Level 1 · Picture: laboratory scales and the limits of this model {#box-ch2-lab-scales}</summary>

**Laboratory magnetic spectroscopy scales.**
- **¹H NMR (nuclear spin):** The proton resonance frequency is γ<sub>p</sub>/(2π) ≈ 42.58 MHz per tesla, in the radio range. (γ<sub>p</sub>, the proton's **gyromagnetic ratio**, is its magnetic moment divided by its spin angular momentum.) **1.88 T** corresponds to **80 MHz**, **9.39 T** to **400 MHz**, and **14.1 T** to **600 MHz**.
- **EPR (electron spin, *g*<sub>s</sub> ≈ 2.0023):** Resonance at **~28 GHz/T** (microwaves, e.g., ~9.5 GHz X-band at ~0.34 T, or ~52.7 GHz at 1.88 T)—twice the orbital step! In atomic units a spin flip costs about *B*<sub>*z*</sub>, while an orbital step (Δ*m* of ±1) costs *B*<sub>*z*</sub>/2.
- **Orbital Zeeman (Δ*m* of ±1 in this spinless model):** Resonance at μ<sub>B</sub>/*h* ≈ **14 GHz/T**, or **0.0579 meV/T** (Δ*E* is *B*<sub>*z*</sub>/2 in a.u.).

**Extreme demo field scale (28.2–141 kT).** Because **1 a.u. = 2.3505 × 10⁵ T**, the demo fields in this chapter (\|*B*<sub>*z*</sub>\| from 0.12 to 0.6 a.u.) equal **28.2–141 kT**. That is hundreds to thousands of times stronger than the **~45 T** of the strongest steady laboratory magnets ([Hahn et al. 2019](https://doi.org/10.1038/s41586-019-1293-1)). These fields are chosen only so that Larmor rotation and Zeeman splitting happen on the same visual timescale as the orbital motion. By default the **Field B<sub>z</sub>** slider covers only the laboratory range ±20 T. The demos switch its **Toy range** on automatically. A note under the slider then names the shells that the omitted B² term would disturb (tick **B² term** to include it; Chapter 9). Even ±0.10 a.u. is **not** a weak field for *n* = 2 orbitals (see the next paragraph). So treat every demo here as a **qualitative linear-Zeeman model**, not a quantitative prediction.

**Why the diamagnetic B² term is off by default (qualitative model).** For *n* = 2 orbitals at *B*<sub>*z*</sub> = 0.1–0.25 a.u., this omitted diamagnetic term (⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>²) is *not* small: at the \|2p, −1⟩ demo's field it is larger than the linear Zeeman shift, and larger even than the zero-field binding energy of *n* = 2. It also moves 2s relative to 2p. By default the app leaves the term out on purpose, so you can see Larmor rotation and linear Zeeman splitting cleanly. Tick **B² term** to include it (Chapter 9). [Why the dropped term grows with the cloud's spread from the axis](tut:02#box-ch2-dropped-term) explains these numbers, and its Key idea gives them.

**Normal and anomalous Zeeman effect.** Real atoms with spin show more components (the **anomalous Zeeman effect**). Spectroscopy books call this spin version the Zeeman effect too, so we call ours the **orbital (normal) Zeeman effect**. Real hydrogen shows nearly the clean triplet only well above about 1 T (see the spin note below). Atoms whose electron spins add up to zero net spin, such as cadmium in its red 643.8 nm line, show the normal triplet at any field.

**Spin & spin–orbit note.** The electron's own spin adds a further energy *g*<sub>s</sub>*m*<sub>s</sub>μ<sub>B</sub>*B*<sub>*z*</sub> ≈ ±*B*<sub>*z*</sub>/2 (with *m*<sub>s</sub> = ±½) at *all* fields ([Uhlenbeck & Goudsmit 1926](https://doi.org/10.1038/117264a0); [Kusch & Foley 1948](https://doi.org/10.1103/PhysRev.74.250)). Real hydrogen also has **spin–orbit coupling**, an interaction between the spin's magnet and the orbital motion (~4.5 × 10⁻⁵ eV in *n* = 2). It dominates at weak laboratory fields, *B*<sub>*z*</sub> ≪ 1 T: this is the *anomalous* Zeeman regime ([Landé 1921](https://doi.org/10.1007/BF01335014)). At strong fields, *B*<sub>*z*</sub> ≫ 1 T, the field wins and spin and orbit respond to it separately: this is the *Paschen–Back* regime ([Paschen & Back 1912](https://doi.org/10.1002/andp.19123441502)). The crossover is where μ<sub>B</sub>*B* ≈ 4.5 × 10⁻⁵ eV, i.e. *B* ≈ 0.8 T. This model leaves out both spin and spin–orbit coupling.

</details>

<details>
<summary>Level 1 · Picture: why the dropped term grows with the cloud's spread from the axis {#box-ch2-dropped-term}</summary>

The term ⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>² is an energy cost for being far from the field axis. Its average therefore depends on how widely the electron cloud spreads sideways, measured by the average squared distance from the axis, written ⟨ρ<sub>cyl</sub>²⟩. The \|2p, ±1⟩ cloud is a doughnut around the *z*-axis, which keeps more of it away from the axis than a sphere would. But the spherical 2s cloud is larger overall, and size wins: ⟨ρ<sub>cyl</sub>²⟩ = 28 *a*₀² for 2s against 24 *a*₀² for 2p, ±1, so 2s is pushed up a little more.

<details>
<summary>Level 2 · Key idea: factoring ⟨ρ<sub>cyl</sub>²⟩ into radial and angular averages</summary>

The squared distance from the *z*-axis is ρ<sub>cyl</sub>² = *x*² + *y*² = *r*² sin²θ. Hydrogen orbitals separate into a radial part and an angular part, each normalized on its own, so the average factors into a radial average ⟨*r*²⟩ and an angular average ⟨sin²θ⟩:

> ⟨ρ<sub>cyl</sub>²⟩ = ⟨*r*²⟩ × ⟨sin²θ⟩ &nbsp;&nbsp; (a.u.)

The radial factor follows from the standard closed form for hydrogen (checked against direct integrals in the full derivation):

> ⟨*r*²⟩<sub>*nl*</sub> = (*n*²/2) [5*n*² + 1 − 3*l*(*l* + 1)] &nbsp;&nbsp; (a.u.)

The angular factor is 4/5 for a *p* orbital with *m* = ±1 (a doughnut around the axis) and 2/3 for a sphere. The energy cost is the average of the dropped term:

> Δ*E*<sub>dia</sub> = ⅛ *B*<sub>*z*</sub>² ⟨ρ<sub>cyl</sub>²⟩ &nbsp;&nbsp; (a.u.)

- \|2p, ±1⟩: ⟨*r*²⟩ = 30 *a*₀² and ⟨sin²θ⟩ = 4/5 give ⟨ρ<sub>cyl</sub>²⟩ = **24** *a*₀² (diamagnetic shift 3*B*<sub>*z*</sub>²).
- \|2s, 0⟩: ⟨*r*²⟩ = 42 *a*₀² and ⟨sin²θ⟩ = 2/3 give ⟨ρ<sub>cyl</sub>²⟩ = **28** *a*₀² (diamagnetic shift 3.5*B*<sub>*z*</sub>², pushing 2s up by 0.5*B*<sub>*z*</sub>² more than 2p, ±1).

**Why ⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>² is off by default (qualitative model).** For *n* = 2 orbitals at *B*<sub>*z*</sub> = 0.1–0.25 a.u., this omitted diamagnetic term is *not* small. For \|2p, ±1⟩, the average squared distance from the *z*-axis is ⟨ρ<sub>cyl</sub>²⟩ = 24 *a*₀². The term's average is then ⟨⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>²⟩ = 3*B*<sub>*z*</sub>². At *B*<sub>*z*</sub> = 0.1 a.u. that is **0.03 Ha**, about 60% of the 0.05 Ha linear shift. At *B*<sub>*z*</sub> = 0.25 a.u. (the \|2p, −1⟩ demo) it is **0.1875 Ha** (5.10 eV). That exceeds both the linear shift (0.125 Ha) and the zero-field binding energy \|*E*₂\| = 0.125 Ha (3.40 eV). The term also moves 2s relative to 2p. For \|2s, 0⟩, ⟨ρ<sub>cyl</sub>²⟩ = 28 *a*₀² gives 3.5*B*<sub>*z*</sub>², so 2s rises 0.5*B*<sub>*z*</sub>² more than 2p, ±1. At *B*<sub>*z*</sub> = 0.1 a.u. that difference is 0.005 Ha, about 10% of the 0.05 Ha Zeeman spacing.

Full algebra: [Evaluating ⟨ρ_cyl²⟩ for 2p, ±1 and 2s](tut:02#box-ch2-rho2).

<details>
<summary>Level 3 · Full derivation: evaluating ⟨ρ<sub>cyl</sub>²⟩ for 2p, ±1 and 2s {#box-ch2-rho2}</summary>

**You need:** [T5 · Spherical & cylindrical coordinates](tut:08#T5) (ρ<sub>cyl</sub> = *r* sin θ, and the volume element *d*³*r* = *r*² sin θ *dr d*θ *d*φ) and [T6 · Radial integrals & odd/even symmetry](tut:08#T6) (∫₀<sup>∞</sup> *r*<sup>*k*</sup> *e*<sup>−*r*</sup> *dr* = *k*!), plus Chapter 1's factorization ψ<sub>*nlm*</sub> = *R*<sub>*nl*</sub>(*r*) *Y*<sub>*l*</sub><sup>*m*</sup>(θ, φ) with each factor normalized on its own: ∫₀<sup>∞</sup> *R*² *r*² *dr* = 1 and ∫ \|*Y*\|² sin θ *d*θ *d*φ = 1.

**Step 1 — separate radial and angular parts.** With ρ<sub>cyl</sub>² = *r*² sin²θ and \|ψ\|² *d*³*r* = [*R*² *r*² *dr*] × [\|*Y*\|² sin θ *d*θ *d*φ], the average splits into two independent integrals:

> ⟨ρ<sub>cyl</sub>²⟩ = ∫₀<sup>∞</sup> *r*² · *R*² *r*² *dr* × ∫ sin²θ \|*Y*\|² sin θ *d*θ *d*φ = ⟨*r*²⟩ × ⟨sin²θ⟩ &nbsp;&nbsp; (a.u.)

**Step 2 — radial factor ⟨*r*²⟩.** Using ⟨*r*²⟩ = ∫₀<sup>∞</sup> *r*² · *R*² · *r*² *dr*:
- **2p** (*n* = 2, *l* = 1): *R*<sub>21</sub>² = *r*²*e*<sup>−*r*</sup>/24, so ⟨*r*²⟩ = (1/24)∫₀<sup>∞</sup> *r*⁶*e*<sup>−*r*</sup>*dr* = 6!/24 = 720/24 = **30** *a*₀².
- **2s** (*n* = 2, *l* = 0): *R*<sub>20</sub>² = ½(1 − *r*/2)²*e*<sup>−*r*</sup> = ½(1 − *r* + *r*²/4)*e*<sup>−*r*</sup>, so ⟨*r*²⟩ = ½(4! − 5! + 6!/4) = ½(24 − 120 + 180) = **42** *a*₀².

**Step 3 — angular factor ⟨sin²θ⟩.** For any single orbital, \|*Y*<sub>*l*</sub><sup>*m*</sup>\|² does not depend on φ, so the φ integral gives the same 2π in the numerator and in the normalization and cancels. Set *u* = cos θ, so sin²θ = 1 − *u*² and sin θ *d*θ becomes *du* over [−1, 1]:
- For a *p* orbital with *m* = ±1 (*l* = 1, \|*Y*<sub>1</sub><sup>±1</sup>\|² ∝ sin²θ): ⟨sin²θ⟩ = ∫<sub>−1</sub><sup>1</sup> (1 − *u*²)² *du* / ∫<sub>−1</sub><sup>1</sup> (1 − *u*²) *du* = (16/15)/(4/3) = **4/5**.
- For *l* = 0 (spherical, \|*Y*\|² constant): ⟨sin²θ⟩ = ∫<sub>−1</sub><sup>1</sup> (1 − *u*²) *du* / ∫<sub>−1</sub><sup>1</sup> *du* = (4/3)/2 = **2/3**.

**Step 4 — products.** \|2p, ±1⟩: 30 × 4/5 = **24** *a*₀² ⇒ ⅛*B*<sub>*z*</sub>² × 24 = 3*B*<sub>*z*</sub>². \|2s, 0⟩: 42 × 2/3 = **28** *a*₀² ⇒ ⅛*B*<sub>*z*</sub>² × 28 = 3.5*B*<sub>*z*</sub>². The 2s level is pushed up by 0.5*B*<sub>*z*</sub>² more than 2p, ±1.

**Check:** the closed form ⟨*r*²⟩<sub>*nl*</sub> = (*n*²/2)[5*n*² + 1 − 3*l*(*l* + 1)] gives (4/2)(20 + 1 − 6) = 2 × 15 = 30 for 2p and (4/2)(20 + 1 − 0) = 2 × 21 = 42 for 2s, matching both integrals; for spherical 2s, ⟨sin²θ⟩ = 2/3 matches ⟨*x*² + *y*²⟩/⟨*r*²⟩ = 2/3 (each of *x*², *y*², *z*² carries a third of *r*²); and at *B*<sub>*z*</sub> = 0.1 a.u. the extra 2s shift 0.5 × 0.1² = 0.005 Ha is 10% of the 0.05 Ha Zeeman spacing. ✓

</details>

</details>

</details>

**Where chemists meet this.** The Bohr magneton μ<sub>B</sub> is the natural unit of magnetic moments; it is the "BM" in the magnetic moments quoted for transition-metal complexes. Zeeman splitting is tiny (about 0.058 meV per tesla) and depends on *m*, whereas the crystal-field splitting of *d* orbitals is electrostatic and of order an electronvolt. The real Larmor period at 1 T is about 71 ps (1/14.0 GHz). The rotation demos of §2.3 use fields about 28,000 times stronger (*B*<sub>*z*</sub> = 0.12 a.u.), so one turn takes only about 2.5 fs.

---

## 2.3 Larmor Rotation of Superpositions {#larmor-superpositions}

Here the Zeeman energy shifts of §2.2 and the Larmor rotation of §2.1 turn out to be the same thing seen two ways: different energies make phases drift apart, and drifting phases turn the orbital pattern. Two kinds of motion occur. A state with zero average angular momentum (2p<sub>*x*</sub>) only has its pattern rotate. A state whose angular momentum points sideways precesses like the tilted top of §2.0 (the third demo below).

**The result.** An equal mix of *m* = +1 and *m* = −1 is the dumbbell-shaped real orbital **2p<sub>*x*</sub>** (§1.2). In a field the two parts pick up opposite phase shifts, so the dumbbell **rotates** around the *z*-axis at the Larmor frequency, with its shape unchanged ([Two phase clocks turning in opposite directions](tut:02#box-ch2-phase-clocks)).
- For *B*<sub>*z*</sub> > 0, the pattern rotates **counterclockwise** (viewed from the +*z* side at `Tilt = 90°`).
- For *B*<sub>*z*</sub> < 0, the *m* = ±1 energy ordering swaps, reversing rotation to **clockwise**.

<details>
<summary>Level 1 · Picture: two phase clocks turning in opposite directions {#box-ch2-phase-clocks}</summary>

To build this state in the app, give `m = +1` and `m = −1` equal amplitudes with phases `0°` and `180°`. That gives −2p<sub>*x*</sub>, which has the same density as +2p<sub>*x*</sub>.

Each part of the superposition carries its own phase clock, turning at a rate set by its energy (Chapter 1). The field raises the energy of the *m* = +1 part and lowers the *m* = −1 part by the same amount, so, measured against the common *n* = 2 clock, the two turn in opposite directions and drift apart at a steady rate. As their relative phase grows, the standing interference pattern of the two counter-rotating waves turns smoothly around the *z*-axis.

```figure
{"kind": "phase-beats", "caption": "The two clocks stand for m = +1 and m = -1, whose energies differ by B_z. Their interference term repeats at the beat rate, which equals B_z, twice the Larmor frequency. This is the density at one fixed point, where the two parts are equal. The whole dumbbell turns at half this rate, because a half-turn maps it onto itself (see the demo 'Rotate 2p_x orbital pattern in B_z > 0').", "dE": 0.12, "c2": 0.5}
```

- **Pattern rotation vs. true precession:** 2p<sub>*x*</sub> is an equal mix of *m* = +1 and *m* = −1, so its average angular momentum is zero. There is no angular-momentum arrow to precess like a spinning top. Instead, the **density pattern** itself turns around the *z*-axis at the Larmor frequency. *(True precession of a tilted angular-momentum arrow needs a mix of neighbouring m values (differing by 1) in one subshell, such as \|2p, 0⟩ and \|2p, +1⟩; the third demo uses all three m.)* In short, 2p<sub>*x*</sub> has **zero** average angular momentum (⟨**L**⟩ = **0**), so only its density pattern rotates.
- **Why the dumbbell turns at half the beat rate:** The *m* = +1 and *m* = −1 parts beat at a rate set by the full Zeeman gap between them. A dumbbell, though, looks the same after a half-turn: turning it by 180° just swaps its two lobes. So the density repeats **twice** per full turn, and the dumbbell turns at half the beat rate.
- **Why the electron dots ride cleanly inside the rotating lobes:** the 2p<sub>*x*</sub> wave has no swirl of its own (it is one real shape times a common clock), so the only flow is the rigid Larmor whirl, which carries every dot around with the turning lobes.

<details>
<summary>Level 2 · Key idea: why Zeeman phases rotate 2p<sub>*x*</sub> at ω<sub>Larmor</sub></summary>

Under the Condon–Shortley sign convention the *m* = ±1 states carry opposite signs, so subtracting them builds the real 2p<sub>*x*</sub> dumbbell up to an overall sign: the result is −2p<sub>*x*</sub> in Chapter 1's convention, which has the same density. Here *C* = √(3/8π) is the angular normalization and *R*<sub>21</sub>(*r*) the 2p radial function:

> ψ(0) = (ψ<sub>2,1,+1</sub> − ψ<sub>2,1,−1</sub>)/√2 = −√2 *C* *R*<sub>21</sub>(*r*) sin θ cos φ &nbsp;&nbsp; (a.u.)

In a field *B*<sub>*z*</sub>, *m* = ±1 evolve at energies *E*₂ ± ω<sub>Larmor</sub> (with ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2). Factoring out *e*<sup>−*iE*₂*t*</sup> combines the opposite Zeeman phases *e*<sup>∓*i*ω<sub>Larmor</sub>*t*</sup> directly with *e*<sup>±*i*φ</sup> into *e*<sup>±*i*(φ − ω<sub>Larmor</sub>*t*)</sup>:

> Ψ(*r*, θ, φ, *t*) = −√2 *C* *e*<sup>−*iE*₂*t*</sup> *R*<sub>21</sub>(*r*) sin θ cos(φ − ω<sub>Larmor</sub>*t*), &nbsp;&nbsp; ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2 &nbsp;&nbsp; (a.u.)

So φ has been replaced by φ − ω<sub>Larmor</sub>*t*: the dumbbell **rotates** around the *z*-axis at ω<sub>Larmor</sub>, with its shape unchanged. Squaring removes the overall phase:

> \|Ψ\|² ∝ cos²(φ − ω<sub>Larmor</sub>*t*) = ½[1 + cos(2φ − *B*<sub>*z*</sub>*t*)] &nbsp;&nbsp; (a.u.)

so the dumbbell rotates at ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2 while its density repeats at the beat rate Δ*E* = *B*<sub>*z*</sub> = 2ω<sub>Larmor</sub>. Because Ψ is a real function times one overall phase, Im(∇Ψ/Ψ) = 0 and the flow is just the Larmor whirl **v** = **A**, which carries the dots along with the lobes. Full algebra: [Building 2p_x and letting each part evolve](tut:02#box-2px-larmor).

<details>
<summary>Level 3 · Full derivation: building 2p<sub>*x*</sub> and letting each part evolve {#box-2px-larmor}</summary>

**You need:** [T1 · Complex numbers & Euler's formula](tut:08#T1) (*e*<sup>±*ia*</sup> = cos *a* ± *i* sin *a*, so adding them cancels the sines and *e*<sup>*ia*</sup> + *e*<sup>−*ia*</sup> = 2 cos *a*; *e*<sup>*ia*</sup>*e*<sup>*ib*</sup> = *e*<sup>*i*(*a*+*b*)</sup>; \|*e*<sup>*ia*</sup>\| = 1 for real *a*), Chapter 1's rule that a superposition of energy eigenstates evolves as Ψ(*t*) = ∑ *c*<sub>*k*</sub> *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> ψ<sub>*k*</sub>, the half-angle identity cos²*a* = ½(1 + cos 2*a*), and the flow velocity **v** = Im(∇Ψ/Ψ) + **A** from [Stored momentum, minimal coupling, Zeeman term, and Larmor flow](tut:02#box-minimal-coupling).

**Step 1 — the two ingredients.** Recall from Chapter 1 how the real **2p<sub>*x*</sub>** orbital is built from *m* = ±1 eigenstates. Under the standard **Condon–Shortley phase convention** used in quantum chemistry and inside `electron_orbitals.html`, the two *m* = ±1 wavefunctions carry opposite signs (with *C* = √(3/8π) and *R*<sub>21</sub> the 2p radial function):

> ψ<sub>2,1,+1</sub>(*r*, θ, φ) = −*C* *R*<sub>21</sub>(*r*) sin θ *e*<sup>+*i*φ</sup>, &nbsp;&nbsp; ψ<sub>2,1,−1</sub>(*r*, θ, φ) = +*C* *R*<sub>21</sub>(*r*) sin θ *e*<sup>−*i*φ</sup> &nbsp;&nbsp; (a.u.)

**Step 2 — the starting state.** Because of those opposite ∓ Condon–Shortley signs, subtracting them forms the real 2p<sub>*x*</sub> dumbbell along the *x*-axis, up to an overall sign: ψ(0) = (1/√2)(ψ<sub>2,1,+1</sub> − ψ<sub>2,1,−1</sub>) = −(*C*/√2) *R*<sub>21</sub> sin θ (*e*<sup>*i*φ</sup> + *e*<sup>−*i*φ</sup>) = −√2 *C* *R*<sub>21</sub>(*r*) sin θ cos φ ∝ −*x e*<sup>−*r*/2</sup>, using *e*<sup>*i*φ</sup> + *e*<sup>−*i*φ</sup> = 2 cos φ. *(Without that Condon–Shortley sign convention, subtracting e<sup>+iφ</sup> − e<sup>−iφ</sup> would give sin φ, i.e., 2p<sub>y</sub>, so always keep track of the ∓ sign! The overall minus sign makes this state −2p<sub>x</sub> in Chapter 1's convention, where 2p<sub>x</sub> = (−\|2p, +1⟩ + \|2p, −1⟩)/√2 ∝ +x; it is a harmless global 180° phase that leaves \|ψ\|² unchanged.)*

**Step 3 — let each part evolve.** When *B*<sub>*z*</sub> ≠ 0, the *m* = +1 state has energy *E*₂ + ω<sub>Larmor</sub> while *m* = −1 has energy *E*₂ − ω<sub>Larmor</sub> (where ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2). Each eigenstate just picks up its own phase factor *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> (Chapter 1: Ψ(*t*) = ∑ *c*<sub>*k*</sub> *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> ψ<sub>*k*</sub>). Pull the common factor *e*<sup>−*iE*₂*t*</sup> out front:

> Ψ(*t*) = −(*C*/√2) *e*<sup>−*iE*₂*t*</sup> *R*<sub>21</sub> sin θ [ *e*<sup>−*i*ω<sub>Larmor</sub>*t*</sup> *e*<sup>*i*φ</sup> + *e*<sup>+*i*ω<sub>Larmor</sub>*t*</sup> *e*<sup>−*i*φ</sup> ] &nbsp;&nbsp; (a.u.)

**Step 4 — combine exponents.** *e*<sup>−*i*ω<sub>Larmor</sub>*t*</sup> *e*<sup>*i*φ</sup> = *e*<sup>*i*(φ − ω<sub>Larmor</sub>*t*)</sup>, and the second term is its complex conjugate:

> Ψ(*r*, θ, φ, *t*) = −(*C*/√2) *e*<sup>−*iE*₂*t*</sup> *R*<sub>21</sub>(*r*) sin θ [ *e*<sup>*i*(φ − ω<sub>Larmor</sub>*t*)</sup> + *e*<sup>−*i*(φ − ω<sub>Larmor</sub>*t*)</sup> ] &nbsp;&nbsp; (a.u.)
>
> = −√2 *C* *e*<sup>−*iE*₂*t*</sup> *R*<sub>21</sub>(*r*) sin θ cos(φ − ω<sub>Larmor</sub>*t*) &nbsp;&nbsp; (a.u.)

again using *e*<sup>*ia*</sup> + *e*<sup>−*ia*</sup> = 2 cos *a*. Notice that φ has shifted to φ − ω<sub>Larmor</sub>*t*!

**Step 5 — the density.** \|Ψ\|² = 2*C*²*R*<sub>21</sub>² sin²θ cos²(φ − ω<sub>Larmor</sub>*t*), since \|*e*<sup>−*iE*₂*t*</sup>\| = 1. Using cos²*a* = ½(1 + cos 2*a*), the time-dependent part is cos(2φ − *B*<sub>*z*</sub>*t*). The lobes turn at ω<sub>Larmor</sub>, but the density returns to itself after a half-turn, at the beat rate *B*<sub>*z*</sub> = 2ω<sub>Larmor</sub>.

**Step 6 — the flow.** At every instant Ψ is the real function −√2 *C R*<sub>21</sub> sin θ cos(φ − ω<sub>Larmor</sub>*t*) times the phase *e*<sup>−*iE*₂*t*</sup>, which is the same everywhere. The phase cancels in ∇Ψ/Ψ, leaving the gradient of a real function divided by itself, which is real. So Im(∇Ψ/Ψ) = 0 wherever Ψ ≠ 0, and the flow is **v** = **A** = ½*B*<sub>*z*</sub>ρ<sub>cyl</sub>**φ̂**: a rigid rotation at ω<sub>Larmor</sub> that carries every dot in step with the turning lobes.

**Check:** At *t* = 0 this reduces to the static dumbbell ∝ cos φ, and at *B*<sub>*z*</sub> = 0 we have ω<sub>Larmor</sub> = 0 so the lobes stand still. For the demo's *B*<sub>*z*</sub> = 0.12 a.u., ω<sub>Larmor</sub> = 0.06 a.u., so one full turn takes 2π/0.06 ≈ 104.7 a.u. of time ≈ 2.53 fs, and the density repeats every half-turn, ≈ 52.4 a.u. ✓

</details>

</details>

</details>

```demo
{
  "label": "Rotate 2p_x orbital pattern in B_z > 0",
  "caption": "At B_z = 0.12 a.u. (~28.2 kT), the m = +1 and m = −1 parts pick up opposite phase shifts, so the 2p_x lobes turn counterclockwise at ω_Larmor = B_z/2!",
  "states": [
    {"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": -1, "amp": 1, "phaseDeg": 180}
  ],
  "B": 0.12,
  "tilt": 80,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

```demo
{
  "label": "Reverse 2p_x rotation with B_z < 0",
  "caption": "Changing B_z to -0.12 a.u. flips the sign of ω_Larmor = B_z/2 and reverses the orbital rotation to clockwise.",
  "states": [
    {"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": -1, "amp": 1, "phaseDeg": 180}
  ],
  "B": -0.12,
  "tilt": 80,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

**True gyroscopic Larmor precession** needs a state whose angular momentum points sideways, such as the rotated vortex **\|2p, *m*<sub>*x*</sub> = +1⟩** of [§1.4](tut:01#rotated-vortices). Its average angular momentum ⟨**L**⟩ starts along +**x̂** with size *ħ*. Turning on *B*<sub>*z*</sub> > 0 then sweeps the vortex axis and its tilted doughnut-shaped cloud (a **torus**) around the *z*-axis at ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2:

```demo
{
  "label": "True Larmor precession: |2p, m_x = +1⟩ in B_z > 0",
  "caption": "Unlike 2p_x (⟨L⟩ = 0), |2p, m_x = +1⟩ carries real angular momentum ⟨L⟩ = +ħ x̂. In B_z = 0.12 a.u., its three m sublevels beat so the swirling torus and its axis precess smoothly around +z at ω_Larmor = B_z/2!",
  "states": [
    {"n": 2, "l": 1, "m": 1, "amp": 0.5, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 0, "amp": 0.7071, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": -1, "amp": 0.5, "phaseDeg": 0}
  ],
  "B": 0.12,
  "tilt": 35,
  "speed": 0.8,
  "trails": true,
  "overlay": true
}
```

**What comes next: transitions inside one shell.** In hydrogen without a field, all orbitals of one shell have the same energy, so no spectral line connects, say, 2s and 2p. (In many-electron atoms, 2s and 2p already differ by about 2 eV; that gap gives lithium its red 671 nm line.) The field splits their sublevels into an evenly spaced ladder, one Larmor frequency *B*<sub>*z*</sub>/2 apart. A wave at that frequency can then move the electron between orbitals of the same shell, much as NMR flips nuclear spins with radio waves and EPR flips electron spins with microwaves. Driving these ladders needs the light pulses of Chapters 3–5, so [Chapter 5](tut:05), §5.4 returns to them.

---

### Quick Self-Check (Try in the Controls)
1. **[Core]** Load **\|1s⟩** at `B_z = 0.6 a.u.` (the "Rigid Larmor rotation of 1s" demo). Seen from +*z*, which way do the dots circulate, and what changes when you flip the sign of `B_z`?
2. **[Core]** Load **\|2p, −1⟩** at `B_z = 0.25 a.u.` (the "Competing flows" demo, `Tilt = 90°`). Where is the stationary ring, and where does it move if you halve `B_z`?
3. **[Core]** In the "Rotate 2p_x orbital pattern" demo, reverse the sign of `B_z`. Predict the direction of rotation before you look.

### Pen-and-Paper Practice
- **P1 [Core].** A 2p level sits in a 1.00 T field. Using μ<sub>B</sub> = 5.788 × 10⁻⁵ eV/T, how far apart in energy are neighboring Zeeman sublevels, and what frequency (in GHz) of radiation matches that spacing? Into how many levels does a 3d level split?
- **P2 [Core].** Why does a 2s orbital show **no** orbital Zeeman splitting at all?
- **P3 [Core].** For \|2p, −1⟩ at *B*<sub>*z*</sub> = 0.1 a.u., at what distance from the *z*-axis is the stationary ring?
- **P4 [Core].** What are the Larmor frequency and the Larmor period of an electron in a 1.00 T field?

<details>
<summary>Answers</summary>

- **1.** Counterclockwise seen from +*z* for `B_z > 0`, and clockwise when `B_z` flips sign; the spherical cloud's shape does not change in either case, only the circulation. This is the rigid Larmor whirl *B*<sub>*z*</sub>/2 of the diamagnetic shielding current.
- **2.** The ring is where the vortex and Larmor terms cancel, at ρ<sub>cyl</sub> = √(2/*B*<sub>*z*</sub>) = √8 ≈ 2.83 *a*₀ for `B_z = 0.25`. At `B_z = 0.125` it sits at √16 = 4.0 *a*₀, farther out, because a weaker Larmor whirl needs the vortex to weaken further (larger ρ<sub>cyl</sub>) before they cancel.
- **3.** Clockwise: reversing the sign of `B_z` reverses ω<sub>Larmor</sub> = *B*<sub>*z*</sub>/2, so the lobes turn the other way.
- **P1.** Δ*E* = μ<sub>B</sub>*B* = **5.79 × 10⁻⁵ eV**; ν = Δ*E*/*h* ≈ **14.0 GHz** (microwaves). A 3d level (*l* = 2) splits into 2*l* + 1 = **5** sublevels.
- **P2.** 2s has *l* = 0, so *m* = 0 is its only value and *L*<sub>*z*</sub> = 0. With no orbital angular momentum there is no orbital magnetic moment to interact with the field. (Real hydrogen 2s still splits through its electron **spin**, which this model leaves out.)
- **P3.** ρ<sub>cyl</sub> = √(2/*B*<sub>*z*</sub>) = √(2/0.1) = √20 ≈ **4.47** *a*₀.
- **P4.** The Larmor frequency is the same as the orbital Zeeman step of P1: μ<sub>B</sub>*B*/*h* ≈ **14.0 GHz** (angular frequency ≈ 8.79 × 10¹⁰ rad/s). The period is 1/14.0 GHz ≈ **71 ps**.

</details>

## References {#references}

Original papers and accessible reviews cited in this chapter. Links open the paper through its DOI.

- S. Hahn et al., "45.5-tesla direct-current magnetic field generated with a high-temperature superconducting magnet," *Nature* 570, 496 (2019). [doi:10.1038/s41586-019-1293-1](https://doi.org/10.1038/s41586-019-1293-1)
- P. Kusch and H. M. Foley, "The magnetic moment of the electron," *Phys. Rev.* 74, 250 (1948). [doi:10.1103/PhysRev.74.250](https://doi.org/10.1103/PhysRev.74.250)
- W. E. Lamb, "Internal diamagnetic fields," *Phys. Rev.* 60, 817 (1941). [doi:10.1103/PhysRev.60.817](https://doi.org/10.1103/PhysRev.60.817)
- A. Landé, "Über den anomalen Zeemaneffekt (Teil I)" [On the anomalous Zeeman effect, part I], *Z. Phys.* 5, 231 (1921). [doi:10.1007/BF01335014](https://doi.org/10.1007/BF01335014)
- J. Larmor, "On the theory of the magnetic influence on spectra; and on the radiation from moving ions," *Phil. Mag.* 44, 503 (1897). [doi:10.1080/14786449708621095](https://doi.org/10.1080/14786449708621095)
- F. Paschen and E. Back, "Normale und anomale Zeemaneffekte" [Normal and anomalous Zeeman effects], *Ann. Phys.* 344, 897 (1912). [doi:10.1002/andp.19123441502](https://doi.org/10.1002/andp.19123441502)
- N. F. Ramsey, "Magnetic shielding of nuclei in molecules," *Phys. Rev.* 78, 699 (1950). [doi:10.1103/PhysRev.78.699](https://doi.org/10.1103/PhysRev.78.699)
- E. Tiesinga, P. J. Mohr, D. B. Newell, and B. N. Taylor, "CODATA recommended values of the fundamental physical constants: 2018," *Rev. Mod. Phys.* 93, 025010 (2021). [doi:10.1103/RevModPhys.93.025010](https://doi.org/10.1103/RevModPhys.93.025010)
- G. E. Uhlenbeck and S. Goudsmit, "Spinning electrons and the structure of spectra," *Nature* 117, 264 (1926). [doi:10.1038/117264a0](https://doi.org/10.1038/117264a0)
- P. Zeeman, "On the influence of magnetism on the nature of the light emitted by a substance," *Phil. Mag.* 43, 226 (1897). [doi:10.1080/14786449708620985](https://doi.org/10.1080/14786449708620985)
- P. Zeeman, "Doublets and triplets in the spectrum produced by external magnetic forces," *Phil. Mag.* 44, 55 (1897). [doi:10.1080/14786449708621028](https://doi.org/10.1080/14786449708621028)
