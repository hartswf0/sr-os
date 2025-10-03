// ARCHIVE OS – "Capsule the Culture"
function buildArchiveOS() {
    worlds.archive = { objects: [], books: [], chains: [], forkDepth: 0, update: updateArchiveOS };
    
    // Library shelf
    const shelfGeo = new THREE.BoxGeometry(12, 0.3, 2);
    const shelfMat = new THREE.MeshStandardMaterial({ color: 0x654321 });
    const shelf = new THREE.Mesh(shelfGeo, shelfMat);
    shelf.position.set(0, 1, -8);
    scene.add(shelf);
    worlds.archive.shelf = shelf;
    worlds.archive.objects.push(shelf);
    
    // Books with provenance
    const bookData = [
        { title: 'Genesis', color: 0xff6b35, hash: 'a1b2c3' },
        { title: 'Nexus', color: 0x36cfc9, hash: 'd4e5f6' },
        { title: 'Praxis', color: 0xb46cff, hash: 'g7h8i9' },
        { title: 'Axis', color: 0x00ff88, hash: 'j0k1l2' },
        { title: 'Lexis', color: 0xffaa00, hash: 'm3n4o5' }
    ];
    
    bookData.forEach((data, i) => {
        const bookGeo = new THREE.BoxGeometry(0.8, 1.5, 0.3);
        const bookMat = new THREE.MeshStandardMaterial({ color: data.color });
        const book = new THREE.Mesh(bookGeo, bookMat);
        book.position.set(-5 + i * 2.5, 2, -8);
        book.userData.title = data.title;
        book.userData.hash = data.hash;
        book.userData.chainLength = Math.floor(Math.random() * 5) + 3;
        scene.add(book);
        worlds.archive.books.push(book);
        worlds.archive.objects.push(book);
        
        // PRINCIPLE 1: Provenance-chain (3D blockchain blocks)
        const chain = [];
        for (let j = 0; j < book.userData.chainLength; j++) {
            const blockGeo = new THREE.BoxGeometry(0.2, 0.1, 0.3);
            const blockMat = new THREE.MeshBasicMaterial({ 
                color: 0x36cfc9,
                wireframe: true
            });
            const block = new THREE.Mesh(blockGeo, blockMat);
            block.position.set(0, 2 + j * 0.15, 0);
            block.userData.hash = data.hash + j;
            block.userData.index = j;
            book.add(block);
            chain.push(block);
            worlds.archive.objects.push(block);
        }
        worlds.archive.chains.push(chain);
    });
    
    // Timeline visualization
    const timelineGeo = new THREE.PlaneGeometry(14, 0.5);
    const timelineMat = new THREE.MeshBasicMaterial({ 
        color: 0x00ff88,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide
    });
    const timeline = new THREE.Mesh(timelineGeo, timelineMat);
    timeline.position.set(0, 0.5, -8);
    timeline.rotation.x = -Math.PI / 2;
    scene.add(timeline);
    worlds.archive.timeline = timeline;
    worlds.archive.objects.push(timeline);
    
    // PRINCIPLE 4: Controls
    const controls = document.getElementById('controls');
    controls.classList.add('active');
    controls.innerHTML = `
        <div class="control-group">
            <label>Fork Depth: <span id="fork-val">0.00</span></label>
            <input type="range" id="fork-slider" min="0" max="100" value="0">
        </div>
        <div class="control-group">
            <button id="curate-timeline">📅 Curate Timeline</button>
            <button id="export-merkle">🌳 Export Merkle Root</button>
            <span style="color:#36cfc9; margin-left:10px;">At 0.5 books fork</span>
        </div>
        <div class="control-group">
            <label>Click books to trace provenance</label>
        </div>
    `;
    
    document.getElementById('fork-slider').addEventListener('input', (e) => {
        const val = e.target.value / 100;
        worlds.archive.forkDepth = val;
        document.getElementById('fork-val').textContent = val.toFixed(2);
        
        // PRINCIPLE 4: At 0.5 books duplicate
        if (val >= 0.48 && val <= 0.52 && !worlds.archive.forked) {
            forkBooks();
            worlds.archive.forked = true;
        } else if (val < 0.48 || val > 0.52) {
            worlds.archive.forked = false;
        }
    });
    
    document.getElementById('curate-timeline').addEventListener('click', () => {
        // Reorder books chronologically
        worlds.archive.books.forEach((book, i) => {
            book.position.x = -5 + i * 2.5;
            book.position.y = 2 + Math.sin(i) * 0.5;
        });
    });
    
    document.getElementById('export-merkle').addEventListener('click', () => {
        const hashes = worlds.archive.books.map(b => b.userData.hash);
        const merkleRoot = btoa(hashes.join(''));
        navigator.clipboard.writeText(merkleRoot);
        alert('🌳 Merkle root copied! Cryptographic timeline signature.');
    });
    
    // Click to trace provenance
    renderer.domElement.addEventListener('click', (e) => {
        if (currentWorld === 'archive') {
            const raycaster = new THREE.Raycaster();
            const mouse = new THREE.Vector2(
                (e.clientX / window.innerWidth) * 2 - 1,
                -(e.clientY / window.innerHeight) * 2 + 1
            );
            raycaster.setFromCamera(mouse, camera);
            
            const intersects = raycaster.intersectObjects(worlds.archive.books);
            if (intersects.length > 0) {
                const book = intersects[0].object;
                highlightProvenance(book);
            }
        }
    });
    
    camera.position.set(0, 3, 5);
    camera.lookAt(0, 2, -8);
}

function forkBooks() {
    const world = worlds.archive;
    
    // Duplicate each book
    world.books.forEach((book, i) => {
        const forkGeo = new THREE.BoxGeometry(0.8, 1.5, 0.3);
        const forkMat = new THREE.MeshStandardMaterial({ 
            color: book.material.color,
            transparent: true,
            opacity: 0.7
        });
        const fork = new THREE.Mesh(forkGeo, forkMat);
        fork.position.copy(book.position);
        fork.position.x += 0.5;
        fork.position.y += 0.5;
        fork.userData.title = book.userData.title + ' (fork)';
        fork.userData.hash = book.userData.hash + '-fork';
        fork.userData.chainLength = book.userData.chainLength + 1;
        scene.add(fork);
        world.objects.push(fork);
        
        // Add fork indicator
        const forkIndicator = new THREE.Mesh(
            new THREE.ConeGeometry(0.1, 0.3, 8),
            new THREE.MeshBasicMaterial({ color: 0xff00ff })
        );
        forkIndicator.position.set(0, 1, 0);
        fork.add(forkIndicator);
    });
}

function highlightProvenance(book) {
    const world = worlds.archive;
    
    // Reset all chains
    world.chains.forEach(chain => {
        chain.forEach(block => {
            block.material.color.setHex(0x36cfc9);
            block.material.emissive = new THREE.Color(0x000000);
        });
    });
    
    // Highlight selected book's chain
    book.children.forEach(child => {
        if (child.userData.hash) {
            child.material.color.setHex(0xFFD700);
            child.material.emissive = new THREE.Color(0xFFD700);
            child.material.emissiveIntensity = 0.5;
        }
    });
    
    // Display provenance info
    console.log(`📚 Provenance for "${book.userData.title}"`);
    console.log(`   Hash: ${book.userData.hash}`);
    console.log(`   Chain Length: ${book.userData.chainLength}`);
}

function updateArchiveOS(time) {
    const world = worlds.archive;
    
    // Animate books
    world.books.forEach((book, i) => {
        book.rotation.y = Math.sin(time * 0.5 + i) * 0.1;
        book.position.y = 2 + Math.sin(time + i) * 0.05;
    });
    
    // PRINCIPLE 1: Animate provenance chains
    world.chains.forEach(chain => {
        chain.forEach((block, j) => {
            block.rotation.y = time * 0.3 + j * 0.2;
            block.position.y = 2 + j * 0.15 + Math.sin(time * 2 + j) * 0.02;
            
            // Linking animation (lines between blocks)
            if (j > 0) {
                block.material.opacity = 0.8 + Math.sin(time * 3 + j) * 0.2;
            }
        });
    });
    
    // Timeline pulse
    world.timeline.material.opacity = 0.3 + Math.sin(time * 2) * 0.1;
    
    // Apply fork depth effect
    if (world.forkDepth > 0.5) {
        world.shelf.rotation.z = Math.sin(time * 5) * 0.05 * world.forkDepth;
    }
}
