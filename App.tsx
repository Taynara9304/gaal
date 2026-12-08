import React, { useEffect, useMemo, useState } from "react";
import {
    BackHandler,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { capitulos } from "./sections";
import type { SecaoInfo } from "./sections";
import { cores } from "./components/";

type Item = SecaoInfo & { capitulo: string };

export default function App() {
    // Lista plana de todas as seções, na ordem do índice
    const itens: Item[] = useMemo(
        () => capitulos.flatMap((c) => c.secoes.map((s) => ({ ...s, capitulo: c.titulo }))),
        []
    );
    const [atual, setAtual] = useState<number | null>(null);

    // Botão "voltar" do Android leva ao menu em vez de fechar o app
    useEffect(() => {
        const sub = BackHandler.addEventListener("hardwareBackPress", () => {
            if (atual !== null) {
                setAtual(null);
                return true;
            }
            return false;
        });
        return () => sub.remove();
    }, [atual]);

    const topo = Platform.OS === "android" ? StatusBar.currentHeight ?? 0 : 0;

    /* ------------------------- Menu ------------------------- */
    if (atual === null) {
        let contador = 0;
        return (
            <SafeAreaView style={[s.tela, { paddingTop: topo }]}>
                <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />
                <ScrollView contentContainerStyle={s.menu}>
                    <Text style={s.titulo}>Álgebra Linear e Geometria Analítica</Text>
                    <Text style={s.subtitulo}>Escolha uma seção para estudar.</Text>
                    {capitulos.map((cap) => (
                        <View key={cap.id} style={s.capitulo}>
                            <Text style={s.capituloTitulo}>{cap.titulo}</Text>
                            {cap.secoes.map((sec) => {
                                const indice = contador++;
                                return (
                                    <Pressable
                                        key={sec.id}
                                        onPress={() => setAtual(indice)}
                                        style={({ pressed }) => [s.linhaMenu, pressed && s.pressionado]}
                                    >
                                        <View style={s.numero}>
                                            <Text style={s.numeroTexto}>{indice + 1}</Text>
                                        </View>
                                        <Text style={s.linhaTexto}>{sec.titulo}</Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                    ))}
                </ScrollView>
            </SafeAreaView>
        );
    }

    /* ------------------------- Seção ------------------------- */
    const item = itens[atual];
    const Conteudo = item.Componente;
    const temAnterior = atual > 0;
    const temProxima = atual < itens.length - 1;

    return (
        <SafeAreaView style={[s.tela, { paddingTop: topo }]}>
            <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />

            <View style={s.barra}>
                <Pressable onPress={() => setAtual(null)} style={({ pressed }) => [s.botaoMenu, pressed && s.pressionado]}>
                    <Text style={s.botaoMenuTexto}>‹ Menu</Text>
                </Pressable>
                <View style={s.barraTitulo}>
                    <Text style={s.barraCapitulo} numberOfLines={1}>{item.capitulo}</Text>
                    <Text style={s.barraSecao} numberOfLines={1}>{item.titulo}</Text>
                </View>
            </View>

            {/* key força o conteúdo a recomeçar do topo a cada troca de seção */}
            <View style={s.conteudo}>
                <Conteudo key={item.id} />
            </View>

            <View style={s.rodape}>
                <Pressable
                    disabled={!temAnterior}
                    onPress={() => setAtual(atual - 1)}
                    style={({ pressed }) => [s.botaoNav, !temAnterior && s.desativado, pressed && s.pressionado]}
                >
                    <Text style={s.botaoNavTexto}>‹ Anterior</Text>
                </Pressable>
                <Text style={s.contagem}>{atual + 1} / {itens.length}</Text>
                <Pressable
                    disabled={!temProxima}
                    onPress={() => setAtual(atual + 1)}
                    style={({ pressed }) => [s.botaoNav, s.botaoPrimario, !temProxima && s.desativado, pressed && s.pressionado]}
                >
                    <Text style={[s.botaoNavTexto, s.botaoPrimarioTexto]}>Próxima ›</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const s = StyleSheet.create({
    tela: { flex: 1, backgroundColor: cores.fundo },

    menu: { padding: 20, paddingBottom: 40, maxWidth: 720, width: "100%", alignSelf: "center" },
    titulo: { fontSize: 28, fontWeight: "700", color: cores.tinta, marginTop: 12 },
    subtitulo: { fontSize: 16, color: cores.tintaSuave, marginTop: 6, marginBottom: 12 },
    capitulo: { marginTop: 20 },
    capituloTitulo: { fontSize: 18, fontWeight: "700", color: cores.azul, marginBottom: 8 },
    linhaMenu: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: cores.branco,
        borderWidth: 1,
        borderColor: cores.linha,
        borderRadius: 10,
        padding: 12,
        marginBottom: 8,
    },
    numero: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: cores.azulClaro,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    numeroTexto: { color: cores.azul, fontWeight: "700", fontSize: 13 },
    linhaTexto: { flex: 1, fontSize: 16, color: cores.tinta },

    barra: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: cores.branco,
        borderBottomWidth: 1,
        borderBottomColor: cores.linha,
    },
    botaoMenu: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, backgroundColor: cores.azulClaro, marginRight: 12 },
    botaoMenuTexto: { color: cores.azul, fontWeight: "700", fontSize: 14 },
    barraTitulo: { flex: 1 },
    barraCapitulo: { fontSize: 12, color: cores.tintaSuave },
    barraSecao: { fontSize: 15, fontWeight: "700", color: cores.tinta },

    conteudo: { flex: 1 },

    rodape: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: cores.branco,
        borderTopWidth: 1,
        borderTopColor: cores.linha,
    },
    botaoNav: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8, backgroundColor: cores.azulClaro },
    botaoNavTexto: { color: cores.azul, fontWeight: "700", fontSize: 14 },
    botaoPrimario: { backgroundColor: cores.azul },
    botaoPrimarioTexto: { color: cores.branco },
    contagem: { fontSize: 13, color: cores.tintaSuave },
    desativado: { opacity: 0.35 },
    pressionado: { opacity: 0.75 },
});