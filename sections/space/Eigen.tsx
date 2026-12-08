import React, { useState } from "react";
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
    Stepper,
    Tabela,
    Plano,
    Seta,
    RetaInf,
    Pt,
    cores,
} from "../../components";

const f1 = (x: number) => (Math.round(x * 100) / 100).toString().replace("-", "−");

function Eigen() {
    const [graus, setGraus] = useState(0);
    const r = (graus * Math.PI) / 180;
    const x: [number, number] = [Math.cos(r), Math.sin(r)];
    const Ax: [number, number] = [2 * x[0] + x[1], x[0] + 2 * x[1]];
    const paralelo = Math.abs(x[0] * Ax[1] - x[1] * Ax[0]) < 1e-9;

    return (
        <Secao>
            <Titulo>Autovalores e autovetores</Titulo>
            <Paragrafo>
                Uma matriz quadrada age sobre vetores: pega um vetor e devolve
                outro, em geral girado e esticado. Mas, quase sempre, existem
                direções especiais em que a matriz apenas estica ou encolhe, sem
                girar. Essas direções são os autovetores, e o fator de esticamento
                é o autovalor.
            </Paragrafo>

            <Subtitulo>Definição</Subtitulo>
            <Caixa tipo="definicao" titulo="Autovalor e autovetor">
                <Paragrafo>
                    Seja A uma matriz n × n. Um número λ é um <Forte>autovalor</Forte>{" "}
                    de A se existe um vetor v diferente de zero tal que
                </Paragrafo>
                <Equacao>A · v = λ · v</Equacao>
                <Paragrafo>
                    Esse v é um <Forte>autovetor</Forte> associado a λ. O vetor nulo
                    nunca conta como autovetor (senão qualquer λ serviria).
                </Paragrafo>
            </Caixa>

            <Paragrafo>
                <Forte>Experimente.</Forte> Seja A = [[2, 1], [1, 2]]. Gire o vetor
                unitário x e veja Ax. Na maioria dos ângulos, Ax aponta para outro
                lado. Em dois ângulos ele fica na mesma reta de x.
            </Paragrafo>
            <Stepper rotulo="θ =" valor={graus} min={0} max={180} passo={15} onChange={setGraus} formato={(v) => `${v}°`} />
            <Plano xmin={-3.4} xmax={3.4} ymin={-1.6} ymax={3.4} largura={320}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 0]} dir={[1, 1]} cor={cores.verde} tracejado espessura={1.2} />
                        <RetaInf p={p} ponto={[0, 0]} dir={[1, -1]} cor={cores.verde} tracejado espessura={1.2} />
                        <Seta p={p} para={x} cor={cores.azul} rotulo="x" desloc={[0, -2]} />
                        <Seta p={p} para={Ax} cor={cores.laranja} rotulo="Ax" desloc={[6, 0]} />
                    </>
                )}
            </Plano>
            <Legenda>
                x = ({f1(x[0])}; {f1(x[1])}) e Ax = ({f1(Ax[0])}; {f1(Ax[1])}).{" "}
                {paralelo
                    ? "Ax está na mesma reta de x: este é um autovetor!"
                    : "Ax aponta para outra direção: x não é autovetor."}
            </Legenda>
            <Paragrafo>
                As retas tracejadas são as direções (1, 1) e (1, −1). Em θ = 45° e
                θ = 135° o vetor Ax fica sobre elas. Vamos ver por quê.
            </Paragrafo>

            <Subtitulo>Como calcular</Subtitulo>
            <Paragrafo>
                A equação Av = λv equivale a (A − λI)v = 0. Esse sistema
                homogêneo tem solução v diferente de zero exatamente quando a matriz
                A − λI não é invertível, isto é, quando seu determinante é zero.
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Polinômio característico">
                <Equacao>det(A − λI) = 0</Equacao>
                <Paragrafo>
                    As raízes dessa equação são os autovalores. É um polinômio de
                    grau n em λ.
                </Paragrafo>
            </Caixa>
            <Caixa tipo="destaque" titulo="Receita">
                <Paragrafo><Forte>1.</Forte> Calcule p(λ) = det(A − λI).</Paragrafo>
                <Paragrafo><Forte>2.</Forte> Ache as raízes: são os autovalores.</Paragrafo>
                <Paragrafo><Forte>3.</Forte> Para cada autovalor λ, resolva (A − λI)v = 0. As soluções não nulas são os autovetores.</Paragrafo>
            </Caixa>

            <Paragrafo><Forte>Exemplo completo.</Forte> A = [[2, 1], [1, 2]].</Paragrafo>
            <Sequencia>
                <MatrizCorpo rotulo="A − λI =" linhas={[["2 − λ", "1"], ["1", "2 − λ"]]} />
            </Sequencia>
            <Equacao>det = (2 − λ)² − 1 = λ² − 4λ + 3 = (λ − 1)(λ − 3)</Equacao>
            <Paragrafo>Autovalores: λ = 1 e λ = 3.</Paragrafo>

            <Paragrafo><Forte>Para λ = 3:</Forte></Paragrafo>
            <Matriz aumentada linhas={[["−1", "1", "0"], ["1", "−1", "0"]]} />
            <Paragrafo>
                As duas linhas dizem x = y. Autovetores: v = (t, t), por exemplo
                (1, 1). Conferindo: A(1,1) = (3, 3) = 3·(1,1).
            </Paragrafo>
            <Paragrafo><Forte>Para λ = 1:</Forte></Paragrafo>
            <Matriz aumentada linhas={[["1", "1", "0"], ["1", "1", "0"]]} />
            <Paragrafo>
                Agora x = −y. Autovetores: v = (t, −t), por exemplo (1, −1).
                Conferindo: A(1,−1) = (1, −1) = 1·(1,−1).
            </Paragrafo>
            <Paragrafo>
                Isso explica a figura: as duas retas tracejadas são exatamente os
                autoespaços, e o vetor (1,1) é esticado por 3 enquanto (1,−1) fica
                como está.
            </Paragrafo>

            <Subtitulo>Autoespaço e multiplicidades</Subtitulo>
            <Paragrafo>
                O conjunto de todos os autovetores de λ, junto com o vetor nulo, é um
                subespaço: o <Forte>autoespaço</Forte> E(λ) = núcleo de (A − λI).
            </Paragrafo>
            <Tabela
                cabecalho={["Nome", "O que é"]}
                pesos={[1.2, 2.4]}
                linhas={[
                    ["Multiplicidade algébrica", "Quantas vezes λ aparece como raiz do polinômio característico"],
                    ["Multiplicidade geométrica", "Dimensão do autoespaço E(λ)"],
                ]}
            />
            <Paragrafo>
                Sempre vale: 1 ≤ multiplicidade geométrica ≤ multiplicidade
                algébrica. Quando são diferentes, a matriz tem "falta" de
                autovetores. Isso é decisivo na próxima seção.
            </Paragrafo>
            <Paragrafo>
                <Forte>Exemplo de falta.</Forte> A = [[2, 1], [0, 2]]. O polinômio é
                (2 − λ)² e λ = 2 tem multiplicidade algébrica 2. Mas A − 2I =
                [[0, 1], [0, 0]] dá y = 0, só autovetores (t, 0): multiplicidade
                geométrica 1.
            </Paragrafo>

            <Subtitulo>Propriedades úteis</Subtitulo>
            <Caixa tipo="info">
                <Lista
                    itens={[
                        "A soma dos autovalores (com multiplicidade) é o traço de A (soma da diagonal).",
                        "O produto dos autovalores é det(A).",
                        "Matriz triangular: os autovalores são os elementos da diagonal.",
                        "A é invertível exatamente quando 0 não é autovalor.",
                        "Autovetores de autovalores diferentes são LI.",
                        "Se v é autovetor de A com autovalor λ, então v é autovetor de Aᵏ com autovalor λᵏ.",
                    ]}
                />
            </Caixa>
            <Paragrafo>
                No exemplo: traço = 4 = 1 + 3 e det = 3 = 1·3. Confere.
            </Paragrafo>
            <Caixa tipo="alerta" titulo="Nem sempre há autovalores reais">
                <Paragrafo>
                    A rotação de 90° (A = [[0, −1], [1, 0]]) gira todo vetor, então
                    nenhuma direção é preservada. De fato, det(A − λI) = λ² + 1 não
                    tem raízes reais. (Com números complexos, as raízes são i e −i.)
                </Paragrafo>
            </Caixa>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>Av = λv,  v ≠ 0</Equacao>
                <Equacao>autovalores: det(A − λI) = 0</Equacao>
                <Equacao>autovetores: (A − λI)v = 0</Equacao>
                <Equacao>traço = soma dos λ,  det = produto dos λ</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Autovalores e autovetores de A = [[4, 1], [2, 3]]."]}
                dica="det(A − λI) = (4 − λ)(3 − λ) − 2."
                gabarito="λ² − 7λ + 10 = (λ − 2)(λ − 5). Para λ = 2: 2x + y = 0, v = (1, −2). Para λ = 5: −x + y = 0, v = (1, 1)."
            />
            <Exercicio
                enunciado={["Autovalores de [[1, 2, 3], [0, 4, 5], [0, 0, 6]]."]}
                gabarito="Matriz triangular: 1, 4 e 6 (a diagonal)."
            />
            <Exercicio
                enunciado={["(1, 2) é autovetor de [[1, 2], [2, 1]]?"]}
                gabarito="A(1,2) = (1 + 4, 2 + 2) = (5, 4), que não é múltiplo de (1, 2). Não é."
            />
            <Exercicio
                enunciado={["Uma matriz 2×2 tem traço 5 e determinante 6. Quais os autovalores?"]}
                gabarito="λ₁ + λ₂ = 5 e λ₁λ₂ = 6, logo λ² − 5λ + 6 = 0 e λ = 2 e λ = 3."
            />
        </Secao>
    );
}

export default Eigen;
