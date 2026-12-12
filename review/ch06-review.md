# Chapter 6 readability review: proposal

File: `tutorial/06-single-photon-wavepackets-ionization-and-tdse-solver.md` (746 lines at commit d6b4f29).
Line numbers refer to that version. "Before" quotes the current text; when a paragraph is long, the before-text is quoted by its first and last words and the whole paragraph is replaced.

Principles applied: main-text sentences ≲ 25 words; every term defined at or before first use, or linked back; no main-text dependence on optional parts; no change to any number, physics claim, anchor or demo JSON value (only demo *captions*). No new displayed equations. All box links keep the box's exact title as label.

Summary of the biggest changes:
- **§6.1:** explain "cascaded (input–output) model" in plain words; say what the cascade equation means before showing it; split the long result bullets; drop the "waveguide" aside from main text (moved into the Key idea box).
- **§6.3:** retitle the section and the Branch-match subsection; rewrite the intro so it says what comes in what order; make the odds bullets parallel; put the worked `1s → 3p` example before the general rule; move the Fock-state / beat-phase paragraph out of tier-1 main text into the optional entanglement part; rewrite the Branch-match subsection without "2-photon cascades", "joint atom–photon state", "coherent state", "coherences" or "over-rotating"; turn the Simulation Summary into bullets.
- **§6.4:** define ionization and the continuum *before* the paragraph that talks about barriers and tearing the electron out; move the 1/*n*⁴ scaling paragraph up to the result it explains; add a subheading for the app-mode paragraphs; take solver jargon out of main text; split the REMPI paragraph.

---

## A. Intro and callouts

### 1. Line 4 — jargon/progression
Γ appears before it is defined (§6.1).
- **Before:** `1. Why does **Single photon** mode use a wavepacket whose amplitude grows exponentially, as *e*<sup>+Γ*t*/2</sup>, and then stops abruptly?`
- **After:** `1. Why does **Single photon** mode use a photon whose wave grows exponentially and then stops abruptly?`

### 2. Line 6 — sentence
One 50-word question with two questions inside. Also link the TDSE back to where Chapter 1 introduces it.
- **Before:** `3. Why does the readout sometimes report **`continuum / higher n`** in strong pulses, and how does the app follow the electron's motion on the fly by solving the **time-dependent Schrödinger equation (TDSE)**, the equation that tells how the electron's wave changes in time?`
- **After:** `3. Why does the readout sometimes report **`continuum / higher n`** in strong pulses? And how does the app follow the electron's motion as it happens? It solves the **time-dependent Schrödinger equation (TDSE)** of [Chapter 1](tut:01), the equation that tells how the electron's wave changes in time.`

### 3. Lines 11–12 — jargon
"post-selected" is used in the Nutshell before it is defined (§6.3). Name the idea where it first appears and say plainly what "not post-selected" means.
- **Before (11):** `> - The **Single photon** animation shows only the case in which the photon is absorbed. The real odds, limited by the branching ratio (about 12% for `2s → 3p`, for example), are printed in the note below the controls.`
- **After (11):** `> - The **Single photon** animation shows only the case in which the photon is absorbed (this is called **post-selection**). The real odds, limited by the branching ratio (about 12% for `2s → 3p`, for example), are printed in the note below the controls.`
- **Before (12):** `> - **Coherent EM wave** mode is a different mode and is not post-selected: at Power ≤ 1 (and with the **1π** button) the pulse is ionization-safe, while Power above 1 can ionize the electron.`
- **After (12):** `> - **Coherent EM wave** mode is different: it is not post-selected, so it shows every outcome. At Power ≤ 1 (and with the **1π** button) its pulse is ionization-safe; Power above 1 can ionize the electron.`

---

## B. §6.1 Time-reversed spontaneous emission

### 4. Line 21 — sentence
Two long sentences with stacked clauses; "its slowly changing amplitude, the slowly varying outline" says the same thing twice.
- **Before:** `When an excited hydrogen atom … The emitted photon leaves in the electric-dipole pattern, spreading over all directions, and its field amplitude starts with a sharp front at *t* = 0 and then fades as *e*<sup>−Γ*t*/2</sup>: half the rate, because probability goes as amplitude squared. Such a finite burst of light is a **wavepacket**, and its slowly changing amplitude, the slowly varying outline of the wave, is its **envelope** ([Chapter 3, §3.4](tut:03)).`
- **After:**
  `When an excited hydrogen atom undergoes **spontaneous emission** in free space, the probability that it is still excited falls exponentially, as *e*<sup>−Γ*t*</sup>. Here Γ is the **spontaneous decay rate** of [§4.2](tut:04#einstein-coefficients) (Γ = *A*<sub>21</sub>, lifetime τ = 1/Γ). The emitted photon spreads out in all directions, in the pattern of an oscillating dipole. Its field amplitude starts with a sharp front at *t* = 0 and then fades as *e*<sup>−Γ*t*/2</sup>. That is half the rate, because probability goes as amplitude squared. Such a finite burst of light is a **wavepacket**, and the slowly changing outline of its wave is its **envelope** ([Chapter 3, §3.4](tut:03)).`

### 5. Line 23 — sentence
Parenthetical about magnetic fields interrupts the definition.
- **Before:** `The laws behind this, Maxwell's equations and the Schrödinger equation, are **time-reversal symmetric**: the movie of the process run backwards obeys the same laws (in the absence of a magnetic field, which would have to be reversed too). Running …`
- **After:** `The laws behind this, Maxwell's equations and the Schrödinger equation, are **time-reversal symmetric**: a movie of the process run backwards obeys the same laws. (If a magnetic field is present, it has to be reversed too.) Running the emission movie backwards answers a subtle question in quantum optics: *what single-photon pulse shape is absorbed best by a free-space atom?*`

### 6. Line 25 — sentence/jargon
Interval notation "on (0, *T*)" and a 45-word first sentence.
- **Before:** `The answer is the **time-reversed replica** of spontaneous emission: an incoming dipole wave that converges on the atom from all directions and whose envelope **grows exponentially**, as *e*<sup>+Γ(*t*−*T*)/2</sup> on (0, *T*), and **cuts off abruptly** at *t* = *T*. Forwards, emission turns … into an excited one.`
- **After:** `The answer is the **time-reversed replica** of spontaneous emission. It is an incoming dipole wave that converges on the atom from all directions. Its envelope **grows exponentially**, as *e*<sup>+Γ(*t*−*T*)/2</sup> from *t* = 0 to *t* = *T*, and then **cuts off abruptly** at *t* = *T*. Run forwards, emission turns an excited atom into a ground-state atom plus an outgoing photon, with certainty. Run backwards, the converging photon turns a ground-state atom into an excited one.`

### 7. Line 27 — sentence
"made quantitative just below by 1 − *e*<sup>−Γ*T*</sup>" is hard to parse.
- **Before:** `… For the time-reversed shape, this re-radiated wave cancels the photon's continuing wave by **destructive interference**, so almost no light passes by and almost the whole photon is taken up. The cancellation is perfect only for an infinitely long rising tail; a photon of finite duration *T* leaves a small leftover, made quantitative just below by 1 − *e*<sup>−Γ*T*</sup>.`
- **After:** `Why is this the best shape? While the photon arrives, the atom also radiates a wave of its own. For the time-reversed shape, this re-radiated wave cancels the rest of the photon's wave by **destructive interference**. So almost no light passes by, and almost the whole photon is taken up. The cancellation is perfect only for an infinitely long rising tail. A photon of finite duration *T* leaves a small leftover; its size is worked out below.`

### 8. Line 29 — jargon (main item)
"cascaded (input–output) model" is named but never explained; "pulse area" is not linked back.
- **Before:** `A single photon carries exactly one quantum, so there is no pulse area to tune. How much of it can the atom absorb? Absorption follows the **cascaded (input–output) model** of quantum optics: the photon feeds the atom's upper level through one input channel, while the upper level leaks back out through all of its decay channels. A **channel** is …`
- **After:** `A single photon carries exactly one quantum, so there is no pulse area to tune (unlike the classical pulses of [Chapter 5](tut:05)). How much of it can the atom absorb? The answer comes from the **cascaded model** of quantum optics, also called input–output theory. It treats the photon as an *input* that pours into the atom's upper level, and the atom's own emission as *outputs* that drain it. The photon feeds the upper level through one input channel, while the upper level leaks back out through all of its decay channels. A **channel** is one way the level can decay: one lower level plus one photon pattern (direction and polarization).`

### 9. Line 31 + line 42 — progression
The 3p example uses the branching-ratio idea 11 lines before the term is named. Name it here and link it to §4.2 (where Chapter 4 actually computes 3p's 88/12 split).
- **Before (31):** `The result, in words and with an example: the 3p level can decay to 1s or to 2s. A photon coming from 1s can fill 3p only through the 1s channel, while 3p drains through both. So the best the photon can do is to be absorbed with the fraction of 3p's decays that go to 1s, about 88%.`
- **After (31):** `An example shows the result in words. The 3p level can decay to 1s or to 2s. A photon coming from 1s can fill 3p only through the 1s channel, while 3p drains through both. So at best the photon is absorbed with the fraction of 3p's decays that go to 1s, about 88%. This fraction is the **branching ratio** of [§4.2](tut:04#einstein-coefficients).`
- **Before (42):** `- Their ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> is the **branching ratio** of [Chapter 4](tut:04): the fraction …`
- **After (42):** `- Their ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> is the branching ratio met above: the fraction of the upper level's decays that go back through that channel.`

### 10. Line 33 — jargon/progression
"with the fast optical phases removed" is unexplained, and a tier-1 reader meets a differential equation with no words saying what it means.
- **Before:** `The model is quoted here (quantum-optics textbooks derive it from the atom's coupling to the light field's modes). For a resonant photon, with the fast optical phases removed, it gives the upper-level amplitude *c*<sub>*e*</sub> directly:`
- **After:** `The model is quoted here, not derived; quantum-optics textbooks derive it from the atom's coupling to light. It is written for a resonant photon and leaves out the fast optical oscillation, as the rotating-wave approximation of [Chapter 5](tut:05#rwa) does. It gives the upper-level amplitude *c*<sub>*e*</sub> directly. In words: *c*<sub>*e*</sub> leaks away at a rate set by the level's decay (first term on the right) and is fed by the photon (second term).`

### 11. Lines 39 and 41 — sentence
The ξ bullet also smuggles in *T*; the Γ<sub>*b*</sub> bullet has a long parenthesis.
- **Before (39):** `- ξ(*t*) is the photon's envelope, scaled so that \|ξ(*t*)\|² is the photon's arrival rate: the probability per second that it arrives at time *t*, which adds up to 1 over all times (exactly one photon). *T* is the photon's duration.`
- **After (39):** two bullets:
  `- ξ(*t*) is the photon's envelope. It is scaled so that \|ξ(*t*)\|² is the photon's arrival rate: the probability per second that it arrives at time *t*. Over all times this adds up to 1 (exactly one photon).`
  `- *T* is the photon's duration.`
- **Before (41):** `- Γ<sub>*b*</sub> is the decay rate of the upper level back through the photon's own channel (down to the initial level, emitting into the photon's pattern and polarization).`
- **After (41):** `- Γ<sub>*b*</sub> is the upper level's decay rate back through the photon's own channel: down to the initial level, emitting into the photon's pattern and polarization.`

### 12. Lines 45–46 — sentence
Line 45 nests two parentheticals and a "which is…, that is…" chain; line 46 carries two parenthetical references mid-sentence.
- **Before (45):** `- For a **two-level atom** (Γ<sub>*b*</sub> = Γ<sub>tot</sub> = Γ, e.g. `1s → 2p`, because 2p can decay only to 1s), absorption reaches 1 − *e*<sup>−Γ*T*</sup>: for a photon lasting five lifetimes, Γ*T* = 5, which is the value the app uses (see [§6.2](tut:06#time-compression)), that is 99.3%. A photon with a longer rising tail gets ever closer to 100%.`
- **After (45):** `- For a **two-level atom**, absorption reaches 1 − *e*<sup>−Γ*T*</sup>. Here Γ<sub>*b*</sub> = Γ<sub>tot</sub> = Γ, as for `1s → 2p`, because 2p can decay only to 1s. The app's photon lasts five lifetimes, Γ*T* = 5 (see [§6.2](tut:06#time-compression)), which gives 99.3%. A photon with a longer rising tail gets ever closer to 100%.`
- **Before (46):** `- For any other photon shape, or when the upper level has several decay channels, absorption is lower. It can never exceed … (values in the table … ; reasons in [Integrating factor and the branching-ratio bound](tut:06#box-cascade-key)): the photon can fill the level only through its own channel, while the level drains through all of them.`
- **After (46):** `- Any other photon shape is absorbed less, and so is a photon whose upper level has several decay channels. Absorption can never exceed the branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub>, because the photon can fill the level only through its own channel while the level drains through all of them. Values are in the table under "Conditioned on Absorption" in [§6.3](tut:06#conditioned-on-absorption); the reasoning is in [Integrating factor and the branching-ratio bound](tut:06#box-cascade-key).`

### 13. Line 48 — sentence
- **Before:** `For contrast, a symmetric bell-shaped single-photon pulse (a Gaussian or sin² envelope) is partly scattered back out instead of absorbed: a two-level atom absorbs at most about 80% of it. This is a numerical result quoted here without derivation; compare 99.3% for the time-reversed photon at Γ*T* = 5.`
- **After:** `For contrast, take a symmetric bell-shaped single-photon pulse (a Gaussian or sin² envelope). Part of it is scattered back out instead of absorbed, and a two-level atom absorbs at most about 80% of it. This is a numerical result, quoted here without derivation. Compare 99.3% for the time-reversed photon at Γ*T* = 5.`

### 14. Line 50 — jargon/other
"effectively one-dimensional … single one-dimensional waveguide" is jargon for tier 1 and is not needed for the main-text claim. "The app assumes perfect mode matching" repeats "The model assumes…". Move the waveguide remark into the Key idea box (no content lost).
- **Before:** `The model assumes perfect **mode matching**: the photon arrives in exactly the pattern the atom would emit into (the full converging dipole wave). That makes the problem effectively one-dimensional, the same as for an atom that emits only into a single one-dimensional waveguide. A beam aimed at the atom from one side overlaps only part of that pattern and is absorbed less. The app assumes perfect mode matching.`
- **After:** `The model assumes perfect **mode matching**: the photon arrives in exactly the pattern the atom would emit into, the full converging dipole wave. The app makes the same assumption. A real beam aimed at the atom from one side overlaps only part of that pattern, so it is absorbed less.`
- **And** insert a new first paragraph in the Key idea box *Integrating factor and the branching-ratio bound*, just above line 80 ("In the bucket picture, …"): `Perfect mode matching makes the problem effectively one-dimensional, the same as for an atom that emits only into a single one-dimensional waveguide. That is why one input channel and one amplitude are enough.`

### 15. Line 71 (Level 1 box) — sentence
One 50-word sentence.
- **Before:** `The time-reversed photon is a clever hose schedule: it starts as a gentle trickle and ramps up faster and faster toward the end so most of the water arrives when there is almost no time left to leak out, then shuts off at the exact moment the bucket is fullest. Any other schedule wastes some water through the hole.`
- **After:** `The time-reversed photon is a clever hose schedule. It starts as a gentle trickle and ramps up faster and faster toward the end. So most of the water arrives when there is almost no time left to leak out. Then the hose shuts off at the exact moment the bucket is fullest. Any other schedule wastes some water through the hole.`

---

## C. §6.2 Time compression and Lorentzian lineshape

### 16. Line 167 — jargon/sentence
α is not defined here (it is defined in §4.2). Second sentence is ~60 words.
- **Before:** `Because electromagnetic coupling is weak (α ≈ 1/137), an excited atom rings … The photon's duration is set by the **lifetime** of the upper level of the transition (not by the photon's energy), and the number of optical cycles in one lifetime is *N* = ω₀/(2πΓ<sub>tot</sub>): the number of optical cycles per second (ω₀/2π, the transition frequency) times the lifetime 1/Γ<sub>tot</sub>, where Γ<sub>tot</sub> is the upper level's total decay rate.`
- **After:** `Electromagnetic coupling is weak: its strength is set by the fine-structure constant α ≈ 1/137 of [§4.2](tut:04#einstein-coefficients). So an excited atom rings for a very long time before it has emitted its photon, and real atomic photons last millions of optical cycles or more. The photon's duration is set by the **lifetime** of the upper level of the transition, not by the photon's energy. The number of optical cycles in one lifetime is *N* = ω₀/(2πΓ<sub>tot</sub>). It is the number of cycles per second (the transition frequency ω₀/2π) times the lifetime 1/Γ<sub>tot</sub>, where Γ<sub>tot</sub> is the upper level's total decay rate.`

### 17. Line 169 — sentence
- **Before:** `A worked example is **Lyman-α**, the name of the `1s → 2p` line (the first line of the ultraviolet Lyman series): τ = 1.595 ns spans *N* ≈ **3.94 × 10⁶ cycles**. **H<sub>α</sub>** is the name of the red *n* = 2 ↔ 3 line (the first line of the Balmer series). At the same H<sub>α</sub> energy, two different transitions give very different photon durations, because they have different upper levels:`
- **After:** `A worked example is **Lyman-α**, the `1s → 2p` line (the first line of the ultraviolet Lyman series). Its upper level lives τ = 1.595 ns, which spans *N* ≈ **3.94 × 10⁶ cycles**. **H<sub>α</sub>** is the red *n* = 2 ↔ 3 line (the first line of the Balmer series). Two transitions at the H<sub>α</sub> energy give very different photon durations, because they have different upper levels:`

### 18. Line 181 — sentence
- **Before:** `2. Renders the pulse **time-compressed** with Γ<sub>sim</sub> = 5/*T* over *N*<sub>sim</sub> = 24 cycles (the same shape, but with the decay rate raised until the photon lasts five lifetimes in 24 cycles), so the compressed photon spans five simulated lifetimes. At *t* = 0, the envelope begins at *e*<sup>−2.5</sup> ≈ 8.2% of its peak field ℰ₀, the pulse's peak electric-field strength, and surges rapidly in the final quarter before snapping off at *t* = *T*.`
- **After:** `2. Renders the pulse **time-compressed**: the same shape, but with the decay rate raised to Γ<sub>sim</sub> = 5/*T*, so that the photon lasts five simulated lifetimes in *N*<sub>sim</sub> = 24 cycles. At *t* = 0 the envelope starts at *e*<sup>−2.5</sup> ≈ 8.2% of its peak field ℰ₀ (the pulse's largest electric-field strength). It surges in the final quarter and snaps off at *t* = *T*.`

### 19. Line 190 — sentence
- **Before:** `Solving the cascade equation shows that the absorption probability again falls off as a Lorentzian in Δω, but twice as wide as the natural line: it drops to half at Δω = ±Γ<sub>tot</sub>, so its full width at half maximum is 2Γ<sub>tot</sub> (half-width Γ<sub>tot</sub>), because the photon's width and the atom's width add. In the app's units:`
- **After:** `Solving the cascade equation for a detuned photon gives the absorption probability. It again falls off as a Lorentzian in Δω, but twice as wide as the natural line. It drops to half at Δω = ±Γ<sub>tot</sub> (half-width Γ<sub>tot</sub>), so its full width at half maximum is 2Γ<sub>tot</sub>. The reason is that the photon's width and the atom's width add. In the app's units:`

### 20. Lines 204–206 — order/sentence
Line 206 repeats line 204 (64% vs 65.1%), points to "the two demos below" although a box comes first and line 276 introduces the same demos again, and runs several long sentences together. "(red-detuned, away from the higher *n* = 3 levels)" is opaque to tier 1 and does not affect any result; **this remark is dropped** (flagging it so you can veto).
- **Before (204):** `The numbers are symmetric because the formula depends only on `det`². The app's photon is truncated (Γ*T* = 5), and that changes them slightly: it gives 81.4% at `det = 1` and 65.1% at `det = −1.5`.`
- **After (204):** `The numbers are symmetric because the formula depends only on `det`². The app's photon is truncated (Γ*T* = 5), which changes them slightly: 81.4% at `det = 1` and 65.1% at `det = −1.5`, instead of 80% and 64%.`
- **Before (206):** `At `det = −1.5` (red-detuned, away from the higher *n* = 3 levels), the formula predicts about **64%** … *(In warm gas-phase spectra, thermal velocity spreads also add Gaussian **Doppler broadening** on top of this intrinsic **natural linewidth**.)*`
- **After (206):** `The two demos at the end of this section let you compare: for `1s → 2p,+1` the note reads 99.3% at `Detuning = 0` and about 65% at `Detuning = −1.5`. A classical Θ = π pulse ([Chapter 5](tut:05)) with the same envelope would leave only ~41% in 2p at this detuning. The classical pulse rotates the atom by a fixed angle, and detuning tilts that rotation off course. A single photon carries just one quantum, so there is no angle to over- or under-rotate. *(In warm gas-phase spectra, the spread of atomic and molecular speeds also adds Gaussian **Doppler broadening** on top of this **natural linewidth**.)*`

### 21. Line 213 (Level 1 box) — sentence
- **Before:** `Absorbing the photon needs two things to line up: the photon's own blend of frequencies and the range of frequencies the atom responds to. Both come from the same exponential fade, so both have the natural width. Detune the photon and the two blends slide apart; the tolerances add, so the absorption curve is a Lorentzian twice as wide as the natural line: it falls to half only when the photon is detuned by the full decay rate Γ.`
- **After:** `Absorbing the photon needs two blends of frequencies to line up: the photon's own, and the range the atom responds to. Both come from the same exponential fade, so both have the natural width. Detune the photon and the two blends slide apart. Their tolerances add, so the absorption curve is a Lorentzian twice as wide as the natural line. It falls to half only when the photon is detuned by the full decay rate Γ.`

---

## D. §6.3 What the animation shows, Branch match, entanglement

### 22. Line 320 — order (heading)
The heading still names the old order (projection → entanglement → mixed states). Since PR 13 the section leads with post-selection and the odds, then Branch match, with entanglement optional. Anchor unchanged; no other chapter quotes this heading text.
- **Before:** `## 6.3 Branch Projection, Atom–Photon Entanglement & Mixed States {#entanglement}`
- **After:** `## 6.3 What the Animation Shows: Post-Selection, Branch Match & Entanglement {#entanglement}`

### 23. Line 322 — sentence/order
A 60-word definition sentence with a nested parenthesis; post-selection is buried mid-paragraph; the reader is not told why Branch match is introduced here but explained only two subsections later.
- **Before:** `This section explains what the **Branch match** readout and the "conditioned" animation mean. **Branch match** is the fraction … The real odds of that outcome are printed in the note.`
- **After:** `This section explains two things you see in **Single photon** mode. First, the animation is **post-selected**: it keeps only the runs in which the photon was absorbed (the outcome we are interested in) and shows what the atom does in those runs. The real odds of that outcome are printed in the note below the controls. Second, the **Branch match** readout is the fraction of your chosen starting state and polarization that can take part in the chosen transition at all. It reads 100% when everything you set up can couple. It reads less when selection rules, an orbital far from resonance, or Zeeman splitting block part of the state or of the polarization. The animation shows only the part that can take part. The odds come first below, because they matter in every run; Branch match follows.`

### 24. Lines 325–328 — order/sentence
The lead-in says the bullets are what the odds are "computed from", but only the first bullet is a limit; the other two are outcomes. "Inelastic" is unexplained.
- **Before (325):** `The animation answers one question: *what does the electron do during this transition, given that it happened?* So it always ends 100% in the target state, and the real odds appear in the note below the controls. Those odds are computed from the cascade equation (§6.1) for the actual photon, detuning, and polarization:`
- **After (325):** `The animation answers one question: *what does the electron do during this transition, given that it happened?* So it always ends 100% in the target state. The note gives the real odds, computed from the cascade equation (§6.1) for the actual photon, detuning and polarization. It reports three things:`
- **Before (326):** `- **Branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub>.** The photon couples …`
- **After (326):** `- **The branching ratio Γ<sub>*b*</sub>/Γ<sub>tot</sub> caps the absorption.** The photon couples only through the channel back to your initial state, but the upper level drains through all of its channels while it fills. Most hydrogen levels above *n* = 2 have several channels, so even a perfect resonant photon is absorbed only partly.`
- **Before (327):** `- **Inelastic (Raman) scattering.** While excited, the atom can decay to a *different* lower level, emitting a different photon. This is the idea of Raman spectroscopy …`
- **After (327):** `- **Inelastic (Raman) scattering** is one way a run can end instead. *Inelastic* means the light comes out with a different energy. While excited, the atom can decay to a *different* lower level, emitting a different photon. This is the idea behind Raman spectroscopy in chemistry: a photon goes in, a photon of different energy comes out, and the sample is left in a different state. The note lists each level the atom can end in this way, with its probability.`
- **Before (328):** `- **Elastic outcome.** Otherwise the photon passes or is re-emitted, and the atom ends back where it started.`
- **After (328):** `- **The elastic outcome** is the other way. The photon passes by or is re-emitted with the same energy, and the atom ends back where it started.`

### 25. Line 330 (table header) — jargon
- **Before:** `| Transition (resonant, matched ε) | …`
- **After:** `| Transition (resonant, matched polarization) | …` (rest of the row unchanged)

### 26. Line 338 — other (redundancy)
H<sub>α</sub> is already named in §6.2 (line 169).
- **Before:** `(Lyman-β and H<sub>α</sub> in the table are names of spectral lines: Lyman-β is the ultraviolet 3p → 1s line, and H<sub>α</sub> is the red *n* = 3 → 2 line.)`
- **After:** `(Lyman-β is the name of the ultraviolet 3p → 1s line; H<sub>α</sub>, the red *n* = 3 → 2 line, was named in §6.2.)`

### 27. Lines 340–342 — order
Line 340 states the general rule abstractly ("can add up to more than 100%", "can exceed the shortfall") and line 342 then repeats it with the example. Put the worked example first (picture before rule), then the general statement once, then reciprocity in its own paragraph.
- **Before:** lines 340 and 342 (`"Absorbed" is the upper-level population … equally likely.` and `**Worked example, `1s → 3p`.** … (here 87.6% + 20.2% = 107.8%).`)
- **After** (three paragraphs, replacing both):
  `**Worked example, `1s → 3p`.** When the photon has fully arrived, 3p holds 87.6% of the probability. That number is a snapshot, not the final state. An excited atom decays on its own afterwards, and about 12% of 3p's decays go to 2s (the rest go back to 1s). The Raman column asks a different question: how likely is it that the atom *ever* ends in 2s? It counts the decays that happen while the photon is still arriving as well as the later decay of the excited atom. That probability is 20.2%.`

  `In general, "Absorbed" is the upper-level population when the photon has fully arrived. The Raman column counts every decay into another level, both while the photon is still arriving and afterwards. The two columns answer different questions. So they can add up to more than 100% (for `1s → 3p`, 87.6% + 20.2% = 107.8%), and a Raman number can exceed the shortfall in absorption.`

  `Notice that `1s → 3p` ends in 2s exactly as often as `2s → 3p` ends in 1s (both 20.2%). That is microscopic **reciprocity**: the Raman process from 1s to 2s and its reverse from 2s to 1s go through the same two couplings (1s–3p and 2s–3p), so they are equally likely.`

### 28. Line 364 — progression/jargon (main item)
Tier-1 main text that depends on the optional part: "one-photon Fock state, explained in the optional part at the end of this section", "no definite carrier phase", "the mixture described next" (the mixture is not described next; it is in the optional part). "dipole beats" is never defined; Chapter 1 calls them quantum beats. Keep the tier-1 content here, move the Fock-state / phase remark into the optional part (item 31).
- **Before:** `The displayed branch is drawn as a **coherent** superposition (with dipole beats), timed by the cascade model: the target weight follows \|*c*<sub>*e*</sub>(*t*)\|² normalized to its peak. A single photon (a one-photon Fock state, explained in the optional part at the end of this section) has no definite carrier phase, so the beat phase in the animation is one arbitrary choice; averaging the animation over all choices would cancel the beats and leave the mixture described next.`
- **After:** `The absorbed branch is drawn as a smooth (coherent) superposition of the starting and target orbitals, so the cloud sloshes back and forth with **quantum beats** ([Chapter 1, §1.3](tut:01)). The target weight grows on the schedule the cascade equation gives: \|*c*<sub>*e*</sub>(*t*)\|², scaled so that its peak is 100%.`

### 29. Lines 366–367 — jargon/sentence (main item)
Heading jargon ("Projects the Interacting Branch", "Bandwidth-Aware Branching"); body uses "2-photon cascades", "double excitations across degenerate or equally spaced Zeeman levels", "joint atom–photon state" (entanglement is only defined in the optional part), "non-resonant spectator orbitals" (spectator is defined only in the next paragraph), plus a 50-word sentence with an em dash. Heading has no anchor.
- **Before (366):** `### How the Simulator Projects the Interacting Branch (Bandwidth-Aware Branching)`
- **After (366):** `### Branch Match: Which Part of Your Set-Up Can Couple`
- **Before (367):** `In **Single photon** mode, only **one** photon quantum is exchanged … (and click **Match** beside the polarization chips whenever you want to snap **ε** to the transition's valid dipole polarization).`
- **After (367):** `In **Single photon** mode the atom and the light exchange exactly one photon, between the starting level and the target. So no second photon can lift the electron further, or step it on from one Zeeman sublevel to the next. You are still free to choose *any* starting superposition and *any* polarization vector **ε**. Often only part of that set-up can couple to the transition: selection rules, orbitals far from resonance, or Zeeman splitting can block the rest. The **Branch match** readout beneath **Wavepacket** tells you how much couples. Click **Match** beside the polarization chips to set **ε** to the polarization the transition needs.`

### 30. Lines 369–375 — sentence/jargon
- **Before (369):** `Around the chosen transition energy ω₀, the simulated wavepacket has spectral half-width `bw` = Γ<sub>sim</sub>/2 (…). The simulator checks, inside this band, which parts of your starting state and of your polarization can take part, and Branch match is the product of the two fractions. Four cases show how it works:`
- **After (369):** `The photon contains a spread of frequencies around the transition frequency ω₀. In the compressed animation its half-width is `bw` = Γ<sub>sim</sub>/2 (Γ<sub>sim</sub> is the compressed decay rate of [§6.2](tut:06#time-compression)). Inside this band the simulator checks which parts of your starting state, and which parts of your polarization, can take part. Branch match is the product of the two fractions. Four cases show how it works:`
- **Before (370):** `- **A spectator orbital.** A **spectator** is a part of the state that does not take part in the transition. Any part … A laser's **coherent state** (`Coherent EM wave`, explained in the optional part at the end of this section) keeps no record of the photon number, so it preserves the coherent `0.20 |2p⟩` spectator.`
- **After (370):** `- **A spectator orbital.** A **spectator** is a part of the starting state that does not take part in the transition, because it has no transition within `bw` of the chosen line. For example, drive `1s → 3p` starting from `0.98 |1s⟩ + 0.20 |2p⟩`. The `0.20 |2p⟩` part simply sits there while the photon passes it by (a Zeeman sublevel far off resonance at large *B*<sub>*z*</sub> behaves the same way). In the runs where the photon is absorbed, the atom must have been in 1s, which has weight `0.98² ≈ 96%`. So **Single photon** keeps only the active orbital (`|1s⟩ → |3p⟩`), and Branch match is about 96%. **Coherent EM wave** mode is different: a laser wave is practically unchanged by giving up one photon, so it keeps no record of the absorption, and the `0.20 |2p⟩` spectator stays in the superposition.`
- **Before (371):** `… Linear **x̂** = (σ⁺ + σ⁻)/√2 ([Chapter 3](tut:03)) matches **100%** and excites a genuine coherent `2p_x` superposition without over-rotating. When *B*<sub>*z*</sub> ≠ 0, this superposition **precesses** (its orientation turns around the field axis, the Larmor precession of [Chapter 2](tut:02)).`
- **After (371):** `- **Unresolved Zeeman levels** (*B*<sub>*z*</sub> = 0, or a weak field whose Zeeman splitting is much smaller than `bw`). All magnetic sublevels (*m* = −1, 0, +1) overlap in energy within the photon's spectrum. Linear **x̂** = (σ⁺ + σ⁻)/√2 ([Chapter 3](tut:03)) then matches **100%** and excites a genuine coherent `2p_x` superposition. When *B*<sub>*z*</sub> ≠ 0, this superposition **precesses**: its orientation turns around the field axis (the Larmor precession of [Chapter 2](tut:02)).` ("without over-rotating" dropped: a Rabi-pulse idea not needed here.)
- **Before (372):** `… The orthogonal **ε** (σ⁺ here) shows **0% match (blocked)**; linear **x̂** gives **Branch match = 50%** (if part of the electron state is also a non-interacting spectator, the two fractions multiply).`
- **After (372):** `- **Resolved Zeeman levels** (splitting well above `bw`, e.g. `1s → 2p, Δm = −1` at *B*<sub>*z*</sub> = 0.05 a.u. with `pol = x`). The σ⁺ line lies well outside `bw`, so the transition couples *only* to σ⁻. The opposite polarization (σ⁺ here) shows **0% match (blocked)**. Linear **x̂** is half σ⁻, so it gives **Branch match = 50%**. If part of the electron state is also a spectator, the two fractions multiply.`
- **Before (373):** `- **Handed stimulated emission** (e.g. …). Going from 2p,+1 to 1s the atom must give up one unit of angular momentum ([Chapter 4](tut:04)), so only σ⁺ light can stimulate the emission, never σ⁻: the transition couples only to σ⁺ on the way down.`
- **After (373):** `- **Stimulated emission picks one handedness** (e.g. `2p,+1 → 1s · stim. emit` with `pol = x`). Going from 2p,+1 to 1s the atom must give up one unit of angular momentum ([Chapter 4](tut:04)). So only σ⁺ light can stimulate this emission, never σ⁻: on the way down the transition couples only to σ⁺.`
- **Before (375):** `So instead of quietly boosting the photon, or drawing coherences that would vanish once the photon is ignored (see the optional part at the end of this section), `electron_orbitals.html` **keeps only the active part of the electron state and ε<sub>int</sub>** (the part of **ε** that couples) and animates only the **post-selected branch**: the runs in which the transition happened.`
- **After (375):** `So the app does not quietly strengthen the photon until everything couples. Nor does it draw a superposition that would vanish once the photon is ignored (the optional part at the end of this section explains why it would). Instead, `electron_orbitals.html` **keeps only the active part of the electron state and of ε**; that part of **ε** is called **ε**<sub>int</sub>. It animates only the **post-selected branch**: the runs in which the transition happened.`

### 31. Lines 377, 382 — sentence/jargon
- **Before (377):** `… These fields look huge next to a laboratory magnet, but the compressed 24-cycle photon is very broad in frequency (`bw` ≈ 6 × 10⁻³ a.u.): the 94 T field … about eight times `bw`. A real photon …`
- **After (377):** `The next two demos use fields above the 20 T lab range, so they switch on the *B*<sub>*z*</sub> slider's Toy range (11.8 kT and 94 T; [Chapter 9](tut:09) explains what fields that strong really do to the atom). These fields look huge next to a laboratory magnet. But the compressed 24-cycle photon is very broad in frequency (`bw` ≈ 6 × 10⁻³ a.u.). The 94 T field (*B*<sub>*z*</sub> = 0.0004 a.u.) separates the σ⁺ and σ⁻ lines by only about 6% of `bw`, while the 11.8 kT field (*B*<sub>*z*</sub> = 0.05 a.u.) separates them by about eight times `bw`. A real photon lasting millions of cycles is far narrower in frequency and would resolve a far smaller splitting.`
- **Demo caption (382) before:** `"… Branch match reads 50% (collapses → σ⁻), and the E(t) gizmo rotates cleanly as σ⁻."`
- **After:** `"… Branch match reads 50% (only the σ⁻ half of x couples), and the E(t) gizmo rotates cleanly as σ⁻."`

### 32. Lines 426 and 430 (optional part) — jargon + receives the moved text of item 28
- **Before (426):** `… Because in quantum electrodynamics (QED) the photon itself is a quantum object, and the atom becomes entangled with it.`
- **After (426):** `… Because in **quantum electrodynamics (QED)**, the quantum theory of light, the photon itself is a quantum object, and the atom becomes entangled with it.`
- **Before (430):** `… If instead we keep only the runs in which the photon was found in a particular way, the interference comes back (**quantum erasure**). The animation shows one coherent branch, the analogue of such a post-selected set.`
- **After (430):** `If we ignore the photon, the atom alone is no longer in a coherent superposition but in a **mixture**: excited with some probability, or in its starting state with some probability, with no definite relative phase and so no quantum beats. If instead we measure the photon in a suitable way and keep only the runs with one particular result, the interference comes back (**quantum erasure**). The animation shows one coherent branch, the analogue of such a post-selected set. Its beat phase is a choice: a single photon (a one-photon Fock state) has no definite wave phase, so the animation draws the beats with one arbitrary phase. Averaging the animation over all phases would cancel the beats and leave the mixture.`

### 33. Line 512 — sentence (Simulation Summary)
One dense callout of four long sentences that mixes tier-1 facts with the optional eraser analogy. Split into bullets; mark the eraser line optional. No content dropped.
- **Before:** `> **Simulation Summary:** **Branch match** (the electron-state fraction times the polarization fraction) selects … Stimulated emission (two photons) is shown the same way, without odds.`
- **After:**
  ```
  > **Simulation Summary:**
  > - **Branch match** (electron-state fraction × polarization fraction) picks out the part of the electron state and of **ε** that can couple (**ε**<sub>int</sub>).
  > - Within that part, the animation shows the **absorbed branch**, 100% by construction, drawn coherently and timed by the cascade model.
  > - The note reports how often that branch really happens (**Branch match** × cascade absorption, never more than Γ<sub>*b*</sub>/Γ<sub>tot</sub>) and where the atom ends otherwise.
  > - Stimulated emission (two photons) is shown the same way, without odds.
  > - *(Optional part.)* The coherent starting + target superposition drawn mid-pulse is the analogue of what the quantum-eraser (\|+⟩) runs would show; ignoring the photon instead would give the beat-free mixture.
  ```

---

## E. §6.4 Over-the-barrier ionization

### 34. Lines 518–520 — order (main item) / sentence
Line 518 talks about tearing the electron out, barriers and energy landscapes before line 520 defines ionization and the continuum. Define first, then ask the question. Also: em dashes, "literally", a 50-word sentence in 520.
- **Before:** paragraphs 518 (`In **Coherent EM wave** mode, why does cranking **Power** up—or squeezing … the electron can simply roll out.`) and 520 (`**Ionization** removes the electron … which is the subject of this section.`)
- **After** (three paragraphs, replacing both, in this order):
  `**Ionization** removes the electron from the atom (13.6 eV for 1s, the ionization energy from general chemistry). The freed electron is in the **continuum**: unbound states with energy above zero, whose energies form a continuous range instead of discrete levels. The readout `continuum / higher n` reports the probability that is no longer in any of the bound orbitals the app tracks. Most of it is ionized electron, plus a little in shells too high to list.`

  `Light can ionize in two ways. The electron can absorb photons whose total energy exceeds the ionization energy (**photoionization**; with several photons, **multiphoton ionization**). Or, in a strong enough field, the field itself can pull the electron out (**field ionization**). Field ionization is the subject of this section.`

  `In **Coherent EM wave** mode, why does raising **Power**, or squeezing a pulse into too few optical cycles, tear the electron out of the atom? Squeezing a π-pulse into a short time *T* demands a strong peak field ℰ₀ ([Chapter 5](tut:05)). A strong field tilts the electron's energy landscape. On one side, the nucleus's pull then leaves only a finite barrier. Above a threshold field, the top of that barrier drops below the orbital's energy, and the electron can simply roll out.`

### 35. Line 522 — sentence/progression
Atomic units are introduced in Chapter 1 §1.1, not Chapter 7 (a reference chapter); link the place they are taught. Split the 60-word sentence.
- **Before:** `*Notation:* ℰ₀ is the peak electric-field amplitude … in **atomic units** (the system of [Chapter 7](tut:07): 1 hartree = 27.2 eV, so *E*<sub>1</sub> = −½ hartree = −13.6 eV), with the nucleus held fixed. The result (see [Finding the barrier top and classical caveats](tut:06#box-obi-derivation)) is the **over-the-barrier ionization (OBI)** threshold field:`
- **After:** `*Notation:* ℰ₀ is the peak electric-field amplitude of the pulse (printed as E₀ in the app's readouts and in a few places below). *E*<sub>*n*</sub> = −1/(2*n*²) is always the **energy** of shell *n*, with the nucleus held fixed. Both are in **atomic units** ([Chapter 1, §1.1](tut:01); the conversions are collected in [Chapter 7](tut:07)): 1 hartree = 27.2 eV, so *E*<sub>1</sub> = −½ hartree = −13.6 eV. The result, derived in [Finding the barrier top and classical caveats](tut:06#box-obi-derivation), is the **over-the-barrier ionization (OBI)** threshold field:`

### 36. Line 526 — sentence
- **Before:** `… For the ground state (*n* = 1) the threshold is 1/16 a.u. ≈ 3.2 × 10¹⁰ V/m, the peak field of a laser of intensity about 1.4 × 10¹⁴ W/cm² (using …). Below this field the electron can still escape slowly by **tunnelling**, the quantum leak through a barrier it does not have the energy to climb; above it, it no longer has to tunnel: it can spill straight over the lowered barrier.`
- **After:** `The field is in atomic units: 1 a.u. of field = 5.142 × 10¹¹ V/m. For the ground state (*n* = 1) the threshold is 1/16 a.u. ≈ 3.2 × 10¹⁰ V/m. That is the peak field of a laser of intensity about 1.4 × 10¹⁴ W/cm² (using *I* = ½*c*ε₀ℰ₀², [Chapter 3, §3.4](tut:03)). Below this field the electron can still escape slowly by **tunnelling**, the quantum leak through a barrier it does not have the energy to climb. Above it, the electron does not need to tunnel: it can spill straight over the lowered barrier.` (1.4 × 10¹⁴ W/cm² rechecked: ½·c·ε₀·(3.214 × 10¹⁰)² = 1.37 × 10¹⁸ W/m².)

### 37. Line 598 → after line 528 — order
The 1/*n*⁴ scaling paragraph is main text about the result, but it sits after the three nested boxes, far from the formula. AGENTS §4: main text first, then boxes. Move it up to directly after the "classical estimate" paragraph (line 528), before the Level 1 box, and drop the exclamation marks and em dash. Numbers unchanged (1296/16 = 81; 30⁴ = 810 000; 7.7 × 10⁻⁸ × 5.142 × 10¹¹ = 3.97 × 10⁴ V/m).
- **Before (598):** `Notice the steep 1/*n*⁴ scaling! For *n* = 1, ℰ<sub>OBI</sub> = 1/16 ≈ 0.0625 a.u.; for *n* = 3, ℰ<sub>OBI</sub> = 1/1296 ≈ 7.72 × 10⁻⁴ a.u.—over 80 times lower! This is why … weaker than for the ground state.`
- **After (new position, after line 528):** `The 1/*n*⁴ scaling is steep. For *n* = 1, ℰ<sub>OBI</sub> = 1/16 ≈ 0.0625 a.u.; for *n* = 3, ℰ<sub>OBI</sub> = 1/1296 ≈ 7.72 × 10⁻⁴ a.u., over 80 times lower. This is why highly excited **Rydberg** atoms (very large *n*) are field-ionized by very weak fields. For *n* = 30 the classical threshold 1/(16 × 30⁴) ≈ 7.7 × 10⁻⁸ a.u. is only about 4 × 10⁴ V/m, some 800,000 (30⁴) times weaker than for the ground state.`
- **And** at the old position (before line 600) insert a subheading: `### Ionization in the App's Two Modes`

### 38. Line 536 (Level 1 box) — sentence
- **Before:** `- A larger orbital (bigger *n*) has its waterline much closer to the top (13.6 eV below it for 1s, only 3.4 eV for the second shell) and reaches farther out, where the tilt has pushed the landscape down more. So a far gentler tilt is enough, which is where the steep 1/*n*⁴ comes from.`
- **After:** `- A larger orbital (bigger *n*) has its waterline much closer to the top: only 3.4 eV below it for the second shell, against 13.6 eV for 1s. It also reaches farther out, where the tilt has pushed the landscape down more. So a far gentler tilt is enough, which is where the steep 1/*n*⁴ comes from.`

### 39. Line 600 — jargon/progression
"single-photon cascade + shell-local multipole continuity solver" is solver jargon from optional §6.5 in tier-1 main text; "bound–bound" and "takes 10⁶–10⁹ cycles" are unclear. The first demo below (2p → 3d single photon) is never mentioned in the text.
- **Before:** `**Single photon mode.** A true weak-field photon takes 10⁶–10⁹ cycles and never reaches ℰ<sub>OBI</sub>; compressing it into 24 visual cycles would exceed ℰ<sub>OBI</sub> if fed to a strong-field solver, so **Single photon** mode instead uses the **single-photon cascade + shell-local multipole continuity solver** (§6.5). An absorbed bound–bound photon has less energy than … with no spurious ionization from the time compression.`
- **After:** `**Single photon mode.** A real photon lasts 10⁶–10⁹ cycles, so its field is weak and never comes near ℰ<sub>OBI</sub>. Squeezed into 24 animation cycles, the same photon would need a field above ℰ<sub>OBI</sub> if it were fed to a strong-field solver. So **Single photon** mode uses a simpler solver that follows only the starting and target orbitals (the cascade solver of §6.5). A photon tuned to a transition between two bound levels has less energy than the ionization energy of the level it starts from, and there is no second photon to carry the electron further. So the model keeps *every* transition *n* = 1..7 bound, with no false ionization caused by the time compression. The first demo below, **Clean higher-shell single photon**, shows this.`

### 40. Line 602 — sentence/jargon
- **Before:** `**Coherent EM wave mode at Power 1 or below.** This mode uses the full radial-grid TDSE, which includes the continuum. `Power = 1` at the reference Duration for the transition (the shortest Duration at which a π-pulse stays ionization-safe, 54 cycles for `1s → 2p` at zero field) is the **shortest ionization-safe π-pulse** of [Chapter 5](tut:05), with an estimated continuum loss below about 0.6%. The **`1π`** …`
- **After:** `**Coherent EM wave mode at Power 1 or below.** This mode solves the full TDSE on a grid of points in space (§6.5), so it includes the continuum. Each transition has a reference Duration: the shortest Duration at which a π-pulse stays ionization-safe (54 cycles for `1s → 2p` at zero field). `Power = 1` at that Duration is the **shortest ionization-safe π-pulse** of [Chapter 5](tut:05), with an estimated continuum loss below about 0.6%. The **`1π`** button keeps Power at or below 1 by stretching the Duration when needed (the Duration slider runs from 4 to 400 cycles). In a magnetic field, each Δ*m* component of the light counts with its Zeeman-shifted photon energy.`

### 41. Line 604 — sentence (main item)
One ~80-word sentence chaining field strength, binding energy, photoelectric effect and REMPI. Adds one chemistry tie-in for REMPI (it is used to ionize molecules selectively for mass spectrometry — standard, and consistent with the Ch7 glossary entry); veto that clause if you prefer no additions.
- **Before:** `**Coherent EM wave mode above Power 1.** Cranking **Power** above 1 pushes ℰ₀ past that safe field and drives real **photoionization** into **`continuum / higher n`**, with an inline loss estimate in the note. In the **Strong-field ionization** demo below (…), ℰ₀ reaches ~10× ℰ<sub>OBI</sub>(2), and once amplitude reaches *n* = 2 (binding energy 3.401 eV), each further 10.204 eV photon exceeds its ionization threshold (just like the **photoelectric effect**!): two photons from 1s cross the 13.6 eV threshold through the real 2p resonance (**resonance-enhanced multiphoton ionization, REMPI**). Load the **Power = 1** demo first and then the **Power = 16** demo, and watch the `continuum / higher n` readout rise.`
- **After:** `**Coherent EM wave mode above Power 1.** Raising **Power** above 1 pushes ℰ₀ past the safe field. The pulse then drives real **photoionization**: probability flows into `continuum / higher n`, and the note gives an estimate of the loss. Take the **Strong-field ionization** demo below (`1s → 2p` at 10.204 eV, `Duration = 54`, `Power = 16`). Its peak field ℰ₀ reaches about 10× ℰ<sub>OBI</sub>(2). Once part of the electron is in *n* = 2, it is bound by only 3.401 eV, so one more 10.204 eV photon is enough to free it, as in the **photoelectric effect**. In total, two photons carry the electron from 1s past the 13.6 eV threshold, using the real 2p level as a stepping stone. This is **resonance-enhanced multiphoton ionization (REMPI)**, which chemists use to ionize chosen molecules for mass spectrometry. Load the **Power = 1** demo first and then the **Power = 16** demo, and watch the `continuum / higher n` readout rise.`

### 42. Line 609 (demo caption) — jargon
- **Before:** `"… in 24 cycles with zero OBI ionization (odds 99.3%: 3d,+2 decays only back to 2p,+1)."`
- **After:** `"… in 24 cycles with no ionization (odds 99.3%: 3d,+2 decays only back to 2p,+1)."`

---

## F. §6.5 Solvers (optional)

### 43. Line 686 (app-details box) — sentence
Parentheses inside parentheses, and "dress" is explained twice.
- **Before:** `This mode is a basis expansion. A real 1-photon wavepacket is extremely weak (ℰ₀ ≪ ℰ<sub>OBI</sub>), so the off-resonant parts of the coupling (the counter-rotating terms, … and couplings to other shells) barely shift or mix the levels during absorption or stimulated emission (they do not "dress" them, that is, shift the levels by mixing in other levels), and only the initial and target orbitals need to be kept:`
- **After:** `This mode is a basis expansion. A real 1-photon wavepacket is extremely weak (ℰ₀ ≪ ℰ<sub>OBI</sub>). So the off-resonant parts of the coupling barely shift or mix the levels during absorption or stimulated emission; in the jargon, they do not "dress" the levels. These parts are the counter-rotating terms, which oscillate at the sum of the two frequencies and average away (the rotating-wave approximation of [Chapter 5](tut:05#rwa)), and the couplings to other shells. Only the initial and target orbitals need to be kept:`

---

## G. Checked and left as is
- **Self-check tags.** Every **[Core]** question (1, 2, 5, 6, 7, P1, P2) is answerable from main text and Level 1 boxes, including after the moves above. Q3 and Q4 are correctly **[Stretch]**.
- **First-read callout** still matches the new §6.3 order.
- §6.1 Level 2/3 boxes and the §6.2 Level 2/3 boxes: dense but correct for tiers 2–3; not rewritten beyond item 14.
- §6.5 grid-solver box: app-details box, jargon is explained in place (Numerov, Crank–Nicolson, Runge–Kutta, Strang splitting, CAP); left alone.
- Forward pointers to §6.2/§6.3 inside §6.1 and to Chapter 9 in §6.3 are pointers, not dependencies: nothing in the main text needs them to make sense.

---

## Cross-chapter (not edited here)
1. **Chapter 1** — the "Atomic Units" subsection of §1.1 and §1.3 "Probability Density \|Ψ\|² & Quantum Beats" have no anchors. Adding `{#atomic-units}` and `{#quantum-beats}` would let Chapter 6 (items 28 and 35) and other chapters link the exact place instead of the whole chapter. Chapter 1 owner's call.
2. **Chapter 7 roadmap row for Chapter 6** (line 284) lists "**ε → ε**<sub>int</sub> projection" among its topics; if item 22/29 are approved, "Branch match (**ε → ε**<sub>int</sub>)" would match the new §6.3 wording. Cosmetic.
3. **Chapter 7 glossary** — if item 41's REMPI chemistry clause is approved, the glossary entry for REMPI could mention the same use; optional.
