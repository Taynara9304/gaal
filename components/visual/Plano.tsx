import React, { ReactNode } from "react";
import { View } from "react-native";
import Svg, { Line, Circle, Path, Polygon, Text as SvgText } from "react-native-svg";
import { cores } from "../cores";
import { clipSegmento } from "./matematica";

export type V2 = [number, number];

/** Conversão de coordenadas matemáticas para pixels do SVG. */
export type Proj = {
    X: (x: number) => number;
    Y: (y: number) => number;
    k: number;
    W: number;
    H: number;
    xmin: number;
    xmax: number;
    ymin: number;
    ymax: number;
};

type PlanoProps = {
    xmin: number;
    xmax: number;
    ymin: number;
    ymax: number;
    largura?: number;
    grade?: boolean;
    /** Espaçamento da grade e dos números nos eixos. */
    passo?: number;
    children?: (p: Proj) => ReactNode;
};

/** Plano cartesiano com grade e eixos. Os desenhos entram como função filha. */
export function Plano({
    xmin,
    xmax,
    ymin,
    ymax,
    largura = 320,
    grade = true,
    passo = 1,
    children,
}: PlanoProps) {
    const W = largura;
    const k = W / (xmax - xmin);
    const H = k * (ymax - ymin);
    const p: Proj = {
        X: (x) => (x - xmin) * k,
        Y: (y) => H - (y - ymin) * k,
        k,
        W,
        H,
        xmin,
        xmax,
        ymin,
        ymax,
    };

    const xs: number[] = [];
    for (let i = Math.ceil(xmin / passo); i * passo <= xmax + 1e-9; i++) xs.push(i * passo);
    const ys: number[] = [];
    for (let i = Math.ceil(ymin / passo); i * passo <= ymax + 1e-9; i++) ys.push(i * passo);
    const eixoX = ymin <= 0 && ymax >= 0;
    const eixoY = xmin <= 0 && xmax >= 0;
    const fmt = (n: number) => String(Math.round(n * 100) / 100).replace("-", "−");

    return (
        <View
            style={{
                width: "100%",
                maxWidth: W,
                alignSelf: "center",
                aspectRatio: W / H,
                marginVertical: 8,
                backgroundColor: cores.branco,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: cores.linha,
                overflow: "hidden",
            }}
        >
            <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
                {grade &&
                    xs.map((x) => (
                        <Line
                            key={`gx${x}`}
                            x1={p.X(x)}
                            y1={0}
                            x2={p.X(x)}
                            y2={H}
                            stroke={cores.grade}
                            strokeWidth={1}
                        />
                    ))}
                {grade &&
                    ys.map((y) => (
                        <Line
                            key={`gy${y}`}
                            x1={0}
                            y1={p.Y(y)}
                            x2={W}
                            y2={p.Y(y)}
                            stroke={cores.grade}
                            strokeWidth={1}
                        />
                    ))}
                {eixoX && (
                    <Line
                        x1={0}
                        y1={p.Y(0)}
                        x2={W}
                        y2={p.Y(0)}
                        stroke={cores.tintaSuave}
                        strokeWidth={1.4}
                    />
                )}
                {eixoY && (
                    <Line
                        x1={p.X(0)}
                        y1={0}
                        x2={p.X(0)}
                        y2={H}
                        stroke={cores.tintaSuave}
                        strokeWidth={1.4}
                    />
                )}
                {eixoX &&
                    xs
                        .filter((x) => Math.abs(x) > 1e-9)
                        .map((x) => (
                            <SvgText
                                key={`tx${x}`}
                                x={p.X(x)}
                                y={p.Y(0) + 12}
                                fontSize={9}
                                fill={cores.cinza}
                                textAnchor="middle"
                            >
                                {fmt(x)}
                            </SvgText>
                        ))}
                {eixoY &&
                    ys
                        .filter((y) => Math.abs(y) > 1e-9)
                        .map((y) => (
                            <SvgText
                                key={`ty${y}`}
                                x={p.X(0) - 4}
                                y={p.Y(y) + 3}
                                fontSize={9}
                                fill={cores.cinza}
                                textAnchor="end"
                            >
                                {fmt(y)}
                            </SvgText>
                        ))}
                {eixoX && (
                    <SvgText x={W - 8} y={p.Y(0) - 6} fontSize={11} fill={cores.tintaSuave} fontStyle="italic">
                        x
                    </SvgText>
                )}
                {eixoY && (
                    <SvgText x={p.X(0) + 6} y={11} fontSize={11} fill={cores.tintaSuave} fontStyle="italic">
                        y
                    </SvgText>
                )}
                {children ? children(p) : null}
            </Svg>
        </View>
    );
}

/* ---------------- Peças em pixels (usadas também pelo 3D) ---------------- */

type SetaPxProps = {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    cor?: string;
    espessura?: number;
    rotulo?: string;
    desloc?: V2;
    tracejado?: boolean;
};

export function SetaPx({
    x1,
    y1,
    x2,
    y2,
    cor = cores.azul,
    espessura = 2.2,
    rotulo,
    desloc = [0, 0],
    tracejado = false,
}: SetaPxProps) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 0.5) return null;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const hl = Math.min(10, len * 0.5);
    const hw = 4.5;
    const bx = x2 - hl * c;
    const by = y2 - hl * s;
    const px = -s * hw;
    const py = c * hw;
    return (
        <>
            <Line
                x1={x1}
                y1={y1}
                x2={bx}
                y2={by}
                stroke={cor}
                strokeWidth={espessura}
                strokeDasharray={tracejado ? "5,4" : undefined}
            />
            <Polygon points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`} fill={cor} />
            {rotulo ? (
                <SvgText
                    x={x2 + c * 13 + desloc[0]}
                    y={y2 + s * 13 + 4 + desloc[1]}
                    fontSize={13}
                    fontWeight="bold"
                    fill={cor}
                    textAnchor="middle"
                >
                    {rotulo}
                </SvgText>
            ) : null}
        </>
    );
}

/* ---------------- Peças em coordenadas matemáticas ---------------- */

type Base = { p: Proj };

export function Seta({
    p,
    de = [0, 0],
    para,
    cor,
    espessura,
    rotulo,
    desloc,
    tracejado,
}: Base & {
    de?: V2;
    para: V2;
    cor?: string;
    espessura?: number;
    rotulo?: string;
    desloc?: V2;
    tracejado?: boolean;
}) {
    return (
        <SetaPx
            x1={p.X(de[0])}
            y1={p.Y(de[1])}
            x2={p.X(para[0])}
            y2={p.Y(para[1])}
            cor={cor}
            espessura={espessura}
            rotulo={rotulo}
            desloc={desloc}
            tracejado={tracejado}
        />
    );
}

export function Seg({
    p,
    de,
    para,
    cor = cores.tinta,
    espessura = 2,
    tracejado = false,
}: Base & { de: V2; para: V2; cor?: string; espessura?: number; tracejado?: boolean }) {
    return (
        <Line
            x1={p.X(de[0])}
            y1={p.Y(de[1])}
            x2={p.X(para[0])}
            y2={p.Y(para[1])}
            stroke={cor}
            strokeWidth={espessura}
            strokeDasharray={tracejado ? "5,4" : undefined}
        />
    );
}

/** Reta que atravessa toda a janela, definida por um ponto e uma direção. */
export function RetaInf({
    p,
    ponto,
    dir,
    cor = cores.azul,
    espessura = 2.2,
    tracejado = false,
}: Base & { ponto: V2; dir: V2; cor?: string; espessura?: number; tracejado?: boolean }) {
    const T = 1000;
    const c = clipSegmento(
        ponto[0] - T * dir[0],
        ponto[1] - T * dir[1],
        ponto[0] + T * dir[0],
        ponto[1] + T * dir[1],
        p.xmin,
        p.xmax,
        p.ymin,
        p.ymax
    );
    if (!c) return null;
    return (
        <Line
            x1={p.X(c[0])}
            y1={p.Y(c[1])}
            x2={p.X(c[2])}
            y2={p.Y(c[3])}
            stroke={cor}
            strokeWidth={espessura}
            strokeDasharray={tracejado ? "6,4" : undefined}
        />
    );
}

export function Pt({
    p,
    em,
    cor = cores.tinta,
    rotulo,
    desloc = [8, -8],
    r = 4,
}: Base & { em: V2; cor?: string; rotulo?: string; desloc?: V2; r?: number }) {
    const x = p.X(em[0]);
    const y = p.Y(em[1]);
    return (
        <>
            <Circle cx={x} cy={y} r={r} fill={cor} />
            {rotulo ? (
                <SvgText
                    x={x + desloc[0]}
                    y={y + desloc[1]}
                    fontSize={12}
                    fontWeight="bold"
                    fill={cor}
                    textAnchor={desloc[0] < 0 ? "end" : "start"}
                >
                    {rotulo}
                </SvgText>
            ) : null}
        </>
    );
}

export function Rotulo({
    p,
    em,
    children,
    cor = cores.tinta,
    ancora = "middle",
    desloc = [0, 0],
    tamanho = 12,
    negrito = false,
}: Base & {
    em: V2;
    children: string;
    cor?: string;
    ancora?: "start" | "middle" | "end";
    desloc?: V2;
    tamanho?: number;
    negrito?: boolean;
}) {
    return (
        <SvgText
            x={p.X(em[0]) + desloc[0]}
            y={p.Y(em[1]) + desloc[1]}
            fontSize={tamanho}
            fontWeight={negrito ? "bold" : "normal"}
            fill={cor}
            textAnchor={ancora}
        >
            {children}
        </SvgText>
    );
}

/** Curva dada por t ↦ (x, y). Interrompe o traço quando sai da janela. */
export function Curva({
    p,
    f,
    t0,
    t1,
    n = 240,
    cor = cores.azul,
    espessura = 2.4,
    tracejado = false,
}: Base & {
    f: (t: number) => V2;
    t0: number;
    t1: number;
    n?: number;
    cor?: string;
    espessura?: number;
    tracejado?: boolean;
}) {
    const mx = (p.xmax - p.xmin) * 0.15;
    const my = (p.ymax - p.ymin) * 0.15;
    const dentro = (q: V2) =>
        q[0] >= p.xmin - mx && q[0] <= p.xmax + mx && q[1] >= p.ymin - my && q[1] <= p.ymax + my;
    let d = "";
    let anteriorDentro = false;
    for (let i = 0; i <= n; i++) {
        const q = f(t0 + ((t1 - t0) * i) / n);
        const ok = dentro(q);
        if (ok) {
            d += `${anteriorDentro ? "L" : "M"}${p.X(q[0]).toFixed(1)},${p.Y(q[1]).toFixed(1)} `;
        }
        anteriorDentro = ok;
    }
    if (!d) return null;
    return (
        <Path
            d={d}
            stroke={cor}
            strokeWidth={espessura}
            fill="none"
            strokeDasharray={tracejado ? "6,4" : undefined}
        />
    );
}

/** Arco de ângulo (graus, sentido anti-horário) com rótulo opcional. */
export function Arco({
    p,
    centro = [0, 0],
    de,
    ate,
    raio = 26,
    cor = cores.laranja,
    rotulo,
    desloc = [0, 0],
}: Base & {
    centro?: V2;
    de: number;
    ate: number;
    raio?: number;
    cor?: string;
    rotulo?: string;
    desloc?: V2;
}) {
    const cx = p.X(centro[0]);
    const cy = p.Y(centro[1]);
    const rad = (g: number) => (g * Math.PI) / 180;
    const N = 24;
    let d = "";
    for (let i = 0; i <= N; i++) {
        const a = rad(de + ((ate - de) * i) / N);
        d += `${i === 0 ? "M" : "L"}${(cx + raio * Math.cos(a)).toFixed(1)},${(cy - raio * Math.sin(a)).toFixed(1)} `;
    }
    const m = rad((de + ate) / 2);
    return (
        <>
            <Path d={d} stroke={cor} strokeWidth={2} fill="none" />
            {rotulo ? (
                <SvgText
                    x={cx + (raio + 12) * Math.cos(m) + desloc[0]}
                    y={cy - (raio + 12) * Math.sin(m) + 4 + desloc[1]}
                    fontSize={12}
                    fontWeight="bold"
                    fill={cor}
                    textAnchor="middle"
                >
                    {rotulo}
                </SvgText>
            ) : null}
        </>
    );
}

/** Quadradinho de ângulo reto no vértice, entre as direções d1 e d2. */
export function AnguloReto({
    p,
    vertice,
    d1,
    d2,
    tam = 10,
    cor = cores.tintaSuave,
}: Base & { vertice: V2; d1: V2; d2: V2; tam?: number; cor?: string }) {
    const n1 = Math.hypot(d1[0], d1[1]);
    const n2 = Math.hypot(d2[0], d2[1]);
    const ax = (d1[0] / n1) * tam;
    const ay = (-d1[1] / n1) * tam;
    const bx = (d2[0] / n2) * tam;
    const by = (-d2[1] / n2) * tam;
    const x = p.X(vertice[0]);
    const y = p.Y(vertice[1]);
    return (
        <Path
            d={`M${x + ax},${y + ay} L${x + ax + bx},${y + ay + by} L${x + bx},${y + by}`}
            stroke={cor}
            strokeWidth={1.5}
            fill="none"
        />
    );
}

export function Poli({
    p,
    pts,
    cor = cores.azul,
    opacidade = 0.15,
    borda = true,
}: Base & { pts: V2[]; cor?: string; opacidade?: number; borda?: boolean }) {
    return (
        <Polygon
            points={pts.map((q) => `${p.X(q[0])},${p.Y(q[1])}`).join(" ")}
            fill={cor}
            fillOpacity={opacidade}
            stroke={borda ? cor : "none"}
            strokeWidth={1.5}
        />
    );
}
