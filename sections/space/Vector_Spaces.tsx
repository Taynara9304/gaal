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
    Plano,
    Seta,
    Seg,
    RetaInf,
    Poli,
    Pt,
    Rotulo,
    cores,
} from "../../components";

function Vector_Spaces() {
    return (
        <Secao>
            <Titulo>Espaços e subespaços vetoriais de ℝⁿ</Titulo>
            <Paragrafo>
                Até agora trabalhamos com vetores soltos. Aqui olhamos para
                conjuntos de vetores que se comportam bem: quando você soma dois
                deles ou estica um, continua dentro do conjunto. Esses conjuntos
                são os subespaços, e são o palco de tudo que vem depois (bases,
                dimensão, autovetores).
            </Paragrafo>

            <Subtitulo>O espaço ℝⁿ</Subtitulo>
            <Paragrafo>
                ℝⁿ é o conjunto de todas as listas (x₁, x₂, …, xₙ) de n números reais.
                Com as operações de soma (coordenada a coordenada) e multiplicação
                por escalar, ele satisfaz as propriedades que usamos o tempo todo:
                soma comutativa e associativa, existência do vetor nulo e dos
                opostos, e as regras de distributividade do escalar. Qualquer
                conjunto com operações assim é chamado de espaço vetorial.
            </Paragrafo>
            <Paragrafo>
                ℝ² é o plano, ℝ³ é o espaço, e ℝⁿ para n maior que 3 não dá para
                desenhar, mas a álgebra é idêntica.
            </Paragrafo>

            <Subtitulo>Subespaço vetorial</Subtitulo>
            <Caixa tipo="definicao" titulo="Definição">
                <Paragrafo>
                    Um subconjunto W de ℝⁿ é um <Forte>subespaço</Forte> se:
                </Paragrafo>
                <Lista
                    itens={[
                        "O vetor nulo está em W.",
                        "Fechado na soma: se u e v estão em W, então u + v está em W.",
                        "Fechado no produto por escalar: se u está em W e k é real, então k·u está em W.",
                    ]}
                />
            </Caixa>
            <Paragrafo>
                Dica prática: as duas últimas condições juntas dizem que qualquer
                combinação linear de vetores de W continua em W. E a primeira
                condição é o teste mais rápido para eliminar candidatos: se o zero
                não está, já não é subespaço.
            </Paragrafo>

            <Subtitulo>Vendo no plano</Subtitulo>
            <Paragrafo>
                <Forte>É subespaço:</Forte> a reta y = 2x passa pela origem. Somar
                dois vetores dela, ou esticar um, nunca sai da reta.
            </Paragrafo>
            <Plano xmin={-3} xmax={4} ymin={-4} ymax={5} largura={280}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 0]} dir={[1, 2]} cor={cores.verde} />
                        <Seta p={p} para={[1, 2]} cor={cores.azul} rotulo="u" desloc={[-8, 0]} />
                        <Seta p={p} para={[-1.5, -3]} cor={cores.laranja} rotulo="v" desloc={[8, 4]} />
                        <Pt p={p} em={[-0.5, -1]} cor={cores.vermelho} rotulo="u+v" desloc={[8, 14]} />
                    </>
                )}
            </Plano>
            <Legenda>u = (1, 2), v = (−1,5; −3) e u + v = (−0,5; −1) continuam na reta.</Legenda>

            <Paragrafo>
                <Forte>Não é subespaço:</Forte> a reta y = 2x + 1 não passa pela
                origem. O zero não está nela.
            </Paragrafo>
            <Plano xmin={-3} xmax={4} ymin={-4} ymax={5} largura={280}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 1]} dir={[1, 2]} cor={cores.vermelho} />
                        <Pt p={p} em={[0, 0]} cor={cores.tinta} rotulo="0" desloc={[8, 14]} />
                        <Pt p={p} em={[0, 1]} cor={cores.azul} rotulo="(0,1)" desloc={[8, -6]} />
                        <Pt p={p} em={[1, 3]} cor={cores.laranja} rotulo="(1,3)" desloc={[8, 4]} />
                    </>
                )}
            </Plano>
            <Legenda>
                (0, 1) e (1, 3) estão na reta, mas a soma (1, 4) não está (4 é diferente de 2·1 + 1).
            </Legenda>

            <Paragrafo>
                <Forte>Não é subespaço:</Forte> o primeiro quadrante (x ≥ 0 e y ≥ 0).
                É fechado na soma, mas ao multiplicar por −1 o vetor sai da região.
            </Paragrafo>
            <Plano xmin={-3} xmax={4} ymin={-3} ymax={4} largura={280}>
                {(p) => (
                    <>
                        <Poli p={p} pts={[[0, 0], [4, 0], [4, 4], [0, 4]]} cor={cores.azul} opacidade={0.15} borda={false} />
                        <Seta p={p} para={[2, 1]} cor={cores.azul} rotulo="u" desloc={[6, 6]} />
                        <Seta p={p} para={[-2, -1]} cor={cores.vermelho} rotulo="−u" desloc={[-6, 10]} />
                    </>
                )}
            </Plano>

            <Subtitulo>Como testar</Subtitulo>
            <Caixa tipo="destaque" titulo="Roteiro">
                <Paragrafo><Forte>1.</Forte> O vetor nulo satisfaz a condição? Se não, acabou: não é subespaço.</Paragrafo>
                <Paragrafo><Forte>2.</Forte> Pegue u = (x, y, …) e v = (x', y', …) genéricos em W e verifique que u + v ainda satisfaz a condição.</Paragrafo>
                <Paragrafo><Forte>3.</Forte> Pegue u genérico e k real e verifique que k·u satisfaz a condição.</Paragrafo>
                <Paragrafo><Forte>Para provar que não é:</Forte> basta um contra-exemplo numérico.</Paragrafo>
            </Caixa>

            <Paragrafo><Forte>Exemplo 1.</Forte> W = {"{"}(x, y, z) : x + y − z = 0{"}"}.</Paragrafo>
            <Lista
                itens={[
                    "O zero: 0 + 0 − 0 = 0 ✓.",
                    "Soma: se x + y − z = 0 e x' + y' − z' = 0, então (x + x') + (y + y') − (z + z') = 0 + 0 = 0 ✓.",
                    "Escalar: k·x + k·y − k·z = k(x + y − z) = 0 ✓.",
                ]}
            />
            <Paragrafo>É subespaço (um plano pela origem).</Paragrafo>

            <Paragrafo><Forte>Exemplo 2.</Forte> W = {"{"}(x, y) : x·y = 0{"}"}.</Paragrafo>
            <Paragrafo>
                O zero está. Mas (1, 0) e (0, 1) estão em W e a soma (1, 1) tem
                produto 1, diferente de 0. Falha na soma, então não é subespaço (W é
                a união dos dois eixos).
            </Paragrafo>

            <Tabela
                cabecalho={["Conjunto", "Subespaço?", "Motivo"]}
                pesos={[1.8, 0.9, 2]}
                linhas={[
                    ["{(x, y, z): z = 0}", "Sim", "Plano xy"],
                    ["{(x, y, z): x + y + z = 1}", "Não", "Não contém o 0"],
                    ["{(x, y): y = x²}", "Não", "(1,1) + (2,4) = (3,5) e 5 é diferente de 9"],
                    ["{(x, y): x ≥ 0}", "Não", "Não é fechado no escalar negativo"],
                    ["{(0, 0, 0)}", "Sim", "Subespaço trivial"],
                ]}
            />

            <Subtitulo>Quem são os subespaços de ℝ² e ℝ³</Subtitulo>
            <Tabela
                cabecalho={["Espaço", "Subespaços possíveis"]}
                pesos={[0.8, 3]}
                linhas={[
                    ["ℝ²", "{0}, retas pela origem, ℝ²"],
                    ["ℝ³", "{0}, retas pela origem, planos pela origem, ℝ³"],
                ]}
            />

            <Subtitulo>Três fontes de subespaços</Subtitulo>
            <Caixa tipo="info">
                <Paragrafo>
                    <Forte>Soluções de sistema homogêneo.</Forte> O conjunto das
                    soluções de AX = 0 é sempre um subespaço (o núcleo de A). Se
                    AX = 0 e AY = 0, então A(X + Y) = 0 e A(kX) = 0.
                </Paragrafo>
                <Paragrafo>
                    <Forte>Gerado por vetores.</Forte> O conjunto de todas as
                    combinações lineares de v₁, …, vₖ, escrito [v₁, …, vₖ], é um
                    subespaço (o menor que contém esses vetores).
                </Paragrafo>
                <Paragrafo>
                    <Forte>Operações entre subespaços.</Forte> Se U e W são
                    subespaços, então a interseção U ∩ W é subespaço. A soma
                    U + W = {"{"}u + w{"}"} também. Mas a união U ∪ W, em geral, não é (dois
                    eixos coordenados, como acima).
                </Paragrafo>
            </Caixa>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>W é subespaço ⇔ 0 ∈ W, u + v ∈ W e k·u ∈ W</Equacao>
                <Equacao>Soluções de AX = 0 formam subespaço</Equacao>
                <Equacao>Interseção: sempre. União: quase nunca.</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["W = {(x, y): y = 3x} é subespaço de ℝ²?"]}
                gabarito="Sim. O zero está (0 = 3·0). (x, 3x) + (x', 3x') = (x + x', 3(x + x')) está em W, e k(x, 3x) = (kx, 3(kx)) também."
            />
            <Exercicio
                enunciado={["W = {(x, y, z): x = 1} é subespaço de ℝ³?"]}
                gabarito="Não. O vetor nulo tem x = 0, não está em W."
            />
            <Exercicio
                enunciado={["W = {(x, y): x ≥ 0 e y ≥ 0}. Mostre que não é subespaço."]}
                gabarito="(1, 1) está em W, mas (−1)·(1, 1) = (−1, −1) não. Falha no produto por escalar."
            />
            <Exercicio
                enunciado={["Os conjuntos U = {(x, 0)} e V = {(0, y)} são subespaços de ℝ². E U ∪ V?"]}
                gabarito="U e V são (os eixos). U ∪ V não é: (1, 0) + (0, 1) = (1, 1) não está em nenhum deles. Já U + V = ℝ²."
            />
        </Secao>
    );
}

export default Vector_Spaces;
