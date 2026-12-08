import React from "react";
import {
    Secao,
    Titulo,
    Subtitulo,
    Paragrafo,
    Forte,
    Equacao,
    Legenda,
    Caixa,
    Passo,
    Matriz,
    Etapa,
    Exercicio,
    Plano,
    RetaInf,
    Pt,
    cores,
} from "../../components";

function Gauss_Jordan() {
    return (
        <Secao>
            {/* ---------- Introdução ---------- */}
            <Titulo>Método de Gauss-Jordan</Titulo>
            <Paragrafo>
                O método de Gauss-Jordan resolve sistemas lineares de qualquer
                tamanho. A ideia é trabalhar apenas com os números do sistema,
                organizados em uma matriz, e transformá-la até que a solução
                apareça sozinha.
            </Paragrafo>

            <Subtitulo>O sistema linear</Subtitulo>
            <Paragrafo>
                Um sistema com m equações e n incógnitas tem a forma:
            </Paragrafo>
            <Equacao>a11·x1 + a12·x2 + … + a1n·xn = b1</Equacao>
            <Equacao>a21·x1 + a22·x2 + … + a2n·xn = b2</Equacao>
            <Equacao>⋮</Equacao>
            <Equacao>am1·x1 + am2·x2 + … + amn·xn = bm</Equacao>
            <Paragrafo>
                Os aij são os <Forte>coeficientes</Forte>, os xj são as{" "}
                <Forte>incógnitas</Forte> e os bi são os{" "}
                <Forte>termos independentes</Forte>.
            </Paragrafo>

            {/* ---------- Operações elementares ---------- */}
            <Subtitulo>Operações elementares</Subtitulo>
            <Paragrafo>
                Só podemos fazer três operações nas linhas da matriz. Nenhuma
                delas muda a solução do sistema:
            </Paragrafo>
            <Caixa tipo="info">
                <Paragrafo>
                    <Forte>1. Trocar duas linhas: </Forte>Li ↔ Lj
                </Paragrafo>
                <Paragrafo>
                    <Forte>2. Multiplicar uma linha por um número c ≠ 0: </Forte>
                    Li ← c·Li
                </Paragrafo>
                <Paragrafo>
                    <Forte>3. Somar a uma linha um múltiplo de outra: </Forte>
                    Li ← Li + c·Lj
                </Paragrafo>
            </Caixa>

            {/* ---------- Passo a passo ---------- */}
            <Subtitulo>Passo a passo</Subtitulo>

            <Passo numero="1" titulo="Montar a matriz aumentada">
                <Paragrafo>
                    Escreva só os coeficientes e os termos independentes. A barra
                    vertical separa os dois lados do sinal de igual.
                </Paragrafo>
                <Matriz
                    aumentada
                    linhas={[
                        ["a11", "a12", "…", "a1n", "b1"],
                        ["a21", "a22", "…", "a2n", "b2"],
                        ["a31", "a32", "…", "a3n", "b3"],
                    ]}
                />
            </Passo>

            <Passo numero="2" titulo="Zerar os números abaixo de cada pivô">
                <Paragrafo>
                    O <Forte>pivô</Forte> é o primeiro número diferente de zero de
                    uma linha. Vá da esquerda para a direita: escolha o pivô da
                    coluna e use a operação 3 para zerar tudo que está abaixo
                    dele. Se o pivô for zero, troque de linha com uma que tenha
                    número diferente de zero naquela coluna.
                </Paragrafo>
            </Passo>

            <Passo numero="3" titulo="Transformar cada pivô em 1">
                <Paragrafo>
                    Divida cada linha pelo valor do seu pivô (operação 2).
                </Paragrafo>
            </Passo>

            <Passo numero="4" titulo="Zerar os números acima de cada pivô">
                <Paragrafo>
                    Agora vá de baixo para cima, usando a operação 3 para zerar o
                    que está acima de cada pivô. Cada coluna de pivô fica com um
                    único 1 e o resto zero.
                </Paragrafo>
            </Passo>

            <Passo numero="5" titulo="Ler a solução">
                <Paragrafo>
                    Volte a escrever as equações a partir da matriz final. Com
                    pivô em todas as colunas das incógnitas, cada linha diz
                    diretamente o valor de uma incógnita.
                </Paragrafo>
            </Passo>

            <Caixa titulo="Forma escalonada reduzida" tipo="destaque">
                <Paragrafo>
                    Ao terminar o passo 4, a matriz está na forma escalonada
                    reduzida: o pivô de cada linha é 1, é o único número diferente
                    de zero da sua coluna, e cada pivô fica à direita do pivô da
                    linha de cima.
                </Paragrafo>
            </Caixa>

            <Caixa titulo="Gauss e Gauss-Jordan" tipo="info">
                <Paragrafo>
                    Os passos 2 e 3 sozinhos formam a eliminação de Gauss, que
                    deixa a matriz escalonada e termina a resolução de baixo para
                    cima por substituição. O passo 4 é o que caracteriza o
                    Gauss-Jordan, pois a solução já fica pronta na matriz.
                </Paragrafo>
            </Caixa>

            {/* ---------- Exemplo resolvido ---------- */}
            <Subtitulo>Exemplo resolvido</Subtitulo>
            <Paragrafo>Resolver o sistema:</Paragrafo>
            <Equacao>x + y + z = 6</Equacao>
            <Equacao>2x − y + z = 3</Equacao>
            <Equacao>x + 2y − z = 2</Equacao>

            <Paragrafo>
                <Forte>Passo 1.</Forte> Matriz aumentada, com o primeiro pivô
                destacado:
            </Paragrafo>
            <Matriz
                aumentada
                linhas={[
                    ["1", "1", "1", "6"],
                    ["2", "−1", "1", "3"],
                    ["1", "2", "−1", "2"],
                ]}
                pivos={[[0, 0]]}
            />

            <Paragrafo>
                <Forte>Passo 2.</Forte> Zerar abaixo do primeiro pivô:
            </Paragrafo>
            <Etapa
                operacoes={["L2 ← L2 − 2·L1", "L3 ← L3 − L1"]}
                linhas={[
                    ["1", "1", "1", "6"],
                    ["0", "−3", "−1", "−9"],
                    ["0", "1", "−2", "−4"],
                ]}
                pivos={[[0, 0]]}
            />

            <Paragrafo>
                A segunda coluna precisa de um pivô. Trocar L2 com L3 evita
                frações:
            </Paragrafo>
            <Etapa
                operacoes={["L2 ↔ L3"]}
                linhas={[
                    ["1", "1", "1", "6"],
                    ["0", "1", "−2", "−4"],
                    ["0", "−3", "−1", "−9"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                ]}
            />

            <Paragrafo>Zerar abaixo do segundo pivô:</Paragrafo>
            <Etapa
                operacoes={["L3 ← L3 + 3·L2"]}
                linhas={[
                    ["1", "1", "1", "6"],
                    ["0", "1", "−2", "−4"],
                    ["0", "0", "−7", "−21"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                    [2, 2],
                ]}
            />

            <Paragrafo>
                <Forte>Passo 3.</Forte> Os dois primeiros pivôs já valem 1. Falta
                o terceiro:
            </Paragrafo>
            <Etapa
                operacoes={["L3 ← L3 ÷ (−7)"]}
                linhas={[
                    ["1", "1", "1", "6"],
                    ["0", "1", "−2", "−4"],
                    ["0", "0", "1", "3"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                    [2, 2],
                ]}
            />

            <Paragrafo>
                <Forte>Passo 4.</Forte> Zerar acima dos pivôs, de baixo para
                cima. Primeiro a coluna 3:
            </Paragrafo>
            <Etapa
                operacoes={["L2 ← L2 + 2·L3", "L1 ← L1 − L3"]}
                linhas={[
                    ["1", "1", "0", "3"],
                    ["0", "1", "0", "2"],
                    ["0", "0", "1", "3"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                    [2, 2],
                ]}
            />

            <Paragrafo>Agora a coluna 2:</Paragrafo>
            <Etapa
                operacoes={["L1 ← L1 − L2"]}
                linhas={[
                    ["1", "0", "0", "1"],
                    ["0", "1", "0", "2"],
                    ["0", "0", "1", "3"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                    [2, 2],
                ]}
            />

            <Paragrafo>
                <Forte>Passo 5.</Forte> Lendo a matriz final:
            </Paragrafo>
            <Caixa tipo="resultado">
                <Equacao>x = 1, y = 2, z = 3</Equacao>
                <Paragrafo>
                    Para conferir, substitua no sistema original: 1 + 2 + 3 = 6,
                    2 − 2 + 3 = 3 e 1 + 4 − 3 = 2.
                </Paragrafo>
            </Caixa>

            {/* ---------- Tipos de solução ---------- */}
            <Subtitulo>Quantas soluções um sistema pode ter</Subtitulo>
            <Paragrafo>
                Nem todo sistema termina como o exemplo. Depois de escalonar, a
                matriz mostra qual dos três casos acontece.
            </Paragrafo>

            <Caixa titulo="Solução única (sistema possível determinado)" tipo="info">
                <Paragrafo>
                    Todas as colunas das incógnitas têm pivô. É o caso do exemplo
                    acima.
                </Paragrafo>
            </Caixa>

            <Caixa titulo="Infinitas soluções (possível indeterminado)" tipo="info">
                <Paragrafo>
                    Sobra alguma coluna sem pivô. A incógnita dessa coluna é uma{" "}
                    <Forte>variável livre</Forte>, e as outras dependem dela.
                </Paragrafo>
                <Matriz
                    aumentada
                    linhas={[
                        ["1", "0", "2", "4"],
                        ["0", "1", "−1", "1"],
                    ]}
                    pivos={[
                        [0, 0],
                        [1, 1],
                    ]}
                />
                <Paragrafo>
                    A coluna de z não tem pivô. Chamando z = t, com t qualquer
                    número real:
                </Paragrafo>
                <Equacao>x = 4 − 2t</Equacao>
                <Equacao>y = 1 + t</Equacao>
                <Equacao>z = t</Equacao>
            </Caixa>

            <Caixa titulo="Nenhuma solução (sistema impossível)" tipo="alerta">
                <Paragrafo>
                    Aparece uma linha com zeros nos coeficientes e um número
                    diferente de zero do outro lado da barra:
                </Paragrafo>
                <Matriz
                    aumentada
                    linhas={[
                        ["1", "2", "3"],
                        ["0", "0", "5"],
                    ]}
                />
                <Paragrafo>
                    Essa linha diz 0 = 5, o que nunca é verdade. Então o sistema
                    não tem solução.
                </Paragrafo>
            </Caixa>


            {/* ---------- Interpretação geométrica ---------- */}
            <Subtitulo>Por que isso funciona: o desenho das equações</Subtitulo>
            <Paragrafo>
                Cada equação com duas incógnitas é uma reta no plano. Resolver o
                sistema é descobrir onde as retas se encontram. Com três
                incógnitas, cada equação é um plano no espaço. As operações
                elementares trocam as equações por outras equivalentes, ou seja,
                que passam pelos mesmos pontos de encontro. Por isso a solução
                não muda.
            </Paragrafo>

            <Paragrafo>
                <Forte>Retas concorrentes: uma solução.</Forte>
            </Paragrafo>
            <Plano xmin={-1} xmax={5} ymin={-2} ymax={4}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 3]} dir={[1, -1]} cor={cores.azul} />
                        <RetaInf p={p} ponto={[1, 0]} dir={[1, 1]} cor={cores.laranja} />
                        <Pt p={p} em={[2, 1]} cor={cores.verde} rotulo="(2, 1)" desloc={[8, -8]} r={5} />
                    </>
                )}
            </Plano>
            <Legenda>
                x + y = 3 (azul) e x − y = 1 (laranja) se cruzam em um único ponto.
            </Legenda>

            <Paragrafo>
                <Forte>Retas paralelas: nenhuma solução.</Forte>
            </Paragrafo>
            <Plano xmin={-1} xmax={5} ymin={-2} ymax={4}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 3]} dir={[1, -1]} cor={cores.azul} />
                        <RetaInf p={p} ponto={[0, 1]} dir={[1, -1]} cor={cores.laranja} />
                    </>
                )}
            </Plano>
            <Legenda>
                x + y = 3 (azul) e x + y = 1 (laranja) nunca se encontram.
            </Legenda>

            <Paragrafo>
                <Forte>Retas coincidentes: infinitas soluções.</Forte>
            </Paragrafo>
            <Plano xmin={-1} xmax={5} ymin={-2} ymax={4}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 2]} dir={[1, -1]} cor={cores.azul} espessura={5} />
                        <RetaInf p={p} ponto={[0, 2]} dir={[1, -1]} cor={cores.laranja} espessura={2} tracejado />
                    </>
                )}
            </Plano>
            <Legenda>
                x + y = 2 e 2x + 2y = 4 descrevem a mesma reta. Todo ponto dela é solução.
            </Legenda>

            <Caixa titulo="E com três incógnitas?" tipo="info">
                <Paragrafo>
                    Três planos podem se cruzar em um ponto (solução única), em
                    uma reta (infinitas soluções), ou não ter ponto em comum
                    (por exemplo, dois planos paralelos). É a mesma classificação
                    em três casos, e a próxima seção, o Teorema de
                    Rouché-Frobenius, explica como decidir o caso sem resolver o
                    sistema.
                </Paragrafo>
            </Caixa>

            {/* ---------- Erros comuns ---------- */}
            <Subtitulo>Erros comuns</Subtitulo>
            <Caixa tipo="alerta">
                <Paragrafo>
                    • Multiplicar uma linha por zero. Isso apaga informação do
                    sistema.
                </Paragrafo>
                <Paragrafo>
                    • Alterar duas linhas ao mesmo tempo com operações que usam
                    uma à outra. Faça uma operação de cada vez, sempre usando a
                    matriz mais recente.
                </Paragrafo>
                <Paragrafo>
                    • Esquecer de aplicar a operação também na coluna dos termos
                    independentes, depois da barra.
                </Paragrafo>
                <Paragrafo>
                    • Parar a eliminação de Gauss cedo e achar que a matriz já é
                    a forma reduzida. Confira se todo pivô vale 1 e se há zeros
                    acima e abaixo dele.
                </Paragrafo>
            </Caixa>

            {/* ---------- Exercícios ---------- */}
            <Subtitulo>Exercícios</Subtitulo>
            <Paragrafo>Resolva com Gauss-Jordan e toque para conferir.</Paragrafo>

            <Exercicio
                enunciado={["x + y = 5", "x − y = 1"]}
                gabarito="x = 3 e y = 2."
            />

            <Exercicio
                enunciado={["2x + y − z = 3", "x − y + z = 0", "x + 2y + z = 6"]}
                gabarito="x = 1, y = 2 e z = 1."
            />

            <Exercicio
                enunciado={["x + y + z = 1", "x + y + z = 2"]}
                gabarito="Sem solução. Ao fazer L2 ← L2 − L1, aparece a linha 0 0 0 | 1, que significa 0 = 1."
            />

            <Exercicio
                enunciado={["x + y = 3", "2x + 2y = 6"]}
                gabarito="Infinitas soluções. Ao fazer L2 ← L2 − 2·L1, a segunda linha vira zero. Com y = t, temos x = 3 − t."
            />
        </Secao>
    );
}

export default Gauss_Jordan;
