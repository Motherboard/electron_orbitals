# Chapter 5 readability review — proposal

File: `tutorial/05-rabi-oscillations-detuning-and-bright-dark-states.md` (line numbers refer to commit d6b4f29).

Reader: a first-year general-chemistry student (tier 1). Main text aims at ≤ 25 words per sentence, one idea per sentence, every term defined before use.

Numbers I re-checked for the items below (Python, a.u. with E_h = 27.2114 eV): 1s→2p = 10.204 eV, 1s→3p = 12.094 eV; bw(54 cyc) = 0.189 eV, so 1.5 bw = 0.283 eV (lands at 10.49 eV, 1.61 eV below 3p; red side at 9.92 eV); bw(10 cyc) = 1.020 eV, so +1.5 bw lands at 11.735 eV, 0.36 eV below 3p. Peak field for a 54-cycle π-pulse: Ω = ω₀/54 = 0.00694 a.u., d(1s→2p) = 0.745 a.u. → ℰ₀ = 0.0093 a.u. = 4.8 × 10⁹ V/m, I ≈ 3.0 × 10¹² W/cm². Lorentzian half height at Δω = ±Ω_R. ½L_x = M/(2√2). μ_B/h = 14.0 GHz/T (280 GHz at 20 T); 28 GHz/T × 0.33 T = 9.2 GHz. No numbers change in any item below.

---

## Items

### 1. Opening paragraph — line 3 — sentence
**Problem.** Four sentences of 35–45 words, each with several clauses ("…, which in a two-level atom can at best equalize the two populations, coherent light drives …, can put …, prepares …, and flips …"). "Envelope" is used without a reminder of what it is.

**Before:**
> Einstein's rate equations (coefficients *A*<sub>21</sub>, *B*<sub>12</sub>, *B*<sub>21</sub>; Chapter 4) apply when an atom sits in **broadband, incoherent** thermal light: a jumble of frequencies with random phases. When you switch the simulator to **Coherent EM wave**, the atom is driven instead by a **coherent** laser or radio-frequency (RF) pulse: a single frequency whose oscillation keeps a steady phase, like a pure tone rather than noise. The pulse lasts a time *T* and is switched on and off smoothly by a sin²(π*t*/*T*) envelope. Because the pushes of a coherent field keep a fixed timing, their effects on the electron's wave add up in step instead of averaging into a steady rate. So instead of one-way rates, which in a two-level atom can at best equalize the two populations, coherent light drives reversible **Rabi oscillations**, can put the whole population in the upper level, prepares exact superpositions, and flips quantum states by interference.

**After:**
> Einstein's rate equations (coefficients *A*<sub>21</sub>, *B*<sub>12</sub>, *B*<sub>21</sub>; Chapter 4) describe an atom in **broadband, incoherent** light, such as thermal light. That light is a jumble of frequencies with random phases. When you switch the simulator to **Coherent EM wave**, the atom is driven instead by a **coherent** laser or radio-frequency (RF) pulse. Coherent light has a single frequency and a steady phase, like a pure tone rather than noise. The pulse lasts a time *T*. A sin²(π*t*/*T*) **envelope** (the smooth outline of the pulse, Chapter 3) switches it on and off gently. Because the pushes of a coherent field keep a fixed timing, their effects on the electron's wave add up in step instead of averaging into a steady rate. Incoherent light can at best make the two populations of a two-level atom equal. Coherent light can do much more. It drives reversible **Rabi oscillations**, can move the whole population into the upper level, prepares exact superpositions, and flips quantum states by interference.

### 2. In a Nutshell, bullet 2 — line 7 — jargon
**Problem.** "the 90° and 180° pulses of an NMR spectrometer" assumes the reader knows NMR pulse names. Chapter 2 introduced NMR frequencies but not pulse angles.

**Before:**
> This is the same idea as the 90° and 180° pulses of an NMR spectrometer.

**After:**
> NMR spectrometers use the same idea: their "90° pulse" is Θ = π/2 and their "180° pulse" is Θ = π.

### 3. In a Nutshell, bullet 3 — line 8 — jargon / sentence
**Problem.** "the transfer is incomplete and faster" is ambiguous (what is faster?). "detuned" is defined only by the parenthesis.

**Before:**
> - If the laser is off resonance (**detuned**), the transfer is incomplete and faster. The farther off, the less gets excited.

**After:**
> - If the laser frequency misses the atom's resonance (the laser is **detuned**), the population cycles faster but never moves over completely. The farther off, the less gets excited.

### 4. In a Nutshell, bullet 4 — line 9 — jargon
**Problem.** "Mixing bright and dark parts" uses "bright" without defining it.

**Before:**
> - Combinations of orbitals that the light cannot "see" are **dark states**. Mixing bright and dark parts produces surprising results, such as flipping *m* = +1 to *m* = −1 with linearly polarized light.

**After:**
> - Light of a given polarization couples to only one combination of the upper orbitals, the **bright state**. Combinations it cannot "see" are **dark states**. A state that is part bright and part dark can behave surprisingly: linearly polarized light can flip *m* = +1 to *m* = −1.

### 5. In a Nutshell, bullet 5 — line 10 — jargon / logic
**Problem.** "dephasing", "laser population inversion" and "coherent-control spectroscopy" are undefined. "This chapter idealizes …, so real molecules lose coherence faster" is a false "so": the idealization does not cause the faster loss. 45-word sentence.

**Before:**
> - **Why chemists care:** coherent two-level control is what pulsed NMR and EPR do, and also what laser population inversion and coherent-control spectroscopy do. This chapter idealizes one electron in hydrogen with no spontaneous decay or dephasing during the pulse, so real molecules lose coherence faster and have many more levels ([Chapter 7](tut:07) lists what the model leaves out).

**After:**
> - **Why chemists care:** pulsed NMR and EPR use exactly this coherent control of two levels. So do lasers, which need more population in the upper level than in the lower one, and coherent-control spectroscopy, which steers molecules with shaped light pulses. This chapter treats one electron in hydrogen. It ignores spontaneous decay and **dephasing** (the gradual loss of a fixed phase between the two amplitudes) during the pulse. Real molecules lose that phase faster and have many more levels ([Chapter 7](tut:07) lists what the model leaves out).

### 6. "Controls used in this chapter" — line 18 — sentence / progression
**Problem.** One 50-word sentence. It says the Θ readout "sets" the pulse area (a readout only shows it), and it uses "pulse area" before §5.1 defines it.

**Before:**
> **Controls used in this chapter:** set the mode to **Coherent EM wave**, then choose a Transition, a Polarization, a Duration (in optical cycles), a Power and a Detuning; the Θ readout beside the Power slider and the **1π** button set the pulse area. [Chapter 3, §3.4](tut:03) explains Duration, Power and Detuning, and the [Chapter 7 canvas guide](tut:07) maps every control.

**After:**
> **Controls used in this chapter:** set the mode to **Coherent EM wave**. Then choose a Transition, a Polarization, a Duration (in optical cycles), a Power and a Detuning. The Θ readout beside the Power slider shows the pulse area Θ (defined below), and the **1π** button sets it to π. [Chapter 3, §3.4](tut:03) explains Duration, Power and Detuning, and the [Chapter 7 canvas guide](tut:07) maps every control.

### 7. Two-level setup — line 20 — sentence
**Problem.** Paragraph of five long sentences; the sentence introducing the laser stacks four symbols and two parentheses.

**Before:**
> Hydrogen has infinitely many levels, but a laser tuned to one spectral line only drives the two levels whose energy gap matches its photon energy; every other level is far off resonance and barely responds. So we keep just two levels, a **two-level system**: \|1⟩ and \|2⟩ (orbitals ψ₁, ψ₂) with energies *E*₁ < *E*₂ and **Bohr frequency** ω₀ = *E*₂ − *E*₁ (atomic units, *ħ* = 1). ω₀ is the angular frequency of light whose photon energy matches the gap, and also the beat frequency of a \|1⟩ + \|2⟩ superposition (§1.3). A laser of angular frequency ω<sub>L</sub>, polarization vector **ε** and slowly varying field envelope ℰ(*t*) (peak value ℰ₀, Chapter 3) drives them; **resonance** means ω<sub>L</sub> = ω₀. Write the electron's state as Chapter 1's superposition, but with coefficients *c*₁(*t*) and *c*₂(*t*) that the light can change:

**After:**
> Hydrogen has infinitely many levels. A laser tuned to one spectral line, however, drives only the two levels whose energy gap matches its photon energy. Every other level is far off resonance and barely responds. So we keep just two levels, a **two-level system**: \|1⟩ and \|2⟩ (orbitals ψ₁, ψ₂), with energies *E*₁ < *E*₂. Their **Bohr frequency** is ω₀ = *E*₂ − *E*₁ (atomic units, *ħ* = 1). It is the angular frequency of light whose photon energy matches the gap, and also the beat frequency of a \|1⟩ + \|2⟩ superposition (§1.3). The laser has angular frequency ω<sub>L</sub> and polarization vector **ε**. Its field strength rises and falls smoothly with the envelope ℰ(*t*), whose peak value is ℰ₀ (Chapter 3). **Resonance** means ω<sub>L</sub> = ω₀. Write the electron's state as Chapter 1's superposition, but with coefficients *c*₁(*t*) and *c*₂(*t*) that the light can change:

### 8. Phase clocks, Rabi frequency, RWA — line 24 — sentence
**Problem.** The first sentence has a parenthesis inside a clause; the last sentence (≈ 50 words) packs the RWA definition and a link into a parenthesis inside the main clause. "Populations" is not glossed.

**Before:**
> Without light, *c*₁ and *c*₂ would stay constant and only the phase clocks *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> (each level's rotating factor, the internal clock of Chapter 1) would turn, so everything the light does shows up as a change in *c*₁ and *c*₂. The populations are *P*₁ = \|*c*₁\|² and *P*₂ = \|*c*₂\|². The light moves amplitude between the levels at a rate called the **Rabi frequency** Ω<sub>R</sub>(*t*) = *d* ℰ(*t*), where *d* is the transition dipole of Chapter 4. On resonance, and after the **rotating-wave approximation** (the RWA keeps only the half of the oscillating field that turns in step with the atom and drops the half that turns against it; see [The Rotating-Wave Approximation (RWA)](tut:05#rwa)), the Schrödinger equation reduces to two coupled equations:

**After:**
> Without light, *c*₁ and *c*₂ would stay constant. Only the phase clocks *e*<sup>−*iE*<sub>*k*</sub>*t*</sup> would turn (each level's own rotating factor, the internal clock of Chapter 1). So everything the light does shows up as a change in *c*₁ and *c*₂. The **populations**, the probabilities of finding the electron in each level, are *P*₁ = \|*c*₁\|² and *P*₂ = \|*c*₂\|². The light moves amplitude between the levels at a rate called the **Rabi frequency** Ω<sub>R</sub>(*t*) = *d* ℰ(*t*), where *d* is the transition dipole of Chapter 4. On resonance, the Schrödinger equation then reduces to two coupled equations. This needs one approximation, the **rotating-wave approximation (RWA)**. It keeps only the half of the oscillating field that turns in step with the atom and drops the half that turns against it ([The Rotating-Wave Approximation (RWA)](tut:05#rwa) explains why this is safe):

### 9. Meaning of the coupled equations, pulse area — line 28 — sentence
**Problem.** Ω<sub>R</sub>(*t*) = *d* ℰ(*t*) is defined twice (lines 24 and 28). "It is the total angle the drive has turned the state so far" uses an angle before the Bloch sphere explains what turns.

**Before:**
> The Rabi frequency is the dipole times the field: Ω<sub>R</sub>(*t*) = *d* ℰ(*t*). The dipole *d* = \|⟨ψ₂\| **r**·**ε** \|ψ₁⟩\| along the polarization measures how strongly the light grips this transition (Chapter 4), and ℰ(*t*) is the full amplitude of the oscillating field, exactly as defined in Chapter 3.

**After:**
> In Ω<sub>R</sub>(*t*) = *d* ℰ(*t*), the dipole *d* = \|⟨ψ₂\| **r**·**ε** \|ψ₁⟩\| measures how strongly light of this polarization grips the transition (Chapter 4). ℰ(*t*) is the full amplitude of the oscillating field, exactly as defined in Chapter 3.

and

**Before:**
> It is the total angle the drive has turned the state so far.

**After:**
> It is the total angle through which the drive has turned the state so far (the Bloch sphere below shows this angle).

### 10. "Meaning" paragraph — line 32 — sentence
**Problem.** One 190-word paragraph mixes the meaning of the result with pulse-length arithmetic; "the app's reference pulse" is used before it is explained; one 40-word sentence with an embedded participle clause.

**Proposed change:** start a new paragraph at "For the sin²(π*t*/*T*) envelope", and replace

**Before:**
> For a 54-cycle π-pulse on 1s → 2p (the app's reference pulse) that is under 2% of ω₀, reached with a peak field of about 5 × 10⁹ V/m (≈ 3 × 10¹² W/cm²). That field is only about 1% of the atomic unit of field (5.1 × 10¹¹ V/m, [Chapter 7](tut:07)), but the intensity is some 10¹³ times that of sunlight (about 0.1 W/cm²).

**After:**
> For a 54-cycle π-pulse on 1s → 2p (the app's standard π-pulse for this line), that is under 2% of ω₀. It needs a peak field of about 5 × 10⁹ V/m, an intensity of about 3 × 10¹² W/cm². That field is only about 1% of the atomic unit of field (5.1 × 10¹¹ V/m, [Chapter 7](tut:07)). The intensity, though, is some 10¹³ times that of sunlight (about 0.1 W/cm²).

### 11. Bloch sphere callout — line 34 — sentence
**Problem.** Two 40–45-word sentences, one with a parenthesis inside a parenthesis-like apposition ("the spin of an electron or proton (a spin-½ particle)").

**Before:**
> Θ = π/2 stops on the equator: an equal superposition whose charge cloud oscillates most strongly, just like the NMR 90° pulse that tips nuclear spins sideways so that they precess and give the signal an NMR spectrometer records. Θ = π flips the arrow to the South Pole (\|2⟩). Θ = 2π completes a full 360° turn back North: the arrow looks unchanged, but the state has picked up an overall minus sign (*c*₁ = cos π = −1), the same sign that the spin of an electron or proton (a spin-½ particle) acquires when rotated by 360°.

**After:**
> Θ = π/2 stops on the equator: an equal superposition whose charge cloud oscillates most strongly. This is the NMR 90° pulse, which tips nuclear spins sideways. The tipped spins then precess and give the signal an NMR spectrometer records. Θ = π flips the arrow to the South Pole (\|2⟩). Θ = 2π completes a full 360° turn back North. The arrow looks unchanged, but the state has picked up an overall minus sign (*c*₁ = cos π = −1). An electron or proton spin (spin ½) picks up the same sign when it is rotated by 360°.

### 12. Move the RWA subsection below the Level 1 picture — lines 36–37 — order
**Problem.** The Bloch callout ends "To watch the arrow turn, open the figure in [Two levels, one laser, and a turning arrow]", but that box only comes after the RWA subsection. The box, with its Key idea and derivation of P₂ = sin²(Θ/2), currently sits under the "### The Rotating-Wave Approximation (RWA)" heading, so it looks as if it belongs to the RWA. Picture should follow the result it pictures; the RWA justification is a detail.

**Proposed change:** move the heading `### The Rotating-Wave Approximation (RWA) {#rwa}` and its paragraph (lines 36–37, as revised in item 13) from their current place to just after the `</details>` that closes the Level 1 box "two levels, one laser, and a turning arrow" (after line 154), immediately before `### How the App Sets Θ {#ch5-app-theta}`. No text or anchor changes from the move itself; line 24's link to `tut:05#rwa` still works.

### 13. RWA paragraph — line 37 — progression / sentence / other (sign)
**Problem.** (a) It calls ω₀ − ω<sub>L</sub> "the detuning" and then says §5.3 defines it as ω<sub>L</sub> − ω₀: inconsistent sign and a forward reference, although Chapter 3 §3.4 already defined the detuning (as Δ). (b) Chapter 3 uses Δω for the **bandwidth**; this chapter silently re-uses Δω for the detuning, which will confuse a reader coming from Chapter 3. (c) "≪" is not read aloud anywhere. (d) Sentences of 35–40 words.

**Before:**
> The relative phase of the atom's two amplitudes turns at the Bohr frequency ω₀. One half of the field turns along with it, so relative to the atom it changes only at the slow difference ω₀ − ω<sub>L</sub>, the detuning (§5.3 defines it as Δω = ω<sub>L</sub> − ω₀). The other turns against them, at the fast sum ω₀ + ω<sub>L</sub> ≈ 2ω₀, and its pushes average to nearly zero over every optical cycle. Dropping that fast **counter-rotating** half is the **Rotating-Wave Approximation (RWA)**. It is excellent whenever the laser is near resonance (\|ω<sub>L</sub> − ω₀\| ≪ ω₀) and the drive is weak (Ω<sub>R</sub> ≪ ω₀): the corrections are of order Ω<sub>R</sub>/ω₀ or smaller, under 2% for the 54-cycle π-pulse above.

**After:**
> The relative phase of the atom's two amplitudes turns at the Bohr frequency ω₀. One half of the field turns along with it. Seen from the atom, that half changes only slowly, at the difference between the two frequencies. This difference is the **detuning** Δω = ω<sub>L</sub> − ω₀ (Chapter 3, §3.4, wrote it as Δ and used Δω for the bandwidth; from here on Δω means the detuning). The other half turns against the atom's phase, at the fast sum ω₀ + ω<sub>L</sub> ≈ 2ω₀. Its pushes average to nearly zero over every optical cycle. Dropping that fast **counter-rotating** half is the **Rotating-Wave Approximation (RWA)**. It works very well when two conditions hold (≪ means "much smaller than"). The laser must be near resonance, \|Δω\| ≪ ω₀, and the drive must be weak, Ω<sub>R</sub> ≪ ω₀. The corrections are then of order Ω<sub>R</sub>/ω₀ or smaller: under 2% for the 54-cycle π-pulse above.

### 14. Level 1 · Picture "two levels, one laser…", bullet 3 — line 48 — other (logic)
**Problem.** "A probability is an amplitude squared, so the populations complete a full cycle every time Θ advances by 2π; that is why the formulas contain Θ/2" — the "so" and "that is why" do not follow; the reader is not told that the amplitudes repeat more slowly than the populations.

**Before:**
> A probability is an amplitude squared, so the populations complete a full up-and-down cycle every time Θ advances by 2π; that is why the formulas contain Θ/2 rather than Θ.

**After:**
> The amplitudes swing slowly: *c*₁ takes a turn of Θ = 4π to repeat exactly. A population is an amplitude squared, and squaring makes it repeat twice as often. So the populations go up and back down once every time Θ grows by 2π, and the amplitude formulas contain Θ/2 rather than Θ.

### 15. "How the App Sets Θ" — line 158 — sentence / jargon
**Problem.** It says the safe field "itself shrinks" without saying why; "lose atoms to the continuum" (there is one atom); 34–40-word sentences.

**Before:**
> The Θ readout beside the Power slider is the pulse area Θ = ½ *d* ℰ₀ *T* of the result above, and it grows as √Power (the intensity grows as Power, Chapter 3). Every transition has a **reference duration** *T*<sub>ref</sub>: the shortest pulse that can be a π-pulse while staying **ionization-safe**, meaning that the estimated chance of knocking the electron out of the atom stays below about 0.6%. For `1s → 2p`, *T*<sub>ref</sub> = 54 cycles. At Power = 1, Θ grows in step with Duration up to *T*<sub>ref</sub>, where it reaches π. Beyond *T*<sub>ref</sub> the safe field itself shrinks, so doubling Θ takes about 4× the Duration. Power > 1 can lose atoms to the continuum of unbound states above the ionization energy, and the readout warns when it does; the **1π** button picks a safe Power and lengthens the Duration if needed.

**After:**
> The Θ readout beside the Power slider shows the pulse area Θ = ½ *d* ℰ₀ *T* from the result above. It grows as √Power: Power sets the intensity, and the field grows as the square root of the intensity (Chapter 3). Every transition has a **reference duration** *T*<sub>ref</sub>. It is the shortest π-pulse that stays **ionization-safe**: the estimated chance of knocking the electron out of the atom stays below about 0.6%. For `1s → 2p`, *T*<sub>ref</sub> = 54 cycles. At Power = 1, Θ grows in step with Duration up to *T*<sub>ref</sub>, where it reaches π. Beyond *T*<sub>ref</sub> the app lowers the field, because a longer pulse has more time to ionize the atom. Θ then grows more slowly, and doubling it takes about 4× the Duration. Power > 1 can ionize the atom, freeing the electron into the **continuum** of unbound states above the ionization energy; the readout warns when this happens. The **1π** button picks a safe Power and lengthens the Duration if needed.

### 16. App-details box — line 164 — sentence (minor)
**Problem.** "the M1 Zeeman lines of §5.4 use 10" — "10" of what is unclear.

**Before:** `the M1 Zeeman lines of §5.4 use 10.`
**After:** `the M1 Zeeman lines of §5.4 use *T*<sub>ref</sub> = 10 cycles.`

### 17. Milestone bullets π and 2π — lines 174–175 — sentence / jargon
**Problem.** The 2π bullet is one 70-word unit with a two-level parenthesis; "uncoupled dark state" is jargon on first use (it is defined only in §5.2). "complete stimulated de-excitation" is stiff.

**Before (line 174):**
> - Θ = π (`Duration = 54 cyc, Power = 1`): *P*₂ = 1 — **complete population inversion**, everything in the upper level (or, starting in the upper level, complete stimulated de-excitation).

**After:**
> - Θ = π (`Duration = 54 cyc, Power = 1`): *P*₂ = 1 — **complete population inversion**, everything in the upper level. (Starting in the upper level instead, stimulated emission moves everything down.)

**Before (line 175):**
> - Θ = 2π (`Duration = 199 cyc, Power = 1`, near 4 *T*<sub>ref</sub> since Θ ∝ √Duration beyond *T*<sub>ref</sub>; or `Duration = 54, Power = 4` with a ~2.4% continuum-loss warning): *P*₁ = 1, *P*₂ = 0 — returns completely to the initial state, but *multiplied by* cos(π) = −1! That quantum minus sign is real and physically observable whenever an uncoupled **dark state** (one the light cannot reach, §5.2) stands alongside it.

**After:**
> - Θ = 2π (`Duration = 199 cyc, Power = 1`, about 4 *T*<sub>ref</sub>, because beyond *T*<sub>ref</sub> Θ grows only about as √Duration; or `Duration = 54, Power = 4`, which shows a ~2.4% continuum-loss warning): *P*₁ = 1, *P*₂ = 0. The atom returns completely to its initial state, but *multiplied by* cos(π) = −1! This minus sign is real. You can observe it when part of the wavefunction is a **dark state**, a part the light cannot reach (§5.2).

### 18. §5.2 opening — line 247 — progression
**Problem.** Opens with a quote that uses "dark & bright states" before they are defined; "explains why!" over-promises in one line.

**Before:**
> The note beneath the Coherent EM controls says: *"2π flips phase/m across dark & bright states."* Our two-level result *c*₁ = cos(Θ/2) = −1 at Θ = 2π explains why!

**After:**
> The note beneath the Coherent EM controls says: *"2π flips phase/m across dark & bright states."* This section explains that note. The key is the minus sign a 2π pulse leaves on a two-level state: *c*₁ = cos(Θ/2) = −1 at Θ = 2π.

### 19. Why x-light sees only one dumbbell — lines 251 and 253 — sentence / jargon
**Problem.** "From \|1s, 0⟩ that push overlaps the 2p dumbbell…" is vague (a push does not "overlap"); "x-dipole matrix element" is jargon in main text.

**Before (line 251):**
> *x*-polarized light pushes the electron back and forth along *x*. From \|1s, 0⟩ that push overlaps the 2p dumbbell that lies along *x* and has no overlap with the dumbbell that lies along *y*, so the light reaches only the *x*-aligned orbital.

**After:**
> *x*-polarized light pushes the electron back and forth along *x*. Acting on the round 1s cloud, a push along *x* can only stretch it into the 2p dumbbell along *x*. It cannot produce the dumbbell along *y*. So the light connects 1s only to the *x*-aligned orbital.

**Before (in line 253):**
> has a zero *x*-dipole matrix element with \|1s, 0⟩, so *x*-polarized light cannot touch it: it is a **dark state**.

**After:**
> has zero transition dipole along *x* with \|1s, 0⟩ (Chapter 4), so *x*-polarized light cannot touch it: it is a **dark state**.

### 20. "Two notes." — line 255 — sentence / jargon
**Problem.** Announces two notes and gives three. "*m*<sub>*x*</sub> = 0 eigenstates" is unexplained jargon; "perpendicular" for states is not explained.

**Before:**
> Two notes. The factors −1 and −*i* come from the sign convention for 2p<sub>*x*</sub> and 2p<sub>*y*</sub> in [§1.2](tut:01#condon-shortley); an overall factor like these never changes any probability. The same two orbitals are the *m*<sub>*x*</sub> = 0 and *m*<sub>*y*</sub> = 0 eigenstates of [§1.2 · Choosing a quantization axis](tut:01#axis-eigenstates). And in general, for any polarization, the bright state is the one combination of upper orbitals that the light connects to the lower state, and every combination perpendicular to it is dark.

**After:**
> Three notes:
> - The factors −1 and −*i* come from the sign convention for 2p<sub>*x*</sub> and 2p<sub>*y*</sub> in [§1.2](tut:01#condon-shortley). An overall factor like these never changes any probability.
> - The same two orbitals are the states with *m* = 0 about the *x* axis and about the *y* axis, from [§1.2 · Choosing a quantization axis](tut:01#axis-eigenstates).
> - For any polarization, the bright state is the one combination of upper orbitals that the light connects to the lower state. Every combination perpendicular to it (with zero overlap) is dark.

(written as an ordinary Markdown bullet list, not a `>` quote)

### 21. Move the "polarizer for orbitals" picture up — lines 275–286 — order
**Problem.** The Level 1 picture of §5.2 comes after the decomposition, the 2π calculation and the angular-momentum bookkeeping. A tier-1 reader meets the equations first and the picture last.

**Proposed change:** move the whole `<details>` block "Level 1 · Picture: a polarizer for orbitals {#box-bright-dark-picture}" (lines 275–286) to just after line 257 ("The app's Θ readout always refers to the bright state's own two-level Rabi cycle."), before "Decompose the initial state …". No text or anchor changes.

### 22. Result sentence — line 271 — sentence
**Before:**
> Without any magnetic field, a 2π linear pulse changes the electron's *L*<sub>*z*</sub> by −2*ħ* (from +*ħ* to −*ħ*) by routing the bright half of the wavefunction down through \|1s, 0⟩ and back with a −1 phase flip!

**After:**
> So a 2π pulse of linearly polarized light changes the electron's *L*<sub>*z*</sub> by −2*ħ* (from +*ħ* to −*ħ*), with no magnetic field at all! It does this by routing the bright half of the wavefunction down through \|1s, 0⟩ and back, with a −1 phase flip.

### 23. Demo lead-in — line 288 — sentence
**Before:**
> For the 2p → 1s line the app's reference pulse *T*<sub>ref</sub> is 100 cycles, so a 2π pulse needs about 4× that, which is why the demo below uses the slider maximum of 400 cycles (it takes a while to run). [How the App Sets Θ](tut:05#ch5-app-theta) explains *T*<sub>ref</sub>.

**After:**
> For the 2p → 1s line, the app's reference duration *T*<sub>ref</sub> is 100 cycles ([How the App Sets Θ](tut:05#ch5-app-theta)). A 2π pulse needs about 4× that, so the demo below uses the slider maximum of 400 cycles. It takes a while to run.

### 24. Two effects of detuning, item 2 — line 324 — jargon / sentence
**Problem.** Calls the Lorentzian "a bell-shaped curve", but Chapter 3 §3.4 contrasts the Lorentzian with a bell curve ("broader wings"). "saturate" is undefined. 35-word sentences.

**Before:**
> 2. The peak transfer probability shrinks by the **Lorentzian factor** Ω<sub>R</sub>² / (Ω<sub>R</sub>² + Δω²), a bell-shaped curve ([T8](tut:08#T8)) that peaks at resonance and falls to half its height at Δω = ±Ω<sub>R</sub>. The reason is that the driving field drifts out of phase with the atom's natural Bohr beat ω₀, so it pulls probability partway up and then stimulates it right back down before reaching 100%. The stronger the drive, the wider the range of laser frequencies that still excite the atom: this is **power broadening**, the reason strongly driven spectral lines look wider and saturate instead of growing without limit.

**After:**
> 2. The peak transfer probability shrinks by the **Lorentzian factor** Ω<sub>R</sub>² / (Ω<sub>R</sub>² + Δω²). This is the peaked Lorentzian shape of Chapter 3, §3.4 ([T8](tut:08#T8)): highest at resonance, and half as high at Δω = ±Ω<sub>R</sub>. The reason is that the driving field drifts out of step with the atom's natural Bohr beat ω₀. It pulls probability partway up, then stimulates it right back down before reaching 100%. The stronger the drive (the larger Ω<sub>R</sub>), the wider the range of laser frequencies that still excite the atom. This is **power broadening**. It is why strongly driven spectral lines look wider, and why their absorption stops growing in step with the intensity (the line **saturates**).

### 25. Smooth-pulse paragraph and `bw` — line 326 — jargon / progression
**Problem.** "with an extra effect" never says plainly what the extra effect is; `bw` is introduced as "the quantity `bw`" with no reminder that Chapter 3 defined it; long sentences; switches from \|1⟩ to \|1s⟩ without comment.

**Before:**
> A smooth sin²(π*t*/*T*) pulse shows the same suppression, with an extra effect. The quantity `bw` is the rough spectral width of the pulse, 2π/*T*, which is about ω₀/*N* for an *N*-cycle pulse: 10 cycles give about 10% of ω₀ and 54 cycles about 2%. The Detuning slider counts in multiples of `bw` ([Chapter 3, §3.4](tut:03)); for the 54-cycle π-pulse, 1.5 `bw` is 0.28 eV. When the detuning lies well outside this width (about 1.5 `bw` or more for a π-pulse), the field switches on and off slowly compared with 1/\|Δω\|, so the atom can follow the light's changing pull instead of being jerked. The slowly fading field then hands the atom back to \|1s⟩ and the atom ends close to where it started (the red-detuned demo below returns ~99% to \|1s⟩).

**After:**
> A smooth sin²(π*t*/*T*) pulse shows the same suppression, plus one extra effect: far off resonance, almost nothing is left in the upper level once the pulse is over. To see when this happens, recall the pulse's rough spectral width `bw` = 2π/*T* from [Chapter 3, §3.4](tut:03). For an *N*-cycle pulse, `bw` is about ω₀/*N*: about 10% of ω₀ for 10 cycles and about 2% for 54 cycles. The Detuning slider counts in multiples of `bw`. For the 54-cycle π-pulse, 1.5 `bw` is 0.28 eV. Suppose the detuning lies well outside the pulse's width, about 1.5 `bw` or more for a π-pulse. Then the field turns on and off slowly compared with the slip time 1/\|Δω\|. The atom follows the light's slowly changing pull instead of being jerked, so it is only partly excited during the pulse. As the field fades, it hands the atom back to the lower level. The atom ends close to where it started: the red-detuned demo below returns ~99% to \|1s⟩.

### 26. Real-Atom Caution callout — line 389 — sentence
**Problem.** One 190-word paragraph with sentences up to 60 words; three cases (short blue, long blue, red) are run together.

**Before:** the whole line 389 (starting `> **Real-Atom Caution — Pulse Length, Not the Sign, Sets the Leakage:**`).

**After:**
> > **Real-Atom Caution — Pulse Length, Not the Sign, Sets the Leakage:** Hydrogen has **more than two levels**, so a detuned pulse can also reach another line. Two things decide how much leaks there: the pulse bandwidth (`bw` ≈ ω₀/*N*, larger for shorter pulses) and how close the laser's carrier frequency lands to the next line, `1s → 3p` at 12.09 eV.
> > - **Short pulse, blue-detuned:** take `1s → 2p` (10.204 eV) and a short 10-cycle pulse, whose `bw` is 10% = 1.02 eV. Blue-detuning by `+1.5 bw` puts the laser at **11.73 eV**, only 0.36 eV from `1s → 3p`. The simulator solves the full multi-level time-dependent Schrödinger equation (TDSE), so it shows population leaking into `3p,+1`. The leak is about 1% at Power = 1 and about 4% at Power = 4 (blue-detuned demo below), and it grows with Power.
> > - **Long pulse, blue-detuned:** on the 54-cycle pulse, `bw` is 1.9% = 0.19 eV. The same `+1.5 bw` lands only 0.28 eV above 2p (at 10.49 eV), about 1.6 eV below 3p, so the atom stays two-level. The short pulse's large bandwidth causes the leak, not the blue sign as such.
> > - **Red-detuned:** red detuning from 1s never approaches another line, because no line from 1s lies below `2p`. On the safe 54-cycle π-pulse below, `−1.5 bw` (**9.92 eV**) gives a clean two-level off-resonant flop back to `1s` (~99%).

(Numbers unchanged; all re-checked above.)

### 27. §5.4 heading — line 437 — jargon
**Problem.** "Spin-1 SU(2)" is the first thing a tier-1 reader sees and is only explained two paragraphs later. No `{#anchor}` on this heading; other chapters cite it only as "§5.4" (checked: Ch2, Ch8), so the number stays.

**Before:** `## 5.4 Spin-1 SU(2) Magnetic Resonance (Zeeman M1 Flips)`
**After:** `## 5.4 Magnetic Resonance on a Three-Level Ladder (Spin-1, Zeeman M1 Flips)`

### 28. §5.4 opening — lines 439 and 441 — sentence / jargon / progression
**Problem.** (a) The M1 coupling is described twice (end of line 439 and middle of line 441). (b) "spin-1 deuterium nucleus", "triplet state" are jargon. (c) Sentences of 40+ words with stacked appositives ("Its oscillating magnetic field **B**₁(*t*), the weak field of the RF wave, perpendicular to the static field *B*<sub>*z*</sub>, couples…"). (d) Chapter 2 §2.4 already ran this exact flip in the app (10 cyc, Power = 2); saying so builds on what the reader has seen.

**Before (line 439):**
> The same ideas work for three levels at once. This section shows the mathematics that an RF or microwave pulse applies to any system with angular momentum 1, such as the spin-1 deuterium nucleus in NMR or a triplet state in EPR, with the pulse area acting like the NMR flip angle. Here the pulse drives the orbital *l* = 1 ladder of the 2p shell; this model has no electron spin. The magnetic field of the RF wave acts on the orbit's angular momentum **L** through the magnetic-dipole (**M1**) coupling of Chapter 4, which is why *m* changes by ±1 without changing *n* or *l*.

**After (line 439):**
> The same ideas work for three levels at once. [Chapter 2, §2.4](tut:02) already used this three-level flip in the app; this section explains why it works. Here the pulse drives the three *m* sublevels of the 2p shell (*l* = 1). The model has no electron spin. An RF (radio-frequency) or microwave wave drives the ladder through its oscillating magnetic field **B**₁(*t*). This field is weak and perpendicular to the static field *B*<sub>*z*</sub>. It acts on the orbit's angular momentum **L** through the magnetic-dipole (**M1**) energy ½ **B**₁(*t*) · **L** of Chapter 4. That is why *m* changes by ±1 while *n* and *l* stay the same.

**Before (line 441):**
> In a magnetic field *B*<sub>*z*</sub> ≠ 0, the three sublevels **\|2p, +1⟩, \|2p, 0⟩, \|2p, −1⟩** split into an equally spaced ladder, one Larmor frequency *B*<sub>*z*</sub>/2 apart (the rate at which the orbit's angular momentum precesses about the field, [Chapter 2](tut:02)). An RF wave at exactly that frequency is therefore resonant with *both* steps at once. Its oscillating magnetic field **B**₁(*t*), the weak field of the RF wave, perpendicular to the static field *B*<sub>*z*</sub>, couples to the orbit's magnetic moment through the M1 energy ½ **B**₁(*t*) · **L**. Three levels that behave exactly like an angular momentum of size *l* = 1 (*m* = +1, 0, −1) form a **spin-1** system: "spin-1" is the general name for any angular momentum 1, here the orbital *l* = 1 of the 2p shell, not the electron's own spin (which this model leaves out). **SU(2)** is the mathematicians' name for the group of quantum rotations, so "spin-1 SU(2)" simply means "a three-level system that rotates exactly like an *l* = 1 angular momentum".

**After (line 441, now two paragraphs):**
> In a magnetic field *B*<sub>*z*</sub> ≠ 0, the three sublevels **\|2p, +1⟩, \|2p, 0⟩, \|2p, −1⟩** split into an equally spaced ladder. Neighbouring rungs are one Larmor frequency, *B*<sub>*z*</sub>/2, apart: the rate at which the orbit's angular momentum precesses about the field ([Chapter 2](tut:02)). An RF wave at exactly that frequency is therefore resonant with *both* steps at once.
>
> Three levels that behave exactly like an angular momentum of size *l* = 1 (*m* = +1, 0, −1) form a **spin-1** system. "Spin-1" is the general name for any angular momentum 1. Here it is the orbital *l* = 1 of the 2p shell, not the electron's own spin. The same mathematics describes other spin-1 systems that chemists meet: a deuterium nucleus in NMR (its nuclear spin is 1), or a molecule in a **triplet** state in EPR (two unpaired electrons with parallel spins). In each case the pulse area plays the role of the NMR flip angle. **SU(2)** is the mathematicians' name for the group of quantum rotations, so "spin-1 SU(2)" simply means "a three-level system that rotates exactly like an *l* = 1 angular momentum".

### 29. "Why Θ = √2 π" — line 449 — other (logic) / sentence
**Problem.** "the middle level passes amplitude on while it is still receiving it, so the whole flip needs a larger area" is a non-sequitur: passing amplitude on early makes the trip *shorter* than two separate flips (the Level 1 box says so correctly). The real reason the area exceeds π is that there are two rungs to cross. "The UI calibrates Θ" is jargon-ish.

**Before:**
> **Why Θ = √2 π, not π, for the full flip?** The UI calibrates Θ on a *single* rung, as if one adjacent pair (say \|2p, +1⟩ ↔ \|2p, 0⟩) were an isolated two-level system, so Θ = π fully flips a lone pair. In the three-level ladder both rungs are driven at once with equal coupling, and the middle level passes amplitude on while it is still receiving it, so the whole flip needs a larger area. The factor √2 comes from the three-level coupling pattern, derived in [Eigenvalues and populations of the ladder matrix M](tut:05#box-spin1-ladder). Turning **L** completely upside down, from \|2p, +1⟩ to \|2p, −1⟩, therefore needs Θ = √2 π ≈ 1.414π. That is `Duration = 10 cyc` and `Power = 2`, which gives 100.0% transfer into \|2p, −1⟩. The same √2 appears for the E1 ladder in Chapter 2 (§2.4).

**After:**
> **Why Θ = √2 π, not π, for the full flip?** The app's Θ readout is computed for a *single* rung, as if one neighbouring pair (say \|2p, +1⟩ ↔ \|2p, 0⟩) were an isolated two-level system. For such a lone pair, Θ = π would be a complete flip. In the ladder, both rungs are driven at once with equal strength. The amplitude has two rungs to cross instead of one, so the flip needs more area than π. It needs less than 2π, though, because the middle level passes amplitude on while it is still receiving it. The exact factor is √2, which comes from the three-level coupling pattern ([Eigenvalues and populations of the ladder matrix M](tut:05#box-spin1-ladder)). Turning **L** completely upside down, from \|2p, +1⟩ to \|2p, −1⟩, therefore needs Θ = √2 π ≈ 1.414π. In the app that is `Duration = 10 cyc` and `Power = 2`, which gives 100.0% transfer into \|2p, −1⟩. Chapter 2 (§2.4) found the same √2 for its E1 ladder.

### 30. Lab-field comparison — line 451 — jargon (minor)
**Problem.** "in the microwave, millimetre-wave range" is awkward; "X-band" is unexplained jargon.

**Before:**
> the orbital ladder runs at about 14 GHz per tesla, so about 280 GHz at 20 T, in the microwave, millimetre-wave range. For comparison, a free-electron spin (*g* ≈ 2) runs at about 28 GHz per tesla, which is why X-band EPR works near 9 GHz at roughly 0.33 T.

**After:**
> the orbital ladder runs at about 14 GHz per tesla, so about 280 GHz at 20 T (millimetre waves, the short-wavelength end of the microwave range). For comparison, a free-electron spin (*g* ≈ 2) runs at about 28 GHz per tesla. That is why the most common EPR spectrometers, which use 9 GHz microwaves ("X-band"), work at roughly 0.33 T.

### 31. Pen-and-paper tags — lines 561–563 — other
**Problem.** P4 and P5 carry [Core]/[Stretch] tags but P1–P3 carry none. All three are answerable from the main text (P1: *P*₂ = sin²(Θ/2); P2: generalized Rabi formula and its Lorentzian peak; P3: bright/dark decomposition), so they are [Core]. Chapter 4 tags its pen-and-paper problems the same way.

**Before → After:**
- `- **P1.** A resonant pulse` → `- **P1.** **[Core]** A resonant pulse`
- `- **P2.** A laser is detuned` → `- **P2.** **[Core]** A laser is detuned`
- `- **P3.** Start in` → `- **P3.** **[Core]** Start in`

---

## Checked and left alone
- Level 2 and Level 3 boxes: equation counts, You-need lines, Step numbering, Check paragraphs and Full-algebra pointers follow `AGENTS.md` §3. Tier 2/3 density is appropriate; no prose changes proposed there.
- Demo JSON and captions: values match the verified app numbers (54/100 cycles, 199 cycles → 2.00π, Power 4 → 2π with ~2.4% loss).
- [Core] self-checks 1–4 are answerable from main text and Level 1 boxes (Q4 relies on "Θ grows as √Power" and the 2.4% loss in the milestone list, both main text).
- The quoted app note "2π flips phase/m across dark & bright states" matches the status text in `electron_orbitals.html`.

---

## Cross-chapter (not edited here)
1. **Δω means two things.** Chapter 3 §3.4 uses Δω for the pulse **bandwidth** and Δ for the **detuning**; Chapter 5 uses Δω for the detuning (and the shared `two-level-diagram` / `rabi-bloch` figures label it Δ). Item 13 adds a bridging sentence in Chapter 5. A lasting fix would rename one of them in Chapter 3 (e.g. bandwidth δω or Δω<sub>bw</sub>), and update the Chapter 7 symbol table row "Δ, Δω, δ".
2. **Ionization-safe threshold.** Chapter 3 §3.4 ("Pulse Area, Intensity & the Power Slider" and the app-details box "Wavepacket, Duration and Power controls") says ionization-safe means loss "below about 1%"; Chapter 5 and the code (`ION_SAFE_P = 0.006`) say 0.6%. Chapter 3 should say "about 0.6%".
3. **Chapter 7 glossary.** If items 5, 24 and 28 are approved, the new bold terms **dephasing**, **saturates** and **triplet** have no glossary entry; Chapter 7 may want them (Where: Ch 5).
4. **Chapter 2 §2.4** runs the spin-1 flip and quotes its populations, with the derivation in Chapter 5 §5.4. That forward pointer is fine for quoted results; just noting that item 28 now links back to Chapter 2 §2.4, so the two sections reference each other consistently. If the Chapter 2 session renames its §2.4 heading, item 28's link (`tut:02`, chapter-level) is unaffected.
5. **Chapter 8 T4** describes §5.4 as "the three-level ladder", which matches the proposed heading in item 27.
