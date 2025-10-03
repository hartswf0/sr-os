// MORPH OS – "Form Follows Mutation"
function buildMorphOS() {
    worlds.morph = { objects: [], morphPhase: 0, mutationRate: 0, genome: [], update: updateMorphOS };
    
    // Platform
    const platformGeo = new THREE.CylinderGeometry(5, 5, 0.5, 32);
    const platformMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = -0.25;
    scene.add(platform);
    worlds.morph.objects.push(platform);
    
    // Morphing creature (simplified bird-human hybrid)
    const creatureGroup = new THREE.Group();
    
    // Body
    const bodyGeo = new THREE.SphereGeometry(1, 32, 32);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x36cfc9 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.scale.set(1, 1.5, 0.8);
    creatureGroup.add(body);
    worlds.morph.body = body;
    
    // Wings/Arms (bird-like)
    const wingGeo = new THREE.BoxGeometry(2, 0.2, 1);
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xb46cff });
    const leftWing = new THREE.Mesh(wingGeo, wingMat);
    leftWing.position.set(-1.5, 0.5, 0);
    creatureGroup.add(leftWing);
    worlds.morph.leftWing = leftWing;
    
    const rightWing = new THREE.Mesh(wingGeo, wingMat);
    rightWing.position.set(1.5, 0.5, 0);
    creatureGroup.add(rightWing);
    worlds.morph.rightWing = rightWing;
    
    // Head
    const headGeo = new THREE.SphereGeometry(0.5, 32, 32);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xff6b35 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.set(0, 1.5, 0.3);
    creatureGroup.add(head);
    worlds.morph.head = head;
    
    // Beak/Face
    const beakGeo = new THREE.ConeGeometry(0.2, 0.5, 8);
    const beakMat = new THREE.MeshStandardMaterial({ color: 0xffaa00 });
    const beak = new THREE.Mesh(beakGeo, beakMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 1.5, 0.8);
    creatureGroup.add(beak);
    worlds.morph.beak = beak;
    
    creatureGroup.position.y = 1;
    scene.add(creatureGroup);
    worlds.morph.creature = creatureGroup;
    worlds.morph.objects.push(creatureGroup);
    
    // PRINCIPLE 1: Morph-graph (2D plot)
    const graphGeo = new THREE.BufferGeometry();
    const graphMat = new THREE.PointsMaterial({ color: 0xb46cff, size: 0.05 });
    const graphPoints = [];
    
    for (let i = 0; i < 256; i++) {
        const b = i / 255;  // bird-likeness
        const h = Math.sin(b * Math.PI * 4) * 0.5 + 0.5;  // human-likeness pattern
        graphPoints.push(b * 6 - 3, h * 3 + 2, -5);
    }
    
    graphGeo.setAttribute('position', new THREE.Float32BufferAttribute(graphPoints, 3));
    const graph = new THREE.Points(graphGeo, graphMat);
    scene.add(graph);
    worlds.morph.graph = graph;
    worlds.morph.objects.push(graph);
    
    // Current state dot
    const dotGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xff6b35 });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    graph.add(dot);
    worlds.morph.dot = dot;
    
    // Initialize genome (64 alleles)
    for (let i = 0; i < 64; i++) {
        worlds.morph.genome.push(Math.random());
    }
    
    // PRINCIPLE 4: Controls
    const controls = document.getElementById('controls');
    controls.classList.add('active');
    controls.innerHTML = `
        <div class="control-group">
            <label>Morph Phase (Bird → Human): <span id="morph-val">0.0</span></label>
            <input type="range" id="morph-slider" min="0" max="100" value="0">
        </div>
        <div class="control-group">
            <label>Mutation Rate: <span id="mutation-val">0.00</span></label>
            <input type="range" id="mutation-slider" min="0" max="100" value="0">
        </div>
        <div class="control-group">
            <button id="export-genome">🧬 Export Genome NFT</button>
            <span style="color:#36cfc9; margin-left:10px;">At 0.07 discovers stable griffin</span>
        </div>
    `;
    
    document.getElementById('morph-slider').addEventListener('input', (e) => {
        const val = e.target.value / 100;
        worlds.morph.morphPhase = val;
        document.getElementById('morph-val').textContent = val.toFixed(2);
    });
    
    document.getElementById('mutation-slider').addEventListener('input', (e) => {
        const val = e.target.value / 100;
        worlds.morph.mutationRate = val;
        document.getElementById('mutation-val').textContent = val.toFixed(2);
        
        // PRINCIPLE 4: At 0.07 discover griffin
        if (val >= 0.06 && val <= 0.08) {
            worlds.morph.morphPhase = 0.5;  // Griffin = 50% bird, 50% human
            document.getElementById('morph-slider').value = 50;
            document.getElementById('morph-val').textContent = '0.50';
        }
    });
    
    document.getElementById('export-genome').addEventListener('click', () => {
        const genome = worlds.morph.genome.map(g => Math.floor(g * 255));
        const base64 = btoa(String.fromCharCode(...genome));
        navigator.clipboard.writeText(base64);
        alert('🧬 Genome NFT copied! 64-byte genetic signature.');
    });
    
    camera.position.set(0, 3, 8);
    camera.lookAt(0, 1, 0);
}

function updateMorphOS(time) {
    const world = worlds.morph;
    
    // Apply mutation
    if (world.mutationRate > 0) {
        for (let i = 0; i < world.genome.length; i++) {
            if (Math.random() < world.mutationRate * 0.01) {
                world.genome[i] = Math.random();
            }
        }
    }
    
    // Morph between bird and human
    const t = world.morphPhase;
    
    // Body shape: bird=slender, human=wider
    world.body.scale.set(
        0.8 + t * 0.4,  // wider as human
        1.5 - t * 0.3,  // shorter as human
        0.8 + t * 0.2
    );
    
    // Wings → Arms
    world.leftWing.scale.set(
        1 - t * 0.5,  // shorter as arms
        1 + t * 2,    // thicker as arms
        1
    );
    world.leftWing.position.set(-1.5 + t * 0.3, 0.5, 0);
    world.leftWing.rotation.z = (1 - t) * Math.PI / 6;
    
    world.rightWing.scale.set(
        1 - t * 0.5,
        1 + t * 2,
        1
    );
    world.rightWing.position.set(1.5 - t * 0.3, 0.5, 0);
    world.rightWing.rotation.z = -(1 - t) * Math.PI / 6;
    
    // Head shape
    world.head.scale.set(
        1 + t * 0.3,
        1 + t * 0.2,
        1 + t * 0.3
    );
    
    // Beak → Nose
    world.beak.scale.set(
        1 - t * 0.7,
        1 - t * 0.5,
        1 - t * 0.7
    );
    
    // Color shift
    const birdColor = new THREE.Color(0x36cfc9);
    const humanColor = new THREE.Color(0xffd4a3);
    world.body.material.color.lerpColors(birdColor, humanColor, t);
    
    // Animate wings/arms
    world.leftWing.rotation.y = Math.sin(time * 2) * 0.3 * (1 - t);
    world.rightWing.rotation.y = -Math.sin(time * 2) * 0.3 * (1 - t);
    
    // PRINCIPLE 1 & 5: Update morph-graph dot
    world.dot.position.set(t * 6 - 3, (1 - t) * 3, 0);
    
    // Creature rotation
    world.creature.rotation.y = time * 0.3;
}
