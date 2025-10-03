// INTRO SEQUENCES – Bass + Whitney + Billout Fusion
// Saul Bass: graphic reduction, kinetic typography, 2-3 color palettes
// John Whitney: Lissajous curves, parametric motion, harmonic progression
// Guy Billout: deadpan surrealism, single impossible twist, poster clarity

const introCanvas = document.createElement('canvas');
let introCtx = null;
let introActive = false;
let introStartTime = 0;
let currentIntro = null;
let autoplayEnabled = false;
let autoplayQueue = [];
let autoplayIndex = 0;

function initIntroSystem() {
    introCanvas.id = 'intro-canvas';
    introCanvas.style.position = 'fixed';
    introCanvas.style.top = '0';
    introCanvas.style.left = '0';
    introCanvas.style.width = '100vw';
    introCanvas.style.height = '100vh';
    introCanvas.style.zIndex = '1000';
    introCanvas.style.display = 'none';
    introCanvas.style.background = '#000';
    document.body.appendChild(introCanvas);
    
    introCanvas.width = window.innerWidth;
    introCanvas.height = window.innerHeight;
    introCtx = introCanvas.getContext('2d');
}

function playIntro(worldName, callback) {
    introActive = true;
    introStartTime = Date.now();
    currentIntro = worldName;
    introCanvas.style.display = 'block';
    
    const introDuration = 8000; // 8 seconds
    
    function animateIntro() {
        if (!introActive) return;
        
        const elapsed = Date.now() - introStartTime;
        const t = Math.min(elapsed / introDuration, 1);
        
        introCtx.fillStyle = '#000';
        introCtx.fillRect(0, 0, introCanvas.width, introCanvas.height);
        
        switch(worldName) {
            case 'mirror': renderMirrorIntro(t); break;
            case 'tempo': renderTempoIntro(t); break;
            case 'scale': renderScaleIntro(t); break;
            case 'morph': renderMorphIntro(t); break;
            case 'anomaly': renderAnomalyIntro(t); break;
            case 'light': renderLightIntro(t); break;
            case 'archive': renderArchiveIntro(t); break;
        }
        
        if (t < 1) {
            requestAnimationFrame(animateIntro);
        } else {
            endIntro(callback);
        }
    }
    
    animateIntro();
}

function endIntro(callback) {
    introActive = false;
    introCanvas.style.display = 'none';
    if (callback) callback();
}

// MIRROR OS Intro: Show twin-strength slider revealing ghost moon at 1.37
function renderMirrorIntro(t) {
    const w = introCanvas.width;
    const h = introCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    const skyColor = '#1a3a52';
    const waterColor = '#0d1f2d';
    const moonColor = '#ffffcc';
    const reflectColor = '#ffa366';
    const ghostColor = '#ff6b35';
    
    // Sky
    const gradient = introCtx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, skyColor);
    gradient.addColorStop(0.5, '#2a4a62');
    gradient.addColorStop(1, waterColor);
    introCtx.fillStyle = gradient;
    introCtx.fillRect(0, 0, w, h);
    
    // Horizon
    introCtx.strokeStyle = '#3a5a72';
    introCtx.lineWidth = 2;
    introCtx.beginPath();
    introCtx.moveTo(0, cy);
    introCtx.lineTo(w, cy);
    introCtx.stroke();
    
    // Stage 1 (0-0.3): Reflection appears first
    if (t > 0.1) {
        const appear = Math.min((t - 0.1) / 0.2, 1);
        introCtx.globalAlpha = appear;
        introCtx.fillStyle = reflectColor;
        introCtx.beginPath();
        introCtx.arc(cx, cy + 120, 60, 0, Math.PI * 2);
        introCtx.fill();
        introCtx.globalAlpha = 1;
    }
    
    // Stage 2 (0.3-0.5): Moon appears
    if (t > 0.3) {
        const moonAppear = Math.min((t - 0.3) / 0.2, 1);
        introCtx.globalAlpha = moonAppear;
        introCtx.fillStyle = moonColor;
        introCtx.beginPath();
        introCtx.arc(cx, cy - 120, 60, 0, Math.PI * 2);
        introCtx.fill();
        introCtx.fillStyle = reflectColor;
        introCtx.beginPath();
        introCtx.arc(cx, cy + 120, 60, 0, Math.PI * 2);
        introCtx.fill();
        introCtx.globalAlpha = 1;
    }
    
    // Stage 3 (0.5-0.85): Animated slider reveals ghost moon
    if (t > 0.5) {
        const sliderT = Math.min((t - 0.5) / 0.35, 1);
        const sliderValue = sliderT * 2; // 0 to 2
        
        // Slider UI (cinematic)
        const sliderX = w - 280;
        const sliderY = 80;
        
        introCtx.globalAlpha = Math.min(sliderT * 2, 1);
        
        // Slider track
        introCtx.fillStyle = 'rgba(54, 207, 201, 0.3)';
        introCtx.fillRect(sliderX, sliderY, 200, 8);
        
        // Slider fill
        introCtx.fillStyle = '#36cfc9';
        introCtx.fillRect(sliderX, sliderY, sliderValue * 100, 8);
        
        // Slider thumb
        introCtx.fillStyle = '#fff';
        introCtx.beginPath();
        introCtx.arc(sliderX + sliderValue * 100, sliderY + 4, 12, 0, Math.PI * 2);
        introCtx.fill();
        
        // Label
        introCtx.font = 'bold 14px "Courier New"';
        introCtx.fillStyle = '#36cfc9';
        introCtx.textAlign = 'left';
        introCtx.fillText(`Twin-Strength: ${sliderValue.toFixed(2)}`, sliderX, sliderY - 10);
        
        // Ghost moon appears at 1.37
        if (sliderValue > 1.3) {
            const ghostAlpha = Math.min((sliderValue - 1.3) / 0.2, 1);
            introCtx.globalAlpha = ghostAlpha * 0.7;
            introCtx.fillStyle = ghostColor;
            introCtx.beginPath();
            introCtx.arc(cx + 150, cy - 60, 45, 0, Math.PI * 2);
            introCtx.fill();
            
            // Glow effect
            introCtx.globalAlpha = ghostAlpha * 0.3;
            introCtx.beginPath();
            introCtx.arc(cx + 150, cy - 60, 65, 0, Math.PI * 2);
            introCtx.fill();
        }
        
        introCtx.globalAlpha = 1;
    }
    
    // Stage 4 (0.85-1.0): Title reveal
    if (t > 0.85) {
        const textT = (t - 0.85) / 0.15;
        introCtx.globalAlpha = textT;
        introCtx.font = 'bold 72px "Helvetica Neue", Arial';
        introCtx.fillStyle = ghostColor;
        introCtx.textAlign = 'center';
        introCtx.fillText('MIRROR', cx, h - 80);
        introCtx.globalAlpha = 1;
    }
}

// TEMPO OS Intro: BPM slider auto-animates to 137, shells resonate
function renderTempoIntro(t) {
    const w = introCanvas.width;
    const h = introCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    const roadColor = '#4a4a4a';
    const lineColor = '#e8c547';
    const shellColor1 = '#36cfc9';
    const shellColor2 = '#b46cff';
    
    introCtx.fillStyle = '#87ceeb';
    introCtx.fillRect(0, 0, w, cy);
    
    introCtx.fillStyle = roadColor;
    introCtx.beginPath();
    introCtx.moveTo(cx - 300, cy);
    introCtx.lineTo(cx - 100, h);
    introCtx.lineTo(cx + 100, h);
    introCtx.lineTo(cx + 300, cy);
    introCtx.closePath();
    introCtx.fill();
    
    for (let i = 0; i < 8; i++) {
        const y = cy + (i / 8) * (h - cy);
        const width = 10 + i * 2;
        introCtx.fillStyle = lineColor;
        introCtx.fillRect(cx - width / 2, y, width, 20);
    }
    
    // Shells appear early
    if (t > 0.1) {
        const shellT = Math.min((t - 0.1) / 0.2, 1);
        for (let i = 0; i < 3; i++) {
            const y = cy + 80 + i * 100;
            const radius = 40 + i * 15;
            introCtx.strokeStyle = i % 2 === 0 ? shellColor1 : shellColor2;
            introCtx.lineWidth = 3;
            introCtx.globalAlpha = shellT * 0.5;
            introCtx.beginPath();
            introCtx.arc(cx - 80 + i * 80, y, radius, 0, Math.PI * 2);
            introCtx.stroke();
        }
        introCtx.globalAlpha = 1;
    }
    
    // BPM slider auto-animates (0.3-0.75)
    if (t > 0.3) {
        const sliderT = Math.min((t - 0.3) / 0.45, 1);
        const bpm = 60 + sliderT * 77; // 60 to 137
        
        const sliderX = w - 280;
        const sliderY = 80;
        
        introCtx.globalAlpha = Math.min(sliderT * 2, 1);
        
        // Slider track
        introCtx.fillStyle = 'rgba(180, 108, 255, 0.3)';
        introCtx.fillRect(sliderX, sliderY, 200, 8);
        
        // Slider fill
        const fillWidth = ((bpm - 60) / 120) * 200;
        introCtx.fillStyle = '#b46cff';
        introCtx.fillRect(sliderX, sliderY, fillWidth, 8);
        
        // Slider thumb
        introCtx.fillStyle = '#fff';
        introCtx.beginPath();
        introCtx.arc(sliderX + fillWidth, sliderY + 4, 12, 0, Math.PI * 2);
        introCtx.fill();
        
        // Label with pulse at 137
        const isResonant = Math.abs(bpm - 137) < 1;
        introCtx.font = 'bold 14px "Courier New"';
        introCtx.fillStyle = isResonant ? '#ffaa00' : '#b46cff';
        introCtx.textAlign = 'left';
        introCtx.fillText(`BPM: ${Math.round(bpm)}`, sliderX, sliderY - 10);
        
        // Shells resonate at 137 BPM
        if (isResonant) {
            const pulse = Math.sin(t * 30) * 0.3 + 0.7;
            for (let i = 0; i < 3; i++) {
                const y = cy + 80 + i * 100;
                const radius = (40 + i * 15) * pulse;
                introCtx.strokeStyle = '#ffaa00';
                introCtx.lineWidth = 5;
                introCtx.globalAlpha = 0.8;
                introCtx.beginPath();
                introCtx.arc(cx - 80 + i * 80, y, radius, 0, Math.PI * 2);
                introCtx.stroke();
            }
        }
        
        introCtx.globalAlpha = 1;
    }
    
    // Turtles appear
    if (t > 0.5) {
        const turtleT = Math.min((t - 0.5) / 0.25, 1);
        for (let i = 0; i < 3; i++) {
            const y = cy + 80 + i * 100;
            introCtx.fillStyle = i % 2 === 0 ? shellColor1 : shellColor2;
            introCtx.globalAlpha = turtleT;
            introCtx.fillRect(cx - 95 + i * 80, y - 8, 30, 16);
            introCtx.globalAlpha = 1;
        }
    }
    
    // Title
    if (t > 0.85) {
        const textT = (t - 0.85) / 0.15;
        introCtx.globalAlpha = textT;
        introCtx.font = 'bold 72px "Helvetica Neue", Arial';
        introCtx.fillStyle = '#b46cff';
        introCtx.textAlign = 'center';
        introCtx.fillText('TEMPO', cx, h - 80);
        introCtx.globalAlpha = 1;
    }
}

// SCALE OS Intro: Zoom velocity slider showing negative mass (trucks float)
function renderScaleIntro(t) {
    const w = introCanvas.width;
    const h = introCanvas.height;
    
    const gradient = introCtx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, '#ffd89b');
    gradient.addColorStop(0.4, '#ffc470');
    gradient.addColorStop(1, '#c2b280');
    introCtx.fillStyle = gradient;
    introCtx.fillRect(0, 0, w, h);
    
    const horizon = h * 0.55;
    introCtx.strokeStyle = '#aa9070';
    introCtx.lineWidth = 2;
    introCtx.beginPath();
    introCtx.moveTo(0, horizon);
    introCtx.lineTo(w, horizon);
    introCtx.stroke();
    
    // Fractal ruler (left side)
    if (t > 0.1) {
        const rulerT = Math.min((t - 0.1) / 0.3, 1);
        for (let i = 0; i < 8; i++) {
            const y = 100 + i * 50;
            const hue = (Math.log2(i + 1) % 1) * 360;
            introCtx.fillStyle = `hsl(${hue}, 70%, 50%)`;
            introCtx.globalAlpha = rulerT;
            introCtx.fillRect(40, y, 25, 35);
        }
        introCtx.globalAlpha = 1;
    }
    
    // Trucks appear
    const numTrucks = 3;
    if (t > 0.2) {
        for (let i = 0; i < numTrucks; i++) {
            const truckT = Math.min((t - 0.2 - i * 0.1) / 0.2, 1);
            if (truckT > 0) {
                const x = w/2 - 150 + i * 150;
                introCtx.globalAlpha = truckT;
                introCtx.fillStyle = '#ff6b35';
                introCtx.fillRect(x - 20, horizon - 20, 40, 20);
                introCtx.fillStyle = '#333';
                introCtx.fillRect(x - 10, horizon - 10, 8, 8);
                introCtx.fillRect(x + 2, horizon - 10, 8, 8);
                introCtx.globalAlpha = 1;
            }
        }
    }
    
    // Zoom velocity slider (0.4-0.8)
    if (t > 0.4) {
        const sliderT = Math.min((t - 0.4) / 0.4, 1);
        const velocity = -1 + sliderT * 2; // -1 to +1
        
        const sliderX = w - 280;
        const sliderY = 100;
        
        introCtx.globalAlpha = Math.min(sliderT * 2, 1);
        
        // Slider track
        introCtx.fillStyle = 'rgba(255, 107, 53, 0.3)';
        introCtx.fillRect(sliderX, sliderY, 200, 8);
        
        // Center marker (zero point)
        introCtx.fillStyle = '#666';
        introCtx.fillRect(sliderX + 100, sliderY - 5, 2, 18);
        
        // Slider fill
        const fillWidth = (velocity + 1) * 100;
        introCtx.fillStyle = velocity < 0 ? '#b46cff' : '#ff6b35';
        introCtx.fillRect(sliderX, sliderY, fillWidth, 8);
        
        // Slider thumb
        introCtx.fillStyle = '#fff';
        introCtx.beginPath();
        introCtx.arc(sliderX + fillWidth, sliderY + 4, 12, 0, Math.PI * 2);
        introCtx.fill();
        
        // Label
        introCtx.font = 'bold 14px "Courier New"';
        introCtx.fillStyle = velocity < -0.3 ? '#b46cff' : '#ff6b35';
        introCtx.textAlign = 'left';
        introCtx.fillText(`Zoom Velocity: ${velocity.toFixed(2)}`, sliderX, sliderY - 10);
        
        // Negative velocity = trucks float like balloons!
        if (velocity < -0.3) {
            for (let i = 0; i < numTrucks; i++) {
                const x = w/2 - 150 + i * 150;
                const floatHeight = Math.abs(velocity) * 150;
                const y = horizon - 20 - floatHeight;
                
                introCtx.globalAlpha = 0.8;
                introCtx.fillStyle = '#b46cff';
                introCtx.fillRect(x - 20, y, 40, 20);
                introCtx.fillStyle = '#8855bb';
                introCtx.fillRect(x - 10, y + 5, 8, 8);
                introCtx.fillRect(x + 2, y + 5, 8, 8);
                
                // Balloon string
                introCtx.strokeStyle = '#b46cff';
                introCtx.lineWidth = 2;
                introCtx.beginPath();
                introCtx.moveTo(x, y + 20);
                introCtx.lineTo(x, y + floatHeight);
                introCtx.stroke();
            }
        }
        
        introCtx.globalAlpha = 1;
    }
    
    // Title
    if (t > 0.85) {
        const textT = (t - 0.85) / 0.15;
        introCtx.globalAlpha = textT;
        introCtx.font = 'bold 72px "Helvetica Neue", Arial';
        introCtx.fillStyle = '#ff6b35';
        introCtx.textAlign = 'center';
        introCtx.fillText('SCALE', w/2, h - 80);
        introCtx.globalAlpha = 1;
    }
}

// MORPH OS Intro: Shape transformation
function renderMorphIntro(t) {
    const w = introCanvas.width;
    const h = introCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    const color1 = '#b46cff';
    const color2 = '#ff6b35';
    
    // Whitney + Bass: Triangle morphs to circle
    const morphProgress = Math.min(t / 0.7, 1);
    const sides = 3 + morphProgress * 29; // 3 to 32 sides
    const radius = 150;
    
    if (t < 0.7) {
        introCtx.strokeStyle = color1;
        introCtx.fillStyle = color2;
        introCtx.globalAlpha = 0.3;
        introCtx.lineWidth = 5;
        
        introCtx.beginPath();
        for (let i = 0; i <= sides; i++) {
            const angle = (i / sides) * Math.PI * 2 - Math.PI / 2;
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            if (i === 0) introCtx.moveTo(x, y);
            else introCtx.lineTo(x, y);
        }
        introCtx.closePath();
        introCtx.fill();
        introCtx.globalAlpha = 1;
        introCtx.stroke();
    }
    
    // Typography
    if (t > 0.5) {
        const textT = (t - 0.5) / 0.5;
        introCtx.font = 'bold 90px Arial';
        introCtx.fillStyle = color2;
        introCtx.globalAlpha = textT;
        introCtx.fillText('MORPH', cx - 140, cy - 200);
        introCtx.font = '25px Arial';
        introCtx.fillStyle = '#fff';
        introCtx.fillText('FORM FOLLOWS MUTATION', cx - 180, cy - 150);
        introCtx.globalAlpha = 1;
    }
}

// ANOMALY OS Intro: Glitch breaks
function renderAnomalyIntro(t) {
    const w = introCanvas.width;
    const h = introCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    const color1 = '#ff00ff';
    const color2 = '#00ff88';
    
    // Bass: Grid with breaks
    if (t < 0.5) {
        const gridSize = 40;
        const progress = t / 0.5;
        
        for (let x = 0; x < w; x += gridSize) {
            for (let y = 0; y < h; y += gridSize) {
                if (Math.random() > progress * 0.7) {
                    introCtx.strokeStyle = Math.random() > 0.5 ? color1 : color2;
                    introCtx.strokeRect(x, y, gridSize, gridSize);
                }
            }
        }
    }
    
    // Typography with glitch
    else {
        const textT = (t - 0.5) / 0.5;
        
        // Glitchy multiple renders
        for (let i = 0; i < 3; i++) {
            const offset = (1 - textT) * 20;
            introCtx.font = 'bold 90px Arial';
            introCtx.fillStyle = [color1, color2, '#fff'][i];
            introCtx.globalAlpha = 0.5;
            introCtx.fillText('ANOMALY', cx - 180 + offset * (i - 1), cy + offset * (i - 1));
        }
        introCtx.globalAlpha = 1;
        
        if (textT > 0.5) {
            introCtx.font = '25px Arial';
            introCtx.fillStyle = '#fff';
            introCtx.fillText('BREAK THE RHYTHM', cx - 130, cy + 60);
        }
    }
}

// LIGHT OS Intro: Ray dispersion
function renderLightIntro(t) {
    const w = introCanvas.width;
    const h = introCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    const color1 = '#ffaa00';
    const color2 = '#ff6b35';
    
    // Bass: Radiating lines
    if (t < 0.6) {
        const rayCount = 24;
        const progress = t / 0.6;
        
        for (let i = 0; i < rayCount; i++) {
            const angle = (i / rayCount) * Math.PI * 2;
            const length = progress * 400;
            
            introCtx.strokeStyle = i % 2 === 0 ? color1 : color2;
            introCtx.lineWidth = 6;
            introCtx.beginPath();
            introCtx.moveTo(cx, cy);
            introCtx.lineTo(
                cx + Math.cos(angle) * length,
                cy + Math.sin(angle) * length
            );
            introCtx.stroke();
        }
    }
    
    // Typography
    else {
        const textT = (t - 0.6) / 0.4;
        introCtx.font = 'bold 90px Arial';
        introCtx.fillStyle = color1;
        introCtx.globalAlpha = textT;
        introCtx.fillText('LIGHT', cx - 100, cy);
        introCtx.font = '25px Arial';
        introCtx.fillStyle = '#fff';
        introCtx.fillText('WALK THE METADATA', cx - 140, cy + 60);
        introCtx.globalAlpha = 1;
    }
}

// ARCHIVE OS Intro: Stacking blocks
function renderArchiveIntro(t) {
    const w = introCanvas.width;
    const h = introCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    const color1 = '#36cfc9';
    const color2 = '#ffaa00';
    
    // Bass: Stacking rectangles (books/blocks)
    if (t < 0.6) {
        const blocks = 8;
        const blockHeight = 40;
        const progress = t / 0.6;
        
        for (let i = 0; i < blocks * progress; i++) {
            const y = cy + 200 - i * (blockHeight + 5);
            introCtx.fillStyle = i % 2 === 0 ? color1 : color2;
            introCtx.fillRect(cx - 100, y, 200, blockHeight);
            
            // Chain link
            if (i > 0) {
                introCtx.strokeStyle = '#fff';
                introCtx.lineWidth = 2;
                introCtx.beginPath();
                introCtx.moveTo(cx, y + blockHeight);
                introCtx.lineTo(cx, y + blockHeight + 5);
                introCtx.stroke();
            }
        }
    }
    
    // Typography
    else {
        const textT = (t - 0.6) / 0.4;
        introCtx.font = 'bold 90px Arial';
        introCtx.fillStyle = color2;
        introCtx.globalAlpha = textT;
        introCtx.fillText('ARCHIVE', cx - 170, cy - 100);
        introCtx.font = '25px Arial';
        introCtx.fillStyle = '#fff';
        introCtx.fillText('CAPSULE THE CULTURE', cx - 160, cy - 50);
        introCtx.globalAlpha = 1;
    }
}

// MORPH OS: Mutation rate slider discovers griffin at 0.07
function renderMorphIntro(t) {
    const w = introCanvas.width, h = introCanvas.height, cx = w/2, cy = h/2;
    const gradient = introCtx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, '#e0f7ff');
    gradient.addColorStop(1, '#b3e5fc');
    introCtx.fillStyle = gradient;
    introCtx.fillRect(0, 0, w, h);
    
    // Clouds
    introCtx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    introCtx.beginPath();
    introCtx.arc(200, 80, 40, 0, Math.PI * 2);
    introCtx.arc(240, 75, 50, 0, Math.PI * 2);
    introCtx.fill();
    
    // Mutation slider (0.3-0.75)
    if (t > 0.3) {
        const sliderT = Math.min((t - 0.3) / 0.45, 1);
        const mutation = sliderT * 0.15; // 0 to 0.15
        
        const sliderX = w - 280;
        const sliderY = 100;
        
        introCtx.globalAlpha = Math.min(sliderT * 2, 1);
        
        introCtx.fillStyle = 'rgba(180, 108, 255, 0.3)';
        introCtx.fillRect(sliderX, sliderY, 200, 8);
        
        const fillWidth = (mutation / 0.15) * 200;
        introCtx.fillStyle = '#b46cff';
        introCtx.fillRect(sliderX, sliderY, fillWidth, 8);
        
        introCtx.fillStyle = '#fff';
        introCtx.beginPath();
        introCtx.arc(sliderX + fillWidth, sliderY + 4, 12, 0, Math.PI * 2);
        introCtx.fill();
        
        const isGriffin = Math.abs(mutation - 0.07) < 0.01;
        introCtx.font = 'bold 14px "Courier New"';
        introCtx.fillStyle = isGriffin ? '#ffaa00' : '#b46cff';
        introCtx.textAlign = 'left';
        introCtx.fillText(`Mutation Rate: ${mutation.toFixed(3)}`, sliderX, sliderY - 10);
        
        // Creature morphs based on mutation
        const birdness = Math.max(0, 1 - mutation * 10);
        const humanness = Math.min(1, mutation * 10);
        
        // Body
        introCtx.fillStyle = `rgb(${54 + humanness * 200}, ${207 - humanness * 80}, ${201 - humanness * 50})`;
        introCtx.globalAlpha = 0.8;
        introCtx.beginPath();
        introCtx.ellipse(cx, cy, 60, 80, 0, 0, Math.PI * 2);
        introCtx.fill();
        
        // Wings/Arms
        if (birdness > 0.5) {
            introCtx.strokeStyle = '#b46cff';
            introCtx.lineWidth = 4;
            for (let i = 0; i < 5; i++) {
                introCtx.globalAlpha = birdness * 0.8;
                introCtx.beginPath();
                introCtx.moveTo(cx - 60, cy - 20 + i * 10);
                introCtx.lineTo(cx - 120, cy - 40 + i * 15);
                introCtx.stroke();
            }
        } 
        
        if (humanness > 0.5) {
            introCtx.strokeStyle = '#ffc4a3';
            introCtx.lineWidth = 8;
            introCtx.lineCap = 'round';
            for (let i = 0; i < 5; i++) {
                introCtx.globalAlpha = humanness * 0.8;
                introCtx.beginPath();
                introCtx.moveTo(cx - 60, cy - 10 + i * 8);
                introCtx.lineTo(cx - 100, cy - 20 + i * 10);
                introCtx.stroke();
            }
        }
        
        // Griffin state highlight
        if (isGriffin) {
            introCtx.strokeStyle = '#ffaa00';
            introCtx.lineWidth = 6;
            introCtx.globalAlpha = 0.6 + Math.sin(t * 10) * 0.3;
            introCtx.beginPath();
            introCtx.ellipse(cx, cy, 100, 120, 0, 0, Math.PI * 2);
            introCtx.stroke();
        }
        
        introCtx.globalAlpha = 1;
    }
    
    // Title
    if (t > 0.85) {
        const textT = (t - 0.85) / 0.15;
        introCtx.globalAlpha = textT;
        introCtx.font = 'bold 72px "Helvetica Neue", Arial';
        introCtx.fillStyle = '#b46cff';
        introCtx.textAlign = 'center';
        introCtx.fillText('MORPH', cx, h - 80);
        introCtx.globalAlpha = 1;
    }
}

// ANOMALY OS: Rupture density slider shatters lane at 0.42
function renderAnomalyIntro(t) {
    const w = introCanvas.width, h = introCanvas.height;
    const gradient = introCtx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, '#2a2a2a');
    gradient.addColorStop(0.3, '#3a3a3a');
    gradient.addColorStop(1, '#8b4513');
    introCtx.fillStyle = gradient;
    introCtx.fillRect(0, 0, w, h);
    
    // Lane with perspective
    const laneIntact = t < 0.6 || (t > 0.6 && (0.6 + (t - 0.6) / 0.3) * 0.7 < 0.42);
    
    if (laneIntact) {
        introCtx.fillStyle = '#c19a6b';
        introCtx.beginPath();
        introCtx.moveTo(w/2 - 200, h);
        introCtx.lineTo(w/2 - 80, 200);
        introCtx.lineTo(w/2 + 80, 200);
        introCtx.lineTo(w/2 + 200, h);
        introCtx.closePath();
        introCtx.fill();
    }
    
    // Rupture density slider (0.4-0.75)
    if (t > 0.4) {
        const sliderT = Math.min((t - 0.4) / 0.35, 1);
        const density = sliderT * 0.7; // 0 to 0.7
        
        const sliderX = w - 280;
        const sliderY = 100;
        
        introCtx.globalAlpha = Math.min(sliderT * 2, 1);
        
        introCtx.fillStyle = 'rgba(255, 0, 255, 0.3)';
        introCtx.fillRect(sliderX, sliderY, 200, 8);
        
        const fillWidth = (density / 0.7) * 200;
        introCtx.fillStyle = '#ff00ff';
        introCtx.fillRect(sliderX, sliderY, fillWidth, 8);
        
        introCtx.fillStyle = '#fff';
        introCtx.beginPath();
        introCtx.arc(sliderX + fillWidth, sliderY + 4, 12, 0, Math.PI * 2);
        introCtx.fill();
        
        const isShattering = density > 0.42;
        introCtx.font = 'bold 14px "Courier New"';
        introCtx.fillStyle = isShattering ? '#ff6b35' : '#ff00ff';
        introCtx.textAlign = 'left';
        introCtx.fillText(`Rupture Density: ${density.toFixed(2)}`, sliderX, sliderY - 10);
        
        // Lane shatters at 0.42!
        if (isShattering) {
            const shatterT = (density - 0.42) / 0.28;
            const voxelSize = 30;
            
            for (let y = 200; y < h; y += voxelSize) {
                for (let x = w/2 - 200 + (y - 200) * 0.4; x < w/2 + 200 - (y - 200) * 0.4; x += voxelSize) {
                    if (Math.random() < shatterT) {
                        const offset = Math.random() * shatterT * 50;
                        introCtx.fillStyle = `hsl(${Math.random() * 60 + 280}, 70%, 50%)`;
                        introCtx.globalAlpha = 0.8;
                        introCtx.fillRect(x + offset - voxelSize/2, y + offset - voxelSize/2, voxelSize - 2, voxelSize - 2);
                    }
                }
            }
        }
        
        introCtx.globalAlpha = 1;
    }
    
    // Title
    if (t > 0.85) {
        const textT = (t - 0.85) / 0.15;
        introCtx.globalAlpha = textT;
        introCtx.font = 'bold 72px "Helvetica Neue", Arial';
        introCtx.fillStyle = '#ff00ff';
        introCtx.textAlign = 'center';
        introCtx.fillText('ANOMALY', w/2, h - 80);
        introCtx.globalAlpha = 1;
    }
}

// LIGHT OS: Privacy slider cracks beam at 0.95
function renderLightIntro(t) {
    const w = introCanvas.width, h = introCanvas.height;
    const gradient = introCtx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, '#f5f5f5');
    gradient.addColorStop(1, '#e0e0e0');
    introCtx.fillStyle = gradient;
    introCtx.fillRect(0, 0, w, h);
    
    // Light beam
    if (t > 0.1) {
        const beamT = Math.min((t - 0.1) / 0.2, 1);
        introCtx.fillStyle = 'rgba(255, 220, 100, 0.4)';
        introCtx.fillRect(w/2 - 50, 0, 100, h * beamT);
    }
    
    // Privacy slider (0.4-0.75)
    if (t > 0.4) {
        const sliderT = Math.min((t - 0.4) / 0.35, 1);
        const privacy = sliderT; // 0 to 1
        
        const sliderX = w - 280;
        const sliderY = 100;
        
        introCtx.globalAlpha = Math.min(sliderT * 2, 1);
        
        introCtx.fillStyle = 'rgba(255, 170, 0, 0.3)';
        introCtx.fillRect(sliderX, sliderY, 200, 8);
        
        const fillWidth = privacy * 200;
        introCtx.fillStyle = '#ffaa00';
        introCtx.fillRect(sliderX, sliderY, fillWidth, 8);
        
        introCtx.fillStyle = '#fff';
        introCtx.beginPath();
        introCtx.arc(sliderX + fillWidth, sliderY + 4, 12, 0, Math.PI * 2);
        introCtx.fill();
        
        const isCracking = privacy > 0.95;
        introCtx.font = 'bold 14px "Courier New"';
        introCtx.fillStyle = isCracking ? '#ff6b35' : '#ffaa00';
        introCtx.textAlign = 'left';
        introCtx.fillText(`Privacy Level: ${privacy.toFixed(2)}`, sliderX, sliderY - 10);
        
        // Beam cracks at 0.95
        if (isCracking) {
            const crackT = (privacy - 0.95) / 0.05;
            introCtx.strokeStyle = '#ff6b35';
            introCtx.lineWidth = 3;
            introCtx.globalAlpha = 0.8;
            
            for (let i = 0; i < 5; i++) {
                introCtx.beginPath();
                introCtx.moveTo(w/2 - 50 + Math.random() * 100, Math.random() * h);
                introCtx.lineTo(w/2 - 50 + Math.random() * 100, Math.random() * h);
                introCtx.stroke();
            }
        }
        
        // EXIF blocks fade based on privacy
        const labels = ['ISO 800', 'f/2.8', '35mm', 'GPS'];
        for (let i = 0; i < 4; i++) {
            const y = 200 + i * 120;
            const blockAlpha = Math.max(0, 1 - privacy);
            introCtx.globalAlpha = blockAlpha;
            introCtx.fillStyle = '#ffaa00';
            introCtx.fillRect(w/2 - 75, y, 150, 40);
            introCtx.fillStyle = '#333';
            introCtx.font = 'bold 16px "Courier New"';
            introCtx.textAlign = 'center';
            introCtx.fillText(labels[i], w/2, y + 26);
        }
        
        introCtx.globalAlpha = 1;
    }
    
    // Title
    if (t > 0.85) {
        const textT = (t - 0.85) / 0.15;
        introCtx.globalAlpha = textT;
        introCtx.font = 'bold 72px "Helvetica Neue", Arial';
        introCtx.fillStyle = '#ffaa00';
        introCtx.textAlign = 'center';
        introCtx.fillText('LIGHT', w/2, h - 80);
        introCtx.globalAlpha = 1;
    }
}

// ARCHIVE OS: Fork-depth slider duplicates books at 0.5
function renderArchiveIntro(t) {
    const w = introCanvas.width, h = introCanvas.height;
    introCtx.fillStyle = '#8b7355';
    introCtx.fillRect(0, 0, w, h);
    introCtx.fillStyle = '#654321';
    introCtx.fillRect(0, h/2 - 20, w, 40);
    
    // Books stack (0.1-0.4)
    const colors = ['#36cfc9', '#ff6b35', '#b46cff', '#ffaa00', '#00ff88'];
    if (t > 0.1) {
        const numBooks = Math.min(Math.floor((t - 0.1) / 0.08), 5);
        for (let i = 0; i < numBooks; i++) {
            const x = w/2 - 200 + i * 85;
            const y = h/2 - 160;
            
            introCtx.fillStyle = colors[i];
            introCtx.fillRect(x, y, 70, 180);
            introCtx.fillStyle = '#f5f5dc';
            introCtx.fillRect(x + 5, y + 5, 60, 170);
            
            // Provenance chain above book
            for (let j = 0; j < 3; j++) {
                introCtx.fillStyle = `rgba(54, 207, 201, ${0.6 - j * 0.2})`;
                introCtx.fillRect(x + 20, y - 80 - j * 25, 30, 20);
            }
        }
    }
    
    // Fork-depth slider (0.4-0.75)
    if (t > 0.4) {
        const sliderT = Math.min((t - 0.4) / 0.35, 1);
        const forkDepth = sliderT; // 0 to 1
        
        const sliderX = w - 280;
        const sliderY = 100;
        
        introCtx.globalAlpha = Math.min(sliderT * 2, 1);
        
        introCtx.fillStyle = 'rgba(54, 207, 201, 0.3)';
        introCtx.fillRect(sliderX, sliderY, 200, 8);
        
        const fillWidth = forkDepth * 200;
        introCtx.fillStyle = '#36cfc9';
        introCtx.fillRect(sliderX, sliderY, fillWidth, 8);
        
        introCtx.fillStyle = '#fff';
        introCtx.beginPath();
        introCtx.arc(sliderX + fillWidth, sliderY + 4, 12, 0, Math.PI * 2);
        introCtx.fill();
        
        const isForkingGraph = forkDepth > 0.5;
        introCtx.font = 'bold 14px "Courier New"';
        introCtx.fillStyle = isForkingGraph ? '#ffaa00' : '#36cfc9';
        introCtx.textAlign = 'left';
        introCtx.fillText(`Fork Depth: ${forkDepth.toFixed(2)}`, sliderX, sliderY - 10);
        
        // Books duplicate at 0.5 (conflicting versions)
        if (isForkingGraph) {
            const forkT = (forkDepth - 0.5) / 0.5;
            const numBooks = Math.min(Math.floor((t - 0.1) / 0.08), 5);
            
            for (let i = 0; i < numBooks; i++) {
                const x = w/2 - 200 + i * 85;
                const y = h/2 - 160;
                const offset = forkT * 40;
                
                // Duplicate (ghost) book
                introCtx.globalAlpha = forkT * 0.7;
                introCtx.fillStyle = colors[i];
                introCtx.fillRect(x + offset, y - offset, 70, 180);
                introCtx.fillStyle = '#f5f5dc';
                introCtx.fillRect(x + offset + 5, y - offset + 5, 60, 170);
                
                // Fork line connecting
                introCtx.strokeStyle = '#ffaa00';
                introCtx.lineWidth = 3;
                introCtx.beginPath();
                introCtx.moveTo(x + 35, y);
                introCtx.lineTo(x + 35 + offset/2, y - offset/2);
                introCtx.lineTo(x + 35 + offset, y - offset);
                introCtx.stroke();
            }
        }
        
        introCtx.globalAlpha = 1;
    }
    
    // Title
    if (t > 0.85) {
        const textT = (t - 0.85) / 0.15;
        introCtx.globalAlpha = textT;
        introCtx.font = 'bold 72px "Helvetica Neue", Arial';
        introCtx.fillStyle = '#36cfc9';
        introCtx.textAlign = 'center';
        introCtx.fillText('ARCHIVE', w/2, h - 80);
        introCtx.globalAlpha = 1;
    }
}

// Boot loader autoplay system
let bootSequenceActive = false;

function startAutoplay() {
    autoplayEnabled = true;
    bootSequenceActive = true;
    autoplayQueue = ['mirror', 'tempo', 'scale', 'morph', 'anomaly', 'light', 'archive'];
    autoplayIndex = 0;
    
    // Show boot sequence intro
    showBootScreen('INITIALIZING RUPTURE OS', 1500, () => {
        playNextInAutoplay();
    });
}

function playNextInAutoplay() {
    if (!autoplayEnabled || autoplayIndex >= autoplayQueue.length) {
        autoplayEnabled = false;
        bootSequenceActive = false;
        // Fade out current intro first
        fadeOutIntro(() => {
            showBootScreen('SYSTEM READY', 2000, () => {
                fadeOutBootScreen(() => {
                    introCanvas.style.display = 'none';
                });
            });
        });
        return;
    }
    
    const worldName = autoplayQueue[autoplayIndex];
    const worldTitle = worldName.toUpperCase() + ' OS';
    autoplayIndex++;
    
    // Fade out previous intro if it's running
    fadeOutIntro(() => {
        // Brief pause for breathing room (200ms)
        setTimeout(() => {
            // Show loading transition with fade in
            showBootScreen(`LOADING ${worldTitle}`, 1400, () => {
                // Anticipation pause before world loads
                setTimeout(() => {
                    // Fade out boot screen before intro starts
                    fadeOutBootScreen(() => {
                        const btn = document.querySelector(`[data-world="${worldName}"]`);
                        if (btn) {
                            btn.click();
                            // Wait for intro (8s) + breathing room
                            setTimeout(() => {
                                if (autoplayEnabled) {
                                    playNextInAutoplay();
                                }
                            }, 8600);
                        }
                    });
                }, 100);
            });
        }, 200);
    });
}

// Smooth fade out for intro canvas
function fadeOutIntro(callback) {
    if (!introActive && introCanvas.style.display === 'none') {
        if (callback) callback();
        return;
    }
    
    const duration = 400;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        
        introCanvas.style.opacity = 1 - t;
        
        if (t < 1) {
            requestAnimationFrame(animate);
        } else {
            introCanvas.style.opacity = '1';
            if (callback) callback();
        }
    }
    
    animate();
}

// Smooth fade out for boot screen
function fadeOutBootScreen(callback) {
    const duration = 400;
    const startTime = Date.now();
    const w = introCanvas.width;
    const h = introCanvas.height;
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        
        // Fade to black
        introCtx.fillStyle = `rgba(10, 10, 10, ${t})`;
        introCtx.fillRect(0, 0, w, h);
        
        if (t < 1) {
            requestAnimationFrame(animate);
        } else {
            if (callback) callback();
        }
    }
    
    animate();
}

function showBootScreen(message, duration, callback) {
    introCanvas.style.display = 'block';
    const startTime = Date.now();
    const fadeInDuration = 300;
    
    // System messages that appear during boot
    const systemMessages = [
        '> Initializing Bass-Whitney render engine...',
        '> Loading impossible physics constraints...',
        '> Mounting rupture subsystems...',
        '> Detecting hidden attractors...',
        '> Calibrating temporal anomalies...',
        '> Preparing cinematic transitions...'
    ];
    
    // Easing function for smoother animations
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    
    function animateBootScreen() {
        const elapsed = Date.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        const easedT = easeInOutCubic(t);
        
        // Fade in effect for first 300ms
        const fadeIn = Math.min(elapsed / fadeInDuration, 1);
        
        const w = introCanvas.width;
        const h = introCanvas.height;
        
        // Dark terminal background with fade in
        introCtx.fillStyle = '#0a0a0a';
        introCtx.fillRect(0, 0, w, h);
        
        // Apply fade in alpha to everything
        introCtx.globalAlpha = fadeIn;
        
        // Scanline effect
        for (let y = 0; y < h; y += 4) {
            introCtx.fillStyle = 'rgba(0, 255, 136, 0.02)';
            introCtx.fillRect(0, y, w, 2);
        }
        
        // Terminal border
        introCtx.strokeStyle = '#00ff88';
        introCtx.lineWidth = 3;
        introCtx.strokeRect(20, 20, w - 40, h - 40);
        
        // System messages log (top left)
        introCtx.font = '12px "Courier New", monospace';
        introCtx.fillStyle = 'rgba(0, 255, 136, 0.5)';
        introCtx.textAlign = 'left';
        const visibleMessages = Math.floor(t * systemMessages.length);
        for (let i = 0; i < visibleMessages; i++) {
            introCtx.fillText(systemMessages[i], 40, 60 + i * 20);
        }
        
        // Fade in main text
        const textAlpha = Math.min(t * 2, 1);
        introCtx.globalAlpha = textAlpha;
        
        // Main message
        introCtx.font = 'bold 42px "Courier New", monospace';
        introCtx.fillStyle = '#00ff88';
        introCtx.textAlign = 'center';
        introCtx.fillText(message, w/2, h/2 - 20);
        
        // Progress bar
        const barWidth = 400;
        const barHeight = 8;
        const barX = w/2 - barWidth/2;
        const barY = h/2 + 40;
        
        // Bar background
        introCtx.fillStyle = 'rgba(0, 255, 136, 0.2)';
        introCtx.fillRect(barX, barY, barWidth, barHeight);
        
        // Bar fill (with smooth easing)
        const progress = easedT;
        introCtx.fillStyle = '#00ff88';
        introCtx.fillRect(barX, barY, barWidth * progress, barHeight);
        
        // Glowing edge on progress bar with pulse
        if (progress < 1) {
            const glowSize = 20;
            const pulse = 0.5 + Math.sin(elapsed / 100) * 0.3; // Subtle pulse
            const gradient = introCtx.createLinearGradient(
                barX + barWidth * progress - glowSize, barY,
                barX + barWidth * progress + glowSize, barY
            );
            gradient.addColorStop(0, 'rgba(0, 255, 136, 0)');
            gradient.addColorStop(0.5, `rgba(0, 255, 136, ${0.8 * pulse})`);
            gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
            introCtx.fillStyle = gradient;
            introCtx.fillRect(barX + barWidth * progress - glowSize, barY - 2, glowSize * 2, barHeight + 4);
        }
        
        // Anticipation effect when nearing completion
        if (progress > 0.85) {
            const anticipation = (progress - 0.85) / 0.15;
            const boxGlow = Math.sin(anticipation * Math.PI * 4) * 0.3 * anticipation;
            introCtx.strokeStyle = `rgba(0, 255, 136, ${boxGlow})`;
            introCtx.lineWidth = 6;
            introCtx.strokeRect(15, 15, w - 30, h - 30);
        }
        
        // Percentage
        introCtx.font = '16px "Courier New", monospace';
        introCtx.fillStyle = '#00ff88';
        introCtx.fillText(`${Math.floor(progress * 100)}%`, w/2, barY + 30);
        
        // Blinking cursor
        if (Math.floor(elapsed / 500) % 2 === 0) {
            introCtx.fillRect(w/2 + 220, h/2 - 40, 15, 35);
        }
        
        // Status indicator (bottom right)
        introCtx.font = '14px "Courier New", monospace';
        introCtx.textAlign = 'right';
        const status = progress < 0.99 ? 'LOADING...' : 'OK';
        introCtx.fillStyle = progress < 0.99 ? '#ffaa00' : '#00ff88';
        introCtx.fillText(`[${status}]`, w - 40, h - 40);
        
        // Reset global alpha
        introCtx.globalAlpha = 1;
        
        if (t < 1) {
            requestAnimationFrame(animateBootScreen);
        } else {
            if (callback) callback();
        }
    }
    
    animateBootScreen();
}

function stopAutoplay() {
    autoplayEnabled = false;
    bootSequenceActive = false;
    autoplayIndex = 0;
    introCanvas.style.display = 'none';
}

window.startAutoplay = startAutoplay;
window.stopAutoplay = stopAutoplay;

// Skip intro on click
introCanvas.addEventListener('click', () => {
    if (introActive) {
        endIntro(null);
    }
});

// Initialize on load
window.addEventListener('DOMContentLoaded', initIntroSystem);
