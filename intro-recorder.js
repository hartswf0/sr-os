// INTRO RECORDER – Capture Bass-Whitney sequences
// Records canvas frames and exports as video or GIF

let isRecording = false;
let recordedFrames = [];
let mediaRecorder = null;
let recordedChunks = [];

// Initialize recorder UI
function initRecorderUI() {
    const recorderDiv = document.createElement('div');
    recorderDiv.id = 'intro-recorder';
    recorderDiv.style.cssText = `
        position: fixed;
        bottom: 140px;
        right: 20px;
        z-index: 1001;
        background: rgba(0, 0, 0, 0.9);
        border: 2px solid #ff6b35;
        padding: 15px;
        border-radius: 8px;
        font-family: 'Courier New', monospace;
        color: #00ff88;
        display: none;
    `;
    
    recorderDiv.innerHTML = `
        <h3 style="margin: 0 0 10px 0; color: #ff6b35;">🎬 INTRO RECORDER</h3>
        <div style="margin-bottom: 10px;">
            <button id="record-intro" style="background: #ff6b35; color: #000; border: none; padding: 8px 12px; cursor: pointer; font-family: 'Courier New'; font-weight: bold; margin-right: 5px;">⬤ RECORD</button>
            <button id="stop-record" style="background: #333; color: #ff6b35; border: 1px solid #ff6b35; padding: 8px 12px; cursor: pointer; font-family: 'Courier New'; display: none;">⬛ STOP</button>
        </div>
        <div id="record-status" style="font-size: 11px; color: #36cfc9;"></div>
        <div style="margin-top: 10px; font-size: 10px; color: #888;">
            Click RECORD before loading a world.<br>
            Intro will be captured automatically.
        </div>
    `;
    
    document.body.appendChild(recorderDiv);
    
    document.getElementById('record-intro').addEventListener('click', startRecording);
    document.getElementById('stop-record').addEventListener('click', stopRecording);
    
    // Add toggle button to main UI
    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = '🎬 Recorder';
    toggleBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        background: #ff6b35;
        color: #000;
        border: none;
        padding: 10px 15px;
        cursor: pointer;
        font-family: 'Courier New', monospace;
        font-weight: bold;
        border-radius: 5px;
    `;
    toggleBtn.addEventListener('click', () => {
        const recorder = document.getElementById('intro-recorder');
        recorder.style.display = recorder.style.display === 'none' ? 'block' : 'none';
    });
    document.body.appendChild(toggleBtn);
}

function startRecording() {
    const canvas = document.getElementById('intro-canvas');
    
    if (!canvas) {
        updateStatus('❌ Error: Intro canvas not found');
        return;
    }
    
    try {
        // Use MediaRecorder API for canvas recording
        const stream = canvas.captureStream(30); // 30 FPS
        mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'video/webm;codecs=vp9',
            videoBitsPerSecond: 2500000
        });
        
        recordedChunks = [];
        
        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                recordedChunks.push(e.data);
            }
        };
        
        mediaRecorder.onstop = () => {
            const blob = new Blob(recordedChunks, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);
            
            // Create download link
            const a = document.createElement('a');
            a.href = url;
            a.download = `intro-${Date.now()}.webm`;
            a.click();
            
            updateStatus('✅ Intro saved! Check downloads.');
            
            // Reset UI
            document.getElementById('record-intro').style.display = 'inline-block';
            document.getElementById('stop-record').style.display = 'none';
        };
        
        mediaRecorder.start();
        isRecording = true;
        
        updateStatus('🔴 RECORDING... Load a world to capture intro.');
        document.getElementById('record-intro').style.display = 'none';
        document.getElementById('stop-record').style.display = 'inline-block';
        
        // Auto-stop after 12 seconds (max intro length + buffer)
        setTimeout(() => {
            if (isRecording) {
                stopRecording();
            }
        }, 12000);
        
    } catch (err) {
        updateStatus('❌ Recording failed: ' + err.message);
        console.error('Recording error:', err);
    }
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
        isRecording = false;
        updateStatus('⏹️ Recording stopped. Processing...');
    }
}

function updateStatus(message) {
    const status = document.getElementById('record-status');
    if (status) {
        status.textContent = message;
    }
}

// Alternative: Frame-by-frame capture for GIF export
let gifFrames = [];
let gifCapturing = false;

function startGIFCapture() {
    gifFrames = [];
    gifCapturing = true;
    updateStatus('📸 Capturing frames for GIF...');
}

function captureGIFFrame() {
    if (!gifCapturing) return;
    
    const canvas = document.getElementById('intro-canvas');
    if (canvas && canvas.style.display !== 'none') {
        // Capture frame as data URL
        gifFrames.push(canvas.toDataURL('image/png'));
    }
}

function stopGIFCapture() {
    gifCapturing = false;
    
    if (gifFrames.length === 0) {
        updateStatus('❌ No frames captured');
        return;
    }
    
    updateStatus(`✅ Captured ${gifFrames.length} frames. Use external tool to create GIF.`);
    
    // Export frames as JSON for external processing
    const data = {
        frames: gifFrames,
        fps: 30,
        duration: gifFrames.length / 30
    };
    
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `intro-frames-${Date.now()}.json`;
    a.click();
}

// Extend intro playback to support recording
const originalPlayIntro = window.playIntro;
window.playIntro = function(worldName, callback) {
    if (isRecording) {
        updateStatus(`🎬 Recording ${worldName.toUpperCase()} intro...`);
    }
    
    return originalPlayIntro(worldName, () => {
        if (isRecording) {
            // Give a moment for final frame, then stop
            setTimeout(() => {
                stopRecording();
            }, 500);
        }
        if (callback) callback();
    });
};

// Initialize recorder on load
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(initRecorderUI, 500); // Delay to ensure other elements load first
});

// Export functions globally
window.startRecording = startRecording;
window.stopRecording = stopRecording;
window.startGIFCapture = startGIFCapture;
window.captureGIFFrame = captureGIFFrame;
window.stopGIFCapture = stopGIFCapture;
