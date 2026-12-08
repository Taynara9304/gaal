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
    MatrizCorpo,
    Sequencia,
    Simbolo,
    Exercicio,
    Tabela,
    Expr,
    Frac,
} from "../../components";

const A: string[][] = [
    ["2", "0", "1"],
    ["1", "1", "0"],
    ["0", "3", "1"],
];

/** Realces que mostram a linha e a coluna riscadas (cinza) e o que sobra (azul). */
function riscar(li: number, co: number) {
    const r: { i: number; j: number; cor: "cinza" | "azul" }[] = [];
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            r.push({ i, j, cor: i === li || j === co ? "cinza" : "azul" });
        }
    }
    return r;
}

function Adjugate_Matrix() {
    return (
        <Secao>
            <Titulo>Matriz adjunta e inversa</Titulo>
            <Paragrafo>
                Existe uma segunda forma de calcular a inversa, que usa só
                determinantes. Ela é ótima para matrizes 2 × 2 e 3 × 3, e também
                para entender por que o determinante aparece na fórmula da
                inversa. Para matrizes grandes, Gauss-Jordan costuma ser mais
                rápido.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Revisão: determinante</Subtitulo>
            <Caixa tipo="info" titulo="Matriz 2 × 2">
                <Equacao>det [[a, b], [c, d]] = a·d − b·c</Equacao>
            </Caixa>
            <Caixa tipo="info" titulo="Matriz 3 × 3 (regra de Sarrus)">
                <Paragrafo>
                    Some os produtos das três diagonais que descem para a direita
                    e subtraia os produtos das três que sobem:
                </Paragrafo>
                <Equacao>det = aei + bfg + cdh − ceg − bdi − afh</Equacao>
                <Paragrafo>para A = [[a, b, c], [d, e, f], [g, h, i]].</Paragrafo>
            </Caixa>
            <Paragrafo>
                Para ordens maiores, e também para o que vem a seguir, usamos
                menores e cofatores.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Menor e cofator</Subtitulo>
            <Caixa tipo="definicao" titulo="Definições">
                <Paragrafo>
                    O <Forte>menor</Forte> Mᵢⱼ de uma matriz é o determinante da
                    matriz que sobra ao apagar a linha i e a coluna j.
                </Paragrafo>
                <Paragrafo>
                    O <Forte>cofator</Forte> é o menor com um sinal:
                </Paragrafo>
                <Equacao>Cᵢⱼ = (−1)^(i + j) · Mᵢⱼ</Equacao>
            </Caixa>
            <Paragrafo>
                O sinal (−1)^(i+j) segue um tabuleiro de xadrez, que começa com +
                no canto superior esquerdo:
            </Paragrafo>
            <Matriz
                linhas={[
                    ["+", "−", "+"],
                    ["−", "+", "−"],
                    ["+", "−", "+"],
                ]}
                realces={[
                    { i: 0, j: 0, cor: "verde" }, { i: 0, j: 1, cor: "vermelho" }, { i: 0, j: 2, cor: "verde" },
                    { i: 1, j: 0, cor: "vermelho" }, { i: 1, j: 1, cor: "verde" }, { i: 1, j: 2, cor: "vermelho" },
                    { i: 2, j: 0, cor: "verde" }, { i: 2, j: 1, cor: "vermelho" }, { i: 2, j: 2, cor: "verde" },
                ]}
            />

            <Paragrafo>
                Vamos usar esta matriz durante toda a seção:
            </Paragrafo>
            <Matriz rotulo="A =" linhas={A} />

            <Paragrafo>
                <Forte>Exemplo: cofator C₁₂.</Forte> Riscamos a linha 1 e a coluna
                2 (cinza) e sobra um bloco 2 × 2 (azul):
            </Paragrafo>
            <Matriz linhas={A} realces={riscar(0, 1)} />
            <Paragrafo>
                M₁₂ = 1·1 − 0·0 = 1. O sinal da posição (1, 2) é −, então
                C₁₂ = −1.
            </Paragrafo>

            <Paragrafo>
                <Forte>Exemplo: cofator C₂₃.</Forte> Riscando a linha 2 e a coluna
                3:
            </Paragrafo>
            <Matriz linhas={A} realces={riscar(1, 2)} />
            <Paragrafo>
                M₂₃ = 2·3 − 0·0 = 6, e o sinal em (2, 3) é −, então C₂₃ = −6.
            </Paragrafo>

            <Caixa tipo="destaque" titulo="Determinante por cofatores (Laplace)">
                <Paragrafo>
                    O determinante pode ser calculado ao longo de qualquer linha
                    (ou coluna): multiplique cada elemento pelo seu cofator e
                    some. Escolher uma linha com zeros poupa contas.
                </Paragrafo>
                <Equacao>det(A) = aᵢ₁Cᵢ₁ + aᵢ₂Cᵢ₂ + … + aᵢₙCᵢₙ</Equacao>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Passo a passo da inversa pela adjunta</Subtitulo>

            <Paragrafo>
                <Forte>1. Calcule todos os cofatores de A.</Forte>
            </Paragrafo>
            <Tabela
                cabecalho={["Cofator", "Menor", "Valor"]}
                pesos={[1, 2, 1]}
                linhas={[
                    ["C₁₁ = +", "1·1 − 0·3", "1"],
                    ["C₁₂ = −", "1·1 − 0·0", "−1"],
                    ["C₁₃ = +", "1·3 − 1·0", "3"],
                    ["C₂₁ = −", "0·1 − 1·3", "3"],
                    ["C₂₂ = +", "2·1 − 1·0", "2"],
                    ["C₂₃ = −", "2·3 − 0·0", "−6"],
                    ["C₃₁ = +", "0·0 − 1·1", "−1"],
                    ["C₃₂ = −", "2·0 − 1·1", "1"],
                    ["C₃₃ = +", "2·1 − 0·1", "2"],
                ]}
            />
            <Paragrafo>
                Atenção ao sinal: em C₂₁, por exemplo, o menor vale 0·1 − 1·3 = −3 e
                o sinal é −, então C₂₁ = +3.
            </Paragrafo>

            <Paragrafo>
                <Forte>2. Monte a matriz dos cofatores.</Forte> Cada cofator
                fica na posição de onde veio.
            </Paragrafo>
            <Matriz
                rotulo="cof(A) ="
                linhas={[
                    ["1", "−1", "3"],
                    ["3", "2", "−6"],
                    ["−1", "1", "2"],
                ]}
            />

            <Paragrafo>
                <Forte>3. Transponha: essa é a adjunta.</Forte> Troque linhas por
                colunas:
            </Paragrafo>
            <Caixa tipo="definicao" titulo="Matriz adjunta">
                <Equacao>adj(A) = (cof(A))ᵀ</Equacao>
            </Caixa>
            <Sequencia>
                <MatrizCorpo
                    rotulo="adj(A) ="
                    linhas={[
                        ["1", "3", "−1"],
                        ["−1", "2", "1"],
                        ["3", "−6", "2"],
                    ]}
                />
            </Sequencia>

            <Paragrafo>
                <Forte>4. Calcule o determinante.</Forte> Pela primeira linha:
            </Paragrafo>
            <Equacao>det(A) = 2·C₁₁ + 0·C₁₂ + 1·C₁₃ = 2·1 + 0 + 1·3 = 5</Equacao>

            <Paragrafo>
                <Forte>5. Divida.</Forte>
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Fórmula da inversa">
                <Expr>
                    <Frac n="1" d="det(A)" />
                    <Expr>{" · adj(A)"}</Expr>
                </Expr>
                <Paragrafo>
                    A⁻¹ = adj(A) / det(A), válida quando det(A) ≠ 0.
                </Paragrafo>
            </Caixa>
            <Matriz
                rotulo="A⁻¹ ="
                linhas={[
                    ["1/5", "3/5", "−1/5"],
                    ["−1/5", "2/5", "1/5"],
                    ["3/5", "−6/5", "2/5"],
                ]}
            />

            <Paragrafo>
                <Forte>Confirmação.</Forte> A · adj(A) deve dar 5·I. Linha 1 de A
                com a coluna 1 de adj(A): 2·1 + 0·(−1) + 1·3 = 5. Linha 1 com a
                coluna 2: 2·3 + 0·2 + 1·(−6) = 0. O resto segue o mesmo padrão.
            </Paragrafo>
            <Sequencia>
                <MatrizCorpo linhas={A} />
                <Simbolo>·</Simbolo>
                <MatrizCorpo
                    linhas={[
                        ["1", "3", "−1"],
                        ["−1", "2", "1"],
                        ["3", "−6", "2"],
                    ]}
                />
                <Simbolo>=</Simbolo>
                <MatrizCorpo
                    linhas={[
                        ["5", "0", "0"],
                        ["0", "5", "0"],
                        ["0", "0", "5"],
                    ]}
                />
            </Sequencia>

            <Caixa tipo="info" titulo="Por que a fórmula funciona">
                <Paragrafo>
                    Na diagonal de A · adj(A) aparece uma linha de A multiplicada
                    pelos seus próprios cofatores, que é a expansão de Laplace e
                    dá det(A). Fora da diagonal, uma linha é multiplicada pelos
                    cofatores de outra linha. Isso equivale ao determinante de uma
                    matriz com duas linhas iguais, que vale 0. Então
                    A · adj(A) = det(A) · I, e dividir por det(A) dá a inversa.
                </Paragrafo>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>O caso 2 × 2</Subtitulo>
            <Paragrafo>
                Em uma matriz 2 × 2, os menores são só números. Os cofatores são
                C₁₁ = d, C₁₂ = −c, C₂₁ = −b e C₂₂ = a. A adjunta é a transposta:
            </Paragrafo>
            <Sequencia>
                <MatrizCorpo rotulo="adj =" linhas={[["d", "−b"], ["−c", "a"]]} />
            </Sequencia>
            <Paragrafo>
                Daí sai a fórmula rápida da seção anterior: A⁻¹ = adj(A) / (ad − bc).
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Qual método usar?</Subtitulo>
            <Tabela
                cabecalho={["", "Adjunta", "Gauss-Jordan"]}
                pesos={[1, 1.4, 1.4]}
                linhas={[
                    ["Melhor para", "2×2 e 3×3, ou quando quer a fórmula", "3×3 em diante"],
                    ["Detecta não invertível", "det = 0", "linha de zeros"],
                    ["Custo para n grande", "muito alto", "baixo"],
                    ["Entende-se por que", "o det aparece na inversa", "operações elementares"],
                ]}
            />

            <Subtitulo>Propriedades da adjunta</Subtitulo>
            <Lista
                itens={[
                    "A · adj(A) = adj(A) · A = det(A) · I.",
                    "Se det(A) = 0, então A · adj(A) = 0 (a matriz nula).",
                    "adj(Aᵀ) = adj(A)ᵀ.",
                    "adj(A · B) = adj(B) · adj(A).",
                    "det(adj(A)) = det(A)^(n − 1) para A de ordem n.",
                ]}
            />

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>Cᵢⱼ = (−1)^(i+j) · Mᵢⱼ</Equacao>
                <Equacao>adj(A) = (matriz dos cofatores)ᵀ</Equacao>
                <Equacao>A⁻¹ = adj(A) / det(A)</Equacao>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Calcule C₂₃ da matriz [[1, 2, 3], [0, 1, 4], [5, 6, 0]]."]}
                dica="Risque a linha 2 e a coluna 3. Sobra [[1, 2], [5, 6]]."
                gabarito="M₂₃ = 1·6 − 2·5 = −4. O sinal em (2, 3) é −, então C₂₃ = 4."
            />
            <Exercicio
                enunciado={["Use a adjunta para achar a inversa de [[3, 1], [5, 2]]."]}
                gabarito="det = 3·2 − 1·5 = 1. adj = [[2, −1], [−5, 3]]. Como det = 1, A⁻¹ = [[2, −1], [−5, 3]]."
            />
            <Exercicio
                enunciado={["Calcule det de [[1, 0, 2], [3, 0, 1], [2, 4, 5]] expandindo pela 2ª coluna."]}
                dica="A 2ª coluna tem dois zeros."
                gabarito="Só o elemento 4 (posição 3,2) conta. C₃₂ = −(1·1 − 2·3) = 5. det = 4 · 5 = 20."
            />
        </Secao>
    );
}

export default Adjugate_Matrix;
