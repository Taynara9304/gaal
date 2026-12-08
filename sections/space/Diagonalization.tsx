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
    MatrizCorpo,
    Sequencia,
    Simbolo,
    Exercicio,
    Tabela,
    Arvore,
    Plano,
    Seta,
    Curva,
    RetaInf,
    cores,
} from "../../components";

function Diagonalization() {
    return (
        <Secao>
            <Titulo>Diagonalização</Titulo>
            <Paragrafo>
                Diagonalizar uma matriz é encontrar uma base em que ela se comporta
                da forma mais simples possível: apenas esticando cada eixo. Com
                isso, potências, sistemas dinâmicos e muitas contas ficam fáceis.
            </Paragrafo>

            <Subtitulo>Definição</Subtitulo>
            <Caixa tipo="definicao" titulo="Matriz diagonalizável">
                <Paragrafo>
                    Uma matriz A (n × n) é diagonalizável se existem uma matriz
                    invertível P e uma matriz diagonal D tais que
                </Paragrafo>
                <Equacao>A = P · D · P⁻¹</Equacao>
                <Paragrafo>
                    As colunas de P são autovetores de A, e a diagonal de D tem os
                    autovalores correspondentes, na mesma ordem.
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                Por que funciona: se a base é formada por autovetores, A age em cada
                vetor da base apenas multiplicando por λ. Na matriz dessa base, isso
                é uma matriz diagonal.
            </Paragrafo>

            <Subtitulo>Critérios: quando é possível?</Subtitulo>
            <Caixa tipo="teorema" titulo="Critério fundamental">
                <Paragrafo>
                    A é diagonalizável exatamente quando existem n autovetores LI,
                    isto é, quando a soma das dimensões dos autoespaços é n.
                </Paragrafo>
            </Caixa>
            <Paragrafo>Na prática, usamos estas verificações:</Paragrafo>
            <Caixa tipo="info" titulo="Critérios práticos">
                <Lista
                    itens={[
                        <React.Fragment key="a"><Forte>Autovalores distintos:</Forte> se A tem n autovalores reais diferentes, é diagonalizável (autovetores de autovalores diferentes são LI).</React.Fragment>,
                        <React.Fragment key="b"><Forte>Multiplicidades:</Forte> para cada autovalor, a multiplicidade geométrica precisa ser igual à algébrica.</React.Fragment>,
                        <React.Fragment key="c"><Forte>Matriz simétrica real (A = Aᵀ):</Forte> sempre diagonalizável, com autovetores ortogonais.</React.Fragment>,
                        <React.Fragment key="d"><Forte>Raízes não reais:</Forte> se o polinômio característico tem raízes não reais, não é diagonalizável nos reais.</React.Fragment>,
                    ]}
                />
            </Caixa>
            <Arvore
                no={{
                    texto: "Calcule o polinômio característico e as raízes",
                    filhos: [
                        {
                            rotulo: "Alguma raiz não é real",
                            no: { texto: "Não diagonalizável em ℝ", cor: "vermelho" },
                        },
                        {
                            rotulo: "n raízes reais distintas",
                            no: { texto: "Diagonalizável", cor: "verde" },
                        },
                        {
                            rotulo: "Há raiz repetida",
                            no: {
                                texto: "Para cada λ repetido, compare dim E(λ) com a multiplicidade",
                                filhos: [
                                    { rotulo: "Iguais para todos", no: { texto: "Diagonalizável", cor: "verde" } },
                                    { rotulo: "Falta em algum", no: { texto: "Não diagonalizável", cor: "vermelho" } },
                                ],
                            },
                        },
                    ],
                }}
            />

            <Subtitulo>Passo a passo</Subtitulo>
            <Paragrafo><Forte>Exemplo:</Forte> A = [[2, 1], [1, 2]].</Paragrafo>
            <Paragrafo>
                <Forte>1. Autovalores.</Forte> Da seção anterior: λ = 3 e λ = 1.
                Como são dois autovalores distintos em ℝ², já sabemos que é
                diagonalizável.
            </Paragrafo>
            <Paragrafo>
                <Forte>2. Autovetores.</Forte> Para 3: (1, 1). Para 1: (1, −1).
            </Paragrafo>
            <Paragrafo>
                <Forte>3. Monte P e D</Forte> (a ordem das colunas de P deve
                coincidir com a ordem dos autovalores em D):
            </Paragrafo>
            <Sequencia>
                <MatrizCorpo rotulo="P =" linhas={[["1", "1"], ["1", "−1"]]} />
                <Simbolo>,</Simbolo>
                <MatrizCorpo rotulo="D =" linhas={[["3", "0"], ["0", "1"]]} />
            </Sequencia>
            <Paragrafo>
                <Forte>4. Calcule P⁻¹.</Forte> det P = −2, então
            </Paragrafo>
            <Matriz rotulo="P⁻¹ =" linhas={[["1/2", "1/2"], ["1/2", "−1/2"]]} />
            <Paragrafo>
                <Forte>5. Verifique.</Forte> P·D = [[3, 1], [3, −1]], e multiplicando
                por P⁻¹:
            </Paragrafo>
            <Sequencia>
                <MatrizCorpo linhas={[["3", "1"], ["3", "−1"]]} />
                <Simbolo>·</Simbolo>
                <MatrizCorpo linhas={[["1/2", "1/2"], ["1/2", "−1/2"]]} />
                <Simbolo>=</Simbolo>
                <MatrizCorpo linhas={[["2", "1"], ["1", "2"]]} />
            </Sequencia>
            <Paragrafo>Voltamos exatamente a A.</Paragrafo>

            <Subtitulo>O que a diagonalização mostra</Subtitulo>
            <Paragrafo>
                Aplique A ao círculo unitário. Como a matriz estica por 3 na direção
                (1,1) e por 1 na direção (1,−1), o círculo vira uma elipse alinhada
                com os autovetores:
            </Paragrafo>
            <Plano xmin={-3.5} xmax={3.5} ymin={-3.5} ymax={3.5} largura={300}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 0]} dir={[1, 1]} cor={cores.verde} tracejado espessura={1.2} />
                        <RetaInf p={p} ponto={[0, 0]} dir={[1, -1]} cor={cores.verde} tracejado espessura={1.2} />
                        <Curva p={p} f={(t) => [Math.cos(t), Math.sin(t)]} t0={0} t1={2 * Math.PI} cor={cores.azul} />
                        <Curva
                            p={p}
                            f={(t) => [2 * Math.cos(t) + Math.sin(t), Math.cos(t) + 2 * Math.sin(t)]}
                            t0={0}
                            t1={2 * Math.PI}
                            cor={cores.laranja}
                        />
                    </>
                )}
            </Plano>
            <Legenda>
                Azul: círculo unitário. Laranja: sua imagem por A. O semi-eixo maior
                (3) está na direção (1,1) e o menor (1) na direção (1,−1).
            </Legenda>

            <Subtitulo>Potências de matrizes</Subtitulo>
            <Paragrafo>
                A grande utilidade: de A = PDP⁻¹ segue
            </Paragrafo>
            <Equacao>Aⁿ = P · Dⁿ · P⁻¹</Equacao>
            <Paragrafo>
                e Dⁿ é simples: basta elevar cada elemento da diagonal a n. No exemplo,
                Dⁿ = diag(3ⁿ, 1) e
            </Paragrafo>
            <Equacao>Aⁿ = ½ · [[3ⁿ + 1, 3ⁿ − 1], [3ⁿ − 1, 3ⁿ + 1]]</Equacao>
            <Paragrafo>
                Teste com n = 2: ½·[[10, 8], [8, 10]] = [[5, 4], [4, 5]]. Direto:
                A² = [[2·2 + 1·1, 2·1 + 1·2], [1·2 + 2·1, 1 + 4]] = [[5, 4], [4, 5]].
            </Paragrafo>

            <Subtitulo>Quando falha</Subtitulo>
            <Paragrafo>
                A = [[2, 1], [0, 2]] tem λ = 2 com multiplicidade algébrica 2, mas
                só um autovetor LI, (1, 0). Falta um autovetor, então não é
                diagonalizável: não há base de ℝ² formada por autovetores.
            </Paragrafo>

            <Subtitulo>Um caso 3 × 3 com autovalor repetido</Subtitulo>
            <Paragrafo>
                A = [[1, 0, 0], [0, 1, 0], [1, 0, 2]] é triangular, com autovalores
                1 (duas vezes) e 2. Será que dá? Veja os autoespaços:
            </Paragrafo>
            <Tabela
                cabecalho={["λ", "Mult. algébrica", "A − λI (resumo)", "dim E(λ)"]}
                pesos={[0.6, 1.2, 2.2, 1]}
                linhas={[
                    ["1", "2", "só sobra x + z = 0", "2"],
                    ["2", "1", "x = 0 e y = 0", "1"],
                ]}
            />
            <Paragrafo>
                Para λ = 1: x + z = 0, y livre, com autovetores (−1, 0, 1) e (0, 1, 0).
                Para λ = 2: (0, 0, 1). Como 2 + 1 = 3 autovetores LI e as
                multiplicidades batem, A é diagonalizável:
            </Paragrafo>
            <Matriz rotulo="P =" linhas={[["−1", "0", "0"], ["0", "1", "0"], ["1", "0", "1"]]} />
            <Matriz rotulo="D =" linhas={[["1", "0", "0"], ["0", "1", "0"], ["0", "0", "2"]]} />
            <Paragrafo>
                Já a matriz B = [[2, 1, 0], [0, 2, 0], [0, 0, 3]] tem λ = 2 com
                multiplicidade algébrica 2 e geométrica 1, então não é diagonalizável.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>A = P D P⁻¹  (P: autovetores, D: autovalores)</Equacao>
                <Equacao>Diagonalizável ⇔ n autovetores LI</Equacao>
                <Equacao>n autovalores distintos ⇒ diagonalizável</Equacao>
                <Equacao>A simétrica real ⇒ diagonalizável</Equacao>
                <Equacao>Aⁿ = P Dⁿ P⁻¹</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Diagonalize A = [[4, 1], [2, 3]]."]}
                dica="Use os autovalores 2 e 5 do exercício anterior."
                gabarito="Autovetores: (1, −2) para 2 e (1, 1) para 5. P = [[1, 1], [−2, 1]] e D = diag(2, 5). Conferência: A(1,−2) = (2, −4) = 2(1,−2) e A(1,1) = (5, 5)."
            />
            <Exercicio
                enunciado={["[[1, 1], [0, 1]] é diagonalizável?"]}
                gabarito="Não. λ = 1 tem multiplicidade algébrica 2, e A − I = [[0, 1], [0, 0]] dá só uma reta de autovetores (multiplicidade geométrica 1)."
            />
            <Exercicio
                enunciado={["Calcule A⁵ para A = [[2, 1], [1, 2]] usando a fórmula da seção."]}
                gabarito="3⁵ = 243. A⁵ = ½·[[244, 242], [242, 244]] = [[122, 121], [121, 122]]."
            />
            <Exercicio
                enunciado={["Uma matriz 3×3 tem autovalores 1, 2 e 3. É diagonalizável? Por quê?"]}
                gabarito="Sim. Três autovalores distintos dão três autovetores LI."
            />
        </Secao>
    );
}

export default Diagonalization;
