import React from "react";
import { View } from "react-native";
import Svg, { Ellipse, Line, Polygon, Text as SvgText } from "react-native-svg";
import { cores } from "../cores";

export type TipoCorte = "circunferencia" | "elipse" | "parabola" | "hiperbole";

const nomes: Record<TipoCorte, string> = {
    circunferencia: "Circunferência",
    elipse: "Elipse",
    parabola: "Parábola",
    hiperbole: "Hipérbole",
};

/** Ângulo (em graus, contado a partir da horizontal) do plano de corte. */
const inclinacao: Record<TipoCorte, number> = {
    circunferencia: 0,
    elipse: 22,
    parabola: 56.3, // paralelo à geratriz do cone
    hiperbole: 80,
};

/** Duplo cone visto de lado, com o plano de corte em vermelho. */
export function CorteCone({ tipo, largura = 150 }: { tipo: TipoCorte; largura?: number }) {
    const ang = (inclinacao[tipo] * Math.PI) / 180;
    // Ponto por onde passa o plano de corte (em coordenadas do desenho 140x160).
    const centro: [number, number] = tipo === "hiperbole" ? [60, 70] : [70, 40];
    const meio = tipo === "hiperbole" ? 62 : 42;
    const x1 = centro[0] - meio * Math.cos(ang);
    const y1 = centro[1] + meio * Math.sin(ang);
    const x2 = centro[0] + meio * Math.cos(ang);
    const y2 = centro[1] - meio * Math.sin(ang);

    return (
        <View style={{ width: largura, aspectRatio: 140 / 160, alignItems: "center" }}>
            <Svg width="100%" height="100%" viewBox="0 0 140 160">
                <Polygon points="70,70 30,10 110,10" fill={cores.azulClaro} stroke={cores.azul} strokeWidth={1.5} />
                <Polygon points="70,70 30,130 110,130" fill={cores.azulClaro} stroke={cores.azul} strokeWidth={1.5} />
                <Ellipse cx={70} cy={10} rx={40} ry={7} fill="none" stroke={cores.azul} strokeWidth={1.5} />
                <Ellipse cx={70} cy={130} rx={40} ry={7} fill="none" stroke={cores.azul} strokeWidth={1.5} />
                <Line x1={70} y1={4} x2={70} y2={136} stroke={cores.cinza} strokeWidth={1} strokeDasharray="3,3" />
                <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={cores.vermelho} strokeWidth={3} />
                <SvgText x={70} y={154} fontSize={12} fontWeight="bold" fill={cores.tinta} textAnchor="middle">
                    {nomes[tipo]}
                </SvgText>
            </Svg>
        </View>
    );
}
