import React, { ReactNode } from "react";
import { View } from "react-native";
import Svg, { Line, Circle, Polygon, Text as SvgText } from "react-native-svg";
import { cores } from "../cores";
import { SetaPx, V2 } from "./Plano";
import { V3, baseDoPlano, mul, soma, unit } from "./matematica";

export type Proj3 = {
    /** Converte um ponto (x, y, z) em pixels do SVG. */
    P: (v: V3) => V2;
    W: number;
    H: number;
    L: number;
};

type EspacoProps = {
    /** Os eixos vão de −L a L. */
    L?: number;
    largura?: number;
    altura?: number;
    eixos?: boolean;
    /** Grade sobre o plano z = 0. */
    chao?: boolean;
    children?: (p: Proj3) => ReactNode;
};

/**
 * Espaço 3D em perspectiva oblíqua: x aponta para baixo e para a esquerda,
 * y para a direita e z para cima.
 */
export function Espaco3D({
    L = 3,
    largura = 320,
    altura = 300,
    eixos = true,
    chao = false,
    children,
}: EspacoProps) {
    const W = largura;
    const H = altura;
    const s = Math.min(W / (3.2 * L), H / (2.9 * L));
    const ox = W / 2;
    const oy = H / 2;
    const P = (v: V3): V2 => [ox + s * (v[1] - 0.5 * v[0]), oy - s * (v[2] - 0.35 * v[0])];
    const p: Proj3 = { P, W, H, L };

    const linhasChao: ReactNode[] = [];
    if (chao) {
        for (let i = -Math.floor(L); i <= Math.floor(L); i++) {
            const a = P([i, -L, 0]);
            const b = P([i, L, 0]);
            const c = P([-L, i, 0]);
            const d = P([L, i, 0]);
            linhasChao.push(
                <Line key={`cx${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={cores.grade} strokeWidth={1} />,
                <Line key={`cy${i}`} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={cores.grade} strokeWidth={1} />
            );
        }
    }

    const eixo = (nome: string, v: V3) => {
        const neg = P(mul(-1, v));
        const o = P([0, 0, 0]);
        const pos = P(v);
        return (
            <React.Fragment key={nome}>
                <Line
                    x1={neg[0]}
                    y1={neg[1]}
                    x2={o[0]}
                    y2={o[1]}
                    stroke={cores.cinza}
                    strokeWidth={1.2}
                    strokeDasharray="4,4"
                />
                <SetaPx
                    x1={o[0]}
                    y1={o[1]}
                    x2={pos[0]}
                    y2={pos[1]}
                    cor={cores.tintaSuave}
                    espessura={1.5}
                    rotulo={nome}
                />
            </React.Fragment>
        );
    };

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
                {linhasChao}
                {eixos && eixo("x", [L, 0, 0])}
                {eixos && eixo("y", [0, L, 0])}
                {eixos && eixo("z", [0, 0, L])}
                {children ? children(p) : null}
            </Svg>
        </View>
    );
}

/* ------------------------- Peças 3D ------------------------- */

type Base3 = { p: Proj3 };

export function Seta3({
    p,
    de = [0, 0, 0],
    para,
    cor,
    espessura,
    rotulo,
    desloc,
    tracejado,
}: Base3 & {
    de?: V3;
    para: V3;
    cor?: string;
    espessura?: number;
    rotulo?: string;
    desloc?: V2;
    tracejado?: boolean;
}) {
    const a = p.P(de);
    const b = p.P(para);
    return (
        <SetaPx
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            cor={cor}
            espessura={espessura}
            rotulo={rotulo}
            desloc={desloc}
            tracejado={tracejado}
        />
    );
}

export function Seg3({
    p,
    de,
    para,
    cor = cores.azul,
    espessura = 2.2,
    tracejado = false,
}: Base3 & { de: V3; para: V3; cor?: string; espessura?: number; tracejado?: boolean }) {
    const a = p.P(de);
    const b = p.P(para);
    return (
        <Line
            x1={a[0]}
            y1={a[1]}
            x2={b[0]}
            y2={b[1]}
            stroke={cor}
            strokeWidth={espessura}
            strokeDasharray={tracejado ? "5,4" : undefined}
        />
    );
}

/** Trecho da reta ponto + t·dir para t entre t0 e t1. */
export function Reta3({
    p,
    ponto,
    dir,
    t0 = -1,
    t1 = 1,
    cor,
    espessura,
    tracejado,
}: Base3 & {
    ponto: V3;
    dir: V3;
    t0?: number;
    t1?: number;
    cor?: string;
    espessura?: number;
    tracejado?: boolean;
}) {
    return (
        <Seg3
            p={p}
            de={soma(ponto, mul(t0, dir))}
            para={soma(ponto, mul(t1, dir))}
            cor={cor}
            espessura={espessura}
            tracejado={tracejado}
        />
    );
}

export function Pt3({
    p,
    em,
    cor = cores.tinta,
    rotulo,
    desloc = [8, -8],
    r = 4,
}: Base3 & { em: V3; cor?: string; rotulo?: string; desloc?: V2; r?: number }) {
    const q = p.P(em);
    return (
        <>
            <Circle cx={q[0]} cy={q[1]} r={r} fill={cor} />
            {rotulo ? (
                <SvgText
                    x={q[0] + desloc[0]}
                    y={q[1] + desloc[1]}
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

export function Rotulo3({
    p,
    em,
    children,
    cor = cores.tinta,
    ancora = "middle",
    tamanho = 12,
}: Base3 & {
    em: V3;
    children: string;
    cor?: string;
    ancora?: "start" | "middle" | "end";
    tamanho?: number;
}) {
    const q = p.P(em);
    return (
        <SvgText x={q[0]} y={q[1]} fontSize={tamanho} fontWeight="bold" fill={cor} textAnchor={ancora}>
            {children}
        </SvgText>
    );
}

export function Poli3({
    p,
    pts,
    cor = cores.azul,
    opacidade = 0.18,
    borda = true,
}: Base3 & { pts: V3[]; cor?: string; opacidade?: number; borda?: boolean }) {
    return (
        <Polygon
            points={pts.map((q) => p.P(q).join(",")).join(" ")}
            fill={cor}
            fillOpacity={opacidade}
            stroke={borda ? cor : "none"}
            strokeWidth={1.4}
        />
    );
}

/** Pedaço de plano ponto + a·u + b·v, com a e b nos intervalos dados. */
export function Plano3({
    p,
    ponto,
    u,
    v,
    a = [-1, 1],
    b = [-1, 1],
    cor,
    opacidade,
    borda,
}: Base3 & {
    ponto: V3;
    u: V3;
    v: V3;
    a?: V2;
    b?: V2;
    cor?: string;
    opacidade?: number;
    borda?: boolean;
}) {
    const q = (s: number, t: number): V3 => soma(ponto, soma(mul(s, u), mul(t, v)));
    return (
        <Poli3
            p={p}
            pts={[q(a[0], b[0]), q(a[1], b[0]), q(a[1], b[1]), q(a[0], b[1])]}
            cor={cor}
            opacidade={opacidade}
            borda={borda}
        />
    );
}

/** Pedaço do plano n·X = d, um quadrado de lado 2r centrado no ponto mais próximo da origem. */
export function PlanoNormal3({
    p,
    n,
    d,
    r = 2,
    centro,
    cor,
    opacidade,
}: Base3 & { n: V3; d: number; r?: number; centro?: V3; cor?: string; opacidade?: number }) {
    const nn = n[0] * n[0] + n[1] * n[1] + n[2] * n[2];
    const c: V3 = centro ?? mul(d / nn, n);
    const { u, v } = baseDoPlano(unit(n));
    return <Plano3 p={p} ponto={c} u={mul(r, u)} v={mul(r, v)} cor={cor} opacidade={opacidade} />;
}
