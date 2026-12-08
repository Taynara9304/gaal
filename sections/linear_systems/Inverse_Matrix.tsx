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
    Passo,
    Matriz,
    MatrizCorpo,
    Sequencia,
    Simbolo,
    Etapa,
    Exercicio,
    Plano,
    Seta,
    Poli,
    Pt,
    Rotulo,
    Expr,
    Frac,
    cores,
} from "../../components";

function Inverse_Matrix() {
    return (
        <Secao>
            <Titulo>Matriz inversa</Titulo>
            <Paragrafo>
                Na aritmética, o inverso de 5 é 1/5, porque 5 · (1/5) = 1. Entre
                matrizes acontece algo parecido: a matriz inversa de A desfaz o
                que A faz. Aplicar A e depois a inversa devolve tudo ao ponto de
                partida.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Definição</Subtitulo>
            <Caixa titulo="Matriz inversa" tipo="definicao">
                <Paragrafo>
                    Uma matriz quadrada A (n × n) é <Forte>invertível</Forte> se
                    existe uma matriz B, também n × n, tal que:
                </Paragrafo>
                <Equacao>A · B = B · A = I</Equacao>
                <Paragrafo>
                    em que I é a matriz identidade (1 na diagonal, 0 fora dela).
                    Essa B é única e se escreve A⁻¹.
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                Exemplo: verificando que uma é a inversa da outra.
            </Paragrafo>
            <Sequencia>
                <MatrizCorpo linhas={[["2", "1"], ["1", "1"]]} />
                <Simbolo>·</Simbolo>
                <MatrizCorpo linhas={[["1", "−1"], ["−1", "2"]]} />
                <Simbolo>=</Simbolo>
                <MatrizCorpo linhas={[["1", "0"], ["0", "1"]]} />
            </Sequencia>
            <Paragrafo>
                Conferindo a primeira linha: 2·1 + 1·(−1) = 1 e 2·(−1) + 1·2 = 0.
                A segunda linha dá 0 e 1. Logo as duas são inversas uma da outra.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Quando existe a inversa?</Subtitulo>
            <Paragrafo>
                Nem toda matriz quadrada tem inversa. Para A de ordem n, estas
                afirmações são equivalentes. Se uma vale, todas valem:
            </Paragrafo>
            <Lista
                itens={[
                    "A é invertível.",
                    "det(A) ≠ 0.",
                    "O posto de A é n (todas as colunas têm pivô).",
                    "O sistema AX = b tem solução única para qualquer b.",
                    "O sistema AX = 0 só tem a solução nula.",
                ]}
            />

            <Paragrafo>
                <Forte>Enxergando isso no plano.</Forte> Uma matriz 2 × 2 leva o
                quadrado unitário em um paralelogramo cujos lados são as colunas
                da matriz. O determinante, em valor absoluto, é a área desse
                paralelogramo. Se a área vira zero, a figura achatou em um
                segmento e não há como desfazer, porque pontos diferentes caem
                no mesmo lugar.
            </Paragrafo>
            <Plano xmin={-1} xmax={4} ymin={-1} ymax={3.5} largura={300}>
                {(p) => (
                    <>
                        <Poli p={p} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} cor={cores.cinza} />
                        <Poli p={p} pts={[[0, 0], [2, 1], [3, 2], [1, 1]]} cor={cores.azul} opacidade={0.2} />
                        <Seta p={p} para={[2, 1]} cor={cores.azul} rotulo="col 1" desloc={[8, 10]} />
                        <Seta p={p} para={[1, 1]} cor={cores.laranja} rotulo="col 2" desloc={[-14, -4]} />
                        <Rotulo p={p} em={[1.5, 1.05]} cor={cores.azul} negrito>
                            área = 1
                        </Rotulo>
                    </>
                )}
            </Plano>
            <Legenda>
                A = [[2, 1], [1, 1]] tem det = 1. O quadrado cinza vira o
                paralelogramo azul, de área 1. Dá para voltar.
            </Legenda>
            <Plano xmin={-1} xmax={4} ymin={-1} ymax={5} largura={300}>
                {(p) => (
                    <>
                        <Poli p={p} pts={[[0, 0], [1, 0], [1, 1], [0, 1]]} cor={cores.cinza} />
                        <Seta p={p} para={[1, 2]} cor={cores.azul} rotulo="col 1" desloc={[-12, 0]} />
                        <Seta p={p} para={[2, 4]} cor={cores.laranja} rotulo="col 2" desloc={[14, 0]} />
                        <Pt p={p} em={[0, 0]} cor={cores.vermelho} />
                    </>
                )}
            </Plano>
            <Legenda>
                B = [[1, 2], [2, 4]] tem det = 0. As colunas apontam na mesma
                direção, o quadrado vira um segmento e B não tem inversa.
            </Legenda>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Fórmula rápida para matrizes 2 × 2</Subtitulo>
            <Paragrafo>
                Para A = [[a, b], [c, d]] com det(A) = ad − bc diferente de zero:
            </Paragrafo>
            <Expr>
                <Frac n="1" d="ad − bc" />
                <MatrizCorpo linhas={[["d", "−b"], ["−c", "a"]]} rotulo="·" />
            </Expr>
            <Paragrafo>
                Ou seja: troque as posições de a e d, troque o sinal de b e c, e
                divida tudo pelo determinante. Exemplo: A = [[2, 1], [1, 1]] tem
                det = 2·1 − 1·1 = 1, então A⁻¹ = [[1, −1], [−1, 2]], exatamente a
                matriz do começo da seção.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Método de Gauss-Jordan para a inversa</Subtitulo>
            <Paragrafo>
                Para matrizes maiores, usamos o mesmo escalonamento da seção de
                Gauss-Jordan. A ideia: escreva A ao lado da identidade e aplique
                operações elementares até que o lado esquerdo vire I. O que
                aparecer do lado direito é a inversa.
            </Paragrafo>
            <Caixa tipo="destaque" titulo="Receita">
                <Equacao>[ A | I ]  →  operações  →  [ I | A⁻¹ ]</Equacao>
            </Caixa>
            <Paragrafo>
                Por que funciona: cada operação elementar equivale a multiplicar
                por uma matriz E. Ao chegar em I, fizemos (Eₖ···E₁)·A = I, e o
                mesmo produto aplicado à identidade vira (Eₖ···E₁)·I = A⁻¹.
            </Paragrafo>

            <Passo numero="1" titulo="Monte [A | I]">
                <Paragrafo>Vamos achar a inversa de A = [[1, 2, 3], [0, 1, 4], [5, 6, 0]].</Paragrafo>
                <Matriz
                    barra={3}
                    linhas={[
                        ["1", "2", "3", "1", "0", "0"],
                        ["0", "1", "4", "0", "1", "0"],
                        ["5", "6", "0", "0", "0", "1"],
                    ]}
                    pivos={[[0, 0]]}
                />
            </Passo>
            <Passo numero="2" titulo="Zere abaixo dos pivôs">
                <Etapa
                    barra={3}
                    operacoes={["L3 ← L3 − 5·L1"]}
                    linhas={[
                        ["1", "2", "3", "1", "0", "0"],
                        ["0", "1", "4", "0", "1", "0"],
                        ["0", "−4", "−15", "−5", "0", "1"],
                    ]}
                    pivos={[[0, 0], [1, 1]]}
                />
                <Etapa
                    barra={3}
                    operacoes={["L3 ← L3 + 4·L2"]}
                    linhas={[
                        ["1", "2", "3", "1", "0", "0"],
                        ["0", "1", "4", "0", "1", "0"],
                        ["0", "0", "1", "−5", "4", "1"],
                    ]}
                    pivos={[[0, 0], [1, 1], [2, 2]]}
                />
            </Passo>
            <Passo numero="3" titulo="Pivôs em 1, depois zere acima">
                <Paragrafo>Os três pivôs já valem 1. Agora, de baixo para cima:</Paragrafo>
                <Etapa
                    barra={3}
                    operacoes={["L2 ← L2 − 4·L3", "L1 ← L1 − 3·L3"]}
                    linhas={[
                        ["1", "2", "0", "16", "−12", "−3"],
                        ["0", "1", "0", "20", "−15", "−4"],
                        ["0", "0", "1", "−5", "4", "1"],
                    ]}
                    pivos={[[0, 0], [1, 1], [2, 2]]}
                />
                <Etapa
                    barra={3}
                    operacoes={["L1 ← L1 − 2·L2"]}
                    linhas={[
                        ["1", "0", "0", "−24", "18", "5"],
                        ["0", "1", "0", "20", "−15", "−4"],
                        ["0", "0", "1", "−5", "4", "1"],
                    ]}
                    realces={[
                        { i: 0, j: 3, cor: "verde" }, { i: 0, j: 4, cor: "verde" }, { i: 0, j: 5, cor: "verde" },
                        { i: 1, j: 3, cor: "verde" }, { i: 1, j: 4, cor: "verde" }, { i: 1, j: 5, cor: "verde" },
                        { i: 2, j: 3, cor: "verde" }, { i: 2, j: 4, cor: "verde" }, { i: 2, j: 5, cor: "verde" },
                    ]}
                    pivos={[[0, 0], [1, 1], [2, 2]]}
                />
            </Passo>
            <Passo numero="4" titulo="Leia a inversa">
                <Paragrafo>O bloco verde é A⁻¹:</Paragrafo>
                <Matriz
                    rotulo="A⁻¹ ="
                    linhas={[
                        ["−24", "18", "5"],
                        ["20", "−15", "−4"],
                        ["−5", "4", "1"],
                    ]}
                />
                <Paragrafo>
                    Teste: a primeira linha de A vezes a primeira coluna de A⁻¹ dá
                    1·(−24) + 2·20 + 3·(−5) = 1. A segunda coluna dá
                    1·18 + 2·(−15) + 3·4 = 0, como deveria.
                </Paragrafo>
            </Passo>

            <Caixa titulo="Quando não há inversa" tipo="alerta">
                <Paragrafo>
                    Se durante o escalonamento aparecer uma linha de zeros no
                    lado esquerdo, a matriz não tem inversa. Exemplo com
                    [[1, 2], [2, 4]]:
                </Paragrafo>
                <Etapa
                    barra={2}
                    operacoes={["L2 ← L2 − 2·L1"]}
                    linhas={[
                        ["1", "2", "1", "0"],
                        ["0", "0", "−2", "1"],
                    ]}
                    realces={[{ i: 1, j: 0, cor: "vermelho" }, { i: 1, j: 1, cor: "vermelho" }]}
                />
                <Paragrafo>
                    O lado esquerdo ficou com uma linha zero, então o posto é 1,
                    menor que 2. Não dá para chegar na identidade.
                </Paragrafo>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Usando a inversa para resolver sistemas</Subtitulo>
            <Paragrafo>
                Se A é invertível, o sistema AX = b tem exatamente uma solução, que
                se obtém multiplicando os dois lados por A⁻¹:
            </Paragrafo>
            <Equacao>AX = b  ⇒  X = A⁻¹ · b</Equacao>
            <Paragrafo>
                Com a matriz do exemplo e b = (1, 2, 3), multiplicando cada linha
                de A⁻¹ por b:
            </Paragrafo>
            <Equacao>x = −24·1 + 18·2 + 5·3 = 27</Equacao>
            <Equacao>y = 20·1 − 15·2 − 4·3 = −22</Equacao>
            <Equacao>z = −5·1 + 4·2 + 1·3 = 6</Equacao>
            <Paragrafo>
                Conferindo na primeira equação do sistema: x + 2y + 3z =
                27 − 44 + 18 = 1.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Propriedades da inversa</Subtitulo>
            <Paragrafo>Sejam A e B matrizes invertíveis de mesma ordem e k ≠ 0:</Paragrafo>
            <Caixa tipo="info">
                <Paragrafo><Forte>Unicidade.</Forte> A inversa de A é única.</Paragrafo>
                <Paragrafo><Forte>Inversa da inversa.</Forte> (A⁻¹)⁻¹ = A</Paragrafo>
                <Paragrafo>
                    <Forte>Produto.</Forte> (A·B)⁻¹ = B⁻¹·A⁻¹. A ordem se inverte,
                    como ao tirar meias e sapatos: o último a ser colocado é o
                    primeiro a sair.
                </Paragrafo>
                <Paragrafo><Forte>Transposta.</Forte> (Aᵀ)⁻¹ = (A⁻¹)ᵀ</Paragrafo>
                <Paragrafo><Forte>Escalar.</Forte> (k·A)⁻¹ = (1/k)·A⁻¹</Paragrafo>
                <Paragrafo><Forte>Determinante.</Forte> det(A⁻¹) = 1 / det(A)</Paragrafo>
                <Paragrafo><Forte>Potências.</Forte> (Aⁿ)⁻¹ = (A⁻¹)ⁿ e I⁻¹ = I</Paragrafo>
                <Paragrafo>
                    <Forte>Basta um lado.</Forte> Para matrizes quadradas, se
                    A·B = I então B·A = I também.
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                Atenção: (A + B)⁻¹ não é A⁻¹ + B⁻¹. Não existe fórmula simples para a
                inversa de uma soma.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>A·A⁻¹ = A⁻¹·A = I</Equacao>
                <Equacao>Existe ⇔ det(A) ≠ 0 ⇔ posto n</Equacao>
                <Equacao>[A | I] → [I | A⁻¹]  (Gauss-Jordan)</Equacao>
                <Equacao>(AB)⁻¹ = B⁻¹A⁻¹</Equacao>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Calcule a inversa de [[1, 2], [3, 4]]."]}
                dica="det = 1·4 − 2·3."
                gabarito="det = −2. A⁻¹ = (1/−2)·[[4, −2], [−3, 1]] = [[−2, 1], [3/2, −1/2]]."
            />
            <Exercicio
                enunciado={["A matriz [[2, −1], [−4, 2]] é invertível?"]}
                gabarito="det = 2·2 − (−1)(−4) = 4 − 4 = 0. Não é invertível."
            />
            <Exercicio
                enunciado={["Se A⁻¹ = [[1, 1], [0, 1]], quanto vale A?"]}
                dica="A inversa da inversa é a própria matriz."
                gabarito="A = (A⁻¹)⁻¹. O det de A⁻¹ é 1, então A = [[1, −1], [0, 1]]."
            />
            <Exercicio
                enunciado={["Se det(A) = 4, quanto vale det(A⁻¹)?"]}
                gabarito="det(A⁻¹) = 1/det(A) = 1/4."
            />
        </Secao>
    );
}

export default Inverse_Matrix;
