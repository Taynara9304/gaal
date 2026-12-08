import React from "react";
import {
    Secao,
    Titulo,
    Subtitulo,
    Paragrafo,
    Forte,
    Equacao,
    Lista,
    Caixa,
    Matriz,
    Etapa,
    Exercicio,
    Tabela,
    Arvore,
} from "../../components";

function Rouche_Forbenius() {
    return (
        <Secao>
            <Titulo>Teorema de Rouché-Frobenius</Titulo>
            <Paragrafo>
                Antes de resolver um sistema linear, dá para descobrir se ele tem
                solução e quantas soluções existem. O teorema de Rouché-Frobenius
                faz isso comparando um número, o posto, de duas matrizes. É o
                que decide, por exemplo, se três planos se cruzam em um ponto,
                em uma reta ou em lugar nenhum.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Posto de uma matriz</Subtitulo>
            <Caixa titulo="Definição" tipo="definicao">
                <Paragrafo>
                    O <Forte>posto</Forte> de uma matriz (escrevemos p) é o número
                    de linhas diferentes de zero que sobram depois de escaloná-la.
                    Ele é igual ao número de pivôs.
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                Exemplo: vamos escalonar A e contar os pivôs.
            </Paragrafo>
            <Matriz
                rotulo="A ="
                linhas={[
                    ["1", "2", "3"],
                    ["2", "4", "6"],
                    ["1", "0", "1"],
                ]}
            />
            <Etapa
                aumentada={false}
                operacoes={["L2 ← L2 − 2·L1", "L3 ← L3 − L1"]}
                linhas={[
                    ["1", "2", "3"],
                    ["0", "0", "0"],
                    ["0", "−2", "−2"],
                ]}
                pivos={[
                    [0, 0],
                    [2, 1],
                ]}
            />
            <Etapa
                aumentada={false}
                operacoes={["L2 ↔ L3"]}
                linhas={[
                    ["1", "2", "3"],
                    ["0", "−2", "−2"],
                    ["0", "0", "0"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                ]}
            />
            <Paragrafo>
                Sobraram duas linhas diferentes de zero, então p(A) = 2. A linha
                que virou zero era combinação das outras: a segunda linha original
                é o dobro da primeira.
            </Paragrafo>
            <Caixa tipo="info" titulo="Fatos sobre o posto">
                <Lista
                    itens={[
                        "p(A) ≤ número de linhas e p(A) ≤ número de colunas.",
                        "Operações elementares não mudam o posto.",
                        "Para uma matriz quadrada n × n: p = n exatamente quando det(A) ≠ 0.",
                    ]}
                />
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>O teorema</Subtitulo>
            <Paragrafo>
                Considere o sistema AX = b com n incógnitas. Chame de A a matriz
                dos coeficientes e de (A | b) a matriz aumentada. Sejam p = p(A)
                e q = p(A | b).
            </Paragrafo>
            <Caixa titulo="Teorema de Rouché-Frobenius" tipo="teorema">
                <Paragrafo>
                    <Forte>1.</Forte> O sistema tem solução (é compatível) se, e
                    somente se, p = q.
                </Paragrafo>
                <Paragrafo>
                    <Forte>2.</Forte> Se p = q = n, a solução é única (possível
                    determinado).
                </Paragrafo>
                <Paragrafo>
                    <Forte>3.</Forte> {"Se p = q < n, há infinitas soluções (possível indeterminado), com n − p variáveis livres."}
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                A ideia por trás: se q for maior que p, a coluna b trouxe
                informação nova, e isso só acontece quando aparece uma linha 0 = c
                com c diferente de zero. Como adicionar uma coluna aumenta o posto
                no máximo em 1, só existem as duas possibilidades q = p ou q = p + 1.
            </Paragrafo>

            <Paragrafo>Para decidir, siga o caminho:</Paragrafo>
            <Arvore
                no={{
                    texto: "Calcule p = p(A) e q = p(A | b)",
                    filhos: [
                        {
                            rotulo: "q ≠ p",
                            no: { texto: "Sistema impossível (nenhuma solução)", cor: "vermelho" },
                        },
                        {
                            rotulo: "q = p",
                            no: {
                                texto: "Sistema possível. Compare p com n (número de incógnitas)",
                                cor: "azul",
                                filhos: [
                                    {
                                        rotulo: "p = n",
                                        no: { texto: "Solução única", cor: "verde" },
                                    },
                                    {
                                        rotulo: "p menor que n",
                                        no: {
                                            texto: "Infinitas soluções, com n − p variáveis livres",
                                            cor: "laranja",
                                        },
                                    },
                                ],
                            },
                        },
                    ],
                }}
            />

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Três exemplos</Subtitulo>

            <Paragrafo>
                <Forte>Exemplo 1.</Forte> x + y = 3 e x − y = 1.
            </Paragrafo>
            <Etapa
                operacoes={["L2 ← L2 − L1"]}
                linhas={[
                    ["1", "1", "3"],
                    ["0", "−2", "−2"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                ]}
            />
            <Paragrafo>
                p = 2, q = 2 e n = 2. Como p = q = n, a solução é única.
            </Paragrafo>

            <Paragrafo>
                <Forte>Exemplo 2.</Forte> x + 2y − z = 1 e 2x + 4y − 2z = 2.
            </Paragrafo>
            <Etapa
                operacoes={["L2 ← L2 − 2·L1"]}
                linhas={[
                    ["1", "2", "−1", "1"],
                    ["0", "0", "0", "0"],
                ]}
                pivos={[[0, 0]]}
            />
            <Paragrafo>
                p = 1, q = 1 e n = 3. O sistema é possível e indeterminado, com
                n − p = 2 variáveis livres. Geometricamente, os dois planos são
                o mesmo, e as soluções formam um plano inteiro.
            </Paragrafo>

            <Paragrafo>
                <Forte>Exemplo 3.</Forte> x + y = 2 e 2x + 2y = 5.
            </Paragrafo>
            <Etapa
                operacoes={["L2 ← L2 − 2·L1"]}
                linhas={[
                    ["1", "1", "2"],
                    ["0", "0", "1"],
                ]}
                pivos={[[0, 0]]}
            />
            <Paragrafo>
                A segunda linha diz 0 = 1. Aqui p = 1 e q = 2, então p ≠ q e o
                sistema é impossível. As retas são paralelas e distintas.
            </Paragrafo>

            <Tabela
                cabecalho={["Duas retas no plano", "p", "q", "Resultado"]}
                pesos={[2.2, 0.6, 0.6, 1.6]}
                linhas={[
                    ["Concorrentes (se cruzam)", "2", "2", "Solução única"],
                    ["Coincidentes (a mesma reta)", "1", "1", "Infinitas soluções"],
                    ["Paralelas distintas", "1", "2", "Nenhuma solução"],
                ]}
            />

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Sistemas com parâmetro</Subtitulo>
            <Paragrafo>
                O teorema é ótimo quando o sistema tem uma letra, como k, e
                queremos saber para quais valores dela há solução. Considere:
            </Paragrafo>
            <Equacao>x + y + z = 1</Equacao>
            <Equacao>x + 2y + 3z = 2</Equacao>
            <Equacao>2x + 3y + 4z = k</Equacao>
            <Paragrafo>Escalonando a matriz aumentada:</Paragrafo>
            <Etapa
                operacoes={["L2 ← L2 − L1", "L3 ← L3 − 2·L1"]}
                linhas={[
                    ["1", "1", "1", "1"],
                    ["0", "1", "2", "1"],
                    ["0", "1", "2", "k − 2"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                ]}
            />
            <Etapa
                operacoes={["L3 ← L3 − L2"]}
                linhas={[
                    ["1", "1", "1", "1"],
                    ["0", "1", "2", "1"],
                    ["0", "0", "0", "k − 3"],
                ]}
                pivos={[
                    [0, 0],
                    [1, 1],
                ]}
                realces={[{ i: 2, j: 3, cor: "laranja" }]}
            />
            <Paragrafo>
                A matriz dos coeficientes tem sempre p = 2, qualquer que seja k.
                Tudo depende da última linha, 0 = k − 3.
            </Paragrafo>
            <Caixa tipo="alerta" titulo={"Se k ≠ 3"}>
                <Paragrafo>
                    A última linha vira 0 = (número diferente de zero). Então q = 3
                    e p = 2: sistema impossível.
                </Paragrafo>
            </Caixa>
            <Caixa tipo="resultado" titulo="Se k = 3">
                <Paragrafo>
                    A última linha some. Então p = q = 2, com n = 3: possível e
                    indeterminado, com uma variável livre. Fazendo z = t, a
                    segunda linha dá y = 1 − 2t e a primeira dá x = t.
                </Paragrafo>
                <Equacao>(x, y, z) = (t, 1 − 2t, t), t real</Equacao>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Sistemas homogêneos</Subtitulo>
            <Paragrafo>
                Um sistema é homogêneo quando todos os termos independentes são
                zero (AX = 0). Ele sempre tem a solução nula, X = 0, então sempre
                é compatível (p = q). A pergunta passa a ser se existem outras.
            </Paragrafo>
            <Caixa tipo="info" titulo="Homogêneo AX = 0">
                <Lista
                    itens={[
                        "Se p = n: só existe a solução nula.",
                        "Se p menor que n: existem infinitas soluções, além da nula.",
                        "Se há mais incógnitas que equações, sempre há solução não nula.",
                        "Se A é quadrada: há solução não nula exatamente quando det(A) = 0.",
                    ]}
                />
            </Caixa>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>p = p(A), q = p(A | b), n = número de incógnitas</Equacao>
                <Equacao>q ≠ p → impossível</Equacao>
                <Equacao>q = p = n → solução única</Equacao>
                <Equacao>{"q = p < n → infinitas soluções (n − p livres)"}</Equacao>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["x + 2y = 3", "2x + 4y = 6"]}
                dica="Veja o que acontece com L2 ← L2 − 2·L1."
                gabarito="A segunda linha vira zero. p = q = 1, com n = 2: possível e indeterminado, com 1 variável livre. As duas equações descrevem a mesma reta."
            />
            <Exercicio
                enunciado={["x + y + z = 2", "2x + 2y + 2z = 5"]}
                gabarito="L2 ← L2 − 2·L1 dá 0 = 1. Então p = 1 e q = 2, e o sistema é impossível."
            />
            <Exercicio
                enunciado={["x + y = 1", "x + k·y = 2", "Para quais valores de k o sistema tem solução única?"]}
                dica="Calcule p(A) com L2 ← L2 − L1."
                gabarito="L2 ← L2 − L1 dá (0, k − 1 | 1). Se k ≠ 1, p = q = 2 = n: solução única. Se k = 1, a linha vira 0 = 1, então p = 1 e q = 2: impossível."
            />
            <Exercicio
                enunciado={["x + y + z = 0", "x − y + z = 0", "Existe solução diferente da nula?"]}
                gabarito="Sim. É homogêneo com n = 3 e só 2 equações, então p ≤ 2 menor que 3. Somando as equações: x + z = 0 e y = 0, logo (x, y, z) = (t, 0, −t)."
            />
        </Secao>
    );
}

export default Rouche_Forbenius;
