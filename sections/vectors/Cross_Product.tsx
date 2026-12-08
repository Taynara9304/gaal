import React from "react";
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
    Matriz,
    Exercicio,
    Espaco3D,
    Seta3,
    Plano3,
    Poli3,
    Pt3,
    Rotulo3,
    cores,
} from "../../components";

function Cross_Product() {
    return (
        <Secao>
            <Titulo>Produto vetorial</Titulo>
            <Paragrafo>
                O produto vetorial existe só em ℝ³. Ele pega dois vetores e
                devolve um terceiro vetor, perpendicular aos dois. Por isso é a
                ferramenta natural para achar a normal de um plano e para
                calcular áreas.
            </Paragrafo>

            <Subtitulo>Definição por determinante</Subtitulo>
            <Paragrafo>
                Para u = (u₁, u₂, u₃) e v = (v₁, v₂, v₃), o produto vetorial é o
                "determinante" abaixo, onde i, j, k são os vetores canônicos
                (1,0,0), (0,1,0) e (0,0,1):
            </Paragrafo>
            <Matriz
                rotulo="u × v ="
                linhas={[
                    ["i", "j", "k"],
                    ["u₁", "u₂", "u₃"],
                    ["v₁", "v₂", "v₃"],
                ]}
            />
            <Paragrafo>
                Expandindo pela primeira linha (com o padrão de sinais + − +):
            </Paragrafo>
            <Equacao>u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁)</Equacao>
            <Paragrafo>
                Repare que a segunda coordenada tem a ordem trocada, por causa do
                sinal − do cofator de j.
            </Paragrafo>

            <Paragrafo><Forte>Exemplo.</Forte> u = (1, 2, 3) e v = (4, 5, 6).</Paragrafo>
            <Matriz
                linhas={[
                    ["i", "j", "k"],
                    ["1", "2", "3"],
                    ["4", "5", "6"],
                ]}
            />
            <Equacao>i: 2·6 − 3·5 = −3</Equacao>
            <Equacao>j: 3·4 − 1·6 = 6</Equacao>
            <Equacao>k: 1·5 − 2·4 = −3</Equacao>
            <Paragrafo>
                Então u × v = (−3, 6, −3). Teste de sanidade: o resultado deve ser
                ortogonal a u e a v. Com u: −3 + 12 − 9 = 0. Com v: −12 + 30 − 18 = 0.
                Está certo.
            </Paragrafo>

            <Subtitulo>O que significa geometricamente</Subtitulo>
            <Caixa tipo="teorema" titulo="Propriedades geométricas">
                <Lista
                    itens={[
                        <Paragrafo key="1"><Forte>Direção:</Forte> u × v é perpendicular a u e a v.</Paragrafo>,
                        <Paragrafo key="2"><Forte>Sentido:</Forte> regra da mão direita. Os dedos vão de u para v e o polegar aponta o sentido de u × v.</Paragrafo>,
                        <Paragrafo key="3"><Forte>Comprimento:</Forte> ‖u × v‖ = ‖u‖·‖v‖·sen θ, que é a área do paralelogramo formado por u e v.</Paragrafo>,
                    ]}
                />
            </Caixa>

            <Paragrafo>
                Veja com u = (2, 0, 0) e v = (1, 2, 0), os dois deitados no plano
                xy. O paralelogramo tem base 2 e altura 2, área 4. O produto
                vetorial é (0, 0, 4), apontando para cima, perpendicular ao plano.
                Na figura, ele está desenhado pela metade do tamanho para caber.
            </Paragrafo>
            <Espaco3D L={2.6}>
                {(p) => (
                    <>
                        <Poli3 p={p} pts={[[0, 0, 0], [2, 0, 0], [3, 2, 0], [1, 2, 0]]} cor={cores.verde} opacidade={0.2} />
                        <Seta3 p={p} para={[2, 0, 0]} cor={cores.azul} rotulo="u" desloc={[-4, 8]} />
                        <Seta3 p={p} para={[1, 2, 0]} cor={cores.laranja} rotulo="v" desloc={[6, 2]} />
                        <Seta3 p={p} para={[0, 0, 2]} cor={cores.vermelho} rotulo="u × v" desloc={[24, 2]} espessura={3} />
                        <Rotulo3 p={p} em={[1.6, 1.6, 0]} cor={cores.verde}>área 4</Rotulo3>
                    </>
                )}
            </Espaco3D>
            <Legenda>
                O vetor vermelho (u × v) é perpendicular ao paralelogramo verde.
            </Legenda>

            <Subtitulo>Propriedades algébricas</Subtitulo>
            <Caixa tipo="info">
                <Lista
                    itens={[
                        "Anticomutativo: v × u = −(u × v). Trocar a ordem inverte o sentido.",
                        "u × u = 0, e u × v = 0 exatamente quando u e v são paralelos (ou um deles é nulo).",
                        "Distributivo: u × (v + w) = u × v + u × w.",
                        "(k·u) × v = k·(u × v).",
                        "i × j = k, j × k = i, k × i = j.",
                        "Não é associativo: (u × v) × w costuma ser diferente de u × (v × w).",
                    ]}
                />
            </Caixa>
            <Paragrafo>
                A segunda propriedade fornece um teste de paralelismo: dois vetores
                são paralelos quando o produto vetorial é zero. Por exemplo,
                (1, 2, 3) × (2, 4, 6) = (0, 0, 0).
            </Paragrafo>

            <Subtitulo>Aplicação 1: área de um triângulo</Subtitulo>
            <Paragrafo>
                O triângulo é metade do paralelogramo, então A = ½‖AB × AC‖.
                Exemplo com A(1,0,0), B(0,1,0) e C(0,0,1):
            </Paragrafo>
            <Equacao>AB = (−1, 1, 0)   AC = (−1, 0, 1)</Equacao>
            <Equacao>AB × AC = (1·1 − 0·0, 0·(−1) − (−1)·1, (−1)·0 − 1·(−1)) = (1, 1, 1)</Equacao>
            <Equacao>Área = ½ · √3 = √3 / 2</Equacao>
            <Espaco3D L={1.5} altura={260}>
                {(p) => (
                    <>
                        <Poli3 p={p} pts={[[1, 0, 0], [0, 1, 0], [0, 0, 1]]} cor={cores.verde} opacidade={0.3} />
                        <Pt3 p={p} em={[1, 0, 0]} rotulo="A" desloc={[-8, 12]} cor={cores.tinta} />
                        <Pt3 p={p} em={[0, 1, 0]} rotulo="B" desloc={[8, 4]} cor={cores.tinta} />
                        <Pt3 p={p} em={[0, 0, 1]} rotulo="C" desloc={[8, -4]} cor={cores.tinta} />
                        <Seta3 p={p} de={[1 / 3, 1 / 3, 1 / 3]} para={[1 / 3 + 0.6, 1 / 3 + 0.6, 1 / 3 + 0.6]} cor={cores.vermelho} espessura={3} />
                    </>
                )}
            </Espaco3D>
            <Legenda>
                O vetor (1, 1, 1) é perpendicular ao triângulo ABC. Este é o
                caminho para achar a equação do plano, na seção de planos.
            </Legenda>

            <Subtitulo>Aplicação 2: produto misto e volume</Subtitulo>
            <Paragrafo>
                O <Forte>produto misto</Forte> de u, v e w é (u × v) · w. Ele é o
                determinante da matriz com u, v, w nas linhas. Seu valor absoluto é
                o volume do paralelepípedo formado pelos três vetores:
            </Paragrafo>
            <Equacao>[u, v, w] = (u × v) · w = det [u; v; w]</Equacao>
            <Paragrafo>
                Se o produto misto vale 0, o volume é zero, ou seja, os três
                vetores estão no mesmo plano (são coplanares). Esse teste será usado
                para saber se duas retas no espaço são reversas.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁)</Equacao>
                <Equacao>(u × v) ⊥ u e (u × v) ⊥ v</Equacao>
                <Equacao>‖u × v‖ = ‖u‖‖v‖ sen θ = área do paralelogramo</Equacao>
                <Equacao>u ∥ v ⇔ u × v = 0</Equacao>
                <Equacao>|(u × v) · w| = volume do paralelepípedo</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Calcule (1, 0, 0) × (0, 1, 0)."]}
                gabarito="(0·0 − 0·1, 0·0 − 1·0, 1·1 − 0·0) = (0, 0, 1), que é k."
            />
            <Exercicio
                enunciado={["Área do paralelogramo de u = (1, 1, 0) e v = (0, 1, 1)."]}
                dica="Calcule u × v e depois a norma."
                gabarito="u × v = (1·1 − 0·1, 0·0 − 1·1, 1·1 − 1·0) = (1, −1, 1). Norma √3, então a área é √3."
            />
            <Exercicio
                enunciado={["Ache um vetor perpendicular a (1, 2, 0) e a (0, 1, 3)."]}
                gabarito="(1, 2, 0) × (0, 1, 3) = (2·3 − 0·1, 0·0 − 1·3, 1·1 − 2·0) = (6, −3, 1). Qualquer múltiplo serve."
            />
            <Exercicio
                enunciado={["Os pontos A(0,0,0), B(1,2,3), C(2,4,6) são colineares?"]}
                gabarito="AB = (1, 2, 3) e AC = (2, 4, 6). AB × AC = (0, 0, 0), então são paralelos e os pontos são colineares."
            />
        </Secao>
    );
}

export default Cross_Product;
