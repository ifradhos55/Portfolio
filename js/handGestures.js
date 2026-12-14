window.Portfolio = window.Portfolio || {};

// Refined thumb-gesture classifier for Air-Scroll:
// - Thumbs up (4 fingers curled, thumb pointing upward) -> scroll up (-1)
// - Thumbs down (4 fingers curled, thumb pointing downward) -> scroll down (+1)
// - Open palm / any extended finger -> instant brake (0)
window.Portfolio.HandGesture = class {
    constructor() {
        this.reset();
    }

    reset() {
        this.direction = 0;
        this.candidate = 0;
        this.candidateFrames = 0;
    }

    static distance(a, b) {
        return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    }

    static angle(a, b, c) {
        const ab = [a.x - b.x, a.y - b.y, a.z - b.z];
        const cb = [c.x - b.x, c.y - b.y, c.z - b.z];
        const length = Math.hypot(...ab) * Math.hypot(...cb);
        if (length < 1e-8) return 180;
        const cosine = ab.reduce((sum, value, i) => sum + value * cb[i], 0) / length;
        return Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
    }

    update(landmarks, worldLandmarks, aspectRatio = 4 / 3) {
        const valid = points => points?.length === 21 && points.every(p =>
            p && [p.x, p.y, p.z].every(Number.isFinite));
        if (!valid(landmarks)) return this.neutral(false);

        const joints = valid(worldLandmarks) ? worldLandmarks : landmarks.map(p => ({
            x: p.x * aspectRatio, y: p.y, z: p.z * aspectRatio
        }));
        const distance = this.constructor.distance;
        const angle = this.constructor.angle;
        const palmWidth = distance(joints[5], joints[17]);
        if (palmWidth < 1e-5) return this.neutral(false);

        const holding = this.direction !== 0;

        // Require all 4 non-thumb fingers curled; straightening any finger stops immediately.
        let curledCount = 0;
        for (const base of [5, 9, 13, 17]) {
            const [mcp, pip, dip, tip] = joints.slice(base, base + 4);
            const length = distance(mcp, pip) + distance(pip, dip) + distance(dip, tip);
            const folded = angle(mcp, pip, dip) < (holding ? 162 : 150) ||
                angle(pip, dip, tip) < (holding ? 156 : 142);
            if (length > 1e-5 && folded && distance(mcp, tip) / length < (holding ? 0.90 : 0.84)) {
                curledCount++;
            }
        }
        const curled = curledCount === 4;

        // Forgiving natural thumb extension (handles relaxed slight IP curve on thumbs-up/down)
        // while still cleanly rejecting folded fists.
        const thumbAngle = angle(joints[2], joints[3], joints[4]);
        const thumbSpread = distance(joints[4], joints[5]) / palmWidth;
        const thumbExtended = thumbAngle > (holding ? 116 : 126) &&
            thumbSpread > (holding ? 0.36 : 0.44);

        // Aspect-corrected 2D vertical orientation relative to camera frame.
        const dx = (landmarks[4].x - landmarks[2].x) * aspectRatio;
        const dy = landmarks[4].y - landmarks[2].y;
        const length = Math.hypot(dx, dy);
        const imagePalmWidth = Math.hypot(
            (landmarks[5].x - landmarks[17].x) * aspectRatio,
            landmarks[5].y - landmarks[17].y
        );

        const verticalRatio = length > 0 ? Math.abs(dy) / length : 0;
        const vertical = verticalRatio > (holding ? 0.46 : 0.55);
        const visibleThumb = Math.abs(dy) > imagePalmWidth * (holding ? 0.17 : 0.23);

        const next = curled && thumbExtended && vertical && visibleThumb ? Math.sign(dy) : 0;

        if (!next) return this.neutral(true);
        if (next === this.direction) {
            return {
                direction: next,
                hasHand: true,
                gesture: next < 0 ? 'up' : 'down'
            };
        }

        // Require two fresh frames to engage or reverse; neutral/open-palm brakes on frame 1.
        this.direction = 0;
        this.candidateFrames = next === this.candidate ? this.candidateFrames + 1 : 1;
        this.candidate = next;
        if (this.candidateFrames >= 2) {
            this.direction = next;
        }
        return {
            direction: this.direction,
            hasHand: true,
            gesture: this.direction < 0 ? 'up' : this.direction > 0 ? 'down' : 'paused'
        };
    }

    neutral(hasHand) {
        this.direction = 0;
        this.candidate = 0;
        this.candidateFrames = 0;
        return {
            direction: 0,
            hasHand,
            gesture: hasHand ? 'paused' : 'none'
        };
    }
};

window.Portfolio.AirScrollMotion = class {
    constructor(options = {}) {
        this.baseSpeed = options.baseSpeed || 650;
        this.staleMs = options.staleMs || 180;
        this.smooth = Boolean(options.smooth);
        this.reset();
    }

    reset() {
        this.direction = 0;
        this.currentVelocity = 0;
        this.updatedAt = -Infinity;
        this.lastTick = null;
    }

    update(direction, capturedAt) {
        this.direction = direction;
        this.updatedAt = capturedAt;
    }

    step(now) {
        const elapsed = this.lastTick === null ? 0 : Math.min(32, Math.max(0, now - this.lastTick));
        this.lastTick = now;
        const dt = elapsed / 1000;

        const stale = now - this.updatedAt > this.staleMs;
        const targetVelocity = stale ? 0 : this.direction * this.baseSpeed;

        if (!this.smooth) {
            this.currentVelocity = targetVelocity;
            return targetVelocity * dt;
        }

        // Frame-rate-independent exponential smoothing (identical feel at 60Hz, 90Hz, 120Hz):
        // gentle ramp-up for precision, crisp brake when opening palm or reversing direction.
        const reversing = targetVelocity !== 0 &&
            this.currentVelocity !== 0 &&
            Math.sign(targetVelocity) !== Math.sign(this.currentVelocity);
        const rate = targetVelocity === 0 ? 18 : reversing ? 22 : 9.5;
        const alpha = 1 - Math.exp(-rate * dt);

        this.currentVelocity += (targetVelocity - this.currentVelocity) * alpha;
        if (targetVelocity === 0 && Math.abs(this.currentVelocity) < 6) {
            this.currentVelocity = 0;
        }
        return this.currentVelocity * dt;
    }
};
