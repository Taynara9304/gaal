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
    Exercicio,
    Tabela,
    Espaco3D,
    Seta3,
    Plano3,
    PlanoNormal3,
    Pt3,
    Seg3,
    cores,
} from "../../components";

function Planes() {
    return (
        <Secao>
            <Titulo>Equações do plano</Titulo>
            <Paragrafo>
                Um plano fica determinado por um ponto e duas direções diferentes
                que estejam sobre ele. Também fica determinado por um ponto e uma
                direção perpendicular, a normal. Essas duas visões dão a equação
                vetorial (ou paramétrica) e a equação geral.
            </Paragrafo>

            <Subtitulo>Equação vetorial</Subtitulo>
            <Caixa tipo="definicao" titulo="Forma vetorial">
                <Equacao>(x, y, z) = A + s·u + t·v,  s, t ∈ ℝ</Equacao>
                <Paragrafo>
                    A é um ponto do plano, e u e v são vetores diretores. Eles
                    precisam ser linearmente independentes, isto é, não paralelos
                    (u × v ≠ 0).
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                A ideia: parta de A, ande s unidades na direção u e t unidades na
                direção v. Variando s e t, cobre-se o plano inteiro. Ao escrever
                coordenada por coordenada, saem as equações paramétricas.
            </Paragrafo>
            <Espaco3D L={1.6} altura={280}>
                {(p) => (
                    <>
                        <Plano3 p={p} ponto={[1, 0, 0]} u={[-1, 1, 0]} v={[-1, 0, 1]} a={[-0.4, 1.3]} b={[-0.4, 1.3]} cor={cores.azul} />
                        <Seta3 p={p} de={[1, 0, 0]} para={[0, 1, 0]} cor={cores.laranja} rotulo="u" espessura={3} desloc={[2, 14]} />
                        <Seta3 p={p} de={[1, 0, 0]} para={[0, 0, 1]} cor={cores.verde} rotulo="v" espessura={3} desloc={[-8, -2]} />
                        <Pt3 p={p} em={[1, 0, 0]} rotulo="A" cor={cores.tinta} desloc={[-8, 12]} />
                        <Pt3 p={p} em={[0, 0.5, 0.5]} rotulo="P" cor={cores.vermelho} desloc={[8, -6]} />
                    </>
                )}
            </Espaco3D>
            <Legenda>
                A = (1, 0, 0), u = (−1, 1, 0), v = (−1, 0, 1). O ponto P é A + ½u + ½v.
            </Legenda>

            <Subtitulo>Equação geral</Subtitulo>
            <Paragrafo>
                Seja n = (a, b, c) um vetor normal ao plano (perpendicular a ele) e
                A = (x₀, y₀, z₀) um ponto. Um ponto P = (x, y, z) está no plano
                exatamente quando o vetor AP é perpendicular a n, ou seja,
                n · AP = 0:
            </Paragrafo>
            <Equacao>a(x − x₀) + b(y − y₀) + c(z − z₀) = 0</Equacao>
            <Paragrafo>Reorganizando:</Paragrafo>
            <Caixa tipo="definicao" titulo="Forma geral">
                <Equacao>ax + by + cz = d,  com d = a·x₀ + b·y₀ + c·z₀</Equacao>
                <Paragrafo>
                    Os coeficientes de x, y e z formam a normal n = (a, b, c).
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                <Forte>Exemplo.</Forte> Plano por A(1, 2, 3) com normal n = (2, 0, −1):
                2x + 0y − z = 2·1 − 3 = −1, ou seja, 2x − z = −1.
            </Paragrafo>

            <Subtitulo>Plano por três pontos</Subtitulo>
            <Paragrafo>
                Dados A, B e C não colineares: os vetores AB e AC estão no plano, e
                a normal é o produto vetorial deles. Com A(1,0,0), B(0,1,0) e C(0,0,1):
            </Paragrafo>
            <Equacao>AB = (−1, 1, 0),  AC = (−1, 0, 1)</Equacao>
            <Equacao>n = AB × AC = (1, 1, 1)</Equacao>
            <Equacao>x + y + z = 1·1 + 0 + 0 = 1</Equacao>
            <Espaco3D L={1.6} altura={280}>
                {(p) => (
                    <>
                        <PlanoNormal3 p={p} n={[1, 1, 1]} d={1} r={1.1} cor={cores.azul} opacidade={0.15} />
                        <Seta3 p={p} de={[1 / 3, 1 / 3, 1 / 3]} para={[1 / 3 + 0.6, 1 / 3 + 0.6, 1 / 3 + 0.6]} cor={cores.vermelho} rotulo="n" espessura={3} desloc={[6, -2]} />
                        <Seg3 p={p} de={[1, 0, 0]} para={[0, 1, 0]} cor={cores.verde} />
                        <Seg3 p={p} de={[0, 1, 0]} para={[0, 0, 1]} cor={cores.verde} />
                        <Seg3 p={p} de={[0, 0, 1]} para={[1, 0, 0]} cor={cores.verde} />
                        <Pt3 p={p} em={[1, 0, 0]} rotulo="A" cor={cores.tinta} desloc={[-8, 12]} />
                        <Pt3 p={p} em={[0, 1, 0]} rotulo="B" cor={cores.tinta} desloc={[8, 4]} />
                        <Pt3 p={p} em={[0, 0, 1]} rotulo="C" cor={cores.tinta} desloc={[8, -4]} />
                    </>
                )}
            </Espaco3D>
            <Legenda>O plano x + y + z = 1, com sua normal (1, 1, 1).</Legenda>
            <Paragrafo>
                Teste um ponto: (0, 0, 1) → 0 + 0 + 1 = 1 ✓.
            </Paragrafo>

            <Subtitulo>De geral para paramétrica</Subtitulo>
            <Paragrafo>
                Resolva a equação geral para uma variável e use as outras duas
                como parâmetros. Para 2x − y + z = 3, faça y = s e z = t:
            </Paragrafo>
            <Equacao>x = 3/2 + s/2 − t/2,  y = s,  z = t</Equacao>
            <Paragrafo>
                Daí: A = (3/2, 0, 0), u = (1/2, 1, 0) e v = (−1/2, 0, 1). Confira que
                u e v são ortogonais à normal (2, −1, 1): u: 1 − 1 + 0 = 0, e v:
                −1 + 0 + 1 = 0.
            </Paragrafo>

            <Subtitulo>Casos especiais da equação geral</Subtitulo>
            <Tabela
                cabecalho={["Equação", "O que significa"]}
                pesos={[1.2, 2]}
                linhas={[
                    ["d = 0", "O plano passa pela origem"],
                    ["z = 0", "Plano coordenado xy (normal k)"],
                    ["z = 5", "Paralelo ao plano xy, na altura 5"],
                    ["ax + by = d (sem z)", "Paralelo ao eixo z (a normal não tem componente em z)"],
                    ["x/p + y/q + z/r = 1", "Corta os eixos em (p,0,0), (0,q,0), (0,0,r)"],
                ]}
            />
            <Paragrafo>
                Um mesmo plano tem infinitas equações gerais: multiplicar tudo por
                um número diferente de zero não muda o plano.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>(x, y, z) = A + s·u + t·v</Equacao>
                <Equacao>ax + by + cz = d,  n = (a, b, c)</Equacao>
                <Equacao>n = u × v   (ou AB × AC)</Equacao>
                <Equacao>d = n · A</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Plano por A(1, 2, 3) com normal (2, 0, −1)."]}
                gabarito="2x − z = 2·1 − 3 = −1."
            />
            <Exercicio
                enunciado={["O ponto (0, 5, 1) está no plano x + y + z = 1?"]}
                gabarito="0 + 5 + 1 = 6, que é diferente de 1. Não está."
            />
            <Exercicio
                enunciado={["Plano por A(1,0,0), B(0,2,0) e C(0,0,3)."]}
                dica="AB × AC é a normal."
                gabarito="AB = (−1, 2, 0), AC = (−1, 0, 3). n = (6, 3, 2). d = 6·1 = 6. Equação: 6x + 3y + 2z = 6 (forma segmentária: x + y/2 + z/3 = 1)."
            />
            <Exercicio
                enunciado={["Ache a normal e um ponto do plano 3x − 2y + z = 6."]}
                gabarito="Normal (3, −2, 1). Um ponto: x = y = 0 dá z = 6, então (0, 0, 6)."
            />
        </Secao>
    );
}

export default Planes;
