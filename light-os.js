// LIGHT OS – "Walk the Metadata"
function buildLightOS() {
    worlds.light = { objects: [], rooms: [], metadata: {}, privacy: 0, update: updateLightOS };
    
    // EXIF metadata structure
    worlds.light.metadata = {
        iso: 800,
        aperture: 2.8,
        shutter: '1/250',
        focal: 35,
        gps: { lat: 52.5200, lon: 13.4050 },
        date: '2025-10-03',
        camera: 'Digital',
        lens: '35mm'
    };
    
    // Solid light beam (physical metadata container)
    const beamGeo = new THREE.BoxGeometry(0.5, 0.5, 20);
    const beamMat = new THREE.MeshStandardMaterial({ 
        color: 0xffaa00,
        emissive: 0xffaa00,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.7
    });
    const lightBeam = new THREE.Mesh(beamGeo, beamMat);
    lightBeam.position.set(0, 2, 0);
    scene.add(lightBeam);
    worlds.light.lightBeam = lightBeam;
    worlds.light.objects.push(lightBeam);
    
    // PRINCIPLE 1: EXIF ribbons (3D bar-charts)
    const ribbons = [];
    const metaFields = [
        { key: 'iso', value: worlds.light.metadata.iso, max: 3200 },
        { key: 'aperture', value: worlds.light.metadata.aperture, max: 22 },
        { key: 'focal', value: worlds.light.metadata.focal, max: 200 }
    ];
    
    metaFields.forEach((field, i) => {
        const height = (field.value / field.max) * 3;
        const ribbonGeo = new THREE.BoxGeometry(0.3, height, 0.3);
        const ribbonMat = new THREE.MeshStandardMaterial({ 
            color: [0xff6b35, 0x36cfc9, 0xb46cff][i]
        });
        const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
        ribbon.position.set(-0.6 + i * 0.6, 2, -8 + i * 2);
        ribbon.userData.field = field.key;
        ribbon.userData.value = field.value;
        lightBeam.add(ribbon);
        ribbons.push(ribbon);
        worlds.light.objects.push(ribbon);
    });
    
    worlds.light.ribbons = ribbons;
    
    // Metadata rooms
    for (let i = 0; i < 5; i++) {
        const roomGeo = new THREE.BoxGeometry(4, 3, 3);
        const roomMat = new THREE.MeshStandardMaterial({ 
            color: 0x333333,
            transparent: true,
            opacity: 0.3,
            side: THREE.BackSide
        });
        const room = new THREE.Mesh(roomGeo, roomMat);
        room.position.set(0, 2, -15 + i * 6);
        scene.add(room);
        worlds.light.rooms.push(room);
        worlds.light.objects.push(room);
        
        // Label
        const labelGeo = new THREE.PlaneGeometry(2, 0.5);
        const labelMat = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
        const label = new THREE.Mesh(labelGeo, labelMat);
        label.position.set(0, 3.2, 0);
        room.add(label);
    }
    
    // PRINCIPLE 4: Controls
    const controls = document.getElementById('controls');
    controls.classList.add('active');
    controls.innerHTML = `
        <div class="control-group">
            <label>Privacy Level: <span id="privacy-val">0.00</span></label>
            <input type="range" id="privacy-slider" min="0" max="100" value="0">
        </div>
        <div class="control-group">
            <label>Camera Position: <span id="cam-pos">Z: 15</span></label>
            <button id="walk-forward">⬆️ Walk Forward</button>
            <button id="walk-backward">⬇️ Walk Backward</button>
        </div>
        <div class="control-group">
            <button id="export-schema">🔐 Export Redacted Schema</button>
            <span style="color:#36cfc9; margin-left:10px;">At 0.95 beam cracks</span>
        </div>
    `;
    
    document.getElementById('privacy-slider').addEventListener('input', (e) => {
        const val = e.target.value / 100;
        worlds.light.privacy = val;
        document.getElementById('privacy-val').textContent = val.toFixed(2);
        
        // PRINCIPLE 4: At 0.95 beam cracks
        if (val >= 0.93 && val <= 0.97) {
            crackBeam();
        }
    });
    
    document.getElementById('walk-forward').addEventListener('click', () => {
        camera.position.z -= 2;
        updateCameraPos();
    });
    
    document.getElementById('walk-backward').addEventListener('click', () => {
        camera.position.z += 2;
        updateCameraPos();
    });
    
    document.getElementById('export-schema').addEventListener('click', () => {
        const schema = {
            '@context': 'http://schema.org',
            '@type': 'Photograph',
            metadata: worlds.light.metadata,
            redactionLevel: worlds.light.privacy
        };
        navigator.clipboard.writeText(JSON.stringify(schema, null, 2));
        alert('🔐 Redacted schema copied! JSON-LD signature.');
    });
    
    camera.position.set(0, 2, 15);
    camera.lookAt(0, 2, 0);
}

function updateCameraPos() {
    const pos = document.getElementById('cam-pos');
    if (pos) {
        pos.textContent = `Z: ${camera.position.z.toFixed(1)}`;
    }
}

function crackBeam() {
    const world = worlds.light;
    
    // Add crack geometry to beam
    for (let i = 0; i < 20; i++) {
        const crackGeo = new THREE.BoxGeometry(0.02, Math.random() * 2, 0.02);
        const crackMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const crack = new THREE.Mesh(crackGeo, crackMat);
        crack.position.set(
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 20
        );
        crack.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        world.lightBeam.add(crack);
    }
    
    // Collapse rooms
    world.rooms.forEach(room => {
        room.material.opacity = 0.05;
        room.scale.y = 0.1;
    });
}

function updateLightOS(time) {
    const world = worlds.light;
    
    // Animate light beam
    world.lightBeam.material.emissiveIntensity = 0.5 + Math.sin(time * 2) * 0.2;
    
    // PRINCIPLE 1: Animate ribbons (metadata fields)
    world.ribbons.forEach((ribbon, i) => {
        ribbon.position.y = Math.sin(time * 2 + i) * 0.2;
        ribbon.rotation.y = time * 0.5;
    });
    
    // PRINCIPLE 4: Apply privacy redaction
    world.ribbons.forEach(ribbon => {
        if (world.privacy > 0.5) {
            ribbon.material.opacity = 1 - world.privacy;
            ribbon.material.transparent = true;
        } else {
            ribbon.material.opacity = 1;
        }
    });
    
    // Pulse rooms
    world.rooms.forEach((room, i) => {
        room.material.opacity = 0.3 + Math.sin(time + i) * 0.1;
    });
    
    // Update camera position display
    if (Math.floor(time * 10) % 10 === 0) {
        updateCameraPos();
    }
}
