export type V3 = [number, number, number];

export const soma = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (k: number, a: V3): V3 => [k * a[0], k * a[1], k * a[2]];
export const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
];
export const norma = (a: V3): number => Math.sqrt(dot(a, a));
export const unit = (a: V3): V3 => mul(1 / norma(a), a);

/**
 * Recorta o segmento (x1,y1)-(x2,y2) ao retângulo dado (Liang–Barsky).
 * Devolve null se o segmento ficar totalmente fora.
 */
export function clipSegmento(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    xmin: number,
    xmax: number,
    ymin: number,
    ymax: number
): [number, number, number, number] | null {
    let t0 = 0;
    let t1 = 1;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const clip = (p: number, q: number): boolean => {
        if (p === 0) return q >= 0;
        const r = q / p;
        if (p < 0) {
            if (r > t1) return false;
            if (r > t0) t0 = r;
        } else {
            if (r < t0) return false;
            if (r < t1) t1 = r;
        }
        return true;
    };
    if (clip(-dx, x1 - xmin) && clip(dx, xmax - x1) && clip(-dy, y1 - ymin) && clip(dy, ymax - y1)) {
        return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
    }
    return null;
}

/** Dois vetores unitários perpendiculares a n (base do plano de normal n). */
export function baseDoPlano(n: V3): { u: V3; v: V3 } {
    const eixo: V3 =
        Math.abs(n[0]) <= Math.abs(n[1]) && Math.abs(n[0]) <= Math.abs(n[2])
            ? [1, 0, 0]
            : Math.abs(n[1]) <= Math.abs(n[2])
            ? [0, 1, 0]
            : [0, 0, 1];
    const u = unit(cross(n, eixo));
    const v = unit(cross(n, u));
    return { u, v };
}
