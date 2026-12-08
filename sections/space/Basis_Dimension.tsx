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
    Etapa,
    Exercicio,
    Tabela,
    Espaco3D,
    Seta3,
    PlanoNormal3,
    Poli3,
    Pt3,
    cores,
} from "../../components";

function Basis_Dimension() {
    return (
        <Secao>
            <Titulo>Geradores, bases e dimensão</Titulo>
            <Paragrafo>
                Um subespaço tem infinitos vetores, mas dá para descrevê-lo com
                poucos. Uma base é uma lista mínima de vetores que gera o subespaço
                sem repetir informação. O tamanho dessa lista é a dimensão.
            </Paragrafo>

            <Subtitulo>Conjunto gerador</Subtitulo>
            <Paragrafo>
                Os vetores v₁, …, vₖ <Forte>geram</Forte> um subespaço W quando todo
                vetor de W é combinação linear deles: W = [v₁, …, vₖ]. Pode haver
                vetores sobrando. Por exemplo, (1,0), (0,1) e (1,1) geram ℝ², mas o
                terceiro é desnecessário.
            </Paragrafo>

            <Subtitulo>Base</Subtitulo>
            <Caixa tipo="definicao" titulo="Base de um subespaço W">
                <Paragrafo>
                    Uma lista ordenada de vetores B = (b₁, …, bₖ) é uma base de W se:
                </Paragrafo>
                <Lista
                    itens={[
                        "B gera W (todo vetor de W é combinação dos bᵢ), e",
                        "B é linearmente independente (nenhum bᵢ é redundante).",
                    ]}
                />
            </Caixa>
            <Paragrafo>
                A consequência importante: todo vetor de W se escreve de{" "}
                <Forte>uma única forma</Forte> como combinação dos vetores da base.
                Isso é o que permite falar de coordenadas (próxima seção).
            </Paragrafo>

            <Caixa tipo="info" titulo="Bases canônicas">
                <Equacao>ℝ²: (1,0), (0,1)</Equacao>
                <Equacao>ℝ³: (1,0,0), (0,1,0), (0,0,1)</Equacao>
                <Equacao>ℝⁿ: e₁, e₂, …, eₙ (um 1 na posição i, zeros no resto)</Equacao>
            </Caixa>
            <Paragrafo>
                Mas bases não são únicas. Em ℝ², (1,1) e (1,−1) também formam uma
                base: são LI (o determinante é −2) e geram o plano.
            </Paragrafo>

            <Subtitulo>Dimensão</Subtitulo>
            <Caixa tipo="teorema" titulo="Teorema da dimensão">
                <Paragrafo>
                    Todas as bases de um mesmo subespaço têm o mesmo número de
                    vetores. Esse número é a <Forte>dimensão</Forte> do subespaço,
                    dim W.
                </Paragrafo>
            </Caixa>
            <Tabela
                cabecalho={["Subespaço", "Dimensão"]}
                pesos={[2, 1]}
                linhas={[
                    ["{0}", "0 (a base é vazia)"],
                    ["Reta pela origem", "1"],
                    ["Plano pela origem", "2"],
                    ["ℝⁿ", "n"],
                ]}
            />
            <Caixa tipo="info" titulo="Consequências úteis">
                <Lista
                    itens={[
                        "Se dim W = k, qualquer lista de k vetores LI de W já é base.",
                        "Se dim W = k, qualquer lista de k vetores que gere W já é base.",
                        "Mais de k vetores em W são LD. Menos de k não geram W.",
                        "Todo conjunto LI pode ser completado até uma base.",
                        "Se U está contido em W, então dim U ≤ dim W.",
                        "dim(U + W) = dim U + dim W − dim(U ∩ W).",
                    ]}
                />
            </Caixa>

            <Subtitulo>Base de um plano</Subtitulo>
            <Paragrafo>
                Seja W = {"{"}(x, y, z) : x + y − z = 0{"}"}. Isole z = x + y. Todo vetor
                de W é
            </Paragrafo>
            <Equacao>(x, y, x + y) = x·(1, 0, 1) + y·(0, 1, 1)</Equacao>
            <Paragrafo>
                Os vetores b₁ = (1,0,1) e b₂ = (0,1,1) geram W e são LI (não são
                múltiplos). Base com 2 vetores: dim W = 2, como esperado para um
                plano.
            </Paragrafo>
            <Espaco3D L={2.5} altura={300}>
                {(p) => (
                    <>
                        <PlanoNormal3 p={p} n={[1, 1, -1]} d={0} r={1.8} cor={cores.azul} opacidade={0.14} />
                        <Poli3 p={p} pts={[[0, 0, 0], [1, 0, 1], [1, 1, 2], [0, 1, 1]]} cor={cores.verde} opacidade={0.25} />
                        <Seta3 p={p} para={[1, 0, 1]} cor={cores.laranja} rotulo="b₁" espessura={3} desloc={[-6, 8]} />
                        <Seta3 p={p} para={[0, 1, 1]} cor={cores.roxo} rotulo="b₂" espessura={3} desloc={[10, 0]} />
                        <Pt3 p={p} em={[1, 1, 2]} cor={cores.vermelho} rotulo="b₁+b₂" desloc={[12, -6]} />
                    </>
                )}
            </Espaco3D>
            <Legenda>
                O plano x + y − z = 0 com a base b₁, b₂. O vetor (1, 1, 2) = b₁ + b₂
                está no plano.
            </Legenda>

            <Subtitulo>Base do espaço gerado por vários vetores</Subtitulo>
            <Paragrafo>
                Para extrair uma base de [v₁, …, vₖ], escreva os vetores como{" "}
                <Forte>linhas</Forte> de uma matriz e escalone. As linhas não nulas
                que sobram formam uma base, e o número delas é a dimensão (o posto).
            </Paragrafo>
            <Paragrafo>
                Exemplo: W = [(1,2,1), (2,4,2), (0,1,1), (1,3,2)].
            </Paragrafo>
            <Matriz
                linhas={[
                    ["1", "2", "1"],
                    ["2", "4", "2"],
                    ["0", "1", "1"],
                    ["1", "3", "2"],
                ]}
            />
            <Etapa
                aumentada={false}
                operacoes={["L2 ← L2 − 2·L1", "L4 ← L4 − L1"]}
                linhas={[
                    ["1", "2", "1"],
                    ["0", "0", "0"],
                    ["0", "1", "1"],
                    ["0", "1", "1"],
                ]}
                pivos={[[0, 0], [2, 1]]}
            />
            <Etapa
                aumentada={false}
                operacoes={["L4 ← L4 − L3"]}
                linhas={[
                    ["1", "2", "1"],
                    ["0", "0", "0"],
                    ["0", "1", "1"],
                    ["0", "0", "0"],
                ]}
                pivos={[[0, 0], [2, 1]]}
            />
            <Paragrafo>
                Sobraram 2 linhas não nulas: (1, 2, 1) e (0, 1, 1). Elas formam uma
                base de W, então dim W = 2.
            </Paragrafo>

            <Subtitulo>Base do conjunto de soluções de AX = 0</Subtitulo>
            <Paragrafo>
                Para o sistema homogêneo com matriz (já escalonada) abaixo, em 4
                incógnitas:
            </Paragrafo>
            <Matriz
                aumentada
                linhas={[
                    ["1", "2", "0", "−1", "0"],
                    ["0", "0", "1", "2", "0"],
                ]}
                pivos={[[0, 0], [1, 2]]}
            />
            <Paragrafo>
                Os pivôs estão nas colunas 1 e 3. As incógnitas x₂ = s e x₄ = t são
                livres. Então x₁ = −2s + t e x₃ = −2t, e
            </Paragrafo>
            <Equacao>(x₁, x₂, x₃, x₄) = s·(−2, 1, 0, 0) + t·(1, 0, −2, 1)</Equacao>
            <Paragrafo>
                Os dois vetores formam uma base do conjunto solução, que tem
                dimensão 2. Note que 2 é o número de variáveis livres, e vale
                sempre:
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Posto e nulidade">
                <Equacao>dim(soluções de AX = 0) = n − p</Equacao>
                <Paragrafo>
                    com n o número de colunas de A e p o seu posto (número de
                    pivôs).
                </Paragrafo>
            </Caixa>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>Base = geradores + LI</Equacao>
                <Equacao>dim W = número de vetores de qualquer base</Equacao>
                <Equacao>Base por linhas: escalonar e ficar com as linhas não nulas</Equacao>
                <Equacao>dim(núcleo) = n − posto</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Base e dimensão de W = {(x, y, z, w): x + y = 0 e z = w}."]}
                dica="Escreva x = −y e w = z."
                gabarito="(−y, y, z, z) = y(−1, 1, 0, 0) + z(0, 0, 1, 1). Base: (−1,1,0,0) e (0,0,1,1). dim = 2."
            />
            <Exercicio
                enunciado={["{(1,1), (1,−1)} é base de ℝ²?"]}
                gabarito="Sim. Dois vetores LI (det = −2, diferente de 0) em ℝ² formam base."
            />
            <Exercicio
                enunciado={["Complete {(1, 1, 0)} até uma base de ℝ³."]}
                gabarito="Por exemplo, junte (0,1,0) e (0,0,1). O determinante das três linhas é 1, diferente de 0, então são LI e formam base."
            />
            <Exercicio
                enunciado={["Qual a dimensão da solução de um sistema homogêneo com 5 incógnitas e posto 3?"]}
                gabarito="5 − 3 = 2."
            />
        </Secao>
    );
}

export default Basis_Dimension;
