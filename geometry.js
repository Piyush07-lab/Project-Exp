export function rayToEdge(cx, cy, angle, width, height) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    const EPS = 1e-6;

    let tBest = Infinity;
    let hitX = cx;
    let  hitY = cy;

    if (dx > EPS) {
        const t = (width - cx) / dx;
        const y = cy + t * dy;
        
        if (y >= 0 && y <= height && t > 0 && t < tBest) {
            tBest = t; 
            hitX = width;
            hitY = y;
        }
    }

    if (dx < -EPS) {
        const t = (0 - cy) / dx;
        const y = cy + t * dy;

        if (y >= 0 && y <= height && t > 0 && t < tBest) {
            tBest = t;
            hitX = 0;
            hitY = y;
        }
    }

    if (dy > EPS) {
        const t = (height - cy) / dy;
        const x = cx + t * dx;

        if (x >= 0 && x <= width && t > 0 && t < tBest) {
            tBest = t;
            hitX = x;
            hitY = height;
        }
    }

    if (dy < -EPS) {
        const t = (0 - cy) / dy;
        const x = cx + t * dx;

        if (x >= 0 && x <= width && t > 0 && t < tBest) {
            tBest = t;
            hitX = x;
            hitY = 0;
        }
    }

    return { x: hitX, y: hitY };
}