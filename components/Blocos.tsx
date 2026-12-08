import React, { ReactNode, useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { cores, corFundo, corTexto, MONO } from "./theme";
import type { NomeCor } from "./theme";
import { Equacao } from "./Texto";

/* ---------------------------- Secao ---------------------------- */

/** Página rolável de uma seção. */
export function Secao({ children }: { children: ReactNode }) {
    return (
        <ScrollView style={s.tela} contentContainerStyle={s.container}>
            {children}
        </ScrollView>
    );
}

/* ---------------------------- Caixa ---------------------------- */

export type TipoCaixa =
    | "info"
    | "destaque"
    | "resultado"
    | "alerta"
    | "definicao"
    | "teorema";

const estiloCaixa: Record<TipoCaixa, { fundo: string; borda: string }> = {
    info: { fundo: cores.branco, borda: cores.linha },
    destaque: { fundo: cores.azulClaro, borda: cores.azul },
    resultado: { fundo: cores.verdeClaro, borda: cores.verde },
    alerta: { fundo: cores.laranjaClaro, borda: cores.laranja },
    definicao: { fundo: cores.azulClaro, borda: cores.azul },
    teorema: { fundo: cores.roxoClaro, borda: cores.roxo },
};

export function Caixa({
    titulo,
    tipo = "info",
    children,
}: {
    titulo?: string;
    tipo?: TipoCaixa;
    children?: ReactNode;
}) {
    const e = estiloCaixa[tipo];
    return (
        <View style={[s.caixa, { backgroundColor: e.fundo, borderLeftColor: e.borda }]}>
            {titulo ? <Text style={s.caixaTitulo}>{titulo}</Text> : null}
            {children}
        </View>
    );
}

/* ---------------------------- Passo ---------------------------- */

export function Passo({
    numero,
    titulo,
    children,
}: {
    numero: string;
    titulo: string;
    children?: ReactNode;
}) {
    return (
        <View style={s.passo}>
            <View style={s.passoNumero}>
                <Text style={s.passoNumeroTexto}>{numero}</Text>
            </View>
            <View style={s.passoCorpo}>
                <Text style={s.passoTitulo}>{titulo}</Text>
                {children}
            </View>
        </View>
    );
}

/* ---------------------------- Exercicio ---------------------------- */

export function Exercicio({
    enunciado,
    gabarito,
    dica,
}: {
    enunciado: string[];
    gabarito: string;
    dica?: string;
}) {
    const [aberto, setAberto] = useState(false);
    const [dicaAberta, setDicaAberta] = useState(false);

    return (
        <View style={s.exercicio}>
            {enunciado.map((linha, i) => (
                <Equacao key={i}>{linha}</Equacao>
            ))}
            <View style={s.botoes}>
                {dica ? (
                    <Pressable
                        onPress={() => setDicaAberta(!dicaAberta)}
                        style={({ pressed }) => [
                            s.botao,
                            s.botaoSecundario,
                            pressed && s.pressionado,
                        ]}
                    >
                        <Text style={s.botaoTextoSecundario}>
                            {dicaAberta ? "Esconder dica" : "Dica"}
                        </Text>
                    </Pressable>
                ) : null}
                <Pressable
                    onPress={() => setAberto(!aberto)}
                    style={({ pressed }) => [s.botao, pressed && s.pressionado]}
                >
                    <Text style={s.botaoTexto}>
                        {aberto ? "Esconder resposta" : "Ver resposta"}
                    </Text>
                </Pressable>
            </View>
            {dicaAberta && dica ? <Text style={s.dica}>{dica}</Text> : null}
            {aberto ? <Text style={s.gabarito}>{gabarito}</Text> : null}
        </View>
    );
}

/* ---------------------------- Stepper ---------------------------- */

/** Controle −/+ para o aluno mexer em um valor e ver o desenho mudar. */
export function Stepper({
    rotulo,
    valor,
    min,
    max,
    passo = 1,
    onChange,
    formato,
}: {
    rotulo: string;
    valor: number;
    min: number;
    max: number;
    passo?: number;
    onChange: (v: number) => void;
    formato?: (v: number) => string;
}) {
    const ajusta = (d: number) => {
        const novo = Math.round((valor + d) * 1e6) / 1e6;
        onChange(Math.min(max, Math.max(min, novo)));
    };
    return (
        <View style={s.stepper}>
            <Text style={s.stepperRotulo}>{rotulo}</Text>
            <Pressable
                onPress={() => ajusta(-passo)}
                style={({ pressed }) => [s.stepperBotao, pressed && s.pressionado]}
            >
                <Text style={s.stepperBotaoTexto}>−</Text>
            </Pressable>
            <Text style={s.stepperValor}>{formato ? formato(valor) : String(valor)}</Text>
            <Pressable
                onPress={() => ajusta(passo)}
                style={({ pressed }) => [s.stepperBotao, pressed && s.pressionado]}
            >
                <Text style={s.stepperBotaoTexto}>+</Text>
            </Pressable>
        </View>
    );
}

/* ---------------------------- Tabela ---------------------------- */

export function Tabela({
    cabecalho,
    linhas,
    pesos,
}: {
    cabecalho: string[];
    linhas: string[][];
    /** Largura relativa de cada coluna. */
    pesos?: number[];
}) {
    const peso = (j: number) => pesos?.[j] ?? 1;
    return (
        <View style={s.tabela}>
            <View style={[s.tabelaLinha, s.tabelaCabecalho]}>
                {cabecalho.map((c, j) => (
                    <Text key={j} style={[s.tabelaCelula, s.tabelaCabTexto, { flex: peso(j) }]}>
                        {c}
                    </Text>
                ))}
            </View>
            {linhas.map((linha, i) => (
                <View
                    key={i}
                    style={[s.tabelaLinha, i % 2 === 1 && { backgroundColor: cores.fundo }]}
                >
                    {linha.map((c, j) => (
                        <Text key={j} style={[s.tabelaCelula, { flex: peso(j) }]}>
                            {c}
                        </Text>
                    ))}
                </View>
            ))}
        </View>
    );
}

/* ---------------------------- Arvore de decisão ---------------------------- */

export type NoArvore = {
    texto: string;
    cor?: NomeCor;
    filhos?: { rotulo: string; no: NoArvore }[];
};

/** Fluxograma vertical: cada ramo mostra a condição e o que vem depois. */
export function Arvore({ no }: { no: NoArvore }) {
    const cor = no.cor ?? "azul";
    return (
        <View>
            <View
                style={[
                    s.no,
                    { backgroundColor: corFundo[cor], borderColor: corTexto[cor] },
                ]}
            >
                <Text style={[s.noTexto, { color: corTexto[cor] }]}>{no.texto}</Text>
            </View>
            {no.filhos ? (
                <View style={s.ramos}>
                    {no.filhos.map((f, i) => (
                        <View key={i} style={s.ramo}>
                            <Text style={s.ramoRotulo}>{f.rotulo}</Text>
                            <Arvore no={f.no} />
                        </View>
                    ))}
                </View>
            ) : null}
        </View>
    );
}

/* ---------------------------- Estilos ---------------------------- */

const s = StyleSheet.create({
    tela: { flex: 1, width: "100%", backgroundColor: cores.fundo },
    container: {
        padding: 20,
        paddingBottom: 48,
        maxWidth: 720,
        width: "100%",
        alignSelf: "center",
    },

    caixa: { borderLeftWidth: 4, borderRadius: 6, padding: 14, marginVertical: 10 },
    caixaTitulo: { fontSize: 16, fontWeight: "700", color: cores.tinta, marginBottom: 8 },

    passo: { flexDirection: "row", marginBottom: 18 },
    passoNumero: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: cores.azul,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
        marginTop: 1,
    },
    passoNumeroTexto: { color: cores.branco, fontWeight: "700", fontSize: 15 },
    passoCorpo: { flex: 1 },
    passoTitulo: { fontSize: 17, fontWeight: "700", color: cores.tinta, marginBottom: 6 },

    exercicio: {
        backgroundColor: cores.branco,
        borderWidth: 1,
        borderColor: cores.linha,
        borderRadius: 8,
        padding: 14,
        marginBottom: 12,
    },
    botoes: { flexDirection: "row", flexWrap: "wrap", marginTop: 12 },
    botao: {
        marginRight: 8,
        marginBottom: 4,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 6,
        backgroundColor: cores.azul,
    },
    botaoSecundario: { backgroundColor: cores.azulClaro },
    pressionado: { opacity: 0.75 },
    botaoTexto: { color: cores.branco, fontWeight: "600", fontSize: 14 },
    botaoTextoSecundario: { color: cores.azul, fontWeight: "600", fontSize: 14 },
    dica: { marginTop: 8, fontSize: 15, lineHeight: 22, color: cores.tintaSuave },
    gabarito: { marginTop: 8, fontSize: 15, lineHeight: 22, color: cores.tinta },

    stepper: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
    stepperRotulo: { fontFamily: MONO, fontSize: 15, color: cores.tinta, marginRight: 10 },
    stepperBotao: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: cores.azul,
        alignItems: "center",
        justifyContent: "center",
    },
    stepperBotaoTexto: { color: cores.branco, fontSize: 22, fontWeight: "700", lineHeight: 26 },
    stepperValor: {
        minWidth: 64,
        textAlign: "center",
        fontFamily: MONO,
        fontSize: 16,
        fontWeight: "700",
        color: cores.tinta,
    },

    tabela: {
        borderWidth: 1,
        borderColor: cores.linha,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: cores.branco,
        marginVertical: 10,
    },
    tabelaLinha: { flexDirection: "row", borderTopWidth: 1, borderTopColor: cores.grade },
    tabelaCabecalho: { backgroundColor: cores.azulClaro, borderTopWidth: 0 },
    tabelaCelula: { padding: 8, fontSize: 14, lineHeight: 20, color: cores.tinta },
    tabelaCabTexto: { fontWeight: "700", color: cores.azul },

    no: { borderWidth: 1.5, borderRadius: 8, padding: 10, alignSelf: "flex-start", maxWidth: "100%" },
    noTexto: { fontSize: 14, lineHeight: 20, fontWeight: "600" },
    ramos: {
        marginLeft: 14,
        borderLeftWidth: 2,
        borderLeftColor: cores.linha,
        paddingLeft: 12,
        paddingTop: 6,
    },
    ramo: { marginBottom: 8 },
    ramoRotulo: { fontSize: 13, color: cores.tintaSuave, marginBottom: 4, fontStyle: "italic" },
});
