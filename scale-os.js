// SCALE OS – "Infinite Zoom. Same Truth."
function buildScaleOS() {
    worlds.scale = { objects: [], trucks: [], zoomLevel: 1, zoomVelocity: 0, update: updateScaleOS };
    
    // Beach/ground
    const beachGeo = new THREE.PlaneGeometry(100, 100);
    const beachMat = new THREE.MeshStandardMaterial({ color: 0xc2b280 });
    const beach = new THREE.Mesh(beachGeo, beachMat);
    beach.rotation.x = -Math.PI / 2;
    scene.add(beach);
    worlds.scale.objects.push(beach);
    
    // PRINCIPLE 1: Fractal ruler (log-scale strip)
    const rulerGeo = new THREE.PlaneGeometry(0.2, 100, 1, 100);
    const rulerMat = new THREE.MeshBasicMaterial({ vertexColors: true });
    const colors = [];
    const positions = rulerGeo.attributes.position;
    
    for (let i = 0; i < positions.count; i++) {
        const z = positions.getZ(i);
        const logZ = Math.log2(Math.abs(z) + 1);
        const hue = (logZ % 1);  // Cycles every octave
        const color = new THREE.Color().setHSL(hue, 1, 0.5);
        colors.push(color.r, color.g, color.b);
    }
    
    rulerGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const ruler = new THREE.Mesh(rulerGeo, rulerMat);
    ruler.rotation.x = -Math.PI / 2;
    ruler.position.set(15, 0.01, 0);
    scene.add(ruler);
    worlds.scale.ruler = ruler;
    worlds.scale.objects.push(ruler);
    
    // Trucks at different scales (fractal self-similarity)
    for (let i = 0; i < 8; i++) {
        const size = Math.pow(0.5, i);
        const truckGeo = new THREE.BoxGeometry(2 * size, 1.5 * size, 3 * size);
        const truckMat = new THREE.MeshStandardMaterial({ color: 0xff6b35 });
        const truck = new THREE.Mesh(truckGeo, truckMat);
        truck.position.set(-10 + i * 3, 0.75 * size, -5 + i * 2);
        truck.userData.baseSize = size;
        truck.userData.basePosY = 0.75 * size;
        scene.add(truck);
        worlds.scale.trucks.push(truck);
        worlds.scale.objects.push(truck);
    }
    
    // PRINCIPLE 4: Controls
    const controls = document.getElementById('controls');
    controls.classList.add('active');
    controls.innerHTML = `
        <div class="control-group">
            <label>Zoom Level: <span id="zoom-val">1.0</span>x</label>
            <input type="range" id="zoom-slider" min="-100" max="100" value="0">
        </div>
        <div class="control-group">
            <label>Zoom Velocity: <span id="vel-val">0.0</span></label>
            <input type="range" id="vel-slider" min="-200" max="200" value="0">
        </div>
        <div class="control-group">
            <button id="export-fractal">🔬 Export Fractal Signature</button>
            <span style="color:#36cfc9; margin-left:10px;">Negative velocity = negative mass</span>
        </div>
    `;
    
    document.getElementById('zoom-slider').addEventListener('input', (e) => {
        const val = Math.pow(2, e.target.value / 20);
        worlds.scale.zoomLevel = val;
        document.getElementById('zoom-val').textContent = val.toFixed(2);
    });
    
    document.getElementById('vel-slider').addEventListener('input', (e) => {
        const vel = e.target.value / 100;
        document.getElementById('vel-val').textContent = vel.toFixed(2);
        worlds.scale.zoomVelocity = vel;
    });
    
    document.getElementById('export-fractal').addEventListener('click', () => {
        const signature = new Float32Array(512);
        for (let i = 0; i < 512; i++) {
            signature[i] = worlds.scale.zoomLevel * Math.sin(i / 512 * Math.PI * 2);
        }
        const base64 = btoa(String.fromCharCode(...new Uint8Array(signature.buffer)));
        navigator.clipboard.writeText(base64);
        alert('🔬 Fractal signature copied! 512-byte binary float array.');
    });
    
    camera.position.set(0, 10, 20);
    camera.lookAt(0, 0, 0);
}

function updateScaleOS(time) {
    const world = worlds.scale;
    
    // Apply zoom to all trucks
    world.trucks.forEach((truck, i) => {
        const scale = truck.userData.baseSize * world.zoomLevel;
        truck.scale.setScalar(scale);
        
        // PRINCIPLE 4: Negative mass behavior (when zoom velocity is negative)
        if (world.zoomVelocity < -1) {
            // Trucks float away like balloons
            truck.position.y += 0.02 * Math.abs(world.zoomVelocity);
            truck.rotation.y += 0.01;
            truck.rotation.x += 0.005;
            
            if (truck.position.y > 20) {
                truck.position.y = truck.userData.basePosY;
            }
        } else {
            // Return to ground
            truck.position.y = THREE.MathUtils.lerp(
                truck.position.y, 
                truck.userData.basePosY, 
                0.05
            );
            truck.rotation.y = THREE.MathUtils.lerp(truck.rotation.y, 0, 0.05);
            truck.rotation.x = THREE.MathUtils.lerp(truck.rotation.x, 0, 0.05);
        }
    });
    
    // Animate ruler
    world.ruler.position.y = 0.01 + Math.sin(time * 2) * 0.005;
    
    // Camera zoom effect
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 20 / world.zoomLevel, 0.05);
}
