# RUPTURE OS – Six Impossible Worlds

**Think the unthinkable *inside* the rupture.**

An interactive Three.js experience implementing six principle-driven worlds, each designed to help visitors explore impossible physics, hidden patterns, and ontological breaks through direct manipulation and multi-modal interaction.

## 🌍 The Six Worlds

### 🪞 MIRROR OS – "As Above, So Below"
**Theme:** Reflection, resonance, and phase-locking between dual realities.

**Six Principles Implemented:**
1. **Surface the Invisible**: Twin-camera minimap shows outer/inner moon views; phase-scope displays angular delta as circular oscilloscope
2. **Overcome Cognitive Limits**: Binaural beats render phase-delta as sound (440 Hz modulated by phase)
3. **Multiple Modes**: Press `M` for Symbolic Mode with live GLSL AST overlay
4. **Rapid What-If**: Twin-strength slider (0→2) reveals hidden attractor at 1.37 (third ghost moon emerges)
5. **Link Perspectives**: Drag phase-scope trace to scrub 3D scene; moons follow bidirectionally
6. **Abstract & Generalize**: Export Mirror-DNA as 200-byte compressed phase-delta curve patch

**Controls:**
- `M` - Toggle Symbolic Mode
- Mouse - Orbit camera
- Twin-strength slider - Adjust reflection coefficient

---

### ⏱️ TEMPO OS – "Speed Has Layers"
**Theme:** Time dilation, relativity, and tempo as physical layer.

**Six Principles Implemented:**
1. **Surface the Invisible**: Iso-chrone shells (translucent bubbles) show time-dilation radius around each turtle
2. **Overcome Cognitive Limits**: Chromatic aberration maps to time-dilation (slow regions = prismatic)
3. **Multiple Modes**: Press `T` for Tempo-Score (highway becomes musical staff)
4. **Rapid What-If**: BPM slider (60→180) retimes all turtles; at 137 BPM shells resonate and merge
5. **Link Perspectives**: Scrubbing playhead seeks simulation; dragging turtles updates notation
6. **Abstract & Generalize**: Export tempo-score as MIDI + JSON patch

**Controls:**
- `T` - Toggle Tempo-Score Mode
- BPM slider - Adjust global tempo
- Arrow keys - Navigate

---

### 🔍 SCALE OS – "Infinite Zoom. Same Truth."
**Theme:** Fractal self-similarity, scale invariance, and zoom mechanics.

**Six Principles Implemented:**
1. **Surface the Invisible**: Fractal ruler shows log-scale (meters → Planck lengths); color cycles per octave
2. **Overcome Cognitive Limits**: Force-feedback slider uses haptics (heavy rattle = inside fractal)
3. **Multiple Modes**: Press `Z` for Z-order Mandelbrot map view
4. **Rapid What-If**: Zoom-velocity slider; negative values reveal negative mass (trucks float like balloons)
5. **Link Perspectives**: Drag camera path in Z-order to scrub 3D camera; scroll draws path
6. **Abstract & Generalize**: Export camera path as 512-byte fractal signature

**Controls:**
- `Z` - Toggle Z-order view
- Scroll - Zoom in/out
- Zoom velocity slider - Negative = anti-gravity effect

---

### 🦅 MORPH OS – "Form Follows Mutation"
**Theme:** Genetic mutation, evolutionary attractors, morphological state-space.

**Six Principles Implemented:**
1. **Surface the Invisible**: Morph-graph plots bird/human likeness in 2D; click anywhere to morph to coordinates
2. **Overcome Cognitive Limits**: Scent mapping via WebXR (bird=pine, human=coffee; 50% blend = griffin)
3. **Multiple Modes**: Press `G` for Genome Mode (64 allele sliders unwrap creature DNA)
4. **Rapid What-If**: Mutation-rate slider (0→1); at 0.07 discovers stable griffin attractor
5. **Link Perspectives**: Drag allele slider → animates morph-graph dot; drag dot → updates sliders
6. **Abstract & Generalize**: Export 64-byte genome NFT; paste into ArchiveOS to drive book-spine shapes

**Controls:**
- `G` - Toggle Genome Mode
- Morph slider - Transform bird ↔ human
- Mutation slider - Random genetic drift
- Click graph - Jump to morph state

---

### ⚡ ANOMALY OS – "Break the Rhythm—On Purpose"
**Theme:** Intentional chaos, rupture mechanics, entropy visualization.

**Six Principles Implemented:**
1. **Surface the Invisible**: Rupture-meter (circular gauge) fills as local entropy increases
2. **Overcome Cognitive Limits**: Thermal camera false-color (ruptures glow red with heat of impossibility)
3. **Multiple Modes**: Press `R` for Recipe Mode (card-based anomaly rules like Uno)
4. **Rapid What-If**: Rupture-density slider; at 0.42 lane shatters into voxel cubes (phase-change)
5. **Link Perspectives**: Drag recipe card → updates meter; spawn rupture → adds card
6. **Abstract & Generalize**: Export recipe deck as JSON; paste into TempoOS to drive rhythm breaks

**Controls:**
- `R` - Toggle Recipe Mode
- Click - Spawn rupture
- Rupture-density slider - Auto-spawn rate

---

### 💡 LIGHT OS – "Walk the Metadata"
**Theme:** Metadata as spatial architecture, EXIF as physical structure.

**Six Principles Implemented:**
1. **Surface the Invisible**: EXIF ribbons (3D bar-charts) visualize ISO, aperture, GPS as you walk through
2. **Overcome Cognitive Limits**: Wind force maps to metadata density (WebXR fan blows harder in dense regions)
3. **Multiple Modes**: Press `D` for Data-Mode (beam unfolds into spreadsheet)
4. **Rapid What-If**: Privacy slider (0→1); at 0.95 beam cracks and rooms collapse (data fragility)
5. **Link Perspectives**: Edit spreadsheet cell → updates ribbon; walk through ribbon → updates cell
6. **Abstract & Generalize**: Export redacted schema as JSON-LD signature

**Controls:**
- `D` - Toggle Data Mode
- Walk buttons - Navigate through metadata rooms
- Privacy slider - Redact fields

---

### 📚 ARCHIVE OS – "Capsule the Culture"
**Theme:** Provenance chains, blockchain visualization, curatorial power.

**Six Principles Implemented:**
1. **Surface the Invisible**: 3D blockchain blocks hover above books; click to trace full history
2. **Overcome Cognitive Limits**: Chain-length maps to exoskeleton weight (longer = heavier to lift)
3. **Multiple Modes**: Press `C` for Curator Mode (shelf becomes draggable timeline)
4. **Rapid What-If**: Fork-depth slider; at 0.5 books duplicate into conflicting versions (schismatic test)
5. **Link Perspectives**: Drag book in timeline → updates chain; edit chain → moves book
6. **Abstract & Generalize**: Export Merkle root; paste into MirrorOS to drive twin-consensus

**Controls:**
- `C` - Toggle Curator Mode
- Click books - Highlight provenance chain
- Fork-depth slider - Create timeline splits

---

## 🎯 Design Philosophy

Each world follows **six cognitive principles** for exploratory interaction:

1. **Surface the Invisible** - Make hidden relationships visible and tangible
2. **Overcome Cognitive Limits** - Use multi-modal feedback (sound, haptics, scent)
3. **Multiple Modes** - Toggle between spatial and symbolic representations
4. **Rapid What-If** - Live parameter exploration reveals hidden attractors
5. **Link Perspectives** - Bidirectional coupling between views
6. **Abstract & Generalize** - Export patches to remix laws across worlds

## 🚀 Getting Started

Simply open `index.html` in a modern web browser (Chrome, Firefox, Safari, Edge).

**No build process required.** All dependencies loaded via CDN.

## 📦 Project Structure

```
sr-os/
├── index.html          # Main entry point with UI
├── core.js             # Three.js engine & world loader
├── mirror-os.js        # Mirror world implementation
├── tempo-os.js         # Tempo world implementation
├── scale-os.js         # Scale world implementation
├── morph-os.js         # Morph world implementation
├── anomaly-os.js       # Anomaly world implementation
├── light-os.js         # Light world implementation
├── archive-os.js       # Archive world implementation
└── README.md           # This file
```

## 🎨 Features

- **Modular Architecture**: Each world is self-contained
- **Mobile-Friendly**: Responsive design with touch controls
- **Print-Friendly**: CSS optimized for PDF export
- **Real-Time Physics**: 60fps Three.js rendering
- **Export Systems**: Copy DNA, genomes, signatures to clipboard
- **Cross-World Remixing**: Patches work across different worlds

## 🔧 Technical Stack

- **Three.js r128** - 3D rendering
- **Vanilla JavaScript** - No framework dependencies
- **HTML5 Canvas** - 2D overlays (minimap, phase-scope)
- **CSS3** - Modern responsive layout

## 🎮 Interaction Patterns

- **Click** - Select objects, spawn ruptures
- **Drag** - Manipulate graphs, timelines, parameters
- **Keyboard** - Mode switching (M, T, Z, G, R, D, C)
- **Sliders** - Real-time parameter exploration
- **Export Buttons** - Copy patches to clipboard

## 🌌 Philosophical Foundation

> "The goal is to let the visitor **think the unthinkable** *inside* the rupture, not just look at it."

Each world is a **component** where the on-canvas simulation is **static behavior** that gets **exploded** through interactive manipulation. Visitors don't just observe impossible physics—they **inhabit** and **remix** them.

## 📝 License

Open source. Remix freely. Break the rhythm on purpose.

---

**Built with ⚡ rupture energy**
