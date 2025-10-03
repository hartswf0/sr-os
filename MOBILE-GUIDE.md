# 📱 Mobile Experience Guide

## Overview

Rupture OS now features a **fully responsive mobile interface** with gesture controls, collapsible menus, fullscreen mode, and touch-optimized interactions.

---

## Mobile Control Panel

### 🎛️ Three-Button Stack (Top-Right)

**☰ Menu Toggle**
- Opens/closes world selector sidebar
- Hamburger icon (three lines)
- Turns orange when menu is open
- Auto-hides menu after world selection

**⛶ Fullscreen Toggle**
- Enters/exits fullscreen mode
- Maximizes canvas for immersive experience
- Turns orange in fullscreen state
- Works on iOS, Android, and desktop

**ℹ Info Toggle**
- Shows/hides info panel
- Reveals world description and principles
- Turns orange when info is visible
- Repositioned for mobile (bottom-right)

---

## Gesture Controls

### Swipe Gestures

**Swipe Left (on menu)**
- Closes world selector
- Minimum 50px movement required
- Must be horizontal (not diagonal)
- Menu slides smoothly off-screen

**Swipe Right (anywhere)**
- Opens world selector if closed
- Edge swipe works from left side
- Quick access to world list

**Tap Outside Menu**
- Closes menu automatically
- Works when menu is open
- Ignores mobile control buttons
- Clean dismissal behavior

---

## Responsive Breakpoints

### Desktop (> 768px)
- Mobile controls hidden
- Menu always visible
- Traditional layout
- Hover effects active

### Tablet (≤ 768px)
- Mobile controls appear
- Menu slides in/out
- Touch-optimized spacing
- 85% width menu panel

### Phone Portrait (≤ 480px)
- Smallest font sizes
- Info panel repositioned to bottom
- 90% width menu
- Larger touch targets (45px buttons)

### Phone Landscape (≤ 768px landscape)
- Scrollable menu
- Compressed button sizes
- Max-height constraints
- Optimized for horizontal screens

---

## Touch Optimizations

### Minimum Touch Targets
Following Apple/Google accessibility guidelines:

```css
/* All buttons */
min-height: 44px  (W3C recommended)

/* World selector buttons */
min-height: 54px  (extra comfortable)

/* Sliders */
height: 44px      (easy thumb manipulation)
```

### Touch Feedback
- **Active state**: Scales down to 0.95 (press effect)
- **Ripple effect**: Implicit via transform
- **No tap highlight**: `-webkit-tap-highlight-color: transparent`
- **Touch manipulation**: `touch-action: manipulation` (prevents zoom)

### Smooth Animations
```javascript
transition: all 0.3s ease-in-out
```
- Menu slide: 300ms
- Button scale: 300ms
- Backdrop blur: 10px
- Shadow transitions: smooth

---

## Auto-Hide Behavior

### On Mobile (≤ 768px)

**Menu starts collapsed**
- Clean first impression
- Full canvas visibility
- Menu toggle glows to indicate availability

**Auto-collapse after selection**
- User taps world button
- Intro plays
- Menu slides away
- Hamburger icon resets

**Smart re-opening**
- Swipe right from edge
- Tap hamburger button
- Menu slides back in

---

## Orientation Handling

### Portrait → Landscape
- Camera aspect ratio updates
- Renderer resizes
- Menu becomes scrollable
- Info panel height constrained

### Landscape → Portrait
- Layout reflows
- Touch targets enlarge
- Info panel repositions
- Controls remain accessible

### Implementation
```javascript
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }, 100);
});
```

---

## Fullscreen API

### Browser Support
- ✅ Chrome/Edge (desktop + Android)
- ✅ Firefox (desktop + Android)
- ✅ Safari (desktop + iOS 16.4+)
- ✅ Opera (desktop + Android)

### Behavior
**Enter Fullscreen**
```javascript
document.documentElement.requestFullscreen()
```
- Hides browser UI
- Maximizes canvas
- Button turns orange

**Exit Fullscreen**
```javascript
document.exitFullscreen()
```
- Restores browser UI
- Button returns to normal
- ESC key also works

### iOS Notes
- Requires user gesture (tap)
- Not available on iOS < 16.4
- Works in Safari only
- May show permission prompt

---

## Control Panel States

### Visual States

**Default (Inactive)**
- Black background (80% opacity)
- Green border (#00ff88)
- Green icon
- Subtle glow shadow

**Hover (Desktop Only)**
- Lighter background
- Scale: 1.05
- Enhanced glow
- Smooth transition

**Active (Pressed)**
- Scale: 0.95
- Reduced shadow
- Immediate feedback
- Tactile response

**Toggle On**
- Background: rgba(0, 255, 136, 0.3)
- Border: Orange (#ff6b35)
- Icon: Orange
- Clear visual indicator

---

## Menu Panel Design

### Slide Animation
```css
transition: transform 0.3s ease-in-out;
transform: translateX(-100%);  /* Hidden */
transform: translateX(0);       /* Visible */
```

### Shadow & Backdrop
- **Box shadow**: 4px 0 20px rgba(0, 0, 0, 0.5)
- **Backdrop filter**: blur(10px) on buttons
- **Z-index**: 100 (menu), 1001 (controls)

### Collapsed State
- Off-screen left
- No pointer events
- Maintains scroll position
- Instant reappearance

---

## Button Layout Strategy

### Control Panel Vertical Stack
```
┌────────┐
│   ☰    │  Menu
├────────┤
│   ⛶    │  Fullscreen
├────────┤
│   ℹ    │  Info
└────────┘
```
- **Gap**: 10px between buttons
- **Position**: Fixed top-right
- **Offset**: 20px from edges
- **Column**: flex-direction: column

### Control Bar (Bottom)
```
┌───┬───┬───┬───┐
│ 1 │ 2 │ 3 │ 4 │  Two rows
├───┼───┼───┼───┤  on mobile
│ 5 │ 6 │ 7 │ 8 │
└───┴───┴───┴───┘
```
- **Wrap**: flex-wrap: wrap
- **Width**: 50% - 4px each
- **Gap**: 8px

---

## Accessibility Features

### Keyboard Support
- **Tab**: Navigate controls
- **Enter/Space**: Activate buttons
- **ESC**: Exit fullscreen, close intro

### Screen Readers
```html
<button title="Toggle Menu">☰</button>
<button title="Fullscreen">⛶</button>
<button title="Toggle Info">ℹ</button>
```
- Title attributes for context
- Semantic button elements
- Clear icon meanings

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```
(Can be added if needed)

---

## Performance Optimizations

### Passive Event Listeners
```javascript
{ passive: true }
```
- No preventDefault() calls
- Smoother scrolling
- Better frame rates
- Touch events only

### Touch Action
```css
touch-action: manipulation;
```
- Removes 300ms click delay
- Prevents double-tap zoom
- Improves responsiveness
- Standard modern approach

### Backdrop Filter
```css
backdrop-filter: blur(10px);
```
- Hardware accelerated
- Minimal performance impact
- Modern browser feature
- Graceful degradation

---

## Testing Checklist

### iPhone (Portrait)
- ✅ Menu slides smoothly
- ✅ Buttons are 44px+ tall
- ✅ Fullscreen works (iOS 16.4+)
- ✅ Swipe gestures respond
- ✅ Info panel doesn't cover controls

### iPhone (Landscape)
- ✅ Menu scrollable
- ✅ Controls remain accessible
- ✅ Canvas updates aspect ratio
- ✅ No horizontal overflow

### Android Phone
- ✅ Fullscreen toggles correctly
- ✅ Touch feedback visible
- ✅ No tap highlight flash
- ✅ Swipe closes menu

### Tablet
- ✅ Comfortable spacing
- ✅ Menu at 85% width
- ✅ Readable text sizes
- ✅ Easy touch targets

---

## Common Patterns

### Opening Menu Programmatically
```javascript
const selector = document.getElementById('world-selector');
selector.classList.remove('collapsed');
document.getElementById('menu-toggle').classList.add('active');
```

### Checking Mobile State
```javascript
if (window.innerWidth <= 768) {
    // Mobile behavior
}
```

### Manual Fullscreen Toggle
```javascript
if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
} else {
    document.exitFullscreen();
}
```

---

## Future Enhancements

### Potential Additions
- **Pinch-to-zoom**: Scale world view
- **Double-tap**: Quick fullscreen toggle
- **Three-finger swipe**: Switch between worlds
- **Haptic feedback**: Vibration on interactions (iOS Safari)
- **Install prompt**: PWA "Add to Home Screen"
- **Offline mode**: Service worker caching

### Known Limitations
- Fullscreen not on iOS < 16.4
- Backdrop blur degrades on older Android
- Swipe conflicts with browser navigation (edge case)

---

## Design Philosophy

**Mobile-First Thinking**
1. Touch targets must be accessible
2. Gestures should feel natural
3. Controls stay out of the way
4. One-handed operation preferred
5. Canvas is the star

**Progressive Enhancement**
- Works without JavaScript (HTML/CSS only)
- Graceful degradation on old browsers
- Feature detection for fullscreen
- No hard dependencies

**Performance Conscious**
- Passive listeners prevent jank
- Hardware-accelerated transforms
- Minimal repaints
- 60 FPS animations

---

**The result**: A mobile experience that feels **native**, **responsive**, and **immersive**—letting users explore impossible physics with intuitive touch controls and gesture-driven navigation.
