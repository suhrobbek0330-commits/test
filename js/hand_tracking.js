const videoElement = document.getElementById('input-video');
const canvasElement = document.getElementById('output-canvas');
const canvasCtx = canvasElement.getContext('2d');
const statusElement = document.getElementById('gesture-status');

let lastFingerCount = -1;

function onResults(results) {
    // Draw the landmarks for diagnostics
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        let maxFingers = 0;

        for (const landmarks of results.multiHandLandmarks) {
            // Draw standard hands
            drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, { color: '#00f2ff', lineWidth: 2 });
            drawLandmarks(canvasCtx, landmarks, { color: '#7000ff', lineWidth: 1, radius: 2 });

            // Finger counting logic
            const fingers = countFingers(landmarks);
            maxFingers = Math.max(maxFingers, fingers);

            // Get hand position (Landmark 9 is the middle finger base, good for center)
            const palm = landmarks[9];
            if (window.updateThreePosition) {
                // Map normalize (0-1) to something useful for Three.js
                // Note: MediaPipe X is mirrored if camera is not flipped in CSS, 
                // but since we flip video in CSS we might need adjustment.
                window.updateThreePosition(palm.x, palm.y);
            }
        }

        if (maxFingers !== lastFingerCount) {
            lastFingerCount = maxFingers;
            updateStatus(maxFingers);

            // Call three.js update
            if (window.updateThreeShape) {
                window.updateThreeShape(maxFingers);
            }
        }
    } else {
        if (lastFingerCount !== -1) {
            lastFingerCount = -1;
            updateStatus(-1);
            if (window.setHandLost) window.setHandLost();
        }
    }
    canvasCtx.restore();
}

function countFingers(landmarks) {
    let count = 0;

    // Finger tips landmarks: 8, 12, 16, 20
    const fingerTips = [8, 12, 16, 20];
    const fingerPips = [6, 10, 14, 18]; // Joints below tips

    // Check 4 fingers (Index, Middle, Ring, Pinky)
    for (let i = 0; i < 4; i++) {
        if (landmarks[fingerTips[i]].y < landmarks[fingerPips[i]].y) {
            count++;
        }
    }

    // Thumb logic (X-axis comparison)
    // Landmark 4 (tip) vs Landmark 2 (base/IP)
    // Note: This simplified version might need adjustment for L/R hands
    const thumbTip = landmarks[4];
    const thumbBase = landmarks[2];

    // For general tracking, we check if thumb tip is far enough from center or higher
    if (Math.abs(thumbTip.x - thumbBase.x) > 0.05) {
        count++;
    }

    return count;
}

function updateStatus(count) {
    if (count === -1) {
        statusElement.innerText = "Qo'lingizni ko'rsating";
        return;
    }
    const messages = [
        "Qo'lingizni ko'rsating",
        "1 barmoq - Kub",
        "2 barmoq - Sfera",
        "3 barmoq - Torus",
        "4 barmoq - Tugun",
        "5 barmoq - ULTRA REJIM!"
    ];
    statusElement.innerText = messages[count] || messages[0];
}

const hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});

hands.onResults(onResults);

const camera = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 640,
    height: 480
});

camera.start().then(() => {
    console.log("Kamera ishga tushdi");
    statusElement.innerText = "Kamera tayyor!";
});
