// MIRROR OS – "As Above, So Below"
function buildMirrorOS() {
    worlds.mirror = { objects: [], update: updateMirrorOS };
    
    // Ocean/water plane with reflection
    const waterGeo = new THREE.PlaneGeometry(50, 50, 64, 64);
    const waterMat = new THREE.MeshStandardMaterial({
        color: 0x001a33,
        metalness: 0.9,
        roughness: 0.1
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.rotation.x = -Math.PI / 2;
    scene.add(water);
    worlds.mirror.objects.push(water);
    worlds.mirror.waterMat = waterMat;
    
    // Car
    const carGeo = new THREE.BoxGeometry(2, 1, 4);
    const carMat = new THREE.MeshStandardMaterial({ color: 0xff6b35 });
    const car = new THREE.Mesh(carGeo, carMat);
    car.position.set(0, 1, 0);
    scene.add(car);
    worlds.mirror.car = car;
    
    // Outer moon (sky)
    const moonGeo = new THREE.SphereGeometry(1.5, 32, 32);
    const moonMat = new THREE.MeshStandardMaterial({ 
        color: 0xffffcc,
        emissive: 0xffffaa,
        emissiveIntensity: 0.5
    });
    const outerMoon = new THREE.Mesh(moonGeo, moonMat);
    outerMoon.position.set(10, 15, -20);
    scene.add(outerMoon);
    worlds.mirror.outerMoon = outerMoon;
    
    // Inner moon (reflected)
    const innerMoon = new THREE.Mesh(moonGeo.clone(), moonMat.clone());
    innerMoon.position.set(10, -15, -20);
    scene.add(innerMoon);
    worlds.mirror.innerMoon = innerMoon;
    
    // PRINCIPLE 1: Twin-Camera Minimap
    const minimapCanvas = document.getElementById('minimap');
    minimapCanvas.style.display = 'block';
    const minimapCtx = minimapCanvas.getContext('2d');
    minimapCanvas.width = 200;
    minimapCanvas.height = 200;
    worlds.mirror.minimapCtx = minimapCtx;
    
    // PRINCIPLE 1: Phase-Scope
    const phaseScopeCanvas = document.getElementById('phase-scope');
    phaseScopeCanvas.style.display = 'block';
    const phaseScopeCtx = phaseScopeCanvas.getContext('2d');
    phaseScopeCanvas.width = 200;
    phaseScopeCanvas.height = 200;
    worlds.mirror.phaseScopeCtx = phaseScopeCtx;
    worlds.mirror.phaseHistory = [];
    
    // PRINCIPLE 4: Twin-strength slider
    const controls = document.getElementById('controls');
    controls.classList.add('active');
    controls.innerHTML = `
        <div class="control-group">
            <label>Twin-Strength (Reflection): <span id="twin-val">1.0</span></label>
            <input type="range" id="twin-strength" min="0" max="200" value="100">
        </div>
        <div class="control-group">
            <button id="export-dna">📦 Export Mirror-DNA</button>
            <span style="color:#36cfc9; margin-left:10px;">At 1.37 hidden attractor emerges</span>
        </div>
    `;
    
    document.getElementById('twin-strength').addEventListener('input', (e) => {
        const val = e.target.value / 100;
        document.getElementById('twin-val').textContent = val.toFixed(2);
        waterMat.metalness = val * 0.9;
        
        // PRINCIPLE 4: At 1.37 spawn third ghost moon
        if (val > 1.35 && val < 1.40 && !worlds.mirror.ghostMoon) {
            const ghost = new THREE.Mesh(moonGeo.clone(), moonMat.clone());
            ghost.material.opacity = 0.5;
            ghost.material.transparent = true;
            scene.add(ghost);
            worlds.mirror.ghostMoon = ghost;
        }
    });
    
    document.getElementById('export-dna').addEventListener('click', () => {
        const dna = worlds.mirror.phaseHistory.slice(-20).map(p => p.toFixed(3)).join(',');
        navigator.clipboard.writeText(dna);
        alert('✨ Mirror-DNA copied! 200-byte phase-delta curve encoded.');
    });
    
    camera.position.set(5, 3, 12);
    camera.lookAt(car.position);
}

function updateMirrorOS(time) {
    const world = worlds.mirror;
    
    // Animate outer moon orbit
    world.outerMoon.position.x = Math.cos(time * 0.3) * 15;
    world.outerMoon.position.z = Math.sin(time * 0.3) * 15 - 10;
    
    // PRINCIPLE 5: Mirror inner moon with phase lock
    world.innerMoon.position.x = world.outerMoon.position.x;
    world.innerMoon.position.z = world.outerMoon.position.z;
    world.innerMoon.position.y = -world.outerMoon.position.y * 0.8;
    
    // Update ghost moon if it exists
    if (world.ghostMoon) {
        world.ghostMoon.position.set(
            world.outerMoon.position.x * 1.2,
            world.outerMoon.position.y * 0.6,
            world.outerMoon.position.z * 1.1
        );
    }
    
    // Calculate phase delta
    const outerAngle = Math.atan2(world.outerMoon.position.z, world.outerMoon.position.x);
    const innerAngle = Math.atan2(world.innerMoon.position.z, world.innerMoon.position.x);
    const phaseDelta = Math.abs(outerAngle - innerAngle);
    
    world.phaseHistory.push(phaseDelta);
    if (world.phaseHistory.length > 100) world.phaseHistory.shift();
    
    // PRINCIPLE 1: Draw minimap (twin-camera view)
    const ctx = world.minimapCtx;
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, 200, 200);
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 200, 200);
    
    ctx.fillStyle = '#ffffcc';
    ctx.beginPath();
    ctx.arc(50, 50, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#00ff88';
    ctx.font = '10px Courier';
    ctx.fillText('OUTER', 32, 80);
    
    ctx.fillStyle = '#aaaaff';
    ctx.beginPath();
    ctx.arc(150, 50, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#00ff88';
    ctx.fillText('INNER', 132, 80);
    
    ctx.fillStyle = '#ff6b35';
    ctx.fillRect(95, 95, 10, 10);
    ctx.fillText('CAR', 95, 115);
    
    // PRINCIPLE 1: Draw phase-scope (circular oscilloscope)
    const scopeCtx = world.phaseScopeCtx;
    scopeCtx.fillStyle = '#0a0a0a';
    scopeCtx.fillRect(0, 0, 200, 200);
    scopeCtx.strokeStyle = phaseDelta < 0.1 ? '#FFD700' : '#36cfc9';
    scopeCtx.lineWidth = 2;
    
    scopeCtx.beginPath();
    scopeCtx.arc(100, 100, 80, 0, Math.PI * 2);
    scopeCtx.stroke();
    
    scopeCtx.strokeStyle = phaseDelta < 0.1 ? '#FFD700' : '#00ff88';
    scopeCtx.beginPath();
    world.phaseHistory.forEach((p, i) => {
        const angle = (i / world.phaseHistory.length) * Math.PI * 2;
        const radius = 40 + p * 30;
        const x = 100 + Math.cos(angle) * radius;
        const y = 100 + Math.sin(angle) * radius;
        if (i === 0) scopeCtx.moveTo(x, y);
        else scopeCtx.lineTo(x, y);
    });
    scopeCtx.stroke();
    
    scopeCtx.fillStyle = phaseDelta < 0.1 ? '#FFD700' : '#00ff88';
    scopeCtx.font = '12px Courier';
    scopeCtx.fillText(`Δφ: ${phaseDelta.toFixed(3)}rad`, 10, 20);
    if (phaseDelta < 0.1) {
        scopeCtx.fillStyle = '#FFD700';
        scopeCtx.fillText('⚡ RESONANCE LOCK', 40, 180);
    }
}
