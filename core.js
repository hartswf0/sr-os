// Rupture OS – Core Engine
let scene, camera, renderer, currentWorld = null;
let time = 0;
let worlds = {};

function init() {
    const container = document.getElementById('canvas-container');
    
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a0a, 10, 100);
    
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 2, 8);
    
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0a0a0a);
    container.appendChild(renderer.domElement);
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);
    
    setupWorldSelector();
    window.addEventListener('resize', onWindowResize);
    animate();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    time += 0.016;
    
    if (currentWorld && worlds[currentWorld] && worlds[currentWorld].update) {
        worlds[currentWorld].update(time);
    }
    
    renderer.render(scene, camera);
}

function clearScene() {
    while(scene.children.length > 0) {
        const object = scene.children[0];
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
            if (Array.isArray(object.material)) {
                object.material.forEach(mat => mat.dispose());
            } else {
                object.material.dispose();
            }
        }
        scene.remove(object);
    }
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);
}

function setupWorldSelector() {
    const buttons = document.querySelectorAll('.world-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const worldName = btn.dataset.world;
            loadWorld(worldName);
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Auto-hide menu on mobile after selection
            if (window.innerWidth <= 768) {
                const selector = document.getElementById('world-selector');
                selector.classList.add('collapsed');
                document.getElementById('menu-toggle').classList.remove('active');
            }
        });
    });
    
    // Autoplay controls
    const autoplayBtn = document.getElementById('autoplay-btn');
    const stopBtn = document.getElementById('stop-autoplay-btn');
    
    if (autoplayBtn) {
        autoplayBtn.addEventListener('click', () => {
            startAutoplay();
            autoplayBtn.style.display = 'none';
            stopBtn.style.display = 'block';
        });
    }
    
    if (stopBtn) {
        stopBtn.addEventListener('click', () => {
            stopAutoplay();
            autoplayBtn.style.display = 'block';
            stopBtn.style.display = 'none';
        });
    }
    
    // Mobile controls
    setupMobileControls();
}

function setupMobileControls() {
    const menuToggle = document.getElementById('menu-toggle');
    const fullscreenToggle = document.getElementById('fullscreen-toggle');
    const infoToggle = document.getElementById('info-toggle');
    const selector = document.getElementById('world-selector');
    const infoPanel = document.getElementById('info-panel');
    
    // Menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            selector.classList.toggle('collapsed');
            menuToggle.classList.toggle('active');
        });
    }
    
    // Fullscreen toggle
    if (fullscreenToggle) {
        fullscreenToggle.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(err => {
                    console.log('Fullscreen failed:', err);
                });
                fullscreenToggle.classList.add('active');
                fullscreenToggle.textContent = '⛶';
            } else {
                document.exitFullscreen();
                fullscreenToggle.classList.remove('active');
                fullscreenToggle.textContent = '⛶';
            }
        });
        
        // Listen for fullscreen changes
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) {
                fullscreenToggle.classList.remove('active');
            }
        });
    }
    
    // Info panel toggle
    if (infoToggle) {
        infoToggle.addEventListener('click', () => {
            if (infoPanel.style.display === 'none') {
                infoPanel.style.display = 'block';
                infoToggle.classList.add('active');
            } else {
                infoPanel.style.display = 'none';
                infoToggle.classList.remove('active');
            }
        });
    }
    
    // Auto-hide menu on mobile by default
    if (window.innerWidth <= 768) {
        selector.classList.add('collapsed');
    }
    
    // Handle orientation changes
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            if (camera && renderer) {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            }
        }, 100);
    });
    
    // Swipe gestures for mobile
    setupSwipeGestures(selector);
}

function setupSwipeGestures(element) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    
    element.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    element.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diffX = touchEndX - touchStartX;
        const diffY = Math.abs(touchEndY - touchStartY);
        
        // Horizontal swipe left to close menu
        if (diffX < -swipeThreshold && diffY < swipeThreshold) {
            element.classList.add('collapsed');
            const menuToggle = document.getElementById('menu-toggle');
            if (menuToggle) menuToggle.classList.remove('active');
        }
        
        // Horizontal swipe right to open menu
        if (diffX > swipeThreshold && diffY < swipeThreshold && element.classList.contains('collapsed')) {
            element.classList.remove('collapsed');
            const menuToggle = document.getElementById('menu-toggle');
            if (menuToggle) menuToggle.classList.add('active');
        }
    }
    
    // Close menu when tapping outside on mobile
    document.addEventListener('touchstart', (e) => {
        if (window.innerWidth <= 768 && !element.contains(e.target)) {
            const mobileControls = document.querySelector('.mobile-controls');
            if (!mobileControls.contains(e.target) && !element.classList.contains('collapsed')) {
                element.classList.add('collapsed');
                const menuToggle = document.getElementById('menu-toggle');
                if (menuToggle) menuToggle.classList.remove('active');
            }
        }
    }, { passive: true });
}

function loadWorld(worldName) {
    currentWorld = worldName;
    clearScene();
    
    document.getElementById('minimap').style.display = 'none';
    document.getElementById('phase-scope').style.display = 'none';
    
    // Play Bass-Whitney intro sequence
    playIntro(worldName, () => {
        switch(worldName) {
            case 'mirror': buildMirrorOS(); break;
            case 'tempo': buildTempoOS(); break;
            case 'scale': buildScaleOS(); break;
            case 'morph': buildMorphOS(); break;
            case 'anomaly': buildAnomalyOS(); break;
            case 'light': buildLightOS(); break;
            case 'archive': buildArchiveOS(); break;
        }
        
        updateInfoPanel(worldName);
    });
}

function updateInfoPanel(worldName) {
    const worldData = {
        mirror: { title: '🪞 MIRROR OS', subtitle: 'As Above, So Below', controls: '<kbd>M</kbd> Symbolic Mode | <kbd>Mouse</kbd> Orbit' },
        tempo: { title: '⏱️ TEMPO OS', subtitle: 'Speed Has Layers', controls: '<kbd>T</kbd> Tempo-Score | <kbd>Arrows</kbd> Navigate' },
        scale: { title: '🔍 SCALE OS', subtitle: 'Infinite Zoom', controls: '<kbd>Z</kbd> Z-order | <kbd>Scroll</kbd> Zoom' },
        morph: { title: '🦅 MORPH OS', subtitle: 'Form Follows Mutation', controls: '<kbd>G</kbd> Genome Mode | <kbd>Click</kbd> Morph' },
        anomaly: { title: '⚡ ANOMALY OS', subtitle: 'Break the Rhythm', controls: '<kbd>R</kbd> Recipe Mode | <kbd>Click</kbd> Spawn' },
        light: { title: '💡 LIGHT OS', subtitle: 'Walk the Metadata', controls: '<kbd>D</kbd> Data Mode | <kbd>Walk</kbd> Through' },
        archive: { title: '📚 ARCHIVE OS', subtitle: 'Capsule the Culture', controls: '<kbd>C</kbd> Curator Mode | <kbd>Click</kbd> Books' }
    };
    
    const data = worldData[worldName];
    document.getElementById('world-title').textContent = data.title;
    document.getElementById('world-description').innerHTML = `
        <p style="font-size: 13px; color: #36cfc9;">${data.subtitle}</p>
        <h3>Controls</h3><p>${data.controls}</p>
    `;
}

window.addEventListener('DOMContentLoaded', init);
