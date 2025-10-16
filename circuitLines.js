import { rayToEdge } from './geometry.js';

export function drawCircuitLines(ctx, canvas, cx, cy, ringOuterRadius, opts = {}) {
    const {
        horizCount = 6,
        vertCount = 4,
        jitter = 0.08,
        // startoffset = 0,
        lineWidth = 1.5,
        color = 'rgba(42, 112, 121, 0.83)',
        glow = 10,
    } = opts;

    const halfH = Math.floor(horizCount / 2);
    const halfV = Math.floor(vertCount / 2);

    const radm = (min, max) => Math.random() * (min - max) + min;

    const angles = [];

    for (let i = 0; i < halfH; i++) angles.push(0 + radm(-jitter, jitter));
    for (let i = 0; i < halfH; i++) angles.push(Math.PI + radm(-jitter, jitter));

    for (let i = 0; i < Math.floor(halfV); i++) angles.push(-Math.PI/2 + radm(-jitter, jitter));
    for (let i = 0; i < Math.ceil(halfV); i++) angles.push(Math.PI/2 + radm(-jitter, jitter));

    ctx.save();
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);
    if (glow > 0) { ctx.shadowBlur = glow; ctx.shadowColor = color; }

    for (const a of angles) {
        const sx = cx + Math.cos(a) * (ringOuterRadius);
        const sy = cy + Math.sin(a) * (ringOuterRadius);

        const { x: ex, y: ey } = rayToEdge(cx, cy, a, canvas.width, canvas.height);

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
    }

    ctx.restore();
}