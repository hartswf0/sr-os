# 🎬 Bass-Whitney Intro System

Every world in Rupture OS opens with an **8-second title sequence** inspired by **Saul Bass** and **John Whitney**—two masters who defined motion graphics and computational animation.

## The Fusion Strategy

**Saul Bass** (graphic metaphor) + **John Whitney** (parametric motion) = **Vertigo-style synthesis**

Each intro treats Bass emblems and type as the **grammar of metaphor** while Whitney curves provide the **grammar of timing**.

## Design Principles

### Saul Bass Essentials
- **Graphic Reduction**: Bold geometric shapes, 2-3 color palettes max
- **Kinetic Typography**: Text snaps, slides, and cuts along grid-aligned paths
- **Mood as Prologue**: Visual metaphor conditions audience affect before story begins
- **Poster Clarity**: Every frame reads instantly, even frozen

### John Whitney Essentials
- **Parametric Motion**: Lissajous curves `x = A·sin(at + δ)`, `y = B·sin(bt)`
- **Harmonic Progression**: Geometry and rhythm cohere as single compositional logic
- **Computed Periodicity**: Rational frequency ratios (3:2, 5:4) create closed figures
- **Analog-Digital Synthesis**: Motion-control precision meets algorithmic complexity

## World-Specific Implementations

### 🪞 MIRROR OS – "As Above, So Below"
**Visual Strategy**: Lissajous figure splits into dual circles

- **Stage 1** (0-0.3s): 3:2 Lissajous curve traces in cyan
- **Stage 2** (0.3-0.6s): Figure splits horizontally into two circles (outer/inner moons)
- **Stage 3** (0.6-1.0s): "MIRROR" slides from left, "OS" from right
- **Colors**: Cyan (#36cfc9) + Orange (#ff6b35)
- **Bass Element**: Split typography, high contrast
- **Whitney Element**: 3:2 harmonic ratio, phase drift

---

### ⏱️ TEMPO OS – "Speed Has Layers"
**Visual Strategy**: Concentric pulses build rhythmic stagger

- **Stage 1** (0-0.5s): Eight concentric circles pulse outward, alternating colors
- **Stage 2** (0.5-1.0s): Vertical bars slash in (Psycho-style), typography emerges
- **Colors**: Cyan (#36cfc9) + Purple (#b46cff)
- **Bass Element**: Slashing bars, linear cuts
- **Whitney Element**: Harmonic pulse waves, periodic motion

---

### 🔍 SCALE OS – "Infinite Zoom. Same Truth."
**Visual Strategy**: Logarithmic spiral expands from origin

- **Stage 1** (0-0.6s): Spiral draws outward with 5 complete turns
- **Stage 2** (0.6-1.0s): Typography scales up from 0.5x to 1x
- **Colors**: Orange (#ff6b35) + Gold (#ffaa00)
- **Bass Element**: Zoom typography, emblematic simplicity
- **Whitney Element**: Logarithmic spiral, mathematical expansion

---

### 🦅 MORPH OS – "Form Follows Mutation"
**Visual Strategy**: Triangle morphs to circle (parametric shape transformation)

- **Stage 1** (0-0.7s): 3-sided polygon gradually increases to 32 sides (circle)
- **Stage 2** (0.5-1.0s): Typography fades in above transforming shape
- **Colors**: Purple (#b46cff) + Orange (#ff6b35)
- **Bass Element**: Geometric transformation, symbolic shape
- **Whitney Element**: Parametric polygon morphing, computed vertices

---

### ⚡ ANOMALY OS – "Break the Rhythm—On Purpose"
**Visual Strategy**: Grid systematically fractures

- **Stage 1** (0-0.5s): Grid cells randomly disappear, building chaos
- **Stage 2** (0.5-1.0s): Typography renders with glitch (chromatic aberration)
- **Colors**: Magenta (#ff00ff) + Green (#00ff88)
- **Bass Element**: Grid breakdown, high-contrast disruption
- **Whitney Element**: Stochastic vs. deterministic motion tension

---

### 💡 LIGHT OS – "Walk the Metadata"
**Visual Strategy**: Radiating light beams disperse from center

- **Stage 1** (0-0.6s): 24 rays extend outward, alternating colors
- **Stage 2** (0.6-1.0s): Typography emerges from central glow
- **Colors**: Gold (#ffaa00) + Orange (#ff6b35)
- **Bass Element**: Radiating lines, poster-like clarity
- **Whitney Element**: Radial symmetry, periodic ray distribution

---

### 📚 ARCHIVE OS – "Capsule the Culture"
**Visual Strategy**: Blocks stack with chain links

- **Stage 1** (0-0.6s): Eight rectangular blocks stack vertically with connecting lines
- **Stage 2** (0.6-1.0s): Typography appears above completed stack
- **Colors**: Cyan (#36cfc9) + Gold (#ffaa00)
- **Bass Element**: Stacking emblem, layered construction
- **Whitney Element**: Vertical accumulation rhythm, linked motion

---

## Recording Intros

### Quick Start
1. Open `index.html` in browser
2. Click **🎬 Recorder** button (bottom-right corner)
3. Click **⬤ RECORD**
4. Select any world from the menu
5. Intro plays and records automatically
6. Video downloads as `.webm` file

### Technical Details
- **Format**: WebM (VP9 codec)
- **Resolution**: Full canvas size (typically 1920×1080)
- **Frame Rate**: 30 FPS
- **Duration**: Auto-stops after 12 seconds (8s intro + 4s buffer)
- **File Size**: ~2-5 MB per intro
- **Browser Support**: Chrome, Firefox, Edge (Safari requires flags)

### Controls
- **Click during intro**: Skip to world immediately
- **Stop button**: Manually end recording early
- **Status display**: Shows recording progress and frame count

### API
```javascript
// Manual control
startRecording();  // Begin capture
stopRecording();   // End and download

// GIF export (frame-by-frame)
startGIFCapture();
// ... intro plays ...
stopGIFCapture();  // Exports JSON with frame data
```

## Mathematical Reference

### Lissajous Curves
Used in **MIRROR OS** intro:

```
x(t) = A · sin(a·t + δ)
y(t) = B · sin(b·t)
```

- **a:b = 3:2** (rational ratio creates closed figure)
- **δ** (phase) controls figure rotation
- **A, B** (amplitudes) control size

### Spiral Equations
Used in **SCALE OS** intro:

```
r(θ) = a · e^(b·θ)  (logarithmic spiral)
x = r · cos(θ)
y = r · sin(θ)
```

- **b** controls tightness (0.1 = wide, 0.5 = tight)

## Design Philosophy

> **"Treat Bass as the grammar of metaphor, silhouette, type, and palette; treat Whitney as the grammar of parametric timing and harmonic motion; fuse them by binding a Bass emblem and kinetic type to a Whitney curve basis with a rational lock at the climax."**

Each intro:
1. **Opens** with pure geometric motion (Whitney)
2. **Develops** through shape transformation (Bass + Whitney)
3. **Climaxes** with typography reveal (Bass)
4. **Resolves** to memorable final composition (Bass)

## Style Guidelines

### What Makes a Good Bass-Whitney Intro

✅ **DO:**
- Use 2-3 colors maximum
- Keep shapes geometric and clean
- Let motion follow mathematical rules
- Make every frame poster-readable
- Build visual rhythm through stagger
- Lock to closed figures at climax
- Keep duration 6-10 seconds

❌ **DON'T:**
- Use gradients or complex textures
- Add unnecessary flourishes
- Randomize without purpose
- Hide typography in noise
- Break the color palette
- Extend beyond attention span

## Practical Applications

### For Your Own Projects

**To create a Bass-style emblem:**
1. Identify core metaphor (e.g., "reflection" → circles)
2. Reduce to 1-2 geometric shapes
3. Choose 2 contrasting colors
4. Design for instant recognition

**To add Whitney motion:**
1. Map shape parameters to sine waves
2. Choose rational frequency ratios (2:3, 3:4, 4:5)
3. Modulate phase for drift effect
4. Lock to closed figure at climax

**To integrate typography:**
1. Use bold sans-serif (Helvetica, Futura, Akzidenz)
2. Animate along linear paths (no curves)
3. Enter via snap, slide, or cut
4. Maintain grid alignment

## Study References

### Classic Examples
- **Vertigo** (1958): Bass direction + Whitney Lissajous spirals
- **Psycho** (1960): Slashing bars, split letterforms
- **North by Northwest** (1959): Green grid, kinetic type
- **Catalog** (1961): Whitney's analog motion-control demo
- **Arabesque** (1975): Whitney's digital harmonic fields

### Recommended Viewing
- Art of the Title: [Vertigo breakdown](https://www.artofthetitle.com/title/vertigo/)
- PBS: [Saul Bass documentary](https://www.pbssocal.org/shows/artbound/)
- Archive: [John Whitney films](https://www.youtube.com/results?search_query=john+whitney+catalog)

---

**Built with ⚡ rupture energy and 🎬 title sequence precision**
