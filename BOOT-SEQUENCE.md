# 🖥️ Boot Sequence Experience

## Overview

The autoplay system now functions as a **cinematic boot loader** with terminal aesthetics, loading screens, and smooth transitions between worlds—inspired by BIOS/GRUB/systemd boot sequences.

---

## Complete Boot Flow

### 1. **INITIALIZING RUPTURE OS** (1.5s)
```
┌─────────────────────────────────────────────┐
│ > Initializing Bass-Whitney render engine  │
│ > Loading impossible physics constraints    │
│ > Mounting rupture subsystems               │
│ > Detecting hidden attractors               │
│ > Calibrating temporal anomalies            │
│ > Preparing cinematic transitions           │
│                                             │
│         INITIALIZING RUPTURE OS             │
│         ▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░               │
│                   73%                       │
│                                     [OK]    │
└─────────────────────────────────────────────┘
```

### 2. **LOADING [WORLD] OS** (1s per world)
```
┌─────────────────────────────────────────────┐
│ > Initializing Bass-Whitney render engine  │
│ > Loading impossible physics constraints    │
│ > Mounting rupture subsystems               │
│ > Detecting hidden attractors               │
│ > Calibrating temporal anomalies            │
│ > Preparing cinematic transitions           │
│                                             │
│              LOADING MIRROR OS              │
│         ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓               │
│                  100%                       │
│                                     [OK]    │
└─────────────────────────────────────────────┘
```

### 3. **World Intro Plays** (8s)
- Bass-Whitney-Billout cinematic intro
- Auto-animated sliders demonstrating mechanics
- Smooth fade out

### 4. **Repeat for Each World**
- MIRROR OS → TEMPO OS → SCALE OS → MORPH OS
- ANOMALY OS → LIGHT OS → ARCHIVE OS

### 5. **SYSTEM READY** (2s)
```
┌─────────────────────────────────────────────┐
│ > Initializing Bass-Whitney render engine  │
│ > Loading impossible physics constraints    │
│ > Mounting rupture subsystems               │
│ > Detecting hidden attractors               │
│ > Calibrating temporal anomalies            │
│ > Preparing cinematic transitions           │
│                                             │
│                SYSTEM READY                 │
│         ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓               │
│                  100%                       │
│                                     [OK]    │
└─────────────────────────────────────────────┘
```

**Total Duration**: ~90 seconds (7 worlds × 10s + boot screens)

---

## Terminal Aesthetic Elements

### Visual Components

**1. Dark Terminal Background**
```css
background: #0a0a0a
```
- Pure black with slight green tint
- Authentic CRT monitor feel

**2. Scanline Effect**
```
━━━━━━━━━━━━━━━━━━━━━━━━
━━━━━━━━━━━━━━━━━━━━━━━━
━━━━━━━━━━━━━━━━━━━━━━━━
```
- Horizontal lines every 4px
- 2% opacity green overlay
- Simulates CRT raster scan

**3. Terminal Border**
```
┌───────────────────────┐
│                       │
│      CONTENT          │
│                       │
└───────────────────────┘
```
- 3px green stroke (#00ff88)
- 20px margin from edges
- Clean box framing

**4. System Messages Log**
```
> Initializing Bass-Whitney render engine...
> Loading impossible physics constraints...
> Mounting rupture subsystems...
> Detecting hidden attractors...
> Calibrating temporal anomalies...
> Preparing cinematic transitions...
```
- Top-left corner
- 12px Courier New monospace
- 50% opacity green
- Appears progressively (typewriter effect)

**5. Main Status Message**
```
INITIALIZING RUPTURE OS
```
- Center screen
- 42px bold Courier New
- Full brightness green
- Fades in over 500ms

**6. Progress Bar**
```
▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░
```
- 400px wide, 8px tall
- 20% opacity background
- Full brightness fill
- Glowing leading edge
- Percentage below (16px)

**7. Glowing Progress Edge**
```
     ░░▓▓▓ ← Gradient glow
```
- 20px gradient on leading edge
- Fades from 0% → 80% → 0%
- Animates with progress
- Simulates CRT phosphor persistence

**8. Blinking Cursor**
```
LOADING MIRROR OS█
```
- 15×35px rectangle
- Top-right of message
- 500ms blink cycle
- Classic terminal cursor

**9. Status Indicator**
```
[LOADING...]  →  [OK]
```
- Bottom-right corner
- 14px Courier New
- Orange while loading
- Green when complete

---

## Color Palette

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| **Primary** | Bright Green | `#00ff88` | Borders, text, bars |
| **Background** | Near Black | `#0a0a0a` | Terminal background |
| **Scanlines** | Faint Green | `rgba(0, 255, 136, 0.02)` | CRT effect |
| **Log Text** | Dim Green | `rgba(0, 255, 136, 0.5)` | System messages |
| **Loading** | Amber | `#ffaa00` | In-progress status |
| **Bar BG** | Transparent | `rgba(0, 255, 136, 0.2)` | Progress track |

---

## Timing Breakdown

### Full Sequence (~90 seconds)

```
0:00 - 0:01.5   INITIALIZING RUPTURE OS
0:01.5 - 0:02.5   LOADING MIRROR OS
0:02.5 - 0:10.5   Mirror OS Intro
0:10.5 - 0:11.5   LOADING TEMPO OS
0:11.5 - 0:19.5   Tempo OS Intro
0:19.5 - 0:20.5   LOADING SCALE OS
0:20.5 - 0:28.5   Scale OS Intro
0:28.5 - 0:29.5   LOADING MORPH OS
0:29.5 - 0:37.5   Morph OS Intro
0:37.5 - 0:38.5   LOADING ANOMALY OS
0:38.5 - 0:46.5   Anomaly OS Intro
0:46.5 - 0:47.5   LOADING LIGHT OS
0:47.5 - 0:55.5   Light OS Intro
0:55.5 - 0:56.5   LOADING ARCHIVE OS
0:56.5 - 1:04.5   Archive OS Intro
1:04.5 - 1:06.5   SYSTEM READY
```

**Per-World Breakdown:**
- 1s loading screen
- 8s cinematic intro
- 1s fade/transition
- = 10s total per world

---

## Boot Screen States

### Loading State (progress < 100%)
- System messages appearing sequentially
- Progress bar filling left-to-right
- Glowing leading edge effect
- Blinking cursor active
- Status: `[LOADING...]` (orange)
- Percentage counting up

### Complete State (progress = 100%)
- All system messages visible
- Progress bar full
- No glow effect
- Cursor stopped blinking
- Status: `[OK]` (green)
- Percentage shows 100%

---

## System Messages

### Standard Messages
```javascript
[
    '> Initializing Bass-Whitney render engine...',
    '> Loading impossible physics constraints...',
    '> Mounting rupture subsystems...',
    '> Detecting hidden attractors...',
    '> Calibrating temporal anomalies...',
    '> Preparing cinematic transitions...'
]
```

These messages:
- Appear progressively during load
- Reference actual system components
- Feel technical but accessible
- Build anticipation

---

## Button Design

### Boot Sequence Button

**Default State**
```
┌────────────────────────┐
│   ▶ BOOT SEQUENCE      │
└────────────────────────┘
```
- Bright green background (#00ff88)
- Black text (#0a0a0a)
- Courier New bold font
- 100% width

**Active/Running State**
```
┌────────────────────────┐
│   ⏹ HALT SYSTEM        │
└────────────────────────┘
```
- Dark background (#333)
- Orange border/text (#ff6b35)
- Stop icon changes to square
- Shows during boot

### Container Style
```
┌─────────────────────────────────┐
│  ▶ BOOT SEQUENCE                │
│  ⏹ HALT SYSTEM (hidden)         │
│                                  │
│  7 worlds • ~90 seconds          │
│  Boot loader aesthetic           │
└─────────────────────────────────┘
```
- Green tinted background (10% opacity)
- Green border (#00ff88)
- Courier New label
- Duration info

---

## Implementation Details

### Boot Screen Function
```javascript
function showBootScreen(message, duration, callback) {
    // 1. Display intro canvas
    // 2. Animate progress from 0 → 100%
    // 3. Show system messages progressively
    // 4. Render progress bar with glow
    // 5. Blink cursor
    // 6. Update status indicator
    // 7. Call callback when complete
}
```

### Autoplay Flow
```javascript
startAutoplay()
  → showBootScreen('INITIALIZING RUPTURE OS')
    → playNextInAutoplay()
      → showBootScreen('LOADING MIRROR OS')
        → [Click world button]
          → [8s intro plays]
            → playNextInAutoplay()
              → ... (repeat for each world)
                → showBootScreen('SYSTEM READY')
                  → [Hide canvas]
```

### Stop Mechanism
```javascript
stopAutoplay()
  → autoplayEnabled = false
  → bootSequenceActive = false
  → introCanvas.style.display = 'none'
```

---

## Interaction Behavior

### User Can Interrupt
**Click anywhere on boot screen:**
- Skips current loading screen
- Jumps to next world
- Does NOT stop full sequence

**Click "HALT SYSTEM" button:**
- Immediately stops boot sequence
- Hides intro canvas
- Resets autoplay state
- Returns control to user

### Automatic Progression
- No user input required
- Seamless transitions
- Maintains timing precision
- Loops through all 7 worlds

---

## Visual Inspiration

### Reference Sources

**Unix/Linux Boot**
- GRUB bootloader aesthetics
- systemd initialization messages
- Terminal green-on-black
- Progressive status updates

**Retro Computing**
- Apple II boot screen
- Commodore 64 load messages
- Amiga Kickstart sequence
- MS-DOS loading

**Movie UIs**
- Alien (1979) - MU/TH/UR interface
- WarGames (1983) - WOPR terminal
- The Matrix (1999) - Green code
- Tron (1982) - Digitization sequence

---

## Performance Considerations

### RequestAnimationFrame Loop
```javascript
function animateBootScreen() {
    // Render at 60 FPS
    // Calculate progress based on elapsed time
    // Update all visual elements
    if (t < 1) requestAnimationFrame(animateBootScreen);
}
```

**Benefits:**
- Smooth 60 FPS animations
- Synchronized with display refresh
- Battery-efficient (pauses when hidden)
- No setTimeout/setInterval jank

### Canvas Efficiency
- Single canvas reused for all screens
- No DOM manipulation during animation
- Hardware-accelerated rendering
- Minimal memory allocation

---

## Accessibility Notes

### Visual Only
- Currently no screen reader support for boot messages
- Could add live region announcements
- Progress percentage is visible

### Skip Functionality
- Click to skip individual screens
- Button to halt entire sequence
- Keyboard support (ESC to exit)

### Motion Sensitivity
- Consider adding `prefers-reduced-motion` support
- Could shorten durations
- Could skip scan line effects

---

## Future Enhancements

### Possible Additions

**1. Sound Effects**
```
boot.wav    - System initialization beep
load.wav    - Hard drive seek sound
ready.wav   - Completion chime
```

**2. Error Messages**
```
> WARNING: Temporal anomaly detected
> ERROR: Attractor not found, retrying...
> NOTICE: Hidden parameter discovered
```

**3. Randomized Messages**
```javascript
const randomMessages = [
    '> Defragmenting spacetime...',
    '> Optimizing quantum entanglement...',
    '> Reticulating splines...'
];
```

**4. Boot Options Menu**
```
1. Standard Boot
2. Safe Mode (no intros)
3. Diagnostic Mode
```

**5. Console Access**
```
Press [C] for terminal access
```

---

## Comparison: Before vs After

### Before (Simple Autoplay)
❌ Abrupt world switches  
❌ No context between transitions  
❌ Generic "play all" button  
❌ No visual feedback during loading  
❌ Inconsistent timing

### After (Boot Sequence)
✅ Smooth loading screens between worlds  
✅ Terminal aesthetic provides context  
✅ "BOOT SEQUENCE" sets expectations  
✅ Progress bars + system messages  
✅ Precise, predictable timing  
✅ Cinematic director mode  
✅ Professional OS simulation

---

**The Result**: A **90-second cinematic journey** through all seven worlds that feels like watching a system boot up, initialize impossible physics engines, and load each rupture module—transforming autoplay from a simple playlist into an immersive **boot loader experience**! 🖥️✨
