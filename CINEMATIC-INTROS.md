# 🎬 Cinematic Intro System

## Show, Don't Tell

Every intro now **demonstrates the world's mechanics visually** through **auto-animating sliders** that reveal hidden attractors and impossible physics. No static text—pure visual storytelling.

---

## Enhanced Intro Breakdown

### 🪞 MIRROR OS – Ghost Moon Discovery
**Mechanic Shown**: Twin-Strength slider reveals hidden attractor

**Visual Sequence**:
1. Reflection appears before object (Billout twist)
2. Both moons fade in
3. **Twin-Strength slider** auto-animates from 0 → 2
4. At **1.37**: Third ghost moon materializes with golden glow
5. Title appears in ghost moon color

**Cinematic Elements**:
- Slider thumb moves smoothly across track
- Live value display updates: `Twin-Strength: 1.37`
- Ghost moon pulses when discovered
- Color shifts from cyan to orange at trigger point

---

### ⏱️ TEMPO OS – Shell Resonance
**Mechanic Shown**: BPM slider hits resonance frequency

**Visual Sequence**:
1. Empty iso-chrone shells appear first
2. **BPM slider** auto-animates from 60 → 137
3. Turtles fade into their shells
4. At **137 BPM**: Shells turn gold and pulse rhythmically
5. Harmonic resonance visualized

**Cinematic Elements**:
- Live BPM counter: `BPM: 137`
- Color change from purple to gold at resonance
- Pulsing shell radius synced to beat
- Label highlights when resonant

---

### 🔍 SCALE OS – Negative Mass Revealed
**Mechanic Shown**: Zoom velocity slider demonstrates anti-gravity

**Visual Sequence**:
1. Fractal ruler appears (color-coded by scale)
2. Three trucks roll onto desert
3. **Zoom Velocity slider** auto-animates from -1 → +1
4. When **negative**: Trucks float upward like balloons
5. Balloon strings appear connecting them

**Cinematic Elements**:
- Zero-point marker on slider track
- Color shifts: Purple (negative) → Orange (positive)
- Truck transformation: solid → ghost purple
- Floating height proportional to velocity
- Live readout: `Zoom Velocity: -0.73`

---

### 🦅 MORPH OS – Griffin Discovery
**Mechanic Shown**: Mutation rate slider finds stable attractor

**Visual Sequence**:
1. Bird creature appears in sky
2. **Mutation Rate slider** auto-animates from 0 → 0.15
3. Wings gradually transform to fingers
4. At **0.07**: Griffin state (50/50) discovered
5. Golden ring pulses around creature

**Cinematic Elements**:
- Creature color shifts: Cyan (bird) → Flesh (human)
- Wing → Finger transformation mid-slider
- Golden highlight ring at 0.07
- Pulsing outline when griffin found
- Display: `Mutation Rate: 0.070`

---

### ⚡ ANOMALY OS – Lane Shattering
**Mechanic Shown**: Rupture density slider triggers phase change

**Visual Sequence**:
1. Clean bowling lane with perspective
2. **Rupture Density slider** auto-animates from 0 → 0.7
3. At **0.42**: Lane shatters into voxel cubes
4. Cubes scatter with random offsets
5. Color shifts to magenta/purple chaos

**Cinematic Elements**:
- Lane dissolves in real-time
- Voxel explosion based on density
- Color: Magenta (stable) → Orange (shattering)
- Random cube distribution
- Display: `Rupture Density: 0.42`

---

### 💡 LIGHT OS – Data Fragility
**Mechanic Shown**: Privacy slider erases metadata

**Visual Sequence**:
1. Light beam descends with EXIF data blocks
2. **Privacy Level slider** auto-animates from 0 → 1
3. EXIF blocks fade as privacy increases
4. At **0.95**: Beam cracks with orange lightning
5. Metadata disappears completely

**Cinematic Elements**:
- Block opacity inversely tied to privacy
- Beam integrity visualized
- Crack lines appear at 0.95
- Color: Gold (intact) → Orange (cracking)
- Display: `Privacy Level: 0.95`

---

### 📚 ARCHIVE OS – Timeline Fork
**Mechanic Shown**: Fork-depth slider creates conflicting versions

**Visual Sequence**:
1. Books stack with provenance chains above
2. **Fork Depth slider** auto-animates from 0 → 1
3. At **0.5**: Each book duplicates into ghost version
4. Fork lines connect original to duplicate
5. Parallel timelines visualized

**Cinematic Elements**:
- Books clone with offset position
- Ghost transparency increases with fork depth
- Y-shaped fork connector lines
- Color: Cyan (unified) → Gold (forking)
- Display: `Fork Depth: 0.50`

---

## Slider Design System

### Visual Components
```
┌─────────────────────────────────────┐
│ Label: Parameter: Value       ◄─────┼─── Color shifts at threshold
├─────────────────────────────────────┤
│ ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░░░  ⚪   │
└─────────────────────────────────────┘
  ↑              ↑                ↑
  Track       Fill bar         Thumb
```

### Standard Positioning
- **Location**: Top-right corner (280px from edge)
- **Width**: 200px track
- **Height**: 8px bar, 12px radius thumb
- **Label**: Bold Courier, 14px, above slider
- **Fade-in**: First 2× slider duration

### Color Palette
| State | Track | Fill | Threshold |
|-------|-------|------|-----------|
| **MIRROR** | Cyan 30% | Cyan | Orange (1.37) |
| **TEMPO** | Purple 30% | Purple | Gold (137 BPM) |
| **SCALE** | Orange 30% | Purple/Orange | Purple (negative) |
| **MORPH** | Purple 30% | Purple | Gold (0.07) |
| **ANOMALY** | Magenta 30% | Magenta | Orange (0.42) |
| **LIGHT** | Gold 30% | Gold | Orange (0.95) |
| **ARCHIVE** | Cyan 30% | Cyan | Gold (0.5) |

---

## Timing Architecture

### Universal Pattern
```
0.0 - 0.1s:  Scene establishes (Billout baseline)
0.1 - 0.3s:  Objects appear
0.3 - 0.4s:  Slider fades in
0.4 - 0.75s: Slider auto-animates
      └─ Threshold hit triggers visual change
0.75 - 0.85s: Effect completes
0.85 - 1.0s:  Title reveal
```

### Easing Functions
- **Slider motion**: Linear (shows precise value changes)
- **Object fades**: `min(t * 2, 1)` (quick reveal)
- **Threshold effects**: Immediate trigger (no easing)
- **Title**: `(t - 0.85) / 0.15` (smooth fade)

---

## Interaction Design

### Auto-Animation Benefits
1. **No user input required** – Pure cinematic experience
2. **Guaranteed discovery** – Every viewer sees the magic moment
3. **Precise timing** – Synchronized with music/beats
4. **Educational** – Shows exact threshold values
5. **Recordable** – Perfect for video capture

### Skip Functionality
- **Click anywhere** → Skip to world immediately
- **ESC key** → Return to selector
- Intro canvas overlays everything (z-index: 1000)

---

## Visual Demonstration Principles

### 1. Parameter Visibility
Every slider shows:
- **Current value** (live updating)
- **Range** (visual track length)
- **Threshold** (color change marker)
- **Effect** (visual consequence)

### 2. Cause-Effect Clarity
```
Slider Position → Immediate Visual Change
    ↓
0.07 mutation → Griffin appears
137 BPM → Shells resonate
-0.5 velocity → Trucks float
```

### 3. Threshold Discovery
Magical moments are **unmistakable**:
- Color shifts (subtle → dramatic)
- New objects appear (ghost moon, cracks, forks)
- Motion changes (pulses, floats, shatters)
- Label highlights (threshold reached!)

---

## Integration with Bass-Whitney-Billout

### Bass Elements
- **Poster clarity**: Every frame is screenshot-worthy
- **Typography**: Bold titles reveal at end
- **Color reduction**: 2-3 hues max per intro

### Whitney Elements
- **Parametric motion**: Sliders follow computed paths
- **Harmonic timing**: Effects sync to mathematical ratios
- **Precision**: Exact threshold values displayed

### Billout Elements
- **Deadpan reveal**: Effects appear calmly
- **Single twist**: One impossible moment per intro
- **Exact framing**: Sliders positioned with precision

---

## Technical Implementation

### Slider Rendering
```javascript
// Standard pattern
const sliderT = Math.min((t - startTime) / duration, 1);
const value = minValue + sliderT * (maxValue - minValue);

// Track
ctx.fillStyle = 'rgba(color, 0.3)';
ctx.fillRect(x, y, 200, 8);

// Fill
const fillWidth = ((value - min) / (max - min)) * 200;
ctx.fillStyle = color;
ctx.fillRect(x, y, fillWidth, 8);

// Thumb
ctx.arc(x + fillWidth, y + 4, 12, 0, Math.PI * 2);

// Label
ctx.fillText(`Parameter: ${value.toFixed(2)}`, x, y - 10);
```

### Threshold Detection
```javascript
const isAtThreshold = Math.abs(value - target) < tolerance;
if (isAtThreshold) {
    // Trigger visual effect
    ctx.fillStyle = highlightColor;
    // Show special state
}
```

---

## Autoplay Experience

With **▶ AUTOPLAY ALL**:
- 7 intros × 8 seconds = **56 seconds of pure cinema**
- Each slider demonstrates its world's core mechanic
- Perfect for recording → social media
- No interaction needed → pure spectacle

---

## Success Metrics

An intro succeeds when:
1. ✅ **Slider is obvious** – Viewer immediately understands control
2. ✅ **Value is readable** – Exact numbers displayed clearly
3. ✅ **Threshold is dramatic** – Magical moment is unmissable
4. ✅ **Effect is clear** – Visual consequence is obvious
5. ✅ **World is teased** – Viewer wants to explore interactively

---

**The result**: Title sequences that **teach through showing**, revealing each world's impossible physics through elegant, auto-animated demonstrations that are both educational and cinematic.
