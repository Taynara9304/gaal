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
    Rotulo,
    cores,
} from "../../components";

function Parabola() {
    return (
        <Secao>
            <Titulo>Parábola</Titulo>
            <Paragrafo>
                A parábola é a curva do arremesso de uma bola e a forma das antenas
                parabólicas e dos faróis: raios paralelos ao eixo se concentram no
                foco (e vice-versa).
            </Paragrafo>

            <Caixa tipo="definicao" titulo="Definição">
                <Paragrafo>
                    Dados um ponto F (o <Forte>foco</Forte>) e uma reta d (a{" "}
                    <Forte>diretriz</Forte>) que não passa por F, a parábola é o
                    conjunto dos pontos P equidistantes de F e de d:
                </Paragrafo>
                <Equacao>d(P, F) = d(P, d)</Equacao>
            </Caixa>

            <Subtitulo>Equação canônica (vértice na origem)</Subtitulo>
            <Paragrafo>
                Seja o foco F = (p, 0) e a diretriz x = −p. Para P = (x, y):
                √((x − p)² + y²) = |x + p|. Elevando ao quadrado e simplificando:
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Parábola com eixo x">
                <Equacao>y² = 4p·x</Equacao>
            </Caixa>
            <Paragrafo>
                Quando p é positivo, abre para a direita. Se p é negativo, abre para
                a esquerda.
            </Paragrafo>

            <Tabela
                cabecalho={["Equação", "Abre para", "Foco", "Diretriz"]}
                pesos={[1.1, 1.2, 1, 1]}
                linhas={[
                    ["y² = 4px  (p > 0)", "a direita", "(p, 0)", "x = −p"],
                    ["y² = −4px", "a esquerda", "(−p, 0)", "x = p"],
                    ["x² = 4py", "cima", "(0, p)", "y = −p"],
                    ["x² = −4py", "baixo", "(0, −p)", "y = p"],
                ]}
            />

            <Subtitulo>Elementos</Subtitulo>
            <Tabela
                cabecalho={["Elemento", "Significado"]}
                pesos={[1.2, 2.5]}
                linhas={[
                    ["Vértice", "O ponto da curva mais próximo da diretriz, aqui (0, 0)"],
                    ["Foco", "Ponto F, a distância p do vértice, dentro da curva"],
                    ["Diretriz", "Reta perpendicular ao eixo, a distância p do vértice, do outro lado"],
                    ["Eixo de simetria", "Reta que passa pelo foco e é perpendicular à diretriz"],
                    ["Latus rectum", "Corda focal perpendicular ao eixo, de comprimento 4|p|"],
                    ["Excentricidade", "e = 1"],
                ]}
            />

            <Paragrafo>
                <Forte>Exemplo.</Forte> y² = 8x. Como 4p = 8, p = 2. Foco (2, 0),
                diretriz x = −2, eixo: o eixo x, latus rectum de comprimento 8, com
                extremos (2, ±4).
            </Paragrafo>
            <Plano xmin={-3} xmax={8} ymin={-6.5} ymax={6.5} largura={290}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[-2, 0]} dir={[0, 1]} cor={cores.verde} tracejado espessura={2} />
                        <Curva p={p} f={(t) => [(t * t) / 8, t]} t0={-7} t1={7} cor={cores.azul} />
                        <Seg p={p} de={[2, -4]} para={[2, 4]} cor={cores.cinza} tracejado espessura={1.4} />
                        <Seg p={p} de={[2, 4]} para={[-2, 4]} cor={cores.laranja} />
                        <Seg p={p} de={[2, 0]} para={[2, 4]} cor={cores.vermelho} />
                        <Pt p={p} em={[2, 0]} cor={cores.tinta} rotulo="F" desloc={[8, 16]} />
                        <Pt p={p} em={[0, 0]} cor={cores.azul} rotulo="V" desloc={[-8, -8]} />
                        <Pt p={p} em={[2, 4]} cor={cores.vermelho} rotulo="P" desloc={[8, -4]} />
                        <Rotulo p={p} em={[-2, 6]} cor={cores.verde} desloc={[22, 0]} negrito>x = −2</Rotulo>
                    </>
                )}
            </Plano>
            <Legenda>
                P = (2, 4) está a 4 do foco (segmento vermelho) e a 4 da diretriz
                (segmento laranja). A corda cinza é o latus rectum, de comprimento 8.
            </Legenda>
            <Paragrafo>
                Outro ponto: (4,5; 6) → 6² = 36 = 8·4,5 ✓. Distância ao foco:
                √(2,5² + 6²) = 6,5, e à diretriz: 4,5 + 2 = 6,5. Iguais.
            </Paragrafo>

            <Subtitulo>Como obter a equação</Subtitulo>
            <Paragrafo>
                <Forte>Exemplo.</Forte> Foco (0, −3) e diretriz y = 3. O foco está
                abaixo do vértice (0, 0), então p = 3 e a parábola abre para baixo:
                x² = −12y.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>d(P, F) = d(P, diretriz)</Equacao>
                <Equacao>y² = 4px:  F = (p, 0), diretriz x = −p</Equacao>
                <Equacao>x² = 4py:  F = (0, p), diretriz y = −p</Equacao>
                <Equacao>Latus rectum = 4|p|, e = 1</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Elementos de y² = 12x."]}
                gabarito="4p = 12, p = 3. Foco (3, 0), diretriz x = −3, abre para a direita, latus rectum 12."
            />
            <Exercicio
                enunciado={["Elementos de x² = −8y."]}
                gabarito="4p = 8, p = 2. Abre para baixo. Foco (0, −2), diretriz y = 2."
            />
            <Exercicio
                enunciado={["Parábola com foco (−4, 0) e vértice na origem."]}
                gabarito="p = 4 e abre para a esquerda: y² = −16x. Diretriz x = 4."
            />
        </Secao>
    );
}

export default Parabola;
