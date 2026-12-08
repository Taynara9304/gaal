import React, { Children, ReactNode } from "react";
import { View, Text, StyleSheet } from "react-native";
import { cores, MONO } from "./theme";

type Filhos = { children?: ReactNode };

export function Titulo({ children }: Filhos) {
    return <Text style={s.titulo}>{children}</Text>;
}

export function Subtitulo({ children }: Filhos) {
    return <Text style={s.subtitulo}>{children}</Text>;
}

export function Paragrafo({ children }: Filhos) {
    return <Text style={s.paragrafo}>{children}</Text>;
}

/** Negrito dentro de parágrafos. */
export function Forte({ children }: Filhos) {
    return <Text style={s.forte}>{children}</Text>;
}

/** Linha de matemática em fonte monoespaçada. */
export function Equacao({ children }: Filhos) {
    return <Text style={s.equacao}>{children}</Text>;
}

/** Texto pequeno e cinza para legendas de figuras. */
export function Legenda({ children }: Filhos) {
    return <Text style={s.legenda}>{children}</Text>;
}

export function Lista({ itens }: { itens: ReactNode[] }) {
    return (
        <View style={s.lista}>
            {itens.map((item, i) => (
                <View key={i} style={s.itemLista}>
                    <Text style={s.marcador}>•</Text>
                    <Text style={s.itemTexto}>{item}</Text>
                </View>
            ))}
        </View>
    );
}

/**
 * Linha de expressão que mistura texto e frações.
 * Strings soltas são envolvidas em <Text> automaticamente.
 */
export function Expr({ children }: Filhos) {
    return (
        <View style={s.expr}>
            {Children.map(children, (c) =>
                typeof c === "string" || typeof c === "number" ? (
                    <Text style={s.equacao}>{c}</Text>
                ) : (
                    c
                )
            )}
        </View>
    );
}

export function Frac({ n, d }: { n: string; d: string }) {
    return (
        <View style={s.frac}>
            <Text style={s.fracTexto}>{n}</Text>
            <View style={s.fracLinha} />
            <Text style={s.fracTexto}>{d}</Text>
        </View>
    );
}

const s = StyleSheet.create({
    titulo: { fontSize: 28, fontWeight: "700", color: cores.tinta, marginBottom: 12 },
    subtitulo: {
        fontSize: 20,
        fontWeight: "700",
        color: cores.tinta,
        marginTop: 32,
        marginBottom: 10,
    },
    paragrafo: { fontSize: 16, lineHeight: 24, color: cores.tinta, marginBottom: 10 },
    forte: { fontWeight: "700" },
    equacao: { fontFamily: MONO, fontSize: 15, lineHeight: 24, color: cores.tinta },
    legenda: {
        fontSize: 13,
        lineHeight: 18,
        color: cores.tintaSuave,
        textAlign: "center",
        marginBottom: 12,
    },
    lista: { marginBottom: 10 },
    itemLista: { flexDirection: "row", marginBottom: 6 },
    marcador: { width: 18, fontSize: 16, lineHeight: 24, color: cores.azul },
    itemTexto: { flex: 1, fontSize: 16, lineHeight: 24, color: cores.tinta },
    expr: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", marginVertical: 2 },
    frac: { alignItems: "center", marginHorizontal: 4 },
    fracTexto: { fontFamily: MONO, fontSize: 14, lineHeight: 20, color: cores.tinta },
    fracLinha: { alignSelf: "stretch", height: 1.5, backgroundColor: cores.tinta },
});
