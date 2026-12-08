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
    Plano,
    Seta,
    Seg,
    Poli,
    RetaInf,
    cores,
} from "../../components";

function Linear_Independence() {
    return (
        <Secao>
            <Titulo>Combinação linear, geradores e independência linear</Titulo>
            <Paragrafo>
                Dado um grupo de vetores, uma pergunta natural é: algum deles é
                redundante? Isto é, dá para obtê-lo a partir dos outros? Se não dá,
                eles são linearmente independentes (LI). Se dá, são linearmente
                dependentes (LD). Esse é o conceito que separa "informação nova" de
                "informação repetida".
            </Paragrafo>

            <Subtitulo>Combinação linear e conjunto gerado</Subtitulo>
            <Caixa tipo="definicao" titulo="Combinação linear">
                <Paragrafo>
                    Uma combinação linear de v₁, …, vₖ é qualquer vetor da forma
                </Paragrafo>
                <Equacao>a₁v₁ + a₂v₂ + … + aₖvₖ,   aᵢ reais</Equacao>
            </Caixa>
            <Paragrafo>
                Exemplo: (5, 4) = 4·(1, 1) + 1·(1, 0) é combinação linear de
                (1, 1) e (1, 0). O conjunto de todas as
                combinações lineares é o <Forte>espaço gerado</Forte> por esses
                vetores, [v₁, …, vₖ]. Dizemos que os vetores <Forte>geram</Forte> esse
                subespaço.
            </Paragrafo>
            <Plano xmin={-1} xmax={6} ymin={-1} ymax={5} largura={300}>
                {(p) => (
                    <>
                        <Poli p={p} pts={[[0, 0], [2, 1], [3, 3], [1, 2]]} cor={cores.azul} opacidade={0.12} />
                        <Seg p={p} de={[2, 1]} para={[3, 3]} cor={cores.cinza} tracejado espessura={1.5} />
                        <Seg p={p} de={[1, 2]} para={[3, 3]} cor={cores.cinza} tracejado espessura={1.5} />
                        <Seta p={p} para={[2, 1]} cor={cores.azul} rotulo="v₁" desloc={[8, 6]} />
                        <Seta p={p} para={[1, 2]} cor={cores.laranja} rotulo="v₂" desloc={[-8, 0]} />
                        <Seta p={p} para={[3, 3]} cor={cores.verde} rotulo="v₁ + v₂" desloc={[14, 0]} />
                    </>
                )}
            </Plano>
            <Legenda>
                Combinações de v₁ = (2, 1) e v₂ = (1, 2). Variando os coeficientes,
                alcançamos todo ponto do plano.
            </Legenda>

            <Subtitulo>Independência linear</Subtitulo>
            <Caixa tipo="definicao" titulo="LI e LD">
                <Paragrafo>
                    Os vetores v₁, …, vₖ são <Forte>linearmente independentes</Forte>{" "}
                    se a única maneira de ter
                </Paragrafo>
                <Equacao>a₁v₁ + a₂v₂ + … + aₖvₖ = 0</Equacao>
                <Paragrafo>
                    é com a₁ = a₂ = … = aₖ = 0. Se existir alguma solução com algum
                    aᵢ diferente de zero, eles são <Forte>linearmente dependentes</Forte>.
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                Em palavras: LD significa que existe um vetor do grupo que é
                combinação dos outros (é redundante). LI significa que cada vetor
                traz uma direção nova.
            </Paragrafo>

            <Subtitulo>Vendo no plano</Subtitulo>
            <Paragrafo><Forte>LI:</Forte> (2, 1) e (1, 2) apontam em direções distintas.</Paragrafo>
            <Plano xmin={-1} xmax={4} ymin={-1} ymax={3} largura={260}>
                {(p) => (
                    <>
                        <Seta p={p} para={[2, 1]} cor={cores.azul} rotulo="v₁" desloc={[8, 6]} />
                        <Seta p={p} para={[1, 2]} cor={cores.laranja} rotulo="v₂" desloc={[-8, 0]} />
                    </>
                )}
            </Plano>
            <Paragrafo>
                <Forte>LD:</Forte> (2, 1) e (−4, −2) estão na mesma reta. Um é múltiplo
                do outro: (−4, −2) = −2·(2, 1), ou seja, 2v₁ + v₂ = 0.
            </Paragrafo>
            <Plano xmin={-5} xmax={4} ymin={-3} ymax={2} largura={300}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 0]} dir={[2, 1]} cor={cores.cinza} tracejado espessura={1.5} />
                        <Seta p={p} para={[2, 1]} cor={cores.azul} rotulo="v₁" desloc={[8, 6]} />
                        <Seta p={p} para={[-4, -2]} cor={cores.laranja} rotulo="v₂" desloc={[0, 14]} />
                    </>
                )}
            </Plano>
            <Paragrafo>
                <Forte>Três vetores em ℝ² são sempre LD.</Forte> Dois vetores LI já
                geram o plano, então o terceiro é combinação deles. Por exemplo,
                v₁ + v₂ = (3, 3) é combinação de v₁ e v₂ (figura anterior).
            </Paragrafo>

            <Caixa tipo="info" titulo="Atalhos">
                <Lista
                    itens={[
                        "Se o conjunto contém o vetor nulo, é LD.",
                        "Um único vetor v é LI exatamente quando v é diferente de 0.",
                        "Dois vetores são LD exatamente quando um é múltiplo do outro.",
                        "Mais de n vetores em ℝⁿ são sempre LD.",
                        "Em ℝ³: três vetores são LD exatamente quando são coplanares.",
                    ]}
                />
            </Caixa>

            <Subtitulo>Como testar: o método geral</Subtitulo>
            <Paragrafo>
                Monte uma matriz com os vetores nas colunas e resolva o sistema
                homogêneo a₁v₁ + … + aₖvₖ = 0. Escalone e veja o posto p:
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Critério pelo posto">
                <Equacao>p = k (número de vetores)  →  LI</Equacao>
                <Equacao>{"p < k  →  LD"}</Equacao>
            </Caixa>

            <Paragrafo>
                <Forte>Exemplo LD.</Forte> v₁ = (1, 2, 3), v₂ = (0, 1, 1) e
                v₃ = (1, 3, 4). A matriz com os vetores nas colunas e uma coluna de
                zeros à direita:
            </Paragrafo>
            <Matriz
                aumentada
                linhas={[
                    ["1", "0", "1", "0"],
                    ["2", "1", "3", "0"],
                    ["3", "1", "4", "0"],
                ]}
            />
            <Etapa
                operacoes={["L2 ← L2 − 2·L1", "L3 ← L3 − 3·L1"]}
                linhas={[
                    ["1", "0", "1", "0"],
                    ["0", "1", "1", "0"],
                    ["0", "1", "1", "0"],
                ]}
                pivos={[[0, 0], [1, 1]]}
            />
            <Etapa
                operacoes={["L3 ← L3 − L2"]}
                linhas={[
                    ["1", "0", "1", "0"],
                    ["0", "1", "1", "0"],
                    ["0", "0", "0", "0"],
                ]}
                pivos={[[0, 0], [1, 1]]}
            />
            <Paragrafo>
                O posto é 2, menor que 3 vetores: LD. A coluna 3 não tem pivô, então
                a₃ é livre. Fazendo a₃ = t: a₁ = −t e a₂ = −t. Com t = 1:
            </Paragrafo>
            <Equacao>−v₁ − v₂ + v₃ = 0  ⇒  v₃ = v₁ + v₂</Equacao>
            <Paragrafo>
                De fato, (1, 2, 3) + (0, 1, 1) = (1, 3, 4).
            </Paragrafo>

            <Paragrafo>
                <Forte>Exemplo LI.</Forte> (1, 0, 0), (1, 1, 0), (1, 1, 1). A matriz já
                está escalonada com 3 pivôs: posto 3 = número de vetores. LI.
            </Paragrafo>

            <Caixa tipo="destaque" titulo="Atalho com determinante">
                <Paragrafo>
                    Quando o número de vetores é igual a n (a dimensão do espaço), a
                    matriz é quadrada. Eles são LI exatamente quando o determinante
                    é diferente de zero.
                </Paragrafo>
                <Paragrafo>
                    Exemplo: (1,1,0), (0,1,1), (1,0,1) como linhas dão
                    det = 1·(1 − 0) − 1·(0 − 1) + 0 = 2, diferente de 0. LI.
                </Paragrafo>
            </Caixa>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>LI ⇔ a₁v₁ + … + aₖvₖ = 0 só com todos aᵢ = 0</Equacao>
                <Equacao>Teste: escalonar [v₁ … vₖ | 0] e comparar p com k</Equacao>
                <Equacao>n vetores em ℝⁿ: LI ⇔ det ≠ 0</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["(1, 2) e (2, 4) são LI?"]}
                gabarito="Não. (2, 4) = 2·(1, 2). São LD."
            />
            <Exercicio
                enunciado={["Para que valor de k os vetores (1, 2) e (k, 6) são LD?"]}
                dica="Eles devem ser múltiplos."
                gabarito="6 − 2k = 0 (determinante nulo), logo k = 3."
            />
            <Exercicio
                enunciado={["(1,1,0), (0,1,1), (1,0,1) são LI?"]}
                gabarito="Sim. O determinante é 2, diferente de zero."
            />
            <Exercicio
                enunciado={["Os vetores (1,0,0), (0,1,0), (1,1,0) são LI?"]}
                gabarito="Não. O terceiro é a soma dos dois primeiros (os três estão no plano z = 0)."
            />
        </Secao>
    );
}

export default Linear_Independence;
