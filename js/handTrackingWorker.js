// Classic worker: the MediaPipe WASM loader uses importScripts internally.
let landmarker;
const version = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.17';

self.onmessage = async ({ data }) => {
    if (data.type === 'init') {
        try {
            const { HandLandmarker, FilesetResolver } = await import(`${version}/vision_bundle.mjs`);
            const vision = await FilesetResolver.forVisionTasks(`${version}/wasm`);
            const options = {
                baseOptions: {
                    modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
                    delegate: 'GPU'
                },
                runningMode: 'VIDEO',
                numHands: 1,
                minHandDetectionConfidence: 0.45,
                minHandPresenceConfidence: 0.45,
                minTrackingConfidence: 0.45
            };
            try {
                landmarker = await HandLandmarker.createFromOptions(vision, options);
            } catch {
                options.baseOptions.delegate = 'CPU';
                landmarker = await HandLandmarker.createFromOptions(vision, options);
            }
            // Lightweight 320x240 warmup matches our low-latency capture resolution.
            if (typeof OffscreenCanvas !== 'undefined') {
                const warmup = new OffscreenCanvas(320, 240);
                warmup.getContext('2d').fillRect(0, 0, 320, 240);
                landmarker.detectForVideo(warmup, 0);
            }
            self.postMessage({ type: 'ready' });
        } catch (error) {
            self.postMessage({ type: 'error', message: error?.message || 'Failed to load hand tracking model.' });
        }
        return;
    }
    if (data.type !== 'frame') return;
    try {
        const result = landmarker.detectForVideo(data.frame, data.timestamp);
        self.postMessage({
            type: 'result',
            timestamp: data.timestamp,
            landmarks: result.landmarks[0] || null,
            worldLandmarks: result.worldLandmarks[0] || null
        });
    } catch (error) {
        self.postMessage({ type: 'error', message: error?.message || 'Hand tracking frame failed.' });
    } finally {
        if (data.frame && typeof data.frame.close === 'function') {
            data.frame.close();
        }
    }
};
