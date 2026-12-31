# 7. Atomic Units, Visualization Geometry & Model Scope

This reference chapter collects what you may want to look up while using `electron_orbitals.html`. Each section stands on its own, so you can jump straight to the one you need:

- §7.1: how the atomic units used inside the app relate to the laboratory units chemists use;
- §7.2: how the 3D atom is drawn on a flat screen;
- §7.3: what the model computes exactly and what it deliberately leaves out;
- §7.4: a chapter roadmap;
- [§7.5](tut:07#glossary): a glossary and a symbol table.

> **Next in the story:** Chapters 1–6 built the physics, from orbitals and fields to light pulses and single photons. This chapter pauses for reference; [Chapter 8](tut:08) collects the math tools, and [Chapter 9](tut:09) takes up very strong magnetic fields.

---

## 7.1 Why Chemists Use Hartree Atomic Units

Chemists already pick units that fit the job: bond lengths in ångströms rather than metres, reaction energies in kJ/mol or eV rather than joules. Atomic units go one step further and measure everything with the atom's own natural ruler, energy scale and clock. The numbers for hydrogen then come out close to 1: the ground-state energy is −½ hartree (1 hartree = 27.2 eV), and the most probable electron–proton distance in 1s is exactly 1 bohr (the Bohr radius, 0.529 Å). Quantum-chemistry programs print total energies in hartrees for the same reason.

In SI units, Schrödinger's equation for hydrogen carries four constants:

- *ħ* = 1.0546 × 10⁻³⁴ J·s, the reduced Planck constant;
- *m*<sub>e</sub> = 9.1094 × 10⁻³¹ kg, the electron mass;
- *e* = 1.6022 × 10⁻¹⁹ C, the elementary charge;
- ε₀ = 8.8542 × 10⁻¹² F/m, the vacuum permittivity. It sets the strength of the Coulomb attraction through the combination *e*²/(4πε₀).

Atomic units, introduced by Hartree for his calculations on atoms ([Hartree 1928](https://doi.org/10.1017/S0305004100011919)), choose the units of mass, charge, length and time so that *ħ* = *m*<sub>e</sub> = *e* = 4πε₀ = 1. All four constants then drop out of the equations. The atom's natural length, the **Bohr radius** *a*₀ = 4πε₀*ħ*²/(*m*<sub>e</sub>*e*²), becomes exactly 1. To go back to laboratory units, multiply the atomic-unit number by the conversion factor in the table below. Every displayed equation in this tutorial is tagged **(SI)** or **(a.u.)**, so you always know which system is in use.

### Where the bohr and the hartree come from {#box-ch7-units}

Two effects compete when the electron sits close to the proton. Its Coulomb energy, about −*e*²/(4πε₀*a*) at a distance *a*, drops the closer it gets. But squeezing its wave into a region of size *a* raises its kinetic energy to about *ħ*²/(*m*<sub>e</sub>*a*²). A smaller region forces a shorter wavelength, as for a particle in a box (the uncertainty principle, [§1.5](tut:01#no-collapse)). The total energy is lowest where the kinetic cost of squeezing and the Coulomb gain of attraction roughly balance. So set the two terms equal. As an estimate of the atom's size this is only rough, but the same equation is the exact definition of the atomic units *a*₀ and *E*<sub>h</sub>:

> *ħ*²/(*m*<sub>e</sub>*a*₀²) = *e*²/(4πε₀*a*₀) &nbsp; gives &nbsp; *a*₀ = 4πε₀*ħ*²/(*m*<sub>e</sub>*e*²) = 0.529 Å &nbsp;&nbsp; (SI)

That size is the Bohr radius. At *a*₀ the two energies are equal in size, *E*<sub>h</sub> = *e*²/(4πε₀*a*₀) = *ħ*²/(*m*<sub>e</sub>*a*₀²) = 27.2 eV. This energy is the hartree: the Coulomb energy of an electron and a proton one Bohr radius apart (the names "bohr" and "hartree" for these two units were proposed by [Shull & Hall 1959](https://doi.org/10.1038/1841559a0)). The exact solution of Chapter 1 agrees with this rough balance: the 1s orbital's most probable radius is *a*₀, its average kinetic energy is +½ *E*<sub>h</sub>, its average Coulomb energy is −*E*<sub>h</sub>, and its total energy is −½ *E*<sub>h</sub> = −13.6 eV. (A slightly better kinetic estimate, *ħ*²/(2*m*<sub>e</sub>*a*²), puts the lowest point of the total exactly at *a*₀. In atomic units the total is *E*(*a*) = 1/(2*a*²) − 1/*a*, and its slope *dE*/*da* = −1/*a*³ + 1/*a*² is zero at *a* = 1.)

Every other atomic unit combines *a*₀, *E*<sub>h</sub>, *ħ* and *e* so that the physical dimensions come out right (first column of the table below). Time is *ħ*/*E*<sub>h</sub>. Speed is *a*₀ divided by that time, which works out to α*c*. Here α ≈ 1/137 is the **fine-structure constant**, a pure number that measures how strong electromagnetic forces are. So light moves at about 137 atomic units of speed. Electric field is energy per length per charge, *E*<sub>h</sub>/(*ea*₀), which is the proton's own field at one Bohr radius. The magnetic unit is *ħ*/(*ea*₀²). A charge moving at one atomic unit of speed through this field feels the same force as a charge at rest in one atomic unit of electric field.

### Conversion factors used by the app

Whenever the app shows energies, durations, fields or intensities, it multiplies its internal atomic-unit numbers by these conversion factors. They are the CODATA 2018 values (the internationally recommended set of physical constants; [Tiesinga et al. 2021](https://doi.org/10.1103/RevModPhys.93.025010)); the 2022 update ([Mohr et al. 2025](https://doi.org/10.1103/RevModPhys.97.025002)) changes none of the digits shown. Time prefixes used below: 1 as (attosecond) = 10⁻¹⁸ s, 1 fs (femtosecond) = 10⁻¹⁵ s, 1 ps (picosecond) = 10⁻¹² s.

| Physical quantity | 1 atomic unit (a.u.) | Chemistry / lab interpretation |
| :--- | :--- | :--- |
| **Length** (*a*₀, the bohr) | 5.29177 × 10⁻¹¹ m (**0.529177 Å**) | Bohr radius: the most probable electron–proton distance in 1s (§1.1). The size of the region drawn on the canvas is described in §7.2. |
| **Energy** (*E*<sub>h</sub>, the hartree, written Ha) | **27.2114 eV** (2625.50 kJ/mol, 627.509 kcal/mol, 219 474.6 cm⁻¹) | Ground state *E*₁ = −0.5 Ha = −13.6057 eV, with the proton held fixed (the clamped nucleus, §7.3). The real atom's ionization energy is 13.598 eV. |
| **Time** (*ħ*/*E*<sub>h</sub>) | **2.41888 × 10⁻¹⁷ s** (24.1888 as) | Attosecond electron timescale: one orbit of the old circular-orbit picture of 1s (the Bohr model; see [How fast does the electron move?](tut:03#box-electron-speed)) takes 2π a.u. ≈ 152 as. One optical cycle (one oscillation of the light wave) of Lyman-α light, the 1s ↔ 2p line of hydrogen, lasts 0.41 fs; laser pulses last fs to ps. |
| **Speed** (*a*₀*E*<sub>h</sub>/*ħ*) | 2.18769 × 10⁶ m/s | Bohr-model 1s speed ([How fast does the electron move?](tut:03#box-electron-speed)), about 0.7% of light speed. |
| **Electric dipole** (*ea*₀) | **2.54175 D** (8.47835 × 10⁻³⁰ C·m) | Polar-molecule scale (H₂O: 1.85 D ≈ 0.73 *ea*₀). The 1s → 2p transition dipole (along *z*, to 2p,0) has size 0.745 *ea*₀ = 1.89 D ([§4.1](tut:04#transition-dipole)). |
| **Electric field** (*E*<sub>h</sub>/*ea*₀) | **5.14221 × 10¹¹ V/m** (51.42 V/Å) | The proton's own field at 1 *a*₀. A field of 1/16 a.u. ≈ 3.21 V/Å is enough to pull a 1s electron over the Coulomb barrier (ℰ<sub>OBI</sub>, [§5.5](tut:05#obi)). |
| **Magnetic field** (*ħ*/*ea*₀²) | **2.35052 × 10⁵ T** | Displayed in T / kT and a.u.; lab magnets (1–20 T) are below 10⁻⁴ a.u. |
| **Laser intensity** *I* | **3.50945 × 10¹⁶ W/cm²** | Intensity averaged over one optical cycle: *I* = ½ *c* ε₀ ℰ₀² (SI), where ℰ₀ is the peak field. With ℰ₀ in a.u., *I* = ℰ₀² × 3.509 × 10¹⁶ W/cm². |
| **Fine-structure constant** α | 1 / 137.035999 (no units) | Dimensionless strength of the electromagnetic coupling; the speed of light in a.u. is *c* = 1/α ≈ 137.036. |

The **Bohr magneton** μ<sub>B</sub> is the natural unit of an orbital magnetic moment, the strength of the tiny magnet made by the circulating electron. In atomic units it is ½ (energy per field), which is 5.788 × 10⁻⁵ eV/T. So the orbital Zeeman shift is *m* *B*<sub>*z*</sub>/2 Ha, with *B*<sub>*z*</sub> in a.u. ([§2.2](tut:02#normal-zeeman)).

### Worked conversions

- **Hydrogen ground state.** *E*₁ = −0.5 Ha. With the table factors, −0.5 × 27.2114 = −13.6057 eV, −0.5 × 2625.50 = −1312.75 kJ/mol, and −0.5 × 219 474.6 = −109 737 cm⁻¹. These are clamped-nucleus values (the proton is treated as infinitely heavy); the real atom's ionization energy is 13.598 eV, which is 1312.0 kJ/mol, the familiar textbook figure. In words: tearing the electron completely off one mole of hydrogen atoms takes about 1312 kJ.
- **Lyman-α.** The line is the 1s → 2p jump, from −1/2 Ha to −1/8 Ha, an energy of 3/8 Ha = 0.375 × 27.2114 = 10.204 eV. In words: ultraviolet light of 10.2 eV is what lifts the electron from 1s to 2p.
- **Fields.** An electric field of 1/16 a.u. is 51.42/16 = 3.21 V/Å. A magnetic field of 10 T is 10/(2.35052 × 10⁵) = 4.25 × 10⁻⁵ a.u. In words: 3.21 V/Å is strong enough to pull a 1s electron over the Coulomb barrier (the Electric field row). A 10 T laboratory magnet is only about 4 × 10⁻⁵ of the atomic unit of magnetic field. Its Zeeman shifts are therefore tiny compared with the eV gaps between levels.

---

## 7.2 3D Projection, Slice Overlay & Visual Controls

### How `Tilt` and `Rotate` Map 3D Orbitals onto Your Screen
A screen is flat, so the app must choose a direction to look from. The `Rotate` slider turns the atom by an angle about the vertical *z*-axis (`−180°` to `+180°`), and the `Tilt` slider tilts it by an angle *p* (`−90° ≤ p ≤ +90°`, default `35°`). Turning the atom one way is equivalent to moving the camera round it the other way, so the bullets below also speak of the viewing direction. At `Rotate = 0°`, a point (*x*, *y*, *z*) lands on the screen by ordinary trigonometry:
- **Screen horizontal** = *x*
- **Screen vertical** = *y* sin *p* + *z* cos *p*
- **Depth away from you** = *y* cos *p* − *z* sin *p*. Larger values are farther away. Far parts are not drawn smaller (there is no perspective), so depth only decides which dots are drawn on top and how large and bright they look.

Thus (at `Rotate = 0°`):
- **Tilt = 0°** (cos *p* = 1, sin *p* = 0): you look along +*y* from the −*y* side and see the *xz*-plane with the *z*-axis vertical—best for radial nodes, the cone-shaped nodes of orbitals such as 3d,0, and superpositions that slosh up and down along *z*.
- **Tilt = 90°** (cos *p* = 0, sin *p* = 1): you look straight down from +*z* onto the *xy*-plane (points at −*z* are farthest)—best for the circular currents of *m* ≠ 0 orbitals, the turning of orbitals in a magnetic field (Larmor rotation), and circularly polarized σ⁺/σ⁻ light.
- Changing `Rotate` swings the viewing direction horizontally around the *z*-axis (the same as turning the atom the other way). For example, `Rotate = −75°` views the *yz*-plane from nearly the +*x* side, and `Rotate = 165°` views the *xz*-plane from nearly the +*y* side.

The next two demos show two different states, each from the direction that suits it.

```demo
{
  "label": "2p,+1 seen from above (Tilt = 90°)",
  "caption": "Looking straight down from +z, the dots of a circulating 2p,+1 orbital trace counterclockwise circles around the z-axis, the view that suits circular m ≠ 0 currents.",
  "states": [{"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 90,
  "speed": 0.8,
  "trails": true,
  "overlay": false
}
```

```demo
{
  "label": "1s + 2p,0 seen from the side (Tilt = 0°)",
  "caption": "Seen from the side with the z-axis vertical, the 1s + 2p,0 superposition sloshes up and down along z, the view that suits a dipole oscillating along z.",
  "states": [
    {"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 0, "amp": 1, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": true,
  "overlay": false
}
```

### How the Density Overlay Works: Column Projection vs. 2D Slice
When **Density overlay** is checked, the canvas shades probability density with an **indigo glow**. Its **opacity** (0 = fully transparent, 1 = fully solid) is 0 where the density shown is zero and rises steadily to at most 0.54 where it is highest. The cap of 0.54 lets bright lobes stand out without hiding the colored electron dots. The mode selector beside **Density overlay** offers two complementary views:

- **Column projection ∫\|ψ\|² *dz*<sub>cam</sub> (default):** This works like an X-ray picture of the cloud: each pixel adds up \|ψ\|² along your whole line of sight. (*z*<sub>cam</sub> measures distance along that line; it is the depth defined above.) The sum is the **column density** ρ<sub>2D</sub>. The app divides it by a reference value ρ<sub>ref</sub> to get a relative density *w* = ρ<sub>2D</sub>/ρ<sub>ref</sub> between 0 and 1. It then takes a square root, so that faint regions still show:

> opacity = min(0.54, 0.54 √*w*)

Because the electron dots are positions drawn in 3D from \|ψ(*x*, *y*, *z*)\|² and flattened onto the screen in exactly the same way, their crowding on screen matches this column density: glow and dots agree. The price is that a node is filled in by the bright regions in front of it and behind it. For 2s, the column density over the radial node is still nearly 80% of its value at the peak of the outer ring (and about 15% of the bright centre). After the square root, the opacity is 0.54 at the centre, about 0.24 on the ring and about 0.21 over the node. So the node is almost as bright as the ring beside it and nearly disappears. To see it, switch to 2D slice. Compare the two 2s demos below, "2s node in Column projection" and "2s node in 2D slice".

- **2D slice \|ψ\|²:** Like cutting a fruit in half, this shows \|ψ\|² only on the flat plane through the nucleus that faces you (depth = 0, i.e. *y* cos *p* − *z* sin *p* = 0). Here *w* is the slice density divided by a reference density. The app then raises *w* to the power 0.30 instead of the square root's 0.5. This lifts faint values even more, so the spread-out outer parts of 2s, 3s and 3p stay visible next to the dense region near the nucleus:

> opacity = min(0.54, 0.54 [min(1, *w*)]<sup>0.30</sup>)

Wherever a radial nodal sphere, a nodal cone, or a nodal plane cuts this slice, the opacity drops to exactly 0, leaving dark, transparent cuts right through the glowing orbital lobes.

The reference ρ<sub>ref</sub> is chosen so that the glow keeps a steady overall brightness while a superposition beats, and fades when the electron ionizes; [Choosing the brightness reference](tut:07#box-ch7-glow-ref) gives the details.

<details>
<summary>Choosing the brightness reference ρ<sub>ref</sub> (app details) {#box-ch7-glow-ref}</summary>

If the app simply made the brightest pixel fully lit in every frame, a beating superposition would pulse in overall brightness even when only its shape changes, and an atom losing its electron would look as bright as ever. So for a freely evolving state the reference is fixed in advance, and only during light pulses does it follow the current frame.

**Column projection, free superpositions.** Write the state as Σ<sub>*k*</sub> *c*<sub>*k*</sub>ψ<sub>*k*</sub>, and let ρ<sub>*k*</sub> be the column density that component *k* alone would give at a pixel. The app uses

> ρ<sub>ref</sub> = largest value on the screen of ( Σ<sub>*k*</sub> \|*c*<sub>*k*</sub>\| √ρ<sub>*k*</sub> )²

This reference never depends on the phases. The real column density never exceeds it, because of a triangle inequality for functions (the Minkowski inequality; see [the triangle inequality for functions](tut:08#box-t7-triangle)). It says that the "length" √(∫\|*f*\|² *dz*) of a sum of two functions is at most the sum of their lengths, just as for arrows. To see why, expand \|*f* + *g*\|²: it gives \|*f*\|² + \|*g*\|² plus a cross term 2 Re(*f*\* *g*). The Cauchy–Schwarz inequality ([T7 · Operators, eigenvalues & Dirac notation](tut:08#T7)) caps the integral of that cross term:

> ∫\|*f* + *g*\|² *dz* ≤ ∫\|*f*\|² *dz* + ∫\|*g*\|² *dz* + 2 √(∫\|*f*\|² *dz*) √(∫\|*g*\|² *dz*) = ( √(∫\|*f*\|² *dz*) + √(∫\|*g*\|² *dz*) )²

Applied to *f* = *c*₁ψ₁, *g* = *c*₂ψ₂ (and repeated for more components), it gives √ρ<sub>2D</sub> ≤ Σ<sub>*k*</sub> \|*c*<sub>*k*</sub>\| √ρ<sub>*k*</sub> at every pixel, so *w* ≤ 1 at all times. A single orbital simply uses its own largest column density.

**2D slice.** A single orbital uses its own peak density. A superposition uses the probability-weighted harmonic mean of the components' peak densities ρ<sub>max,*k*</sub>, and *w* is capped at 1:

> 1/ρ<sub>ref</sub> = Σ<sub>*k*</sub> \|*c*<sub>*k*</sub>\|² / ρ<sub>max,*k*</sub>

**During pulses** (in both overlay modes), ρ<sub>ref</sub> is the largest value on the current frame. In **Coherent EM wave** mode that maximum is divided by the probability still on the simulation grid, so the peak opacity falls as the electron ionizes.

</details>

```demo
{
  "label": "2s node in Column projection (Tilt = 0°)",
  "caption": "In the default Column projection mode the bright regions in front of and behind the 2s radial node fill it in: only a faint dip remains between the bright centre and the outer ring.",
  "states": [{"n": 2, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": false,
  "overlay": true,
  "overlayMode": "proj"
}
```

```demo
{
  "label": "2s node in 2D slice (Tilt = 0°)",
  "caption": "The same 2s state in 2D slice mode: the radial node cuts the slice as a fully transparent ring between the strongly glowing centre and the outer ring.",
  "states": [{"n": 2, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": false,
  "overlay": true,
  "overlayMode": "slice"
}
```

```demo
{
  "label": "Nodal anatomy: 3d,0 slice without trails (Tilt = 0°)",
  "caption": "Switching the overlay to 2D slice |ψ|² with Trails off highlights the dark 3d,0 nodal cones that separate the glowing lobes along the z-axis from the doughnut-shaped ring around it.",
  "states": [{"n": 3, "l": 2, "m": 0, "amp": 1, "phaseDeg": 0}],
  "B": 0,
  "tilt": 0,
  "speed": 0.8,
  "trails": false,
  "overlay": true,
  "overlayMode": "slice"
}
```

```demo
{
  "label": "Top-down xy slice of 2p_x (Tilt = 90°)",
  "caption": "Looking straight down from +z in 2D slice mode shows the glowing ±x lobes separated by the completely transparent x = 0 nodal plane, seen edge-on as a line along the y-axis.",
  "states": [
    {"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": -1, "amp": 1, "phaseDeg": 180}
  ],
  "B": 0,
  "tilt": 90,
  "speed": 0.8,
  "trails": true,
  "overlay": true,
  "overlayMode": "slice"
}
```

### Particle Colors, Depth, Trails, Time Scaling & UI Ranges
The canvas shows a region of space around the nucleus, the **view box**, whose radius *R*<sub>box</sub> (the view-box radius, called `E` in the source code) is chosen so that a little more than 99.5% of the electron cloud (of \|ψ\|²) lies inside it. Bigger orbitals therefore get a bigger view box.

- **Color by distance from the *z*-axis, ρ<sub>cyl</sub> = √(*x*² + *y*²) (the cylindrical radius):** Dots near the *z*-axis are orange-red. Farther out they turn green, then cyan, and reach blue-violet at 80% of *R*<sub>box</sub>; dots beyond that stay blue-violet. *(The status bar abbreviates ρ<sub>cyl</sub> as `ρ`.)*
- **Depth cueing:** Dots closer to the viewer are drawn on top and appear slightly larger and brighter.
- **`Trails`:** Each moving dot leaves a fading tail along roughly its last 0.7 s of on-screen motion, drawn in the dot's color, so the direction of probability flow is visible at a glance. Dots that do not move, such as those of a real orbital like 2p<sub>*x*</sub> or 2p,0 at *B*<sub>*z*</sub> = 0, leave no trail.
- **Adaptive `Speed`:** The `Speed` slider (0.1×–3×, default 0.8×) multiplies an automatic time scale chosen so that motion always stays readable.
  - Large orbitals (*n* = 5–7) change slowly, so the app advances more atomic time per frame for them (they have a larger view box *R*<sub>box</sub>).
  - Superpositions with large energy gaps beat quickly (quantum beats, [Chapter 1](tut:01)): the density oscillates at the angular frequency Δ*E*/*ħ*, just Δ*E* in atomic units. The app advances less time per frame for them.
- **Superposition & electron-count controls:**
  - The orbital selectors span *n* = 1–7, and the `Electrons` slider sets how many dots are drawn (`50–600`, default `220`).
  - Each component row shows its weight as a percentage. The app rescales the weights so they add up to 100% (it *normalizes* them).
  - If the same (*n*, *l*, *m*) appears in two rows, the app first adds their amplitudes, so the two copies interfere. It then rescales the result so the weights add up to 100% again. For example, two equal-amplitude copies of the same state at `0°` and `180°` cancel everywhere and display `ψ = 0`.

```demo
{
  "label": "Pure Bohmian trails (overlay off)",
  "caption": "Turning Density overlay off leaves only the dots and their trails (the Bohmian paths), colored by distance from the z-axis and shaded by depth, in a 1s + 2p,+1 superposition.",
  "states": [
    {"n": 1, "l": 0, "m": 0, "amp": 1, "phaseDeg": 0},
    {"n": 2, "l": 1, "m": 1, "amp": 1, "phaseDeg": 0}
  ],
  "B": 0,
  "tilt": 40,
  "speed": 0.8,
  "trails": true,
  "overlay": false
}
```

---

## 7.3 What Is Exact vs. What Is Approximated {#model-scope}

Every model leaves something out. `electron_orbitals.html` keeps the core quantum mechanics of one hydrogen atom. It solves it either exactly or numerically, with steps small enough that the answer no longer changes (a *converged* result). It deliberately drops several real effects, so that the atom stays simple enough to animate in a browser. Knowing which is which tells you which on-screen numbers you can compare with a spectroscopy table; the table at the end of this section sums it up. Unfamiliar terms are explained in the glossary and symbol table ([§7.5](tut:07#glossary)).

The app has two ways of shining light on the atom, and this section refers to them by name. **Coherent EM wave** drives the atom with a classical oscillating field. You choose its Power, its Duration and its detuning, the offset of its frequency from resonance (see [Chapter 5](tut:05)). **Single photon** sends one photon, shortened in time so the animation stays watchable (simplification 4 below). It shows only the outcome in which the atom absorbs the photon (see [Chapter 6](tut:06)).

- **Exact within the model:**
  - The orbitals ψ<sub>*nlm*</sub> for *n* = 1–7 and their energies *E*<sub>*n*</sub> = −1/(2*n*²) Ha (§1.1). They come from the Schrödinger equation without relativity ([Schrödinger 1926](https://doi.org/10.1002/andp.19263840404)), which is a good approximation because the electron moves at under 1% of light speed.
  - The transition dipoles that decide which lines light can drive: the exact electric-dipole (E1) and magnetic-dipole (M1) matrix elements (Chapter 4 and §5.4).
  - Free evolution between pulses: each component of a superposition turns its phase clock at its own energy, including the linear Zeeman shift *mB*<sub>*z*</sub>/2, so quantum beats and Larmor rotation are exact.
  - The Bohmian velocity **v** = Im(∇ψ/ψ) + **A** of each dot ([Bohm 1952](https://doi.org/10.1103/PhysRev.85.166); §1.5, §2.1). It is computed from the current wavefunction: the exact one between pulses, the solver's one during a pulse. The dots are moved with the fourth-order Runge–Kutta (RK4) method, a standard step-by-step numerical scheme; during pulses the app adjusts the step size as it goes. The dots remain a visual aid based on one interpretation of quantum mechanics: their statistics match \|ψ\|², but individual paths cannot be measured (§1.5).
  - Spontaneous decay rates Γ = *A*<sub>21</sub> and natural lifetimes τ from the standard Weisskopf–Wigner formula ([Weisskopf & Wigner 1930](https://doi.org/10.1007/BF01336768); [§4.2](tut:04#einstein-coefficients)); for 2p this gives the measured τ = 1.60 ns ([Chupp et al. 1968](https://doi.org/10.1103/PhysRev.175.44)).

- **Solved numerically (converged, not exact):**
  - **Coherent EM wave:**
    - What it solves: the time-dependent Schrödinger equation (TDSE) with the full oscillating field. It does not use the rotating-wave approximation (RWA), a common shortcut explained in §5.1.
    - What this therefore captures: coupling to other shells, **AC Stark shifts** (levels pushed up or down by the light's own oscillating field), and ionization.
    - Numerical details: the wavefunction is stored on a finite grid of radii and keeps angular momentum up to *L*<sub>max</sub> ≤ 7 (≤ 11 with the **B² term**). An absorbing edge removes probability that leaves the atom ([§6.4](tut:06#solvers)).
    - Safety: at `Power ≤ 1` or with the `1π` button (see [How the App Sets Θ](tut:05#ch5-app-theta)), the estimated loss of probability to ionization is about 0.6% or less. This also holds when a magnetic field (*B*<sub>*z*</sub> ≠ 0) shifts the photon energies.
  - **Single photon:** a weak-field model ([§6.4](tut:06#solvers)) that uses the RWA. It lets exactly one photon be exchanged between the initial and the target level, over *n* = 1–7. It leaves out ionization: the time-compressed photon (24 cycles; simplification 4 below and [§6.2](tut:06#time-compression)) has an artificially strong field, which would ionize the atom unrealistically. It also leaves out two-photon steps. The amplitudes come from a ready-made formula rather than step-by-step solving. To move the dots, the solver adds a small extra flow (a correction current δ**J**) so that probability is exactly conserved ([§6.4](tut:06#solvers)).

- **Intentional physical simplifications:**
  1. **Spinless orbital hydrogen:** Electron spin (*s* = ½, with spin *g*-factor *g*<sub>s</sub> ≈ 2.0023) is left out. With it go three small splittings, so at *B*<sub>*z*</sub> = 0 every state of a shell *n* has exactly the same energy here:
     - **fine structure**, from the coupling of the electron's spin to its orbital motion (spin–orbit coupling); it splits 2p into 2p<sub>3/2</sub> and 2p<sub>1/2</sub> by 4.5 × 10⁻⁵ eV;
     - the **Lamb shift**, a tiny quantum-electrodynamics effect that lifts 2s above 2p<sub>1/2</sub> by 4.4 × 10⁻⁶ eV ([Lamb & Retherford 1947](https://doi.org/10.1103/PhysRev.72.241));
     - **hyperfine structure**, the coupling of the electron and proton spins, which gives the 21 cm radio line, first detected from interstellar hydrogen by [Ewen & Purcell 1951](https://doi.org/10.1038/168356a0).
  2. **Linear Zeeman model by default:**
     - Kept and omitted: the app keeps the linear Zeeman shift +*mB*<sub>*z*</sub>/2 and the Larmor vector potential **A**, but omits the quadratic diamagnetic term ⅛*B*<sub>*z*</sub>²ρ<sub>cyl</sub>².
     - Lab range `±20 T` (the default range of the **Field B<sub>z</sub>** slider). This is the app's modelling cap, not a laboratory limit: steady magnets reach about 45 T ([Hahn et al. 2019](https://doi.org/10.1038/s41586-019-1293-1)). Up to 20 T, the omitted term moves every line between shells *n* ≤ 7 by at most about half the bandwidth of a 400-cycle pulse. (The bandwidth is the spread of photon energies in a pulse; see [Bandwidth](tut:07#glossary) in the glossary.) So such a pulse cannot tell the difference ([Chapter 9](tut:09) §9.2). Lines *inside* one shell (the slow Zeeman transitions between levels of the same *n*, §5.4) are more sensitive. For them the term can matter below 20 T in shells *n* ≥ 3.
     - **Toy range** unlocks `±0.10 a.u.` (`±23.5 kT`) and beyond; demos that need more than 20 T switch it on automatically. A note under the slider names the shells that the missing term would disturb. The Chapter 2 demos use 0.12–0.6 a.u. (28.2–141 kT), far beyond the strongest steady laboratory magnets (about 45 T). At such fields the omitted term is *not* small for *n* ≥ 2: for 2p, ±1 even at 0.1 a.u. it is already about 60% of the linear shift (§2.2). Treat those demos as qualitative.
     - The **B² term** checkbox adds the term back as field-dressed states (states recomputed with the quadratic term included; Coherent EM wave only; see Chapter 9).
  3. **Dipole approximation:** The light's electric field is treated as uniform across the atom, because visible and ultraviolet wavelengths are thousands of times larger than the atom ([§3.1](tut:03#dipole-approximation)). The app keeps the electric-dipole (E1) coupling **r**·**ℰ**, where **ℰ** is the light's electric field. For radio-frequency magnetic resonance it also keeps the magnetic-dipole (M1) coupling **B**₁·**L**/2, where **B**₁ is the oscillating magnetic field. It drops the light's much weaker magnetic and electric-quadrupole (E2) couplings. These come from the small change of the field across the atom.
  4. **Time-compressed single photons:** Real excited states live for millions to hundreds of millions of **optical cycles**. One optical cycle is one oscillation of the light wave: 121.5 nm / *c* = 0.41 fs for Lyman-α. The excited level lives about 4 × 10⁶ cycles for the 1s → 2p line and about 6 × 10⁸ for 2p → 7s. In Single photon mode the photon is a pulse whose amplitude grows exponentially, like an emission played backwards ([Chapter 6](tut:06)).
     - What is real: the mode displays the exact physical total decay rate Γ<sub>tot</sub>, the lifetime τ, *N* (the photon's length in optical cycles), and the branching ratio (the share of decays that lead back to the starting level).
     - What the animation does: it compresses the exponentially growing pulse to 24 cycles so each optical cycle stays visible ([§6.2](tut:06#time-compression)).
  5. **Classical light, conditioned display, branch match & post-pulse projection:**
     - **Classical light:** Neither mode shows spontaneous emission during a pulse. **Coherent EM wave** treats the light as a classical oscillating field acting on a quantum atom (a *semiclassical* model). The light is a given field, not a set of photons, so the model has no empty light modes into which the atom could emit a new photon on its own. The downward `stim. emit` options model emission stimulated by the incoming light. **Single photon** mode counts decay only in the odds it prints.
     - **Conditioned display:** **Single photon** mode shows only the runs in which the photon is absorbed (the dynamics *conditioned on absorption*). So the animation always ends 100% in the target state. The real odds are printed in the note ([§6.3](tut:06#entanglement)). They are at most the branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> and fall off with detuning along a Lorentzian line shape. The note also covers **Raman scattering**, in which the atom ends in a different lower level.
     - **Branch match:** If the light cannot drive part of your initial superposition or polarization, the app animates only the part it can drive. That part is made of the electron states that the photon can reach within its linewidth and **ε**<sub>int</sub>, the part of the polarization **ε** that interacts. The Branch match readout reports how large it was. A complete description would follow the entangled atom + photon state, or the atom's mixed state once the photon is ignored ([§6.3](tut:06#entanglement)).
     - **Post-pulse projection:** When a pulse finishes, the bound components with amplitude \|*c*\| > 0.14 (about 2% population) form the new superposition. Electron dots that escaped beyond 1.25 *R*<sub>box</sub> (ionized electrons) are redrawn from the remaining bound density. So the next pulse starts from a valid bound state.
  6. **Infinite nuclear mass (clamped nucleus, *m*<sub>p</sub> → ∞):** The app uses the bare electron mass *m*<sub>e</sub> rather than hydrogen's reduced mass μ = *m*<sub>e</sub>*m*<sub>p</sub>/(*m*<sub>e</sub> + *m*<sub>p</sub>), omitting a tiny correction that scales every energy by μ/*m*<sub>e</sub> = 0.99946 (−0.054%). This reduced-mass effect is slightly different for each isotope and is what separates hydrogen and deuterium lines. **Every energy in this tutorial uses the clamped-nucleus convention:** *E*<sub>*n*</sub> = −1/(2*n*²) Ha = −13.6057/*n*² eV. Where a real-atom value is quoted, it is labelled as such: for example Lyman-α is 10.204 eV ↔ 121.50 nm in the clamped model but 121.57 nm for the real atom (vacuum), and H<sub>α</sub> is 656.11 nm clamped vs. 656.47 nm real (vacuum) or 656.28 nm real (in air). The real atom's ionization energy is 13.598 eV rather than 13.6057 eV.
  7. **Only one electron, no molecules:** There is no electron–electron repulsion, so there are no shielding or penetration effects. In hydrogen every *l* of a shell has the same energy (2s = 2p, apart from the tiny splittings of item 1); in many-electron atoms shielding and penetration lift this degeneracy, and the Madelung (*n* + *l*) filling order of general chemistry applies. Neither is modelled here. There are no molecules or bonds. See [§1.6](tut:01#many-electron) for what changes in many-electron atoms.

### Can I compare it with a table of hydrogen data?

| Answer | Which on-screen quantities |
| :--- | :--- |
| **Yes** | Energies *E*<sub>*n*</sub> (in the clamped-nucleus convention, within 0.054% of the real atom), transition dipoles, and lifetimes. |
| **Not table data** | Pulse area Θ and the ionization-loss estimate. They depend on the pulse you set, so no table of hydrogen data lists them. |
| **Qualitative only** | Toy-range demos without the B² term (the quadratic term is missing, item 2), the time-compressed single-photon animation (item 4), and the Bohmian dot paths (they cannot be measured). |
| **Not in the model** | Spin splittings (fine structure, Lamb shift, hyperfine; item 1), many-electron effects and molecules (item 7). |

---

## 7.4 Chapter Roadmap & Study Index

Chapters 1–6 tell the physics story, this chapter is the reference, and [Chapter 9](tut:09) extends Chapter 2 to strong magnetic fields. Throughout the tutorial, the text comes in three levels, each inside the one before. You can stop at whatever depth suits you:

- **Level 1**: the main text, in words and pictures with only simple algebra. Read all of it. **Level 1 · Optional** boxes, closed until you open them, add an extra picture, worked numbers or a caveat. <!-- lint-ignore: level-ref -->
- **Level 2 · Key idea**: a box right after the sentence it explains, giving the physical argument in a few key equations. <!-- lint-ignore: level-ref -->
- **Level 3 · Full derivation**: a box inside a Level 2 box, giving every step. It starts with a **You need:** line and ends with a ✓ check. <!-- lint-ignore: level-ref -->

A short result may stop at a Level 2 box with no Level 3 inside it. [Chapter 8](tut:08), the **Math Toolkit**, is the companion appendix. Each **You need:** line links to the toolkit section (complex numbers, ∇, differential equations, Fourier transforms, …) that the proof relies on. <!-- lint-ignore: level-ref -->

| Chapter | Question it answers | Index terms | Key Demos to Revisit |
| :--- | :--- | :--- | :--- |
| [**1. Bound Electrons, Superposition, Probability Flow & Bohmian Trajectories**](tut:01) | What does the electron in hydrogen look like, how does a superposition move, and where does the probability flow? | Wavefunctions ψ<sub>*nlm*</sub>, radial vs. angular nodes, radial distribution *P*(*r*) vs. \|ψ\|², real *p*/*d* orbitals & sp hybrids, quantization axes (*z*, *x*, *y*) & spherical subshells, quantum beats, probability current **J** and Bohmian velocity **v** = Im(∇ψ/ψ), uncertainty, spin & many-electron atoms | Circulating `2p,+1` / `m_x=+1` / `m_y=+1` vortices vs. static real `2p_x` lobes, `1s + 2p,0` breathing dipole |
| [**2. Magnetic Fields, the Zeeman Effect & Larmor Precession**](tut:02) | What does a magnetic field do to an orbital (Zeeman splitting, Larmor rotation, NMR shielding)? | Minimal coupling **p** − *q***A**, diamagnetic NMR/Lenz shielding, Zeeman shifts *mB*<sub>*z*</sub>/2, Larmor precession | Rotating and reversing `2p_x`, precessing \|2p, *m*<sub>*x*</sub> = +1⟩, competing flows in `2p,−1` |
| [**3. Light, Polarization & Time-Dependent Fields**](tut:03) | What is light as an oscillating field, and what does its polarization mean for the atom? | *c* = λν, dipole limit *ka*₀ ≪ 1, complex **ε**, **x̂** = (σ⁺ + σ⁻)/√2, elliptical helicity, envelopes & bandwidth, intensity *I* ∝ ℰ₀² | Circular `σ⁺`/`σ⁻`, elliptical `1 : 0.4i`, tilted 3D `(−x+z)/√2` polarization |
| [**4. Light–Electron Interactions, Einstein Coefficients & Angular Momentum Conservation**](tut:04) | Which transitions can light drive, how fast do excited atoms decay, and what do the selection rules say? | Transition dipoles ⟨ψ₂\|**r**\|ψ₁⟩, Lyman/Balmer/Paschen series, Einstein *A*<sub>21</sub>/*B*<sub>12</sub>, partial vs. total lifetimes, Laporte rule, Δ*l* = ±1 & Δ*m* = 0, ±1, angular momentum carried by polarized light | Blocked vs. allowed `2p,+1 + σ⁻` (downward vs. `3d,0`), stimulated emission |
| [**5. Coherent EM Pulses: Rabi Oscillations, Detuning, Bright/Dark States & Field Ionization**](tut:05) | How does a resonant light pulse flip the electron between orbitals, what changes off resonance, and when does a strong pulse ionize the atom? | RWA, Bloch sphere, pulse area Θ and how it grows with Power and Duration, Ω<sub>R</sub> ∝ √*I*, pulse shapes and the Detuning control, bright/dark `2p_x`/`2p_y`, red vs. blue detuning, spin-1 SU(2), intra-shell E1 and intra-orbital M1 ladders in *B*<sub>*z*</sub>, ionization-safe Power, over-the-barrier threshold field ℰ<sub>OBI</sub> & REMPI | `π/2`, `π`, `2π` *m*-flip (`~99.8%` at 400 cyc, Power 1), `-1.5 bw` red detuning, `B_z = 0.1` M1 flip and Zeeman E1 ladder, strong-field ionization (`Power = 16`) |
| [**6. Single-Photon Wavepackets, Entanglement & the TDSE Solver**](tut:06) | What does one photon do to the atom, and how does the app solve the equations? | Time-reversed *e*<sup>+Γ*t*/2</sup> absorption, Lorentzian linewidth, **ε → ε**<sub>int</sub> projection, atom–photon entanglement, mixtures vs. \|0⟩±\|1⟩ erasure, why time-compressed photons do not ionize, Numerov/CN/RK4/CAP solver | Time-reversed `1s → 2p,+1`, Zeeman-resolved 50% `x → σ⁻`, weak-*B* 100% `2p_x`, Lorentzian `−1.5 Γ/2`, clean higher-shell `2p,+1 → 3d,+2` |
| [**7. Atomic Units, Visualization Geometry & Model Scope**](tut:07) | How do atomic units convert to laboratory units, how is the 3D atom drawn, and what does the model leave out? | CODATA atomic-unit conversions and where they come from, `Tilt` projection trig, compressed glow opacity (square root in projection, 0.30 power in 2D slice), trails, clamped-nucleus energies, model boundaries, glossary & symbol table | `2s` node in projection vs. slice, `3d,0` nodal slice, top-down `2p_x`, `2p,+1` from above, `1s + 2p,0` from the side, pure trails view |
| [**8. Math Toolkit: Complex Numbers, Vector Calculus, ODEs & Fourier Ideas**](tut:08) | Which mathematical tools do the derivations use, and where can I learn them? | Complex numbers & Euler, ∇ and divergence, ODEs & integrating factor, coupled oscillators, spherical coordinates, radial integrals & parity, operators & Dirac notation, Fourier & Lorentzian, cross product, field-tilted potentials (bonus) | Interactive figures (phasor, flux box, Bloch sphere, …) |
| [**9. Strong Magnetic Fields: The Diamagnetic B² Term**](tut:09) | What changes when the magnetic field is so strong that the quadratic term can no longer be ignored? | Expanding (**p** + **A**)²: the quadratic term *B*²ρ<sub>cyl</sub>²/8, its *B*²*n*⁴ growth, why the slider caps at ±20 T, fine-structure crossover, *s*–*d* mixing, field-dressed states, the Landau regime and magnetic length, blue-shifted lines in magnetic white dwarfs | Linear-only vs. dressed `2s` at 23.5 kT, dressed `3d,0` at 4.7 kT, `3s` cigar, dressed `1s → 2p,+1` π-pulse |

### Suggested Reading Paths {#reading-paths}

Every path starts with [Chapter 1](tut:01): the later chapters use its *m* labels, superpositions and beats. Keep this chapter beside you as a reference, and look things up in [Chapter 8](tut:08) when you want the math.

- **Spectroscopy and selection rules:** [Chapter 1](tut:01) → [Chapter 3](tut:03) → [Chapter 4](tut:04).
- **Light pulses and single photons:** the spectroscopy path, then [Chapter 5](tut:05) → [Chapter 6](tut:06). Read [Chapter 2](tut:02) before §5.4 and before the two demos with a magnetic field in §6.3: they use the Zeeman splitting.
- **Orbitals in a magnetic field:** [Chapter 1](tut:01) → [Chapter 2](tut:02), then [Chapter 9](tut:09) for very strong fields. §9.2 and §9.4 also use the light pulses of Chapters 3–5.

---

## 7.5 Glossary {#glossary}

| Term | Plain-language meaning | Where |
| :--- | :--- | :--- |
| **Atomic units (a.u.)** | Units in which *ħ* = *m*<sub>e</sub> = *e* = 4πε₀ = 1; lengths in Bohr radii (0.529 Å), energies in hartrees (27.2 eV) (§7.1). | all |
| **Bandwidth (spectral)** | The spread of frequencies in a pulse. A pulse lasting *T* has a bandwidth of about 2π/*T* (the **time–bandwidth** relation), so short pulses are spectrally broad. | Ch 3, 5–9 |
| **Bloch sphere** | Picture of any two-level state as an arrow on a sphere; pulses rotate the arrow. | Ch 5, 7, 8 |
| **Bohmian (pilot-wave) mechanics** | An interpretation of quantum mechanics in which the electron also has a definite position at every moment, steered by ψ. It gives the same measurable predictions as standard quantum mechanics; used here only for the moving dots. | Ch 1, 2, 4, 6–8 |
| **Bohr frequency** | ω₀ = (*E*₂ − *E*₁)/*ħ*: the angular frequency of a photon that exactly bridges two levels, and the rate at which a superposition of them beats. | Ch 1, 4, 5, 6 |
| **Bohr magneton μ<sub>B</sub>** | The natural unit of an orbital magnetic moment, *eħ*/(2*m*<sub>e</sub>) (SI) = ½ a.u. = 5.788 × 10⁻⁵ eV/T; the "BM" quoted for transition-metal complexes. | Ch 1, 2, 5, 7, 9 |
| **Bohr model** | The old (1913) picture of the electron on circular orbits. It gets hydrogen's energies right but not the shapes of orbitals; the tutorial uses it only for rough sizes and speeds. | Ch 1, 3, 7, 9 |
| **Born rule** | \|ψ\|² is the probability density for finding the electron at a point ([Born 1926](https://doi.org/10.1007/BF01397477)). | Ch 1 |
| **Branch match** | App readout in Single photon mode: the fraction of the initial state and polarization that can couple to the chosen transition; only that part is animated. | Ch 3, 4, 6, 7 |
| **Branching ratio** | The fraction of an excited level's decays that go to one particular lower level, Γ<sub>*b*</sub>/Γ<sub>tot</sub>. | Ch 4, 6, 7 |
| **Bright / dark state** | Combinations of orbitals that light of a given polarization can / cannot drive (excite or de-excite). | Ch 5, 7 |
| **Canonical vs. kinetic momentum** | The kinetic (mechanical) momentum is mass × velocity, *m*<sub>e</sub>**v**. In a magnetic field the momentum that quantum mechanics writes as −*iħ*∇ is the canonical momentum **p** = *m*<sub>e</sub>**v** + *q***A** (SI), which also counts momentum stored in the field. | Ch 2 |
| **Cascaded (input–output) model** | The quantum-optics model behind Single photon mode: the photon feeds the upper level through one input channel, while that level drains through all of its decay channels. | Ch 6, 8 |
| **Cauchy–Schwarz inequality** | \|∫*f*<sup>∗</sup>*g* *dt*\|² ≤ ∫\|*f*\|² *dt* · ∫\|*g*\|² *dt*: an overlap is never bigger than the two sizes allow (like \|cos θ\| ≤ 1 for the angle between two vectors). | Ch 1, 6–8 |
| **Centrifugal barrier** | The repulsive term *l*(*l* + 1)/(2*r*²) (a.u.) in the effective radial potential; it keeps electrons with *l* ≥ 1 away from the nucleus. | Ch 1, 2, 8 |
| **Clamped nucleus / reduced mass** | Treating the proton as infinitely heavy, as the app does. The real atom's reduced mass μ scales every energy by 0.99946 (§7.3). | Ch 1, 3–7 |
| **Coherent / coherence** | A superposition is coherent when its parts keep a definite relative phase, so they interfere (beats, sloshing); a mixture has no such phase. For light, see **Fock state / coherent state**. | all |
| **Column density** | How likely the electron is to be found somewhere along a line of sight, per unit of screen area: \|ψ\|² added up along the line, ∫\|ψ\|² *dz*<sub>cam</sub>. The Column projection overlay shades each pixel by it (§7.2). | Ch 1, 7, 8 |
| **Commutator** | [*Â*, *B̂*] = *ÂB̂* − *B̂Â*; zero when the order of two operations does not matter. *L*<sub>*x*</sub>, *L*<sub>*y*</sub>, *L*<sub>*z*</sub> do not commute, so (for *l* ≥ 1) only one of them can have a definite value at a time. | Ch 1, 8 |
| **Complex absorbing potential (CAP)** | A damping zone at the edge of the solver's grid that soaks up ionized probability instead of letting it bounce back. | Ch 6, 7 |
| **Condon–Shortley convention** | A standard sign choice for the complex orbitals *Y*<sub>*l*</sub><sup>*m*</sup>; it decides whether 2p<sub>*x*</sub> is a sum or a difference of *m* = ±1. | Ch 1–3, 5, 6, 8 |
| **Contextual (result)** | A measured value that the measurement itself produces rather than reveals. In Bohmian mechanics, momentum, angular momentum and spin results are contextual: they depend on the measuring setup and on where the particle started. | Ch 1 |
| **Continuity equation** | "Probability is neither created nor destroyed, only moved": ∂ρ<sub>prob</sub>/∂*t* + ∇·**J** = 0. | Ch 1, 2, 6, 8 |
| **Continuum** | The unbound (positive-energy) states above the ionization limit; probability that moves there means ionization. | Ch 3–6, 8, 9 |
| **Coupling** | A term in the energy that links two states (or the atom and the light), so that one can turn into the other; "light couples 1s to 2p" means it can drive that transition. | all |
| **Cyclotron frequency ω<sub>c</sub>** | The rate *eB*/*m*<sub>e</sub> (SI; simply *B* in a.u.) at which a free electron circles in a magnetic field: twice the Larmor frequency. | Ch 2, 9 |
| **Degenerate** | Describes different states that have the same energy (in hydrogen, for example, 2s and 2p). | Ch 1, 4–9 |
| **Detuning** | How far the light's frequency is from the atom's resonance frequency. The app's `Detuning` slider (`det` on demo badges) counts it in units of `bw`, the pulse bandwidth: Γ<sub>tot</sub>/2 (Γ<sub>sim</sub>/2 in the compressed animation) in Single photon mode and 2π/*T* in Coherent EM wave mode. The readout beside the slider shows it in eV or meV. | Ch 4–9 |
| **Diamagnetic (B²) term** | The energy *B*²ρ<sub>cyl</sub>²/8 (a.u.) that a magnetic field adds on top of the linear Zeeman shift; it raises every level and squeezes orbitals toward the field axis. Off by default, added by the **B² term** checkbox. | Ch 2, 4, 7–9 |
| **Diamagnetism** | A circulating current that a magnetic field induces in the electron cloud and that opposes the field; the source of the diamagnetic part of NMR shielding. | Ch 2, 9 |
| **Dipole approximation** | Treating the light's electric field as uniform across the atom; valid because the wavelength is thousands of times the atom's size. | Ch 3–5, 7 |
| **Dressed state** | An energy eigenstate *in* the field, labelled by the field-free orbital it overlaps most (\|2s, 0⟩ becomes \|2s, 0⟩<sub>*B*</sub>); at weak fields it is the state that grows smoothly out of that orbital. | Ch 7–9 |
| **E1 / M1** | Electric-dipole / magnetic-dipole transitions, driven by an oscillating electric field **ℰ** / magnetic field **B**₁. | Ch 3–5, 7–9 |
| **Eigenstate / eigenvalue** | A state that an operator only rescales; the scale factor is the eigenvalue (for *Ĥ*, the energy). For a matrix, the same idea gives eigenvectors. | all |
| **Einstein *A*<sub>21</sub>, *B*<sub>12</sub>, *B*<sub>21</sub> coefficients** | *A*<sub>21</sub> is the rate of spontaneous emission; *B*<sub>12</sub> and *B*<sub>21</sub> turn the light's energy per unit frequency (its spectral energy density) into rates of absorption and stimulated emission. | Ch 4–8 |
| **Elliptical polarization / helicity** | Light whose field tip traces an ellipse; it is a mix of σ⁺ and σ⁻, and its helicity tells which circular part dominates. | Ch 3, 4, 7, 8 |
| **Entanglement** | A joint state of two systems (here atom + photon) that cannot be written as "atom state × photon state". | Ch 6, 7 |
| **Envelope / carrier** | The carrier is the fast oscillation at the light frequency; the envelope is the slow rise and fall of its amplitude. | Ch 3, 5–8 |
| **Equivariance** | The property of the Bohmian guidance equation that dots which start distributed like \|Ψ\|² stay distributed like \|Ψ\|² at all later times. | Ch 1 |
| **Fine structure, Lamb shift, hyperfine structure** | Small splittings left out of this spinless model: spin–orbit coupling (2p: 4.5 × 10⁻⁵ eV), a quantum-electrodynamics shift (2s–2p: 4.4 × 10⁻⁶ eV), and coupling of the electron and proton spins (the 21 cm line). | Ch 1, 2, 4, 5, 7, 9 |
| **Fock state / coherent state** | A Fock state has an exact number of photons (\|0⟩, \|1⟩, …) and no definite wave phase; a single photon is one. A coherent state, what a laser makes, is a superposition of many photon numbers with a well-defined phase and behaves like a classical wave. | Ch 6 |
| **Fourier transform** | Rewriting a signal in time as a sum of pure frequencies; it gives a pulse's spectrum. | Ch 3, 6–8 |
| **FWHM** | Full width at half maximum: the width of a peak measured where it has fallen to half its height. | Ch 3, 4, 6, 8 |
| **Gauge / symmetric gauge** | Many vector potentials **A** describe the same magnetic field; picking one is choosing a gauge, and nothing measurable depends on the choice. The app uses the symmetric gauge **A** = ½ **B** × **r**, a whirlpool centred on the nucleus. | Ch 2, 8 |
| **Generalized Rabi frequency Ω̃** | Ω̃ = √(Ω<sub>R</sub>² + Δω²): Off resonance, the population cycles faster than at resonance but never fully: the largest excited population is Ω<sub>R</sub>²/Ω̃². | Ch 5, 8 |
| **Guidance equation** | The Bohmian rule *d***X**/*dt* = **J**/\|Ψ\|²: each dot moves with the local flow velocity of probability. | Ch 1 |
| **Hamilton–Jacobi equation** | The classical-mechanics equation for the "action" *S*; Bohmian mechanics rewrites the Schrödinger equation as this equation plus one extra term, Bohm's quantum potential. | Ch 1 |
| **Hamiltonian *Ĥ*** | The total-energy operator. | Ch 1, 2, 4–6, 8, 9 |
| **Hermitian** | The kind of operator that represents a measurable quantity (energy, *L*<sub>*z*</sub>, …): its eigenvalues are real numbers. Technically, it can be moved from one side of an overlap to the other, ⟨φ\|*Â*ψ⟩ = ⟨*Â*φ\|ψ⟩, and its eigenstates can be chosen orthogonal. | Ch 8 |
| **Homodyne detection** | Measuring a light field by interfering it with a reference laser. | Ch 6 |
| **Hybrid orbital** | A same-shell combination such as 2s ± 2p<sub>*z*</sub> (sp) whose cloud points to one side; used to describe bonding in molecules. | Ch 1, 7–9 |
| **Integrating factor** | The trick for *dy*/*dt* + *ky* = *g*(*t*): multiply by *e*<sup>*kt*</sup> so the left side becomes one derivative, *d*(*y e*<sup>*kt*</sup>)/*dt*. | Ch 6–8 |
| **Ionization** | The electron leaves the atom for the continuum; in the app the probability that moves onto the solver's absorbing edge counts as ionization ([§5.5](tut:05#obi)). | all |
| **Landau regime** | Fields so strong that the electron is held sideways mainly by the field, within about one magnetic length ℓ<sub>*B*</sub> = 1/√*B* a.u. of the axis, and the atom becomes a cigar along **B**. | Ch 7, 9 |
| **Laporte rule** | Parity selection rule: E1 transitions must change parity (for one electron Δ*l* must be odd, which together with angular-momentum conservation leaves Δ*l* = ±1; g ↔ u in molecules with a centre of symmetry; [Laporte 1924](https://doi.org/10.1007/BF01327582)). | Ch 4, 7, 8 |
| **Larmor frequency / precession** | Rate at which a magnetic field makes orbital motion precess (turn steadily about **B**): ω<sub>Larmor</sub> = *eB*/(2*m*<sub>e</sub>) in SI, = *B*<sub>*z*</sub>/2 in atomic units. | Ch 2, 3, 5–9 |
| **Lorentzian** | The line shape 1/[1 + (Δω/half-width)²] produced by exponential decay. | Ch 3, 5–8 |
| **Lyman / Balmer / Paschen series** | Hydrogen lines that end on (or, in absorption, start from) *n* = 1 (ultraviolet) / *n* = 2 (visible) / *n* = 3 (infrared). | Ch 1–4, 6–8 |
| **Madelung (*n* + *l*) rule** | General chemistry's filling order: subshells fill in order of increasing *n* + *l*, lower *n* first on ties. A rule of thumb for many-electron atoms; in hydrogen every *l* of a shell has the same energy. | Ch 1, 7 |
| **Magnetic moment μ** | The strength and direction of a tiny magnet. For a current loop it is current × area; for the electron's orbital flow it is −*e*/(2*m*<sub>e</sub>) times the average angular momentum, so −*m* μ<sub>B</sub> along *z* for an orbital with quantum number *m*. | Ch 1, 2, 7–9 |
| **Matrix element** | An integral such as ⟨ψ₂\|**r**\|ψ₁⟩ that measures how strongly an interaction links two states; zero means the transition is forbidden. | Ch 4, 5, 7–9 |
| **Minimal coupling** | The rule that a magnetic field enters through the momentum, **p** → **p** − *q***A** (**p** + **A** for the electron in a.u.); it produces both the Zeeman and the diamagnetic terms. | Ch 2, 7–9 |
| **Mixed state / density matrix** | A statistical mixture ("this state OR that one") as opposed to a coherent superposition; written as a matrix ρ̂. | Ch 1, 6, 7 |
| **Mode matching** | Shaping the incoming photon to exactly the pattern, in space and time, that the atom would emit; the app assumes it is perfect. | Ch 6 |
| **Natural linewidth (lifetime broadening)** | The intrinsic width of a spectral line, set by the upper level's lifetime: a Lorentzian whose FWHM is Γ in angular frequency, i.e. Γ/2π in Hz (Lyman-α: 99.8 MHz). Gas-phase lines are broadened further, e.g. by the Doppler effect. | Ch 3, 4, 6–8 |
| **Node (radial / angular)** | A surface where ψ = 0: a sphere (radial node) or a plane or cone (angular node). An *nl* orbital has *n* − *l* − 1 radial and *l* angular nodes. | Ch 1, 7, 8 |
| **Nonlocality (Bohmian)** | In Bohmian mechanics, each particle's velocity depends on where all the others are at the same instant, however far away. It never shows up as a usable signal, so the predictions still agree with relativity. | Ch 1 |
| **Normal vs. anomalous Zeeman effect** | Normal: each line splits into an evenly spaced triplet (Δ*m* = 0, ±1), as in this spinless model and in real hydrogen well above 1 T. Anomalous: in weaker fields the electron's spin, coupled to its orbit, splits lines into more components. | Ch 2 |
| **Normalized / orthogonal / orthonormal** | Total probability 1 / zero overlap between two states / both together. | all |
| **Numerov, Crank–Nicolson, Runge–Kutta (RK4)** | Standard step-by-step numerical methods used by the app's solvers (for the radial equation, the time steps, and the moving dots); the Crank–Nicolson time step is from [Crank & Nicolson 1947](https://doi.org/10.1017/S0305004100023197). | Ch 6–8 |
| **Operator** | A rule that turns one function into another (e.g. "differentiate"); every measurable quantity has one. | all |
| **Optical cycle** | One oscillation of the light wave: 0.41 fs for Lyman-α. A photon or pulse is described by its length *N* in optical cycles (§7.3). | Ch 3–8 |
| **Oscillator strength *f*** | Dimensionless strength of an absorption line, proportional to the area under the band. | Ch 4 |
| **Over-the-barrier ionization (OBI)** | Ionization when a strong field lowers the Coulomb barrier below the electron's level; estimated threshold ℰ<sub>OBI</sub> = 1/(16*n*⁴) in a.u. | Ch 5–8 |
| **Paramagnetism** | Lowering of the energy by turning a magnetic moment along the field (the linear Zeeman term −**μ** · **B**), so the sample is pulled into the field; the opposite of diamagnetism. In NMR, the orbital-mixing (Ramsey) part of shielding is also called paramagnetic. | Ch 2, 9 |
| **Parity** | Whether a wavefunction keeps (even, g) or flips (odd, u) its sign when **r** → −**r**; an orbital with angular momentum *l* has parity (−1)<sup>*l*</sup>. | Ch 2–5, 7–9 |
| **Partial trace** | Averaging over (ignoring) one part of a joint system. | Ch 6 |
| **Penetration and shielding** | In many-electron atoms, inner electrons screen (shield) part of the nuclear charge. An *s* electron penetrates closer to the nucleus than a *p* or *d* electron of the same shell, feels more of the charge, and lies lower in energy. | Ch 1, 7 |
| **Perturbation theory (first order)** | Estimating the effect of a small extra energy *V* by averaging it over the unchanged state: Δ*E* ≈ ⟨ψ\|*V*\|ψ⟩. For transitions, the same idea keeps the starting amplitude ≈ 1. It works while the shift is small compared with the energy gap to the states that *V* mixes in. For states with equal energy (zero gap) one must first pick the right combinations, as for 3s–3d mixing in Ch 9. | Ch 2, 4, 8, 9 |
| **Phase clock** | The tutorial's picture of the factor *e*<sup>−*iEt*/*ħ*</sup>: each energy state carries a clock hand that turns at a rate set by its energy. | Ch 1, 2, 5–8 |
| **Polarization** | The direction in which the light's electric field oscillates: along a line (linear) or around a circle (circular, σ⁺/σ⁻). | Ch 1, 3–8 |
| **Population inversion** | More population in the upper level than in the lower one; a π pulse inverts a two-level atom completely. Lasers need it. | Ch 4, 5 |
| **Post-selection** | Keeping only the runs in which a chosen outcome happened; Single photon mode animates the post-selected branch in which the photon was absorbed. | Ch 3, 6, 7 |
| **Power broadening** | A strong drive excites the atom over a wider range of detunings (roughly ±Ω<sub>R</sub>), so the line looks broader. | Ch 5 |
| **Power, 1π (app controls)** | `Power` sets the strength of the light field in Coherent EM wave mode. `Power = 1` keeps the field ionization-safe and gives a π pulse (Θ = π) at the reference duration *T*<sub>ref</sub>; longer pulses at `Power = 1` give a larger Θ. The `1π` button sets the pulse area to π, choosing `Power ≤ 1` and lengthening the Duration if needed ([How the App Sets Θ](tut:05#ch5-app-theta)). | Ch 3–7, 9 |
| **Probability current (J)** | Where and how fast probability flows: probability per unit area per unit time, like a river's flow through a window. Multiplied by the electron's charge −*e* it is a real electric current, **J**<sub>elec</sub>, which makes the orbital magnetic moment. | Ch 1, 2, 6–8 |
| **Pulse area Θ** | Field strength × duration, scaled by the transition dipole; Θ = π fully inverts a two-level atom. | Ch 5–9 |
| **Quantization axis** | The chosen reference axis (conventionally *z*) whose angular-momentum component (*L*<sub>*z*</sub> = *mħ*) labels the basis states; arbitrary at *B* = 0, fixed by **B** when a magnetic field is on. | Ch 1–3, 5, 7 |
| **Quantum beats** | Time oscillation of \|ψ\|² in a superposition of different energies, at frequency Δ*E*/*h*. | Ch 1–3, 5–8 |
| **Quantum potential** | In Bohmian mechanics, the extra energy term *Q*<sub>quant</sub> set by how sharply the wave's amplitude bends. It holds the 1s dots still and stores the kinetic energy that a momentum measurement later turns into motion. | Ch 1, 7, 8 |
| **Rabi frequency / oscillation** | Rate at which resonant light cycles population between two levels; off resonance see **generalized Rabi frequency**. | Ch 3–5, 7, 8 |
| **Raman scattering** | The atom absorbs a photon and emits a different one, ending in a different lower level. | Ch 6, 7 |
| **Red / blue (shift, detuning)** | Toward lower / higher frequency (longer / shorter wavelength). Light is *red-detuned* when its frequency is below the atom's line and *blue-detuned* when above; a line that moves to higher energy is *blue-shifted*. | Ch 5–9 |
| **REMPI** | Resonance-enhanced multiphoton ionization: absorb one photon into a real level, then another to ionize. | Ch 5, 7 |
| **Resonance** | The light's photon energy matches an energy gap, *ħ*ω = Δ*E*; absorption is strongest there. | Ch 2–9 |
| **Ring current** | A circulation of π electrons around an aromatic ring driven by an applied magnetic field. Its magnet shields the inside of the ring and deshields the outside, which is why benzene's protons appear near 7.3 ppm in ¹H NMR. | Ch 1, 2 |
| **Rotating frame** | A viewpoint that turns along with the drive (or the precession). In it a resonant oscillating field looks steady, which makes resonance and the RWA easy to see. | Ch 5, 6, 8 |
| **Rotating-wave approximation (RWA)** | A shortcut used near resonance: keep the part of the light's field that turns along with the electron's phase, and drop the "counter-rotating" part, whose effect averages out quickly. | Ch 4–8 |
| **Rydberg constant (*R*<sub>∞</sub> vs. *R*<sub>H</sub>)** | *R*<sub>∞</sub> = 109 737 cm⁻¹ is the value for an infinitely heavy nucleus (what the app uses); real hydrogen has *R*<sub>H</sub> = *R*<sub>∞</sub> μ/*m*<sub>e</sub> = 109 678 cm⁻¹. Both round to 1.097 × 10⁷ m⁻¹. | Ch 1, 4 |
| **Rydberg series** | All lines that share the same lower shell (Lyman, Balmer, …); they crowd together toward the series limit, the energy that ionizes the atom from that shell. | Ch 1 |
| **Selection rules** | Conditions for a nonzero transition dipole (Δ*l* = ±1, Δ*m* = 0, ±1, Δ*S* = 0). | all |
| **σ⁺ / σ⁻ / π light** | Circular counterclockwise / clockwise (about +*z*), and linear along *z*; they change *m* by +1 / −1 / 0 on absorption. | Ch 3–7, 9 |
| **Singlet / triplet** | Two-electron spin states with total spin 0 (one state) or 1 (three states). Light cannot change the spin in an E1 transition, so singlet ↔ triplet lines are "spin-forbidden". (The Zeeman *triplet* of Ch 2 is a different thing: three spectral lines.) | Ch 4, 5 |
| **Slater determinant** | The antisymmetric way of writing a state of two or more electrons, which builds in the Pauli principle. | Ch 1 |
| **Spherical harmonic *Y*<sub>*l*</sub><sup>*m*</sup>** | The angular part of an orbital. | Ch 1, 2, 4, 6, 8, 9 |
| **Spin magnetization M** | Spin per unit volume times −*e*/*m*<sub>e</sub>. Its curl is the spin part of the electric current, and its total is the spin's magnetic moment, one Bohr magneton for an electron (*g* = 2). | Ch 1 |
| **Spin-orbital** | A spatial orbital times a spin state (up or down): the one-electron building block of many-electron wavefunctions. | Ch 1 |
| **Spontaneous / stimulated emission** | Emission by an excited atom on its own / triggered by incoming light of the same frequency (the new photon copies the incoming one, the principle of the laser). | Ch 4–8 |
| **Stark effect / AC Stark shift** | Shift and mixing of energy levels by an electric field; with the oscillating field of light it is called the AC Stark shift. | Ch 1, 5–8 |
| **Stationary state** | An energy eigenstate: its \|ψ\|² does not change in time. | Ch 1, 5, 6, 8, 9 |
| **Stern–Gerlach magnet** | A magnet with a strongly non-uniform field that pushes atoms up or down according to their magnetic moment, sorting a beam by *L*<sub>*z*</sub> (or spin). | Ch 1 |
| **Strang splitting** | Advancing one time step in a symmetric half–full–half order of the Hamiltonian's parts, which keeps the error small; used by the Coherent EM wave solver ([Strang 1968](https://doi.org/10.1137/0705041)). | Ch 6 |
| **SU(2)** | The mathematical group of quantum rotations; "spin-1 SU(2)" = three levels that rotate like *l* = 1. | Ch 5, 7 |
| **Superposition** | A sum of states with complex weights *c*<sub>*k*</sub>; \|*c*<sub>*k*</sub>\|² is the probability of finding state *k*. | all |
| **Surreal trajectories** | Bohmian paths in a double slit with a which-slit detector that pass through one slit while the detector at the other slit fires; the detector records the branch of the wave, not the particle's path. | Ch 1 |
| **TDSE / TISE** | Time-dependent / time-independent Schrödinger equation. | Ch 1, 4–9 |
| **Thomas–Reiche–Kuhn sum rule** | The oscillator strengths of all transitions out of the ground state (including into the continuum) add up to the number of electrons, 1 for hydrogen; Lyman-α alone carries about 42%. | Ch 4 |
| **Toy range (app control)** | An optional magnetic-field range in atomic units (±0.10 a.u. by default) for visualization only, beyond the 20 T laboratory range of the slider ([Chapter 9](tut:09)). | Ch 2, 5–7, 9 |
| **Transform-limited pulse** | A pulse with no phase drift (chirp), so its spectrum is as narrow as its duration allows; for a Gaussian pulse Δν · Δ*t* = 2 ln 2/π ≈ 0.441 (both widths FWHM). | Ch 8 |
| **Transition dipole** | The matrix element ⟨ψ₂\|**r**\|ψ₁⟩ (times the charge); its size sets how strongly light drives a transition, and its direction which polarization works. | Ch 3–5, 7–9 |
| **Tunnelling** | Quantum leakage through an energy barrier the particle cannot classically climb; in a strong field it lets the electron escape even below the over-the-barrier threshold. | Ch 5, 8 |
| **Uncertainty principle** | Δ*x* Δ*p*<sub>*x*</sub> ≥ *ħ*/2: confining the electron raises its kinetic energy, which is why atoms have a finite size. | Ch 1, 3, 7–9 |
| **Unitary** | A change (time evolution, change of basis) that preserves total probability and all overlaps. | Ch 1, 6, 8 |
| **Unsöld's theorem** | Summing \|ψ\|² over all 2*l* + 1 orthogonal orbitals of any subshell (*p*, *d*, *f*, …) cancels all angles and yields a spherical cloud ([Unsöld 1927](https://doi.org/10.1002/andp.19273870304)). | Ch 1 |
| **Vector potential A** | A helper field with **B** = ∇ × **A**; the app uses **A** = ½ **B** × **r**, which adds the Larmor swirl to the Bohmian velocity. | Ch 2, 3, 6–9 |
| **View box (*R*<sub>box</sub>)** | The region around the nucleus shown on the canvas, with radius *R*<sub>box</sub> chosen so that a little more than 99.5% of the electron cloud lies inside it (§7.2). | Ch 6, 7 |
| **Virial theorem** | For a stationary state bound by the Coulomb force, the average kinetic energy equals minus the total energy (½ Ha for 1s). | Ch 1, 3, 8 |
| **Wavepacket** | A pulse of finite length built from a spread of frequencies (or a localized lump built from a spread of wavelengths). | Ch 4–7 |
| **Weak measurement** | A measurement coupled so gently that each system is barely disturbed; averaged over many identically prepared systems, a weak velocity reading followed by a sharp position reading maps the average flow velocity at each point. | Ch 1 |
| **Weisskopf–Wigner theory** | The quantum-electrodynamics calculation of the spontaneous emission rate Γ = *A*<sub>21</sub> ([Weisskopf & Wigner 1930](https://doi.org/10.1007/BF01336768)). | Ch 4–7 |
| **Zeeman effect** | Splitting of energy levels by a magnetic field, by *m* μ<sub>B</sub> *B*. | Ch 2–9 |

### Symbol table {#symbols}

Physics has more quantities than alphabets have letters, so some letters do double duty. This table lists every symbol that means different things in different places, plus the most common single-meaning ones. **Bold** letters are 3D vectors; atomic units throughout unless SI is stated.

**Latin letters**

| Symbol | Meaning(s) | Where |
| :--- | :--- | :--- |
| *a*₀ | Bohr radius, 0.5292 Å = 1 a.u. of length. | Ch 1–4, 6–9 |
| **A** | Vector potential (a helper field with **B** = ∇ × **A**). Always bold (in the product rules of Ch 1 and Ch 8, **A** is any vector field). | Ch 1–3, 6–9 |
| *A*<sub>21</sub> | Einstein coefficient for spontaneous emission from level 2 to level 1 (a rate; equals Γ when 2 has only one decay channel). Always subscripted. | Ch 4–8 | <!-- lint-ignore: level-ref -->
| Abs | Absorbance in the Beer–Lambert law, Abs = ε *c* ℓ. | Ch 4 |
| 𝒜 | Area (of a current loop or a surface). | Ch 1, 2, 8 |
| **B**, *B*<sub>*z*</sub> | Static magnetic field; *B*<sub>*z*</sub> is its *z* component (the **Field B<sub>z</sub>** slider; Ch 9 writes it simply as *B*). | Ch 2–9 |
| **B**₁(*t*) | Oscillating magnetic field: the RF field that drives M1 transitions, or the magnetic part of a light wave (Ch 3). | Ch 3–7 |
| *B*<sub>12</sub>, *B*<sub>21</sub> | Einstein coefficients for absorption (1 → 2) and stimulated emission (2 → 1). Always subscripted. | Ch 4, 5, 7 |
| *c* | Speed of light (= 1/α ≈ 137 a.u.). In Beer–Lambert (Ch 4), *c* is the concentration; written plainly it can also be an amplitude (\|*c*\| in Ch 6, the amplitude column *c* in Ch 5) or a generic number (Ch 8). | Ch 3–8 |
| *c*<sub>*k*</sub>, *c*<sub>*e*</sub> | Complex amplitude of state *k* in a superposition; *c*<sub>*e*</sub> is the excited level's amplitude. | Ch 1, 2, 4–8 |
| **d**<sub>21</sub>, *d* | Transition dipole ⟨ψ₂\|**r**\|ψ₁⟩ (a vector, in units of *a*₀) and its size along the polarization; **d** = −*e***r** is the electron's dipole moment. | Ch 3–5, 7, 8 |
| *E*<sub>*n*</sub>, *E*₁, *E* | **Energies only.** *E*<sub>*n*</sub> = −1/(2*n*²) Ha = −13.6057/*n*² eV (clamped nucleus, §7.3); *E*₁ is the ground state. Never a field. | all |
| *E*<sub>h</sub> | The hartree (Ha), the atomic unit of energy (27.2114 eV). | Ch 3, 7 |
| E1, M1 | (Upright letters.) Electric-dipole and magnetic-dipole transitions. | Ch 3–5, 7–9 |
| ℰ₀, ℰ(*t*), **ℰ**(*t*) | **Electric fields only.** Peak field amplitude, its slowly varying envelope, and the field vector. The app's readouts print the peak field as "E0". Where no energy is nearby, the field vector is also written **E**(*t*). | Ch 1–8 |
| ℰ<sub>OBI</sub>, ℰ<sub>safe</sub>, ℰ<sub>unit</sub>, ℰ<sub>π,ref</sub> | Over-the-barrier threshold field 1/(16*n*⁴); the ionization-safe field; the peak field at Power = 1 (ℰ₀ = √Power × ℰ<sub>unit</sub>), which equals ℰ<sub>π,ref</sub>, the field of a resonant π-pulse lasting *T*<sub>ref</sub>, up to *T*<sub>ref</sub> and ℰ<sub>safe</sub> beyond. | Ch 5–8 |
| *e* | Elementary charge (= 1 a.u.); also Euler's number in *e*<sup>*x*</sup>. As a subscript: "electron" (*m*<sub>e</sub>) or "excited" (*c*<sub>*e*</sub>, \|*e*⟩). | all |
| **F** | Force on a charge (*q***ℰ** or *q***v** × **B**). | Ch 2, 3, 8 |
| *f* | Oscillator strength of a line (Ch 4); otherwise a generic function *f*(*t*) in a derivation. | Ch 1–4, 6, 8 |
| *g* | A generic function in derivations; in Ch 5, the coupling on one rung of the spin-1 ladder (Θ = ∫ 2*g* *dt*). | Ch 1, 4–6, 8 |
| *g*₁, *g*₂ | Degeneracies (number of states) of levels 1 and 2. | Ch 4 |
| *g*<sub>s</sub> | Electron spin *g*-factor ≈ 2.0023 (spin is left out of the model); Ch 1's spin-current derivation gives its leading value *g* = 2. | Ch 1, 2, 7 |
| \|*g*⟩, \|*e*⟩ | Ground and excited state of a two-level system (Ch 5 calls them \|1⟩ and \|2⟩). | Ch 6 |
| \|bright⟩, \|dark⟩ | The combination of orbitals that the light couples to, and the one it cannot couple to. | Ch 5 |
| *Ĥ*, *Ĥ*₀, *H* | Hamiltonian (total-energy operator); *Ĥ*₀ is the atom without light (or without the magnetic field, Ch 2). Without the hat, *H* is the same operator written as a small matrix (Ch 8, T4). | Ch 1, 2, 4–6, 8, 9 |
| *h*, *ħ* | Planck's constant and *ħ* = *h*/2π (= 1 a.u.). | all |
| *I* | Light intensity (W/cm²). In the current-loop pictures of Ch 1 and 2, the electric current. *I*<sub>*n*</sub> is a radial integral in Ch 4; in det(*M* − λ*I*) (Ch 5, 8) *I* is the identity matrix. | Ch 1–8 |
| **J**, δ**J**, **J**<sub>elec</sub>, **J**<sub>spin</sub> | Probability current density (where probability flows); δ**J** is the single-photon solver's correction current; **J**<sub>elec</sub> = −*e***J** is the electric current density; **J**<sub>spin</sub> is the spin part of the current (Ch 1). | Ch 1, 2, 6–8 |
| *K*, ⟨*K*⟩ | Kinetic energy and its average. (Not *T*.) | Ch 1, 3, 8 |
| *k*, **k** | Wavenumber 2π/λ and wavevector of light (in Ch 1, of a matter plane wave); *k*<sub>B</sub> is Boltzmann's constant; *k* is also a counting index (*c*<sub>*k*</sub>). | Ch 1, 3, 4 |
| **L**, *L*<sub>*z*</sub> | Orbital angular momentum vector and its *z* component. | all |
| *L*, *L*<sub>max</sub> | Multipole order in the solver; largest *l* kept on the TDSE grid. | Ch 6, 7 |
| *l*, *m* | Orbital and magnetic quantum numbers. Not to be confused with masses *m*<sub>e</sub>, *m*<sub>p</sub> or the spin projection *m*<sub>*s*</sub>. | all |
| ℓ, ℓ<sub>*B*</sub> | Beer–Lambert path length (Ch 4); the electron's sideways width in a strong field, and the magnetic length ℓ<sub>*B*</sub> = 1/√*B* a.u. (Ch 9). | Ch 4, 9 |
| *M*, **M** | The coupling matrix of the three-level (spin-1) ladder (Ch 5, 8); in bold, the spin magnetization (Ch 1). | Ch 1, 5, 8 |
| *m*<sub>γ</sub> | The light's own angular-momentum number (0 for π, ±1 for σ<sup>±</sup>). | Ch 4 |
| *N* | Number of optical cycles in a photon (*N*<sub>sim</sub> = 24 shown on screen) or laser pulse. In Ch 4, *N*₁, *N*₂ are level populations; in the bucket picture (Ch 6, 8), the water level or population; in Ch 1, a normalization constant or electron count. | Ch 1, 3–9 |
| *n* | Principal quantum number (shell). | all |
| *P* | *P*(*r*) radial distribution *r*²*R*²; *P*₂ population of level 2 (*P*<sub>+1</sub>, *P*<sub>0</sub>, *P*<sub>−1</sub> for the three sublevels of a ladder); *P*<sub>abs</sub> absorption probability; *P*<sub>*l*</sub> Legendre polynomial. | Ch 1, 2, 4–9 | <!-- lint-ignore: level-ref -->
| **p**, *p* | **p** is momentum. In Ch 7, *p* is the `Tilt` angle. | Ch 1, 2, 4, 7–9 |
| *Q*<sub>quant</sub> | Bohm's quantum potential. | Ch 1 |
| *q* | Electric charge (*q* = −*e* for the electron). For light, the polarization component that changes *m* by Δ*m* = *q* = 0, ±1. In Ch 8 (T3), *q*(*t*) is also a generic source term. | Ch 2–4, 6, 8 |
| *R*<sub>*nl*</sub>(*r*), *R*<sub>H</sub>, *R*<sub>∞</sub>, *R*<sub>box</sub>, *R* | Radial wavefunction; Rydberg constant of real hydrogen and of an infinitely heavy nucleus; view-box radius; fill rate in the bucket picture (Ch 6, 8); the amplitude \|Ψ\| in Ch 1's Bohmian derivations. | Ch 1, 2, 4, 6–9 |
| **r**, *r* | Position vector of the electron and its distance from the nucleus. | all |
| *S* | Phase (action) of the wavefunction, Ψ = \|Ψ\| *e*<sup>*iS*/*ħ*</sup> (in Ch 8, any field inside a chain rule). Δ*S* = 0 in Ch 4 is the total-spin selection rule for molecules. | Ch 1, 4, 8 |
| *s*, *m*<sub>*s*</sub>, **s**, **S** | Electron spin ½, its projection, and the spin vector (all left out of the model). In Ch 1's spin-current derivation, **s**(**r**) is the spin density (spin per unit volume) and **S** the spin vector. | Ch 1, 2, 7 |
| *s*(**r**, *t*) | Source term in the single-photon solver's continuity equation, ∇·δ**J** = −*s*. | Ch 6 |
| *T*, *T*<sub>ref</sub> | Pulse or photon duration; *T*<sub>ref</sub> is the duration of the shortest ionization-safe π-pulse (54 cycles for `1s → 2p`). | Ch 3, 5–8 |
| *T*<sub>th</sub> | Temperature (Planck's law, thermal equilibrium). | Ch 4 |
| *U* | Potential energy (of a charge or dipole in a field). | Ch 2–4, 6, 8 |
| *u*(*r*), *u*<sub>*lm*</sub> | Reduced radial wave *u* = *r R*<sub>*nl*</sub>; *u*<sub>*lm*</sub>(*r*, *t*) is its time-dependent version on the solver's grid. | Ch 1, 6, 8 |
| *V*, *V*<sub>eff</sub> | Coulomb potential energy −1/*r* and the effective radial potential. *V*<sub>*jk*</sub> in Ch 4 and *V* in Ch 9 (see ϑ) are matrix elements of an interaction that couples two states; in Ch 3, *V* is a voltage. | Ch 1, 3, 4, 8, 9 |
| **v** | Bohmian velocity Im(∇ψ/ψ) + **A**. In Ch 8 (Lorentz force), the velocity of a moving charge; in Ch 5, **v**<sub>±</sub>, **v**<sub>0</sub> are eigenvectors of the spin-1 ladder. | Ch 1–3, 5–9 |
| *W*, *W*<sub>12</sub> | Generalized Rabi frequency √(Ω² + Δ²) (Ch 8; Ch 5 writes it Ω̃). *W*<sub>12</sub> is an absorption probability per second (Ch 4). | Ch 4, 8 |
| **W** | Any smooth vector field whose curl is added to the probability current; it changes Bohmian paths but no prediction (Ch 1). | Ch 1 |
| *w* | Relative density that sets the overlay glow's opacity. | Ch 7 |
| **X**(*t*) | Position of a Bohmian electron dot. | Ch 1, 2, 6 |
| *Y*<sub>*l*</sub><sup>*m*</sup> | Spherical harmonic (angular part of an orbital). | Ch 1, 4, 6, 8, 9 |
| *Z*, *Z*<sub>eff</sub> | Nuclear charge and effective nuclear charge. | Ch 1 |

**Greek letters and other signs**

| Symbol | Meaning(s) | Where |
| :--- | :--- | :--- |
| α | Fine-structure constant ≈ 1/137. Apart from angle formulas (Ch 1, and Ch 8 T1), where α and β are just two angles, it is the only α used as a symbol. In line names (Lyman-α, H<sub>α</sub>, H<sub>β</sub>) Greek letters are just labels. | Ch 1, 3–9 |
| β | Rotation angle of the spin-1 ladder for Zeeman M1 flips (β = Θ/√2). In Ch 1, β(*t*) is a global phase; in Ch 8 (T1), an angle. | Ch 1, 5, 8 |
| γ<sub>p</sub> | Proton gyromagnetic ratio (NMR). | Ch 2 |
| Γ, Γ<sub>tot</sub>, Γ<sub>*b*</sub>, Γ<sub>sim</sub> | Decay rate (an excited population falls as *e*<sup>−Γ*t*</sup>); total rate through all channels; rate back into the photon's channel; time-compressed rate 5/*T* used on screen. Unrelated: Γ(*s*) is the Gamma function in Ch 8 T6. | Ch 3–8 |
| Δ, Δω, δ | Detuning: light frequency minus atomic frequency (Ch 4 writes Δ; Ch 5–6 write Δω; Ch 8 T4 and T8 write Δ or δ). Exception: Ch 6 §6.4 writes δ = ω₀ − ω<sub>L</sub> = −Δω. The app's `Detuning` slider (`det`) and its bandwidth unit `bw` are explained in the glossary entry **Detuning**. **Δω has a second meaning:** in Ch 3 §3.4, Ch 8 T8 and Ch 9 §9.2 it is a frequency spread (a pulse's bandwidth, or the gap between two beating frequencies), not a detuning. | Ch 3–9 |
| Δ | "Change in": Δ*E*, Δ*m*; Δ*E*<sub>dia</sub> and Δ*E*<sub>fs</sub> are the diamagnetic shift and the fine-structure gap. | all |
| δ<sub>*jk*</sub> | Kronecker delta (1 if *j* = *k*, else 0). | Ch 1, 4, 8 |
| ε, **ε**, ε₀ | **ε** is the light's polarization vector (**ε**<sub>±</sub>, **ε**<sub>int</sub>); ε₀ the vacuum permittivity; plain ε in Beer–Lambert the molar absorptivity (and in Ch 8 T7 a small perturbation parameter). | Ch 1–8 |
| θ, φ, **φ̂** | Polar and azimuthal angles; **φ̂** is the unit vector circling the *z*-axis. | Ch 1–6, 8, 9 |
| ϑ | Mixing angle of two coupled states (tan 2ϑ = 2*V*/Δ*E*). | Ch 9 |
| Θ | Pulse area (Θ = π inverts a two-level atom). In Ch 1, Θ(θ) is the polar part of a wavefunction. | Ch 1, 3, 5–9 |
| λ | Wavelength; in Ch 5 and Ch 8 (T4), also an eigenvalue. | Ch 1, 3–9 |
| Λ | Angular part of the Laplacian (Λ = −*L̂*² in a.u., with eigenvalues −*l*(*l* + 1)). | Ch 8 |
| μ<sub>B</sub>, **μ**, μ, μ₀ | Bohr magneton; magnetic moment; reduced mass (§7.3); magnetic constant (vacuum permeability), with *c*² = 1/(ε₀μ₀). | Ch 1–4, 6–9 |
| ν, ν̃ | Frequency in Hz; wavenumber in cm⁻¹. | Ch 1–4, 7, 8 |
| ξ(*t*) | Envelope of a single photon (∫\|ξ\|² *dt* = 1). | Ch 6, 8 |
| ρ<sub>prob</sub>, ρ<sub>cyl</sub>, ρ(ω), ρ̂ | Probability density \|ψ\|²; cylindrical radius √(*x*² + *y*²); spectral energy density of light (Einstein); density matrix. In Ch 7, ρ<sub>2D</sub> and ρ<sub>ref</sub> are the overlay's column density and its brightness reference. | Ch 1, 2, 4, 6–9 |
| σ⁺, σ⁻, π | Circular (counterclockwise / clockwise about +*z*) and linear-along-*z* light. | Ch 3–7, 9 |
| σ<sub>NMR</sub> | NMR shielding constant. | Ch 2 |
| τ, **τ** | Lifetime, τ = 1/Γ<sub>tot</sub>. Bold **τ** = **r** × **F** is a torque (Ch 8). | Ch 4–8 |
| χ<sub>*k*</sub>, χ<sub>*j*</sub>, χ₁, χ₂ | Phase of superposition component *k* (the Phase slider); in Ch 3, χ<sub>*j*</sub> is the phase of polarization component *j* = *x*, *y*, *z*. Unrelated: in Ch 1 §1.6, χ₁ and χ₂ are **spin-orbitals** (an orbital together with a spin direction). | Ch 1, 3, 8 |
| ψ, Ψ | ψ(**r**) is a spatial wavefunction, Ψ(**r**, *t*) the full time-dependent one; Ψ<sub>total</sub> is a joint atom + photon state. | all |
| ω, ω₀, ω<sub>L</sub>, ω<sub>Larmor</sub>, ω<sub>c</sub> | Angular frequency; atomic transition (Bohr) frequency; light (laser) frequency; Larmor precession frequency; cyclotron frequency (Ch 9). | Ch 1–6, 8, 9 |
| Ω, Ω<sub>R</sub>, Ω̃, *d*Ω | Rabi frequency (rate of the population flop); Ω̃ = √(Ω<sub>R</sub>² + Δω²) is the generalized Rabi frequency. In Ch 2, bold **Ω** is the angular velocity of the turning (Larmor) frame. Unrelated: *d*Ω = sin θ *d*θ *d*φ is the solid-angle element (Ch 1, 8, 9), and ∇<sub>Ω</sub> the angular part of the gradient (Ch 6). | Ch 1–3, 5–9 |
| ∇, ∇·, ∇², ∇× | Gradient, divergence, Laplacian, curl ([T2](tut:08#T2)). | Ch 1, 2, 6–9 |
| ⟨…⟩ | Average (expectation) value over the electron cloud, e.g. ⟨*r*⟩, ⟨*z*⟩, ⟨ρ<sub>cyl</sub>²⟩. | Ch 1–4, 6, 8, 9 |
| \|ψ⟩, ⟨ψ\| | Dirac ket and bra; ⟨φ\|ψ⟩ is an overlap ([T7](tut:08#T7)). | all |

## References {#references}

Original papers and accessible reviews cited in this chapter. Links open the paper through its DOI.

- D. Bohm, "A suggested interpretation of the quantum theory in terms of 'hidden' variables. I," *Phys. Rev.* 85, 166 (1952). [doi:10.1103/PhysRev.85.166](https://doi.org/10.1103/PhysRev.85.166)
- M. Born, "Zur Quantenmechanik der Stoßvorgänge" [On the quantum mechanics of collisions], *Z. Phys.* 37, 863 (1926). [doi:10.1007/BF01397477](https://doi.org/10.1007/BF01397477)
- E. L. Chupp, L. W. Dotchin, and D. J. Pegg, "Radiative mean-life measurements of some atomic-hydrogen excited states using beam-foil excitation," *Phys. Rev.* 175, 44 (1968). [doi:10.1103/PhysRev.175.44](https://doi.org/10.1103/PhysRev.175.44)
- J. Crank and P. Nicolson, "A practical method for numerical evaluation of solutions of partial differential equations of the heat-conduction type," *Math. Proc. Camb. Phil. Soc.* 43, 50 (1947). [doi:10.1017/S0305004100023197](https://doi.org/10.1017/S0305004100023197)
- H. I. Ewen and E. M. Purcell, "Observation of a line in the galactic radio spectrum: radiation from galactic hydrogen at 1,420 Mc./sec.," *Nature* 168, 356 (1951). [doi:10.1038/168356a0](https://doi.org/10.1038/168356a0)
- S. Hahn et al., "45.5-tesla direct-current magnetic field generated with a high-temperature superconducting magnet," *Nature* 570, 496 (2019). [doi:10.1038/s41586-019-1293-1](https://doi.org/10.1038/s41586-019-1293-1)
- D. R. Hartree, "The wave mechanics of an atom with a non-Coulomb central field. Part I. Theory and methods," *Math. Proc. Camb. Phil. Soc.* 24, 89 (1928). [doi:10.1017/S0305004100011919](https://doi.org/10.1017/S0305004100011919)
- W. E. Lamb and R. C. Retherford, "Fine structure of the hydrogen atom by a microwave method," *Phys. Rev.* 72, 241 (1947). [doi:10.1103/PhysRev.72.241](https://doi.org/10.1103/PhysRev.72.241)
- O. Laporte, "Die Struktur des Eisenspektrums" [The structure of the iron spectrum], *Z. Phys.* 23, 135 (1924). [doi:10.1007/BF01327582](https://doi.org/10.1007/BF01327582)
- P. J. Mohr, D. B. Newell, B. N. Taylor, and E. Tiesinga, "CODATA recommended values of the fundamental physical constants: 2022," *Rev. Mod. Phys.* 97, 025002 (2025). [doi:10.1103/RevModPhys.97.025002](https://doi.org/10.1103/RevModPhys.97.025002)
- E. Schrödinger, "Quantisierung als Eigenwertproblem (Erste Mitteilung)" [Quantization as an eigenvalue problem, part 1], *Ann. Phys.* 384, 361 (1926). [doi:10.1002/andp.19263840404](https://doi.org/10.1002/andp.19263840404)
- H. Shull and G. G. Hall, "Atomic units," *Nature* 184, 1559 (1959). [doi:10.1038/1841559a0](https://doi.org/10.1038/1841559a0)
- G. Strang, "On the construction and comparison of difference schemes," *SIAM J. Numer. Anal.* 5, 506 (1968). [doi:10.1137/0705041](https://doi.org/10.1137/0705041)
- E. Tiesinga, P. J. Mohr, D. B. Newell, and B. N. Taylor, "CODATA recommended values of the fundamental physical constants: 2018," *Rev. Mod. Phys.* 93, 025010 (2021). [doi:10.1103/RevModPhys.93.025010](https://doi.org/10.1103/RevModPhys.93.025010)
- A. Unsöld, "Beiträge zur Quantenmechanik der Atome" [Contributions to the quantum mechanics of atoms], *Ann. Phys.* 387, 355 (1927). [doi:10.1002/andp.19273870304](https://doi.org/10.1002/andp.19273870304)
- V. Weisskopf and E. Wigner, "Berechnung der natürlichen Linienbreite auf Grund der Diracschen Lichttheorie" [Calculation of the natural line width on the basis of Dirac's theory of light], *Z. Phys.* 63, 54 (1930). [doi:10.1007/BF01336768](https://doi.org/10.1007/BF01336768)
