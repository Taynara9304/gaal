import React, { ReactNode } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { cores, corFundo, corTexto, MONO } from "./theme";
import type { NomeCor } from "./theme";

type Celula = [number, number];
type Realce = { i: number; j: number; cor?: NomeCor };

export type MatrizProps = {
    linhas: string[][];
    /** Desenha a barra vertical antes da última coluna. */
    aumentada?: boolean;
    /** Desenha a barra vertical antes da coluna de índice `barra`. */
    barra?: number;
    /** Células de pivô (destacadas em azul). */
    pivos?: Celula[];
    /** Células destacadas com cor própria. */
    realces?: Realce[];
    /** Texto à esquerda, por exemplo "A =". */
    rotulo?: string;
};

export function MatrizCorpo({
    linhas,
    aumentada = false,
    barra,
    pivos = [],
    realces = [],
    rotulo,
}: MatrizProps) {
    const ncol = linhas[0]?.length ?? 0;
    const b = barra ?? (aumentada ? ncol - 1 : -1);

    const corDe = (i: number, j: number): NomeCor | undefined => {
        const r = realces.find((x) => x.i === i && x.j === j);
        if (r) return r.cor ?? "azul";
        if (pivos.some(([pi, pj]) => pi === i && pj === j)) return "azul";
        return undefined;
    };

    return (
        <View style={s.linhaRotulo}>
            {rotulo ? <Text style={s.rotulo}>{rotulo}</Text> : null}
            <View style={s.matriz}>
                {linhas.map((linha, i) => (
                    <View key={i} style={s.linha}>
                        {linha.map((valor, j) => {
                            const c = corDe(i, j);
                            return (
                                <View
                                    key={j}
                                    style={[
                                        s.celula,
                                        j === b && s.celulaBarra,
                                        c ? { backgroundColor: corFundo[c] } : null,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            s.numero,
                                            c ? { color: corTexto[c], fontWeight: "700" } : null,
                                        ]}
                                    >
                                        {valor}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>
                ))}
            </View>
        </View>
    );
}

/** Matriz com rolagem horizontal, para telas estreitas. */
export function Matriz(props: MatrizProps) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.scroll}
        >
            <MatrizCorpo {...props} />
        </ScrollView>
    );
}

/** Sinal entre matrizes (=, ×, +) para usar dentro de <Sequencia>. */
export function Simbolo({ children }: { children: ReactNode }) {
    return <Text style={s.simbolo}>{children}</Text>;
}

/** Linha horizontal de <MatrizCorpo> e <Simbolo>, ex.: A · B = I. */
export function Sequencia({ children }: { children: ReactNode }) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.sequencia}
        >
            {children}
        </ScrollView>
    );
}

type EtapaProps = MatrizProps & { operacoes: string[] };

/** Uma etapa de escalonamento: operações feitas + matriz resultante. */
export function Etapa({ operacoes, aumentada = true, ...resto }: EtapaProps) {
    return (
        <View style={s.etapa}>
            {operacoes.map((op, i) => (
                <Text key={i} style={s.operacao}>
                    {op}
                </Text>
            ))}
            <Matriz aumentada={aumentada} {...resto} />
        </View>
    );
}

const s = StyleSheet.create({
    scroll: { paddingVertical: 6 },
    sequencia: { paddingVertical: 6, alignItems: "center" },
    linhaRotulo: { flexDirection: "row", alignItems: "center" },
    rotulo: { fontFamily: MONO, fontSize: 16, color: cores.tinta, marginRight: 8 },
    matriz: {
        borderLeftWidth: 2,
        borderRightWidth: 2,
        borderColor: cores.tinta,
        borderRadius: 4,
        paddingVertical: 6,
        paddingHorizontal: 4,
        alignSelf: "flex-start",
    },
    linha: { flexDirection: "row" },
    celula: {
        minWidth: 46,
        paddingVertical: 5,
        paddingHorizontal: 6,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 4,
    },
    celulaBarra: {
        borderLeftWidth: 2,
        borderLeftColor: cores.tintaSuave,
        borderRadius: 0,
        marginLeft: 4,
    },
    numero: { fontFamily: MONO, fontSize: 16, color: cores.tinta },
    simbolo: {
        fontFamily: MONO,
        fontSize: 20,
        color: cores.tinta,
        marginHorizontal: 10,
    },
    etapa: { marginBottom: 12 },
    operacao: { fontFamily: MONO, fontSize: 14, color: cores.azul },
});
