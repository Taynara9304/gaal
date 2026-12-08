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
    Etapa,
    Exercicio,
    Plano,
    Seta,
    RetaInf,
    Pt,
    cores,
} from "../../components";

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

function Coordinates() {
    return (
        <Secao>
            <Titulo>Coordenadas e mudança de base</Titulo>
            <Paragrafo>
                Quando escrevemos (3, 1) estamos, sem perceber, usando uma base: a
                canônica. O vetor é 3 passos em (1,0) e 1 passo em (0,1). Com outra
                base, o mesmo vetor ganha outras coordenadas. Esta seção mostra
                como calcular as coordenadas e como converter entre bases.
            </Paragrafo>

            <Subtitulo>Coordenadas em uma base</Subtitulo>
            <Caixa tipo="definicao" titulo="Coordenadas">
                <Paragrafo>
                    Seja B = (b₁, …, bₙ) uma base ordenada. Todo vetor v se escreve
                    de forma única como
                </Paragrafo>
                <Equacao>v = a₁b₁ + a₂b₂ + … + aₙbₙ</Equacao>
                <Paragrafo>
                    Os números (a₁, …, aₙ) são as <Forte>coordenadas de v na base B</Forte>,
                    escritas como a coluna [v]_B.
                </Paragrafo>
            </Caixa>

            <Paragrafo>
                <Forte>Exemplo.</Forte> B = ((1,1), (1,−1)) e v = (3, 1). Procuramos a e b
                com a(1,1) + b(1,−1) = (3,1):
            </Paragrafo>
            <Equacao>a + b = 3</Equacao>
            <Equacao>a − b = 1</Equacao>
            <Paragrafo>
                Somando: a = 2. Então b = 1. Logo [v]_B = (2, 1). Isso significa
                "2 passos em b₁ e depois 1 passo em b₂":
            </Paragrafo>
            <Plano xmin={-1} xmax={5} ymin={-2} ymax={4} largura={320}>
                {(p) => (
                    <>
                        {range(-3, 3).map((k) => (
                            <RetaInf key={`a${k}`} p={p} ponto={[k, -k]} dir={[1, 1]} cor={cores.azul} espessura={0.8} />
                        ))}
                        {range(-3, 3).map((k) => (
                            <RetaInf key={`b${k}`} p={p} ponto={[k, k]} dir={[1, -1]} cor={cores.laranja} espessura={0.8} />
                        ))}
                        <Seta p={p} para={[2, 2]} cor={cores.azul} rotulo="2b₁" desloc={[-10, -2]} espessura={3} />
                        <Seta p={p} de={[2, 2]} para={[3, 1]} cor={cores.laranja} rotulo="b₂" desloc={[16, -14]} espessura={3} />
                        <Seta p={p} para={[3, 1]} cor={cores.vermelho} rotulo="v" desloc={[6, 22]} espessura={2} />
                        <Pt p={p} em={[3, 1]} cor={cores.vermelho} />
                    </>
                )}
            </Plano>
            <Legenda>
                A grade azul e laranja é a "malha" da base B. Na malha de B, o ponto
                v está em (2, 1). Na malha canônica, em (3, 1).
            </Legenda>

            <Paragrafo>
                Reparar: v tem as coordenadas (3, 1) na base canônica e (2, 1) na base B.
                É o mesmo vetor, descrito com réguas diferentes.
            </Paragrafo>

            <Subtitulo>Matriz da base e conversão para a canônica</Subtitulo>
            <Paragrafo>
                Se colocarmos os vetores da base B como colunas de uma matriz
                (chamada aqui de [B]), a conta v = a₁b₁ + … + aₙbₙ vira um produto de
                matrizes:
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Conversão">
                <Equacao>v = [B] · [v]_B   e   [v]_B = [B]⁻¹ · v</Equacao>
                <Paragrafo>(v escrito na base canônica, [v]_B na base B.)</Paragrafo>
            </Caixa>
            <Sequencia>
                <MatrizCorpo linhas={[["1", "1"], ["1", "−1"]]} />
                <Simbolo>·</Simbolo>
                <MatrizCorpo linhas={[["2"], ["1"]]} />
                <Simbolo>=</Simbolo>
                <MatrizCorpo linhas={[["3"], ["1"]]} />
            </Sequencia>

            <Subtitulo>Matriz de mudança de base</Subtitulo>
            <Paragrafo>
                Dadas duas bases B e C do mesmo espaço, a matriz de mudança de B
                para C, M, converte coordenadas: [v]_C = M · [v]_B.
            </Paragrafo>
            <Caixa tipo="destaque" titulo="Como montar M (de B para C)">
                <Paragrafo>
                    A coluna j de M são as coordenadas, na base C, do j-ésimo vetor
                    de B.
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                <Forte>Exemplo.</Forte> B = ((1,1), (1,−1)) e C = ((1,0), (1,1)).
            </Paragrafo>
            <Paragrafo>
                Coordenadas de b₁ = (1,1) em C: a(1,0) + b(1,1) = (1,1) dá b = 1 e
                a = 0, ou seja, (0, 1). Coordenadas de b₂ = (1,−1) em C: b = −1 e
                a + b = 1, então a = 2, ou seja, (2, −1). Então:
            </Paragrafo>
            <Matriz rotulo="M =" linhas={[["0", "2"], ["1", "−1"]]} />
            <Paragrafo>
                Teste com v = (3,1), que tem [v]_B = (2,1). Então
                [v]_C = M · (2,1) = (0·2 + 2·1, 1·2 − 1·1) = (2, 1). Direto: em C,
                a(1,0) + b(1,1) = (3,1) dá b = 1, a = 2. Confere.
            </Paragrafo>

            <Paragrafo>
                <Forte>Método sistemático.</Forte> Escalone [C | B]. Quando o lado
                esquerdo virar a identidade, o direito é M:
            </Paragrafo>
            <Matriz
                barra={2}
                linhas={[
                    ["1", "1", "1", "1"],
                    ["0", "1", "1", "−1"],
                ]}
                pivos={[[0, 0], [1, 1]]}
            />
            <Etapa
                barra={2}
                operacoes={["L1 ← L1 − L2"]}
                linhas={[
                    ["1", "0", "0", "2"],
                    ["0", "1", "1", "−1"],
                ]}
                realces={[
                    { i: 0, j: 2, cor: "verde" }, { i: 0, j: 3, cor: "verde" },
                    { i: 1, j: 2, cor: "verde" }, { i: 1, j: 3, cor: "verde" },
                ]}
                pivos={[[0, 0], [1, 1]]}
            />
            <Paragrafo>
                O bloco verde é M, o mesmo de antes. Em fórmula: M = [C]⁻¹·[B].
            </Paragrafo>
            <Caixa tipo="info" titulo="Propriedades">
                <Lista
                    itens={[
                        "A matriz de mudança de C para B é a inversa de M.",
                        "Mudar de B para a canônica é simplesmente [B] (os vetores de B nas colunas).",
                        "Mudar de B para D passando por C: multiplique as matrizes na ordem certa.",
                        "M é sempre invertível, porque bases são LI.",
                    ]}
                />
            </Caixa>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>v = a₁b₁ + … + aₙbₙ  ⇒  [v]_B = (a₁, …, aₙ)</Equacao>
                <Equacao>v = [B]·[v]_B</Equacao>
                <Equacao>[v]_C = M·[v]_B,  M = [C]⁻¹[B]</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Coordenadas de v = (5, 1) na base B = ((2,1), (1,1))."]}
                gabarito="2a + b = 5 e a + b = 1. Subtraindo: a = 4, b = −3. [v]_B = (4, −3). Conferência: 4(2,1) − 3(1,1) = (5, 1)."
            />
            <Exercicio
                enunciado={["Se [v]_B = (2, −1) com B = ((1,0), (1,1)), quem é v?"]}
                gabarito="v = 2(1,0) − 1(1,1) = (1, −1)."
            />
            <Exercicio
                enunciado={["Ache [v]_B para v = (3, 4) e B = ((1,2), (0,1))."]}
                dica="Resolva a(1,2) + b(0,1) = (3,4)."
                gabarito="a = 3 e 2a + b = 4, logo b = −2. [v]_B = (3, −2)."
            />
        </Secao>
    );
}

export default Coordinates;
