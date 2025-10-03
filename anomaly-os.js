// ANOMALY OS – "Break the Rhythm—On Purpose"
function buildAnomalyOS() {
    worlds.anomaly = { objects: [], ruptures: [], entropy: 0, ruptureDensity: 0, update: updateAnomalyOS };
    
    // Bowling lane
    const laneGeo = new THREE.BoxGeometry(2, 0.2, 30);
    const laneMat = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
    const lane = new THREE.Mesh(laneGeo, laneMat);
    lane.position.set(0, -0.1, -5);
    scene.add(lane);
    worlds.anomaly.lane = lane;
    worlds.anomaly.objects.push(lane);
    
    // Ceiling ball (embedded impossibility)
    const ballGeo = new THREE.SphereGeometry(0.5, 32, 32);
    const ballMat = new THREE.MeshStandardMaterial({ 
        color: 0xff6b35,
        emissive: 0xff3300,
        emissiveIntensity: 0.3
    });
    const ceilingBall = new THREE.Mesh(ballGeo, ballMat);
    ceilingBall.position.set(0, 5, -10);
    scene.add(ceilingBall);
    worlds.anomaly.ceilingBall = ceilingBall;
    worlds.anomaly.objects.push(ceilingBall);
    
    // PRINCIPLE 1: Rupture-meter (circular gauge)
    const gaugeGeo = new THREE.RingGeometry(1, 1.1, 32, 1, 0, Math.PI * 2);
    const gaugeMat = new THREE.MeshBasicMaterial({ 
        color: 0x00e0a4, 
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
    });
    const gauge = new THREE.Mesh(gaugeGeo, gaugeMat);
    gauge.position.copy(ceilingBall.position);
    gauge.rotation.x = Math.PI / 2;
    scene.add(gauge);
    worlds.anomaly.gauge = gauge;
    worlds.anomaly.objects.push(gauge);
    
    // Rolling ball on lane
    const rollingBall = new THREE.Mesh(ballGeo.clone(), ballMat.clone());
    rollingBall.position.set(0, 0.5, 10);
    scene.add(rollingBall);
    worlds.anomaly.rollingBall = rollingBall;
    worlds.anomaly.objects.push(rollingBall);
    
    // Click to spawn ruptures
    renderer.domElement.addEventListener('click', (e) => {
        if (currentWorld === 'anomaly') {
            spawnRupture();
        }
    });
    
    // PRINCIPLE 4: Controls
    const controls = document.getElementById('controls');
    controls.classList.add('active');
    controls.innerHTML = `
        <div class="control-group">
            <label>Rupture Density: <span id="rupture-val">0.00</span></label>
            <input type="range" id="rupture-slider" min="0" max="100" value="0">
        </div>
        <div class="control-group">
            <label>Entropy Level: <span id="entropy-display">0.00</span></label>
            <progress id="entropy-bar" max="100" value="0" style="width:100%;"></progress>
        </div>
        <div class="control-group">
            <button id="spawn-rupture">⚡ Spawn Rupture</button>
            <button id="export-recipe">🃏 Export Recipe Deck</button>
            <span style="color:#36cfc9; margin-left:10px;">At 0.42 lane shatters</span>
        </div>
    `;
    
    document.getElementById('rupture-slider').addEventListener('input', (e) => {
        const val = e.target.value / 100;
        worlds.anomaly.ruptureDensity = val;
        document.getElementById('rupture-val').textContent = val.toFixed(2);
        
        // PRINCIPLE 4: At 0.42 lane shatters
        if (val >= 0.40 && val <= 0.44) {
            shatterLane();
        }
    });
    
    document.getElementById('spawn-rupture').addEventListener('click', spawnRupture);
    
    document.getElementById('export-recipe').addEventListener('click', () => {
        const recipes = worlds.anomaly.ruptures.map(r => ({
            type: r.userData.type,
            position: r.position.toArray(),
            strength: r.userData.strength
        }));
        navigator.clipboard.writeText(JSON.stringify(recipes));
        alert('🃏 Recipe deck copied! JSON array of anomaly rules.');
    });
    
    camera.position.set(0, 5, 15);
    camera.lookAt(0, 2, -5);
}

function spawnRupture() {
    const world = worlds.anomaly;
    
    // Create anomaly sphere
    const ruptureGeo = new THREE.SphereGeometry(0.8, 16, 16);
    const ruptureMat = new THREE.MeshBasicMaterial({ 
        color: 0xff00ff,
        wireframe: true,
        transparent: true,
        opacity: 0.6
    });
    const rupture = new THREE.Mesh(ruptureGeo, ruptureMat);
    rupture.position.set(
        (Math.random() - 0.5) * 4,
        Math.random() * 6,
        (Math.random() - 0.5) * 20
    );
    rupture.userData.type = ['embed', 'flip', 'freeze', 'phase'][Math.floor(Math.random() * 4)];
    rupture.userData.strength = Math.random();
    rupture.userData.age = 0;
    
    scene.add(rupture);
    world.ruptures.push(rupture);
    world.objects.push(rupture);
    
    // PRINCIPLE 1: Increase entropy
    world.entropy = Math.min(1, world.entropy + 0.15);
}

function shatterLane() {
    const world = worlds.anomaly;
    
    // Remove original lane
    if (world.lane) {
        scene.remove(world.lane);
    }
    
    // Create voxel cubes
    for (let x = -1; x < 1; x += 0.5) {
        for (let z = -20; z < 10; z += 0.5) {
            const cubeGeo = new THREE.BoxGeometry(0.4, 0.4, 0.4);
            const cubeMat = new THREE.MeshStandardMaterial({ 
                color: 0x8b4513,
                wireframe: Math.random() > 0.5
            });
            const cube = new THREE.Mesh(cubeGeo, cubeMat);
            cube.position.set(x, -0.1 + Math.random() * 0.5, z);
            cube.rotation.set(Math.random(), Math.random(), Math.random());
            cube.userData.velocity = new THREE.Vector3(
                (Math.random() - 0.5) * 0.02,
                Math.random() * 0.05,
                (Math.random() - 0.5) * 0.02
            );
            scene.add(cube);
            world.objects.push(cube);
        }
    }
}

function updateAnomalyOS(time) {
    const world = worlds.anomaly;
    
    // Roll ball down lane
    world.rollingBall.position.z -= 0.1;
    world.rollingBall.rotation.x -= 0.2;
    if (world.rollingBall.position.z < -20) {
        world.rollingBall.position.z = 10;
    }
    
    // Ceiling ball impossible rotation
    world.ceilingBall.rotation.x = Math.sin(time) * 0.5;
    world.ceilingBall.rotation.y = time * 0.5;
    world.ceilingBall.position.y = 5 + Math.sin(time * 2) * 0.3;
    
    // PRINCIPLE 1: Update rupture-meter
    world.gauge.geometry.dispose();
    const angle = world.entropy * Math.PI * 2;
    world.gauge.geometry = new THREE.RingGeometry(1, 1.1, 32, 1, 0, angle);
    world.gauge.material.color.setHSL(world.entropy * 0.3, 1, 0.5);
    
    // Update control display
    const entropyDisplay = document.getElementById('entropy-display');
    const entropyBar = document.getElementById('entropy-bar');
    if (entropyDisplay) {
        entropyDisplay.textContent = world.entropy.toFixed(2);
        entropyBar.value = world.entropy * 100;
    }
    
    // Decay entropy slowly
    world.entropy = Math.max(0, world.entropy - 0.001);
    
    // Animate ruptures
    world.ruptures.forEach((rupture, i) => {
        rupture.userData.age += 0.01;
        rupture.scale.setScalar(1 + Math.sin(rupture.userData.age * 5) * 0.2);
        rupture.rotation.x += 0.02;
        rupture.rotation.y += 0.03;
        
        // PRINCIPLE 2: Thermal camera effect (false-color red for heat)
        const heat = rupture.userData.strength * rupture.userData.age;
        rupture.material.color.setHSL(0, 1, 0.5 + heat * 0.3);
        
        // Remove old ruptures
        if (rupture.userData.age > 10) {
            scene.remove(rupture);
            world.ruptures.splice(i, 1);
        }
    });
    
    // Auto-spawn ruptures based on density
    if (Math.random() < world.ruptureDensity * 0.01) {
        spawnRupture();
    }
}
