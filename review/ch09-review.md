# Chapter 9 readability review: proposals

File: `tutorial/09-strong-magnetic-fields-and-the-diamagnetic-term.md` (line numbers are those of the current branch tip, d6b4f29).

Scope: main text, callouts, Level 1 boxes and the Level 2 boxes a tier-2 reader opens. Level 3 boxes were checked for forward references and for consistency with the moves below; their algebra is left alone (one optional split, item 24).

Numbers rechecked in Python for this review: the n = 7 margin (line ratio 0.96 with shell mixing; upper level alone, unmixed, 0.94; line, unmixed, 0.78), the n = 7 shifts 1.18 × 10⁻⁴ eV unmixed and 1.31 × 10⁻⁴ eV mixed, ℓ<sub>B</sub> = 25.7 nm at 1 T, the 3s field-free ⟨*z*²⟩ = 69, the §9.4 shifts (0.171 and 0.590 eV, ratio 3.45), the §9.6 table and the answers to P1–P4. No number changes except item 12. App claims checked in `electron_orbitals.html`: **Toy range** is a checkbox labelled "Toy range (beyond lab fields)" (line 288); Single photon mode is disabled while the B² term is on (lines 3651–3652); the "Not converged" note exists (line 3236).

---

## Items

### 1. Intro, line 3: long sentences; "quadratic" and "turning" unexplained
**Category:** sentence / jargon

**Before:**
> Chapter 2 treated a magnetic field with one term: the orbital magnet **μ** = −**L**/2 turning in the field, which shifts each level by *mB*/2. That **linear Zeeman** picture is excellent for the low-lying levels and ordinary spectra in laboratory magnets. Only for highly excited states, or in the very strongest fields, does a second, **quadratic** term start to matter, and in very strong fields it takes over and atoms change shape. For scale: the strongest steady laboratory magnets reach about 45 T and pulsed ones about 100 T, magnetic white dwarfs have 10²–10⁵ T and neutron stars about 10⁸ T (table in [§9.6](tut:09#ch9-where-fields-exist)). This chapter explains where that term comes from, when it matters, and what the app shows when you switch it on with the **B² term** checkbox.

**After:**
> Chapter 2 treated a magnetic field with one term: the energy of the orbital magnet **μ** = −**L**/2 in the field, which shifts each level by *mB*/2. This **linear Zeeman** picture works very well for low-lying levels and for ordinary spectra in laboratory magnets. A second term grows as the *square* of the field (it is **quadratic** in *B*). It starts to matter only for highly excited states or in the very strongest fields. In still stronger fields it takes over, and atoms change shape.
>
> For scale: the strongest steady laboratory magnets reach about 45 T, and pulsed ones about 100 T. Magnetic white dwarf stars have 10²–10⁵ T, and neutron stars about 10⁸ T (table in [§9.6](tut:09#ch9-where-fields-exist)). This chapter explains where the quadratic term comes from, when it matters, and what the app shows when you switch it on with the **B² term** checkbox.

### 2. In a Nutshell, line 7: nested parentheses; "Toy range" used before it is defined
**Category:** sentence / jargon

**Before:**
> \> - The diamagnetic term grows as *B*² *n*⁴: negligible for ordinary spectra at lab fields (≤ 20 T, the app's default range; slow lines inside a shell are the exception, §9.2), dominant for excited states at the tens of thousands of tesla of the **Toy range**.

**After:**
> \> - The diamagnetic term grows as *B*² *n*⁴. At lab fields (up to 20 T, the app's default range) it is negligible for ordinary spectra; slow lines inside one shell are the exception (§9.2). It dominates for excited states at the tens of thousands of tesla of the **Toy range**, an optional, visualization-only setting of the field slider.

### 3. In a Nutshell, line 8: a definition squeezed into a parenthesis inside a list
**Category:** sentence

**Before:**
> \> - Turned on, it squeezes orbitals toward the field axis (some also stretch along it), mixes *s* with *d* (and *p* with *f*; to mix orbitals is to blend them into a superposition, as in [Chapter 1](tut:01)), raises every level, and shifts spectral lines.

**After:**
> \> - Turned on, it raises every level and shifts spectral lines. It squeezes orbitals toward the field axis, and some also stretch along it. It mixes *s* with *d*, and *p* with *f*: it blends them into superpositions, as in [Chapter 1](tut:01).

### 4. In a Nutshell, line 9: "Landau regime" named without a hint of what it is
**Category:** jargon

**Before:**
> \> - In the extreme (white dwarfs, neutron stars) atoms become thin cigars along the field: the **Landau regime**.

**After:**
> \> - In the extreme (white dwarfs, neutron stars) the field, not the nucleus, holds the electron sideways, and atoms become thin cigars along the field: the **Landau regime**.

### 5. §9.1, line 19: one 70-word sentence; mixes "velocity" and "momentum"; no link to where **A** was introduced
**Category:** sentence / progression

**Before:**
> A charge in a magnetic field responds to the vector potential **A** through its momentum. The vector potential is a helper quantity from which the field is obtained; for a uniform field along *z* it describes a rigid swirl around the *z*-axis, and the magnet adds this swirl velocity to the electron's own momentum **p**, so the kinetic energy involves the sum **p** + **A** (the idea of [Larmor's theorem, the v × B force, and why A sits inside the momentum](tut:02#box-ch2-larmor-picture) in Chapter 2). For the electron (charge −1 in atomic units) the kinetic energy is (**p** + **A**)²/2, and for a uniform field along *z* we can take **A** = (*B*/2)(−*y*, *x*, 0), exactly as in Chapter 2. Expanding the square gives three pieces:

**After:**
> Chapter 2 ([§2.0](tut:02#magnetism-primer)) brought the field into quantum mechanics through the **vector potential A**, a helper field from which **B** is obtained. For a uniform field along *z*, **A** is a rigid swirl around the *z*-axis whose speed grows with distance from the axis. The magnet adds this swirl to the electron's motion. In atomic units (where the electron's mass is 1) its velocity is **p** + **A**, its own momentum plus the swirl; the plus sign comes from the electron's negative charge. Chapter 2 explains why **A** sits inside the momentum in [Larmor's theorem, the v × B force, and why A sits inside the momentum](tut:02#box-ch2-larmor-picture).
>
> The kinetic energy is half the velocity squared, (**p** + **A**)²/2. We use the same **A** = (*B*/2)(−*y*, *x*, 0) as Chapter 2. Expanding the square gives three pieces:

### 6. §9.1, lines 24–25: *L*<sub>*z*</sub> and "diamagnetic" not glossed in the main text
**Category:** jargon

**Before (line 24):**
> - **A**·**p** = (*B*/2)*L*<sub>*z*</sub> is the **linear Zeeman** term of Chapter 2: it shifts each level by *mB*/2 and does nothing else.

**After:**
> - **A**·**p** = (*B*/2)*L*<sub>*z*</sub> is the **linear Zeeman** term of Chapter 2. Here *L*<sub>*z*</sub> is the angular momentum about the field axis, whose value on an orbital is *m*. The term shifts each level by *mB*/2 and does nothing else.

**Before (line 25):**
> - *A*²/2 = (*B*²/8)(*x*² + *y*²) = (*B*²/8) ρ<sub>cyl</sub>² is the **diamagnetic** term, *e*²*B*²ρ<sub>cyl</sub>²/(8*m*<sub>e</sub>) in SI units. It is a potential energy that grows with the distance ρ<sub>cyl</sub> from the field axis, like a gentle bowl around the *z*-axis.

**After:**
> - *A*²/2 = (*B*²/8)(*x*² + *y*²) = (*B*²/8) ρ<sub>cyl</sub>² is the **diamagnetic** term (the name is explained at the end of this section). In SI units it is *e*²*B*²ρ<sub>cyl</sub>²/(8*m*<sub>e</sub>). It is a potential energy that grows with the distance ρ<sub>cyl</sub> from the field axis, like a gentle bowl around the *z*-axis.

### 7. §9.1, lines 80–84: "Why diamagnetic?" is a new topic buried after the boxes; long sentences; two unrelated sentences share a paragraph
**Category:** order / sentence

Give the topic its own subheading (no anchor change), split the long sentences, and separate the spin aside from the squeeze sentence.

**Before (lines 80–84):**
> Why "diamagnetic"? The two terms match the two kinds of magnetism of general chemistry. The linear term rewards a magnet the atom already has (an orbital with *m* ≠ 0) for lining up with the field: an *m* < 0 orbital has its little magnet pointing along the field and goes down in energy, and atoms with a magnet of their own settle mostly into such states and are pulled into a magnet. That is **paramagnetism**, as in O₂ and other species with unpaired electrons.
>
> The B² term instead raises the energy of *every* state, even 1s, which has no magnet of its own. An atom whose energy rises in a field is pushed toward weaker field, so a magnet gently repels it: the field has induced a small magnetic moment pointing against itself, as Lenz's law predicts (Chapter 2, [§2.0](tut:02#magnetism-primer)). That is **diamagnetism**, the weak repulsion felt by water and most closed-shell molecules, and the same induced-current effect behind the diamagnetic part of NMR shielding.
>
> (Real hydrogen is paramagnetic overall because of its unpaired spin, which the model leaves out.) To lower the bowl's cost, the cloud also squeezes a little toward the axis, as §9.3 shows.

**After:**
> ### Why "diamagnetic"?
>
> The two terms match the two kinds of magnetism of general chemistry. The linear term rewards a magnet the atom already has for lining up with the field. An orbital with *m* ≠ 0 is such a magnet. For *m* < 0 the little magnet points along the field, and the energy goes down. Atoms that carry a magnet of their own favour these lower-energy states, so a magnet pulls them in. That is **paramagnetism**, as in O₂ and other species with unpaired electrons.
>
> The B² term instead raises the energy of *every* state, even 1s, which has no magnet of its own. An atom whose energy rises in a field is pushed toward weaker field, so a magnet gently repels it. In other words, the field has induced a small magnetic moment that points against the field, as Lenz's law predicts (Chapter 2, [§2.0](tut:02#magnetism-primer)). That is **diamagnetism**. It is the weak repulsion felt by water and most closed-shell molecules. The same induced current causes the diamagnetic part of NMR shielding.
>
> Real hydrogen is paramagnetic overall, because of its unpaired spin, which the model leaves out.
>
> The bowl also changes the cloud's shape: to lower the bowl's cost, the cloud squeezes a little toward the axis, as §9.3 shows.

### 8. §9.2, line 90: long sentence chain; the gloss of "mix in" sits in a parenthesis
**Category:** sentence

**Before:**
> How far does the bowl raise a level? While the field is too weak to change the cloud's shape, the answer is simply the bowl's height averaged over the cloud, (*B*²/8)⟨ρ<sub>cyl</sub>²⟩. This shortcut, "average the small extra energy over the unchanged cloud", is **first-order perturbation theory** ([First-order perturbation theory](tut:08#box-t7-perturb) in the Math Toolkit). It works as long as the shift is small compared with the energy gap to any state the extra term can mix in (blend into a superposition with the original orbital). States with exactly the same energy are called **degenerate**: for them there is no gap at all (§9.3 shows what happens then). Two features make the diamagnetic shift special:

**After:**
> How far does the bowl raise a level? While the field is too weak to change the cloud's shape, the answer is simply the bowl's height averaged over the cloud, (*B*²/8)⟨ρ<sub>cyl</sub>²⟩. This shortcut, "average the small extra energy over the unchanged cloud", is called **first-order perturbation theory** ([First-order perturbation theory](tut:08#box-t7-perturb) in the Math Toolkit). The extra term can also *mix* other states into the orbital, that is, blend them into a superposition with it. The shortcut works as long as the shift is small compared with the energy gap to those states. States with exactly the same energy are called **degenerate**, and between them there is no gap at all; §9.3 shows what happens then. Two features make the diamagnetic shift special:

### 9. §9.2, line 93: the step from *n*² to *n*⁴ is skipped
**Category:** progression

**Before:**
> - ⟨ρ<sub>cyl</sub>²⟩ grows as ***n*⁴**, because the radius of a hydrogen orbit grows as about *n*² *a*₀: ⟨ρ<sub>cyl</sub>²⟩ = 2 *a*₀² for 1s, …

**After:**
> - ⟨ρ<sub>cyl</sub>²⟩ grows as ***n*⁴**: the radius of a hydrogen orbit grows as about *n*² *a*₀, so its square grows as *n*⁴. Thus ⟨ρ<sub>cyl</sub>²⟩ = 2 *a*₀² for 1s, …

(Rest of the bullet unchanged.)

### 10. §9.2, line 95: "diamagnetic susceptibility" undefined; "is the atom's susceptibility" overstates (it is proportional to it)
**Category:** jargon / other (accuracy)

**Before:**
> For atoms and ions with many electrons, the same average of ρ<sub>cyl</sub>² added up over the electrons is the atom's diamagnetic susceptibility, the quantity chemists look up as Pascal's constants: (*B*²/8)⟨ρ<sub>cyl</sub>²⟩ is its energy-picture version. Bigger, looser electron clouds (larger ⟨ρ<sub>cyl</sub>²⟩) respond more strongly, so these constants grow with the size of the atom or ion.

**After:**
> The same average matters in chemistry. For an atom or ion with many electrons, add ⟨ρ<sub>cyl</sub>²⟩ up over all its electrons. The total sets the atom's **diamagnetic susceptibility**, which measures how strongly a sample is repelled by a magnet. Chemists look up its values for atoms and groups as **Pascal's constants**, for example to correct the measured magnetic moments of complexes. The shift (*B*²/8)⟨ρ<sub>cyl</sub>²⟩ is the same effect seen as an energy. Bigger, looser electron clouds (larger ⟨ρ<sub>cyl</sub>²⟩) respond more strongly, so these constants grow with the size of the atom or ion.

### 11. §9.2, line 152: B²/4 for 1s is stated in main text without the one-line reason
**Category:** progression

**Before:**
> For 1s this gives the exact weak-field shift Δ*E* = *B*²/4 a.u. (stronger fields add smaller corrections in *B*⁴, *B*⁶, …). At 20 T (8.5 × 10⁻⁵ a.u.) that is only 5 × 10⁻⁸ eV. Is that small enough to ignore?

**After:**
> For 1s, ⟨ρ<sub>cyl</sub>²⟩ = 2 *a*₀², so the shift is (*B*²/8) × 2 = *B*²/4 a.u. This is exact in weak fields; stronger fields add smaller corrections in *B*⁴, *B*⁶, …. At 20 T (8.5 × 10⁻⁵ a.u.) it is only 5 × 10⁻⁸ eV. Is that small enough to ignore?

### 12. §9.2, line 154: the bandwidth argument is the hardest paragraph for tier 1; key steps missing
**Category:** sentence / progression / jargon

Missing steps: why *half* the bandwidth; why the *longest* pulse is the strict test; why the *lowest-frequency* line is the hardest (spread ∝ frequency/cycles). One 60-word sentence with a parenthesis. "The lowest-frequency line between shells" is not named (it is 6 → 7).

**Before:**
> A pulse of light is a blur of photon energies, its **bandwidth**, and shorter pulses blur more (Chapter 3, §3.4). The app treats a level shift as undetectable when it is below about half the bandwidth of its longest, 400-cycle pulse. At 20 T even the widest *n* = 7 cloud rises by only about 1.2 × 10⁻⁴ eV (1.3 × 10⁻⁴ eV once the field also mixes that shell's states), which is about half that bandwidth on the lowest-frequency line between shells, and the line itself moves by less because its lower level shifts too. So 20 T is the edge of the safe range for *n* = 7, not a wide margin; every lower shell passes more easily. That is why the **Field B<sub>z</sub>** slider covers **±20 T** by default, about the field of a high-end research NMR magnet: for lines between shells the linear Zeeman model is accurate there.

**After:**
> The app answers with the light pulses of Chapters 3–5. A pulse of light does not carry one sharp photon energy but a narrow spread of them, its **bandwidth** ([Chapter 3](tut:03), §3.4). A pulse of *N* cycles has a spread of about 1/*N* of its frequency, so longer pulses and lower-frequency lines have narrower spreads. A pulse drives every line inside its spread almost equally well. So the app treats a level shift as invisible when it is less than about half the bandwidth. The strictest test is the app's longest pulse, 400 cycles, on the lowest-frequency line into a shell, which comes from the shell just below.
>
> At 20 T even the widest *n* = 7 cloud rises by only about 1.2 × 10⁻⁴ eV. Mixing among that shell's states raises this to 1.3 × 10⁻⁴ eV. That is about half the bandwidth of a 400-cycle pulse on the 6 → 7 line. The line itself moves by less, because its lower level in shell 6 rises too. So 20 T is the edge of the safe range for *n* = 7, not a wide margin. Every lower shell passes more easily. That is why the **Field B<sub>z</sub>** slider covers **±20 T** by default, about the field of a high-end research NMR magnet. Up to that field the linear Zeeman model is accurate for lines between shells.

### 13. §9.2, line 156: why the slow lines are different is compressed
**Category:** sentence

**Before:**
> The exception is the very slow transitions between sub-levels of the same shell (Chapter 2, §2.4). Their frequency, and so their bandwidth, shrinks with the field itself, so for them the B² term can already be noticeable below 20 T for *n* ≥ 3.

**After:**
> The exception is the very slow transitions between sub-levels of the same shell (Chapter 2, §2.4). Their frequency is the Zeeman splitting itself, so it shrinks with the field, and their bandwidth shrinks with it. For them the B² term can already be noticeable below 20 T, in shells *n* ≥ 3.

### 14. §9.2 Level 1 "why a pulse cannot see the missing term at 20 T", line 161: long sentence; the margin quote compares two different things
**Category:** sentence / other (accuracy)

"About 4% margin" is the line shift with shell mixing (ratio 0.96). "6% without shell mixing" is the *upper level alone*, unmixed (0.94); the unmixed *line* has a 22% margin (0.78). The two percentages measure different things, so the comparison misleads. Drop the second one.

**Before (last three sentences of the paragraph):**
> The app's longest pulses last 400 cycles. The lowest-frequency line into each shell, which has the narrowest spread, comes from the shell just below, and even there half the pulse's spread beats the largest line shift at 20 T (both levels shift up, so the line moves by less than the upper level alone). The tightest case is *n* = 7, right at the edge (about 4% margin, or 6% without shell mixing); every lower shell passes easily.

**After:**
> The app's longest pulses last 400 cycles. The lowest-frequency line into each shell has the narrowest spread, and it comes from the shell just below. Even on that line, half the pulse's spread beats the largest line shift at 20 T. Both levels shift up, so the line moves by less than the upper level alone. The tightest case is *n* = 7, right at the edge, with about 4% to spare. Every lower shell passes easily.

### 15. §9.2, line 184: Toy range paragraph doesn't say what the Toy range *is*; "it" is ambiguous
**Category:** jargon / sentence

**Before:**
> The **Toy range** unlocks tens of thousands of tesla (±0.10 a.u. = ±23.5 kT on the slider) so that Zeeman splitting and Larmor precession play out on the same visual timescale as orbital motion (Chapter 2). There the omitted term is large, and the warning text under the **Field B<sub>z</sub>** slider names the first shell it would disturb. At 0.1 a.u. it already shifts or mixes every shell from *n* = 2 upward by more than a long pulse's bandwidth.

**After:**
> The **Toy range** checkbox is for visualization only. It unlocks tens of thousands of tesla (±0.10 a.u. = ±23.5 kT on the slider). At such fields Zeeman splitting and Larmor precession play out on the same visual timescale as orbital motion (Chapter 2). There the omitted term is large, and the warning text under the **Field B<sub>z</sub>** slider names the first shell it would disturb. At 0.1 a.u. the B² term already shifts or mixes every shell from *n* = 2 upward by more than a long pulse's bandwidth.

### 16. Move "Fine structure sets a lower limit" (lines 186–248) from §9.2 to §9.3, after the *s*–*d* mixing demos (line 407), before "The Landau regime"
**Category:** order / progression

Problem: the subsection is about the B² term *mixing* 3s with 3d inside a shell, but mixing is only explained in §9.3 ("Mixing *s* with *d*"). Today the text runs in a loop: §9.2 says "details in §9.3" (line 188) and "(§9.3)" (line 188), its Level 2 box cites "the coupling *V* of §9.3" (line 212), and §9.3 points back with "§9.2 explains why real hydrogen resists it" (line 320). After the move the explanation comes first, and §9.2 stays on its one question (the 20 T upper cap).

Move the whole block as one piece: the `### Fine structure sets a lower limit` heading (given a **new** anchor, `### Fine structure sets a lower limit {#ch9-fine-structure}`, so the edits below can link it; nothing is renamed), the paragraph, the table, the Level 1/2/3 boxes (anchor `{#box-crossover}` unchanged) and the closing "Below those fields…" paragraph. Follow-on edits:

a. **Line 188 (moved text), first sentences.**
Before:
> Besides raising levels, the B² term blends orbitals of equal energy into superpositions, for example 3s with 3d (details in §9.3). The model also leaves out electron spin and, with it, **fine structure**: …

After:
> In real hydrogen, something resists this mixing. The model leaves out electron spin and, with it, **fine structure**: …

b. **Line 188 (moved text), later in the same paragraph.**
Before:
> … so in the model the B² term blends 3s with 3d about as strongly at 1 T as at 1000 T (§9.3). In real hydrogen, …

After:
> … so in the model the B² term blends 3s with 3d about as strongly at 1 T as at 1000 T. In real hydrogen, …

c. **Line 212 (moved Level 2 box).** "(the coupling *V* of §9.3)" → "(the coupling *V* of [Selection rules and s–d mixing](tut:09#box-sd-mixing))".

Note: the Level 2 box "selection rules and s–d mixing" has no anchor. To link it, add a **new** anchor `{#box-ch9-sd-key}` to its summary (new anchors are allowed; nothing is renamed), and link `[Selection rules and s–d mixing](tut:09#box-ch9-sd-key)` instead of pointing at the Level 3 box. Alternatively just write "the coupling *V* of the 3s–3d example above". The coordinator can pick either; I recommend the plain wording, which needs no new anchor.

d. **Line 320 (§9.3 main text), last sentence.**
Before:
> In this spin-free model almost the same mix appears at any field, however weak; §9.2 explains why real hydrogen resists it below about 50 T.

After:
> In this spin-free model almost the same mix appears at any field, however weak. [Fine structure sets a lower limit](tut:09#ch9-fine-structure), below, explains why real hydrogen resists it below about 50 T.

e. **Line 340 (Level 2 box, §9.3).** "unless fine structure splits them (§9.2)" → "unless something splits them, such as the fine structure this model leaves out (see [Fine structure sets a lower limit](tut:09#ch9-fine-structure))". *(Level 2 may point forward; only Level 3 may not.)*

f. **Line 345 (Level 3 `box-sd-mixing`, You need).** It would now cite the later box-crossover, a forward reference. Replace

> the 3s and 3d<sub>0</sub> values ⟨ρ<sub>cyl</sub>²⟩ = 138 and 60 *a*₀² from [Crossover fields for n = 2, 3 and 4](tut:09#box-crossover)

with

> the 3s and 3d<sub>0</sub> values ⟨ρ<sub>cyl</sub>²⟩ = 207 × 2/3 = 138 and 126 × 10/21 = 60 *a*₀², from the formulas of [Computing ⟨ρ_cyl²⟩ for 1s and higher shells](tut:09#box-ch9-rho2)

g. **Line 370 (Level 3 Step 7).** "unless fine structure breaks the degeneracy (§9.2)" → "unless something outside this model, such as fine structure, breaks the degeneracy".

h. **Line 221 (moved Level 3 `box-crossover`, You need)** cites only box-ch9-rho2 (earlier) — fine after the move.

i. **Answers, line 546 (answer 2)** cites "§9.3" — still correct.

If the coordinator rejects the move, then apply only a, b-style softening in place: replace "(details in §9.3)" by "(§9.3 explains how)" and leave the rest.

### 17. Fine-structure subsection, line 248: "over-mixes *l*" is jargon; long sentence
**Category:** jargon / sentence

**Before:**
> Below those fields, ticking the **B² term** without fine structure gets the tiny splittings wrong and, from *n* = 3 up, over-mixes *l*: it blends orbitals of different *l*, such as 3s and 3d, that real hydrogen keeps apart. The warning text under the slider says when that is the case. Above them, and everywhere in the Toy range, leaving out fine structure is harmless.

**After:**
> Below those fields the model, which has no fine structure, gets the tiny splittings wrong once **B² term** is ticked. From *n* = 3 up it also blends orbitals of different *l*, such as 3s and 3d, that real hydrogen keeps apart. The warning text under the slider says when that is the case. Above those fields, and everywhere in the Toy range, leaving out fine structure is harmless.

### 18. §9.3, line 254: "field-dressed eigenstate" defined in one 50-word sentence with three parentheses
**Category:** sentence / jargon

**Before:**
> With **B² term** ticked, orbitals such as 2s are no longer stationary, because the field blends them with neighbouring orbitals. So each state you build in the superposition list now means the **field-dressed eigenstate** with the same label ([T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) explains eigenstates): the state of definite energy *in* the field (its cloud keeps its shape over time) that resembles the field-free orbital of that label most (\|2s, 0⟩ becomes \|2s, 0⟩<sub>*B*</sub>). For an orbital with no equal-energy partner to mix with, at weak fields this is simply the state that grows smoothly out of the field-free one. The info line, the readout text under the picture, shows its energy, its diamagnetic shift and the field-free orbitals it is made of, with their weights. Values measured in the app at 0.1 a.u. (23.5 kT):

**After:**
> With **B² term** ticked, field-free orbitals such as 2s are no longer stationary states: in the field their clouds would slowly change shape, because the bowl blends them with neighbouring orbitals. So the app uses new states. Each state you pick in the superposition list now means the **field-dressed eigenstate** with that label, written \|2s, 0⟩<sub>*B*</sub> for 2s. It is a state of definite energy *in* the field, so its cloud keeps its shape over time ([T7 · Operators, eigenvalues & Dirac notation](tut:08#T7) explains eigenstates). Of all such states, it is the one that looks most like the field-free orbital of that label. ("Dressed" means the field is now part of the state.) For an orbital with no equal-energy partner to mix with, at weak fields it is simply the field-free orbital, gently reshaped as the field grows.
>
> The info line, the readout text under the picture, shows the dressed state's energy and its diamagnetic shift. It also lists the field-free orbitals the state is made of, with their weights. Values measured in the app at 0.1 a.u. (23.5 kT):

### 19. §9.3 "Mixing *s* with *d*", line 320: claim before picture; "couples" undefined; why the mixing is strong is left to the box
**Category:** order / jargon / sentence

**Before:**
> The bowl (*B*²/8)ρ<sub>cyl</sub>² is not spherical: ρ<sub>cyl</sub>² = *r*² sin²θ contains a *d*-shaped ("*l* = 2") angular part, so it couples orbitals whose *l* differs by 2. The bowl looks the same all the way around the *z*-axis, so it never changes *m*. It also looks the same at **r** and at −**r**, so it never changes the **parity**: parity says whether an orbital keeps its sign (even: *s*, *d*) or flips it (odd: *p*, *f*) at the opposite point through the nucleus ([Parity of the spherical harmonics and the r → −r relabelling](tut:04#box-parity-rule)). So it can couple 3s with 3d but never 3s with 3p. Inside a shell, where such orbitals have exactly the same energy, even a weak field mixes them strongly. At 0.02 a.u. (4.7 kT) the dressed 3d<sub>0</sub> is 83% 3d and 16% 3s, and its lobes lose their field-free proportions. In this spin-free model almost the same mix appears at any field, however weak; §9.2 explains why real hydrogen resists it below about 50 T.

**After:**
> The bowl (*B*²/8)ρ<sub>cyl</sub>² is not round: it is low along the *z*-axis and high around it. Such a shape is a round part plus a part shaped like a 3d<sub>0</sub> orbital, an *l* = 2 shape ([A sphere plus a d-shaped squeeze](tut:09#box-ch9-squeeze)). The round part only lifts levels. The *d*-shaped part **couples** orbitals whose *l* differs by 2: it lets them blend into each other.
>
> Two symmetries limit what it can couple. The bowl looks the same all the way around the *z*-axis, so it never changes *m*. It also looks the same at **r** and at −**r**, so it never changes the **parity**. Parity says whether an orbital keeps its sign (even: *s*, *d*) or flips it (odd: *p*, *f*) at the opposite point through the nucleus ([Parity of the spherical harmonics and the r → −r relabelling](tut:04#box-parity-rule)). So the bowl can couple 3s with 3d but never 3s with 3p.
>
> Inside a shell, 3s and 3d have exactly the same energy, so nothing resists the blending, and even a weak field mixes them strongly. At 0.02 a.u. (4.7 kT) the dressed 3d<sub>0</sub> is 83% 3d and 16% 3s, and its lobes lose their field-free proportions. In this spin-free model almost the same mix appears at any field, however weak. [If item 16 is approved:] [Fine structure sets a lower limit](tut:09#ch9-fine-structure), below, explains why real hydrogen resists it below about 50 T. [If item 16 is rejected: keep "§9.2 explains why real hydrogen resists it below about 50 T."]

This needs a **new** anchor on the Level 1 box at line 324: `<summary>Level 1 · Picture: a sphere plus a d-shaped squeeze {#box-ch9-squeeze}</summary>`. Nothing is renamed. (If the coordinator prefers no new anchor, replace the link with "see the picture box below" — but AGENTS §5 forbids "the box below", so the anchor is the clean route.)

### 20. §9.3 "The Landau regime", lines 411–413: starts with the free electron before saying why it matters; long sentences
**Category:** order / sentence

Claim first (what happens to the atom), then where the name comes from.

**Before (lines 411–413):**
> A free electron in a magnetic field circles the field lines at the **cyclotron frequency** (*eB*/*m*<sub>e</sub> in SI, simply *B* in atomic units: twice the Larmor frequency of Chapter 2), and quantum mechanics turns those circles into evenly spaced energy steps called **Landau levels**. Sideways, such an electron is held by the field alone, in a width set by the **magnetic length** ℓ<sub>*B*</sub> = 1/√*B* a.u. (25.7 nm at 1 T, one Bohr radius at 1 a.u.).
>
> An atom starts to behave this way once the bowl's energy across an orbit exceeds the electron's Coulomb binding. The electron is then held sideways mostly by the field, and only along *z* by the nucleus. States turn into thin **cigars** along the field: the **Landau regime**. Big, weakly bound orbits get there first. For *n* = 3 this already happens at 0.1 a.u.: the dressed 3s stretches to ⟨*z*²⟩ ≈ 250 *a*₀² (field-free 69), while at the same field 2s is merely squeezed. The app flags such states as **not converged**: it builds its dressed states from a limited set of ordinary hydrogen orbitals ([§9.5](tut:09#ch9-dressed-states)), and that set is too small to describe a cigar well, so use the picture qualitatively.

**After:**
> In a strong enough field the bowl, not the nucleus, sets the electron's sideways width. This happens once the bowl's energy across an orbit exceeds the energy that binds the electron to the nucleus. The electron is then held sideways mostly by the field, and along *z* only by the nucleus. States turn into thin **cigars** along the field: the **Landau regime**. Big, weakly bound orbits get there first.
>
> The name comes from the free electron. With no nucleus, an electron in a magnetic field circles the field lines at the **cyclotron frequency**: *eB*/*m*<sub>e</sub> in SI units, simply *B* in atomic units, and twice the Larmor frequency of Chapter 2. Quantum mechanics turns those circles into evenly spaced energy steps called **Landau levels**. Sideways, the field alone holds such an electron, within a width set by the **magnetic length** ℓ<sub>*B*</sub> = 1/√*B* a.u. That is 25.7 nm at 1 T and one Bohr radius at 1 a.u.
>
> For *n* = 3 the takeover already happens at 0.1 a.u. The dressed 3s stretches to ⟨*z*²⟩ ≈ 250 *a*₀² (field-free 69), while at the same field 2s is merely squeezed. The app flags such states as **not converged**. It builds its dressed states from a limited set of ordinary hydrogen orbitals ([§9.5](tut:09#ch9-dressed-states)), and that set is too small to describe a cigar well. Use the picture qualitatively.

### 21. §9.4, line 468: "shifts to the blue" for a reader who may think of colour only
**Category:** jargon

**Before:**
> The excited state rises much more than the compact ground state, so the line shifts to the blue, roughly as *B*²: by 0.17 eV at 0.05 a.u. and 0.59 eV at 0.1 a.u. (a little less than four times as much, because the dressed 2p<sub>+1</sub> squeezes).

**After:**
> The excited state rises much more than the compact ground state, so the line moves to higher photon energy (a **blue shift**). The shift grows roughly as *B*²: 0.17 eV at 0.05 a.u. and 0.59 eV at 0.1 a.u. That is a little less than four times as much, because the dressed 2p<sub>+1</sub> squeezes and so feels less of the bowl.

### 22. §9.4, line 470: one long sentence with a colon, a link-parenthesis and "and during…"
**Category:** sentence

**Before:**
> With **B² term** on, **Coherent EM wave** pulses are tuned and calibrated on the dressed states: the app finds the new resonance from the dressed energies and the new π-pulse strength from the dressed [transition dipole](tut:04#transition-dipole) (the pulse area Θ of [Chapter 5](tut:05)), and during the pulse the simulation includes the full B² term (details in [§9.5](tut:09#ch9-dressed-states)). **Single photon** mode ([Chapter 6](tut:06)) and Zeeman **M1** lines ([Chapter 2](tut:02), §2.4) are unavailable while the term is on, because their odds and rates are built on the field-free hydrogen states.

**After:**
> With **B² term** on, **Coherent EM wave** pulses are tuned and calibrated on the dressed states. The app finds the new resonance from the dressed energies. It finds the new π-pulse strength (the pulse area Θ of [Chapter 5](tut:05)) from the dressed [transition dipole](tut:04#transition-dipole). During the pulse the simulation includes the full B² term (details in [§9.5](tut:09#ch9-dressed-states)). **Single photon** mode ([Chapter 6](tut:06)) and Zeeman **M1** lines ([Chapter 2](tut:02), §2.4) are unavailable while the term is on, because their odds and rates are built on the field-free hydrogen states.

### 23. §9.5 (app details), lines 502–503: unescaped pipes
**Category:** other (AGENTS §7 "Symbols and escaping")

- Line 502: `one per |*m*| and parity` → `one per \|*m*\| and parity`.
- Line 503: `⟨*n l*|*r*²|*n′ l′*⟩` → `⟨*n l*\|*r*²\|*n′ l′*⟩`, and `⟨*l m*|sin²θ|*l′ m*⟩` → `⟨*l m*\|sin²θ\|*l′ m*⟩`.

### 24. (Optional) Level 3 `box-ch9-rho2`, line 140: Step 4 is a 250-word paragraph doing two jobs
**Category:** sentence (tier 3)

Split Step 4 into **Step 4 — any shell, radial factor** (the ⟨*r*²⟩ formula and its (5/2)*n*⁴ leading term) and **Step 5 — any shell, angular factor** (the cos θ step through to 4788 *a*₀²), and renumber the current Step 5 to **Step 6 — size at 20 T**. Text unchanged apart from the two new step headers and a paragraph break before "For the angular factor". Nothing elsewhere cites these step numbers (checked: the box-crossover You-need line cites the box, not a step).

### 25. Pen-and-Paper P3, line 539: "onset field (about 1 a.u.)" vs the Level 2 estimate of 2 a.u. for 1s
**Category:** other (consistency)

P3 is [Core], so it must lean on the main text, which says (§9.6) that around 1 a.u. even the ground state is squeezed. The Level 2 box gives *B* ~ 2/*n*³ = 2 a.u. for 1s. Both are order-of-magnitude, but the bare "about 1 a.u." reads as a contradiction to a tier-2 reader.

**Before:**
> … in multiples of the ground state's onset field (about 1 a.u.).

**After:**
> … in multiples of the ground state's onset field (of order 1 a.u., §9.6).

Answer P3 ("tens of thousands of times the ground state's onset") stays true for 1 or 2 a.u.

---

## Checked and left alone

- Level 1 "why big orbits feel the bowl", the *s*–*d* Level 1 box, the Landau Level 1 box: sentence length and terms are fine for tier 1.
- Self-check [Core] questions 1–6: each is answerable from the main text plus Level 1 boxes (after items 11, 19 and 20, more directly).
- §9.6 table and closing paragraph: numbers correct, order fine (the intro already gives the scale and links here).
- "First read" callout: still accurate after item 16.

---

## Cross-chapter

1. **Chapter 3 §3.4 has no anchor.** Chapter 9 (and Chapter 7's model-scope item) cite "§3.4" for bandwidth as plain text. A new anchor such as `{#bandwidth}` on `## 3.4 Envelopes, Spectral Bandwidth & Intensity` would let both link to it. (Chapter 3 owner.)
2. **Chapter 7 glossary**: no entries for **Pascal's constants** / **diamagnetic susceptibility**, **blue shift** or **coupling (of states)**, all used in Chapter 9 (the first two already today, the last two more explicitly after items 10, 19 and 21). Suggest adding them with "Where: Ch 9". The "Diamagnetic (B²) term" entry lists "Ch 2, 4, 7–9"; Chapter 4 has a single mention, which is fine.
3. **Chapter 7 glossary "Landau regime"** says the electron is held "within about one magnetic length of the axis". Chapter 9 (Level 2) notes ⟨ρ<sub>cyl</sub>²⟩ = 2ℓ<sub>*B*</sub>², i.e. the rms sideways distance is √2 ℓ<sub>*B*</sub>; "about one magnetic length" is fine as an order of magnitude, no change needed. Listed only so the Chapter 7 reviewer doesn't "fix" it the other way.
