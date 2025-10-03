// TEMPO OS – "Speed Has Layers"
function buildTempoOS() {
    worlds.tempo = { objects: [], turtles: [], bpm: 120, update: updateTempoOS };
    
    // Highway/road
    const roadGeo = new THREE.PlaneGeometry(8, 100);
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    scene.add(road);
    worlds.tempo.objects.push(road);
    
    // Lane markings
    for (let i = -40; i < 40; i += 4) {
        const lineGeo = new THREE.BoxGeometry(0.3, 0.05, 2);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0xffff00 });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.position.set(0, 0.05, i);
        scene.add(line);
        worlds.tempo.objects.push(line);
    }
    
    // PRINCIPLE 1: Turtles with iso-chrone shells
    const speeds = [0.03, 0.02, 0.015, 0.025];
    const colors = [0x36cfc9, 0xff6b35, 0xb46cff, 0x00ff88];
    
    for (let i = 0; i < 4; i++) {
        const turtleGeo = new THREE.BoxGeometry(1.5, 0.8, 2);
        const turtleMat = new THREE.MeshStandardMaterial({ color: colors[i] });
        const turtle = new THREE.Mesh(turtleGeo, turtleMat);
        turtle.position.set((i - 1.5) * 2, 0.4, -20 + i * 10);
        turtle.userData.speed = speeds[i];
        turtle.userData.baseSpeed = speeds[i];
        turtle.userData.dilationRadius = 2 + 8 * (1 - speeds[i] / 0.03);
        scene.add(turtle);
        worlds.tempo.turtles.push(turtle);
        worlds.tempo.objects.push(turtle);
        
        // PRINCIPLE 1: Iso-chrone shell
        const shellGeo = new THREE.SphereGeometry(1, 32, 32);
        const shellMat = new THREE.MeshBasicMaterial({
            color: colors[i],
            transparent: true,
            opacity: 0.15,
            side: THREE.BackSide
        });
        const shell = new THREE.Mesh(shellGeo, shellMat);
        shell.scale.setScalar(turtle.userData.dilationRadius);
        turtle.add(shell);
        turtle.userData.shell = shell;
    }
    
    // PRINCIPLE 4: Controls
    const controls = document.getElementById('controls');
    controls.classList.add('active');
    controls.innerHTML = `
        <div class="control-group">
            <label>BPM (Global Tempo): <span id="bpm-val">120</span></label>
            <input type="range" id="bpm-slider" min="60" max="180" value="120">
        </div>
        <div class="control-group">
            <button id="export-tempo">🎵 Export Tempo-Score</button>
            <span style="color:#36cfc9; margin-left:10px;">At 137 BPM shells resonate</span>
        </div>
    `;
    
    document.getElementById('bpm-slider').addEventListener('input', (e) => {
        const bpm = parseInt(e.target.value);
        document.getElementById('bpm-val').textContent = bpm;
        worlds.tempo.bpm = bpm;
        
        worlds.tempo.turtles.forEach(t => {
            t.userData.speed = t.userData.baseSpeed * (bpm / 120);
        });
        
        // PRINCIPLE 4: At 137 BPM shells merge
        if (bpm >= 135 && bpm <= 139) {
            worlds.tempo.turtles.forEach(t => {
                t.userData.shell.material.color.setHex(0xFFD700);
                t.userData.shell.material.opacity = 0.3;
            });
        } else {
            worlds.tempo.turtles.forEach((t, i) => {
                t.userData.shell.material.color.setHex(colors[i]);
                t.userData.shell.material.opacity = 0.15;
            });
        }
    });
    
    document.getElementById('export-tempo').addEventListener('click', () => {
        const score = worlds.tempo.turtles.map(t => ({
            lane: Math.round(t.position.x),
            time: Math.round(t.position.z),
            speed: t.userData.speed
        }));
        const data = JSON.stringify({ bpm: worlds.tempo.bpm, notes: score });
        navigator.clipboard.writeText(data);
        alert('🎵 Tempo-Score copied! MIDI-compatible JSON patch.');
    });
    
    camera.position.set(0, 8, 5);
    camera.lookAt(0, 0, 0);
}

function updateTempoOS(time) {
    const world = worlds.tempo;
    
    world.turtles.forEach((turtle, i) => {
        // Move turtles
        turtle.position.z += turtle.userData.speed;
        if (turtle.position.z > 50) turtle.position.z = -50;
        
        // PRINCIPLE 1: Update shell size based on speed (time-dilation)
        const r = 2 + 8 * (1 - turtle.userData.speed / 0.03);
        turtle.userData.dilationRadius = r;
        turtle.userData.shell.scale.setScalar(r);
        
        // Check for shell intersections (PRINCIPLE 1: overlap = double-stretched time)
        world.turtles.forEach((other, j) => {
            if (i < j) {
                const dist = turtle.position.distanceTo(other.position);
                const combined = turtle.userData.dilationRadius + other.userData.dilationRadius;
                if (dist < combined) {
                    // Shells intersect - show red overlap
                    turtle.userData.shell.material.emissive = new THREE.Color(0xff0000);
                    turtle.userData.shell.material.emissiveIntensity = 0.3;
                } else {
                    turtle.userData.shell.material.emissive = new THREE.Color(0x000000);
                    turtle.userData.shell.material.emissiveIntensity = 0;
                }
            }
        });
        
        // Rotation
        turtle.rotation.y = Math.sin(time + i) * 0.1;
    });
}
