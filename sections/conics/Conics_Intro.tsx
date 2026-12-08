import React from "react";
import { View, StyleSheet } from "react-native";
import {
    Secao,
    Titulo,
    Subtitulo,
    Paragrafo,
    Forte,
    Equacao,
    Legenda,
    Lista,
    Caixa,
    Exercicio,
    Tabela,
    CorteCone,
} from "../../components";

function Conics_Intro() {
    return (
        <Secao>
            <Titulo>Cônicas: visão geral</Titulo>
            <Paragrafo>
                As cônicas são as curvas que aparecem quando cortamos um cone com um
                plano. Os gregos já as estudavam, e elas estão em toda parte: a órbita
                de um planeta (elipse), o formato de uma antena parabólica, as bordas
                de sombras de abajures (hipérboles), as rodas (circunferências).
            </Paragrafo>

            <Subtitulo>De onde vem o nome</Subtitulo>
            <Paragrafo>
                Imagine um cone duplo, formado por duas "casquinhas" encostadas pela
                ponta. O plano de corte (em vermelho, visto de lado) muda a curva:
            </Paragrafo>
            <View style={s.grade}>
                <CorteCone tipo="circunferencia" />
                <CorteCone tipo="elipse" />
                <CorteCone tipo="parabola" />
                <CorteCone tipo="hiperbole" />
            </View>
            <Lista
                itens={[
                    <React.Fragment key="1"><Forte>Circunferência:</Forte> plano perpendicular ao eixo do cone.</React.Fragment>,
                    <React.Fragment key="2"><Forte>Elipse:</Forte> plano inclinado, mas menos do que a lateral do cone. Corta só uma casquinha, formando uma curva fechada.</React.Fragment>,
                    <React.Fragment key="3"><Forte>Parábola:</Forte> plano paralelo a uma geratriz (lateral) do cone. A curva é aberta.</React.Fragment>,
                    <React.Fragment key="4"><Forte>Hipérbole:</Forte> plano mais inclinado que a lateral. Corta as duas casquinhas e dá dois ramos.</React.Fragment>,
                ]}
            />
            <Paragrafo>
                Se o plano passa pelo vértice do cone, saem os casos degenerados: um
                ponto, uma reta ou um par de retas.
            </Paragrafo>

            <Subtitulo>Definição como lugar geométrico</Subtitulo>
            <Paragrafo>
                Em geometria analítica, cada cônica é definida por uma propriedade
                de distâncias:
            </Paragrafo>
            <Tabela
                cabecalho={["Cônica", "Definição"]}
                pesos={[1, 3]}
                linhas={[
                    ["Circunferência", "Pontos a uma distância fixa r de um ponto C (o centro)"],
                    ["Elipse", "Pontos cuja soma das distâncias a dois focos é constante (2a)"],
                    ["Hipérbole", "Pontos cujo módulo da diferença das distâncias a dois focos é constante (2a)"],
                    ["Parábola", "Pontos equidistantes de um ponto (foco) e de uma reta (diretriz)"],
                ]}
            />

            <Subtitulo>Excentricidade</Subtitulo>
            <Paragrafo>
                A excentricidade e é um número que mede o quanto a curva "abre" ou
                "achata". Ela resume o tipo da cônica:
            </Paragrafo>
            <Tabela
                cabecalho={["e", "Cônica"]}
                pesos={[1, 2]}
                linhas={[
                    ["e = 0", "Circunferência"],
                    ["0 menor que e menor que 1", "Elipse (quanto mais perto de 1, mais achatada)"],
                    ["e = 1", "Parábola"],
                    ["e maior que 1", "Hipérbole (quanto maior, mais aberta)"],
                ]}
            />

            <Subtitulo>Equação geral</Subtitulo>
            <Caixa tipo="info" titulo="Equação do 2º grau em x e y">
                <Equacao>Ax² + Bxy + Cy² + Dx + Ey + F = 0</Equacao>
                <Paragrafo>
                    Toda cônica (inclusive as degeneradas) é descrita por uma
                    equação assim. Nas seções seguintes trabalhamos o caso B = 0
                    (sem termo xy), em que os eixos da curva são paralelos aos eixos
                    coordenados. Quando B é diferente de 0, a curva está girada, e é
                    preciso rotacionar os eixos. Isso se resolve com autovalores e
                    autovetores da matriz [[A, B/2], [B/2, C]].
                </Paragrafo>
            </Caixa>
            <Caixa tipo="destaque" titulo="Para reconhecer (com B = 0)">
                <Lista
                    itens={[
                        "A e C com mesmo sinal e A = C: circunferência.",
                        "A e C com mesmo sinal e A diferente de C: elipse.",
                        "A e C com sinais opostos: hipérbole.",
                        "Só um dos dois (A ou C) diferente de zero: parábola.",
                    ]}
                />
            </Caixa>
            <Paragrafo>
                (Isso vale para curvas não degeneradas. Em casos como x² + y² = 0, o
                "círculo" é só um ponto.)
            </Paragrafo>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Que cônica é 4x² + 9y² = 36?", "E x² − y² = 1?", "E y = x²?"]}
                gabarito="4x² + 9y² = 36 é elipse (A e C positivos e diferentes). x² − y² = 1 é hipérbole (sinais opostos). y = x² é parábola (não tem termo y²)."
            />
            <Exercicio
                enunciado={["Qual excentricidade uma parábola tem?"]}
                gabarito="e = 1."
            />
        </Secao>
    );
}

const s = StyleSheet.create({
    grade: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-around", marginVertical: 8 },
});

export default Conics_Intro;
