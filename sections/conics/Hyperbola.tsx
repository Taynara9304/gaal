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
    Exercicio,
    Tabela,
    Plano,
    Curva,
    Seg,
    RetaInf,
    Pt,
    cores,
} from "../../components";

function Hyperbola() {
    return (
        <Secao>
            <Titulo>Hipérbole</Titulo>
            <Paragrafo>
                A hipérbole parece duas parábolas espelhadas, mas é outra curva: tem
                dois ramos e se aproxima de duas retas, as assíntotas. Aparece em
                navegação (sistemas de posicionamento por diferença de tempo de
                sinais) e nas trajetórias de objetos que passam por um planeta sem
                ficar presos.
            </Paragrafo>

            <Caixa tipo="definicao" titulo="Definição">
                <Paragrafo>
                    Dados dois focos F₁ e F₂ e um número 2a menor que a distância
                    entre eles, a hipérbole é o conjunto dos pontos P tais que
                </Paragrafo>
                <Equacao>|d(P, F₁) − d(P, F₂)| = 2a</Equacao>
            </Caixa>
            <Paragrafo>
                Compare com a elipse: lá é a <Forte>soma</Forte> das distâncias que
                é constante; aqui é o módulo da <Forte>diferença</Forte>.
            </Paragrafo>

            <Subtitulo>Equação canônica (centro na origem)</Subtitulo>
            <Caixa tipo="teorema" titulo="Eixo transverso no eixo x">
                <Equacao>x²/a² − y²/b² = 1</Equacao>
                <Equacao>c² = a² + b²</Equacao>
            </Caixa>
            <Paragrafo>
                Atenção: na hipérbole, c é o maior (c² = a² + b²), ao contrário da
                elipse (a² = b² + c²). O termo positivo indica o eixo dos focos. Se
                os focos estão em y: y²/a² − x²/b² = 1.
            </Paragrafo>

            <Subtitulo>Elementos</Subtitulo>
            <Tabela
                cabecalho={["Elemento", "Valor (focos em x)"]}
                pesos={[1.5, 2]}
                linhas={[
                    ["Centro", "(0, 0)"],
                    ["Vértices", "(±a, 0)"],
                    ["Focos", "(±c, 0), com c² = a² + b²"],
                    ["Eixo transverso", "Comprimento 2a (liga os vértices)"],
                    ["Eixo conjugado", "Comprimento 2b (perpendicular)"],
                    ["Assíntotas", "y = ±(b/a)·x"],
                    ["Excentricidade", "e = c/a, e maior que 1"],
                ]}
            />
            <Paragrafo>
                Truque para as assíntotas: desenhe o retângulo de lados 2a e 2b
                centrado na origem. As assíntotas são as diagonais dele, e a
                hipérbole se encosta nos vértices e se abre em direção a elas.
            </Paragrafo>

            <Paragrafo>
                <Forte>Exemplo.</Forte> x²/9 − y²/16 = 1: a = 3, b = 4 e c = √(9 + 16) = 5.
                Vértices (±3, 0), focos (±5, 0), assíntotas y = ±(4/3)x, e e = 5/3.
            </Paragrafo>
            <Plano xmin={-8} xmax={8} ymin={-7} ymax={7} largura={320}>
                {(p) => (
                    <>
                        <Seg p={p} de={[-3, -4]} para={[3, -4]} cor={cores.cinza} tracejado espessura={1.2} />
                        <Seg p={p} de={[3, -4]} para={[3, 4]} cor={cores.cinza} tracejado espessura={1.2} />
                        <Seg p={p} de={[3, 4]} para={[-3, 4]} cor={cores.cinza} tracejado espessura={1.2} />
                        <Seg p={p} de={[-3, 4]} para={[-3, -4]} cor={cores.cinza} tracejado espessura={1.2} />
                        <RetaInf p={p} ponto={[0, 0]} dir={[3, 4]} cor={cores.verde} tracejado espessura={1.5} />
                        <RetaInf p={p} ponto={[0, 0]} dir={[3, -4]} cor={cores.verde} tracejado espessura={1.5} />
                        <Curva p={p} f={(t) => [3 * Math.cosh(t), 4 * Math.sinh(t)]} t0={-2.2} t1={2.2} cor={cores.azul} />
                        <Curva p={p} f={(t) => [-3 * Math.cosh(t), 4 * Math.sinh(t)]} t0={-2.2} t1={2.2} cor={cores.azul} />
                        <Seg p={p} de={[5, 0]} para={[5, 16 / 3]} cor={cores.laranja} />
                        <Seg p={p} de={[-5, 0]} para={[5, 16 / 3]} cor={cores.vermelho} />
                        <Pt p={p} em={[5, 0]} cor={cores.tinta} rotulo="F₂" desloc={[6, 16]} />
                        <Pt p={p} em={[-5, 0]} cor={cores.tinta} rotulo="F₁" desloc={[-6, 16]} />
                        <Pt p={p} em={[3, 0]} cor={cores.azul} r={3} />
                        <Pt p={p} em={[-3, 0]} cor={cores.azul} r={3} />
                        <Pt p={p} em={[5, 16 / 3]} cor={cores.vermelho} rotulo="P" desloc={[8, -4]} />
                    </>
                )}
            </Plano>
            <Legenda>
                Em verde, as assíntotas y = ±(4/3)x, que são as diagonais do
                retângulo tracejado de lados 6 e 8. P = (5; 16/3) está na hipérbole:
                PF₂ = 16/3, PF₁ = 34/3, e a diferença é 18/3 = 6 = 2a.
            </Legenda>

            <Subtitulo>Hipérbole equilátera</Subtitulo>
            <Paragrafo>
                Quando a = b, as assíntotas são perpendiculares (y = ±x). A equação
                fica x² − y² = a², e a excentricidade é e = √2.
            </Paragrafo>

            <Subtitulo>Como obter a equação</Subtitulo>
            <Paragrafo>
                <Forte>Exemplo.</Forte> Vértices (±2, 0) e focos (±3, 0). Então a = 2 e
                c = 3, e b² = c² − a² = 5. Equação: x²/4 − y²/5 = 1.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>|PF₁ − PF₂| = 2a</Equacao>
                <Equacao>x²/a² − y²/b² = 1,  c² = a² + b²,  e = c/a</Equacao>
                <Equacao>Assíntotas: y = ±(b/a)x</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Elementos de x²/16 − y²/9 = 1."]}
                gabarito="a = 4, b = 3, c = 5. Vértices (±4, 0), focos (±5, 0), assíntotas y = ±(3/4)x, e = 5/4."
            />
            <Exercicio
                enunciado={["Elementos de y²/4 − x²/12 = 1."]}
                dica="O termo positivo é o de y."
                gabarito="Focos no eixo y. a = 2, b = √12 = 2√3, c = √(4 + 12) = 4. Vértices (0, ±2), focos (0, ±4), assíntotas y = ±(a/b)x = ±(1/√3)x, e = 2."
            />
            <Exercicio
                enunciado={["x² − y² = 4: qual a excentricidade?"]}
                gabarito="x²/4 − y²/4 = 1, então a = b = 2, c = 2√2 e e = √2 (equilátera)."
            />
        </Secao>
    );
}

export default Hyperbola;
