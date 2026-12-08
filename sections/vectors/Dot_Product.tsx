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
    Exercicio,
    Stepper,
    Tabela,
    Expr,
    Frac,
    Plano,
    Seta,
    Seg,
    Arco,
    AnguloReto,
    Pt,
    Rotulo,
    RetaInf,
    cores,
} from "../../components";

const f2 = (x: number) => (Math.round(x * 100) / 100).toFixed(2).replace("-", "−");

function Dot_Product() {
    const [graus, setGraus] = useState(60);
    const rad = (graus * Math.PI) / 180;
    const prod = 6 * Math.cos(rad);
    const tipo = graus < 90 ? "agudo" : graus === 90 ? "reto" : "obtuso";

    return (
        <Secao>
            <Titulo>Produto escalar, norma e ângulo</Titulo>
            <Paragrafo>
                O produto escalar transforma dois vetores em um número. Esse número
                carrega informação geométrica: o comprimento dos vetores, o ângulo
                entre eles e se são perpendiculares. Com ele também se projeta um
                vetor sobre outro.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Definição</Subtitulo>
            <Caixa tipo="definicao" titulo="Produto escalar em ℝⁿ">
                <Paragrafo>
                    Para u = (u₁, …, uₙ) e v = (v₁, …, vₙ), multiplique as
                    coordenadas correspondentes e some:
                </Paragrafo>
                <Equacao>u · v = u₁v₁ + u₂v₂ + … + uₙvₙ</Equacao>
            </Caixa>
            <Paragrafo>Exemplo em ℝ³:</Paragrafo>
            <Equacao>(1, 2, 3) · (4, −5, 6) = 4 − 10 + 18 = 12</Equacao>
            <Paragrafo>
                O resultado é um número (um escalar), não um vetor. Daí o nome.
            </Paragrafo>
            <Caixa tipo="info" titulo="Propriedades">
                <Lista
                    itens={[
                        "u · v = v · u (comutativo).",
                        "u · (v + w) = u · v + u · w (distributivo).",
                        "(k·u) · v = k·(u · v), para k real.",
                        "u · u = soma dos quadrados das coordenadas, sempre maior ou igual a 0.",
                        "u · u = 0 exatamente quando u é o vetor nulo.",
                    ]}
                />
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Norma (comprimento)</Subtitulo>
            <Paragrafo>
                A norma de u é o seu comprimento. Ela vem do produto escalar do
                vetor com ele mesmo:
            </Paragrafo>
            <Caixa tipo="definicao" titulo="Norma">
                <Equacao>‖u‖ = √(u · u) = √(u₁² + u₂² + … + uₙ²)</Equacao>
            </Caixa>
            <Paragrafo>
                No plano isso é o teorema de Pitágoras. Para u = (3, 4):
            </Paragrafo>
            <Plano xmin={-1} xmax={5} ymin={-1} ymax={5} largura={280}>
                {(p) => (
                    <>
                        <Seg p={p} de={[0, 0]} para={[3, 0]} cor={cores.cinza} tracejado />
                        <Seg p={p} de={[3, 0]} para={[3, 4]} cor={cores.cinza} tracejado />
                        <AnguloReto p={p} vertice={[3, 0]} d1={[-1, 0]} d2={[0, 1]} />
                        <Seta p={p} para={[3, 4]} cor={cores.azul} rotulo="u" desloc={[-10, -2]} />
                        <Rotulo p={p} em={[1.5, 0]} desloc={[0, 16]} cor={cores.tintaSuave} negrito>3</Rotulo>
                        <Rotulo p={p} em={[3, 2]} desloc={[12, 4]} cor={cores.tintaSuave} negrito>4</Rotulo>
                        <Rotulo p={p} em={[1.5, 2]} desloc={[-16, -2]} cor={cores.azul} negrito>5</Rotulo>
                    </>
                )}
            </Plano>
            <Equacao>‖(3, 4)‖ = √(9 + 16) = 5</Equacao>
            <Paragrafo>
                Em ℝ³ vale a mesma ideia: ‖(2, −3, 6)‖ = √(4 + 9 + 36) = √49 = 7.
            </Paragrafo>

            <Caixa tipo="info" titulo="Vetor unitário e distância">
                <Paragrafo>
                    <Forte>Vetor unitário</Forte> é o que tem norma 1. Para obter
                    um vetor unitário com a mesma direção e sentido de u,
                    divida por ‖u‖ (normalizar):
                </Paragrafo>
                <Equacao>û = u / ‖u‖        (3, 4) → (3/5, 4/5)</Equacao>
                <Paragrafo>
                    <Forte>Distância</Forte> entre dois pontos (ou vetores) u e v:
                </Paragrafo>
                <Equacao>d(u, v) = ‖u − v‖</Equacao>
            </Caixa>
            <Paragrafo>Propriedades da norma: ‖k·u‖ = |k|·‖u‖, e a desigualdade triangular
                ‖u + v‖ ≤ ‖u‖ + ‖v‖. O caminho direto nunca é maior que o desvio.
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Ângulo entre vetores</Subtitulo>
            <Paragrafo>
                A fórmula que liga produto escalar e ângulo θ (entre 0° e 180°)
                para vetores não nulos:
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Ângulo">
                <Equacao>u · v = ‖u‖ · ‖v‖ · cos θ</Equacao>
                <Expr>
                    <Expr>{"cos θ = "}</Expr>
                    <Frac n="u · v" d="‖u‖ · ‖v‖" />
                </Expr>
            </Caixa>

            <Paragrafo>
                <Forte>Exemplo.</Forte> u = (3, 1) e v = (1, 3).
            </Paragrafo>
            <Plano xmin={-0.5} xmax={4} ymin={-0.5} ymax={4} largura={280}>
                {(p) => (
                    <>
                        <Seta p={p} para={[3, 1]} cor={cores.azul} rotulo="u" desloc={[6, 4]} />
                        <Seta p={p} para={[1, 3]} cor={cores.laranja} rotulo="v" desloc={[-6, -4]} />
                        <Arco p={p} de={18.43} ate={71.57} raio={42} rotulo="θ" cor={cores.verde} />
                    </>
                )}
            </Plano>
            <Equacao>u · v = 3·1 + 1·3 = 6</Equacao>
            <Equacao>‖u‖ = ‖v‖ = √10</Equacao>
            <Equacao>cos θ = 6 / 10 = 0,6  →  θ ≈ 53,13°</Equacao>

            <Paragrafo>
                <Forte>Experimente.</Forte> O vetor u fica fixo, com comprimento 3.
                O vetor v tem comprimento 2 e você muda o ângulo. Observe o sinal
                do produto escalar.
            </Paragrafo>
            <Stepper
                rotulo="θ ="
                valor={graus}
                min={0}
                max={180}
                passo={15}
                onChange={setGraus}
                formato={(v) => `${v}°`}
            />
            <Plano xmin={-2.6} xmax={4} ymin={-0.5} ymax={2.6} largura={320}>
                {(p) => (
                    <>
                        <Seta p={p} para={[3, 0]} cor={cores.azul} rotulo="u" desloc={[0, 12]} />
                        <Seta
                            p={p}
                            para={[2 * Math.cos(rad), 2 * Math.sin(rad)]}
                            cor={cores.laranja}
                            rotulo="v"
                        />
                        {graus > 0 && graus < 180 ? (
                            <Arco p={p} de={0} ate={graus} raio={26} rotulo="θ" cor={cores.verde} />
                        ) : null}
                    </>
                )}
            </Plano>
            <Legenda>
                u · v = 3 · 2 · cos {graus}° = {f2(prod)}. O ângulo é {tipo}.
            </Legenda>

            <Tabela
                cabecalho={["Ângulo θ", "cos θ", "u · v", "Significado"]}
                pesos={[1.9, 1.1, 1.1, 1.7]}
                linhas={[
                    ["0° ≤ θ menor que 90°", "positivo", "positivo", "ângulo agudo"],
                    ["θ = 90°", "zero", "zero", "perpendiculares"],
                    ["90° menor que θ ≤ 180°", "negativo", "negativo", "ângulo obtuso"],
                ]}
            />
            <Caixa tipo="info" titulo="Desigualdade de Cauchy-Schwarz">
                <Paragrafo>
                    Como |cos θ| ≤ 1, sempre vale |u · v| ≤ ‖u‖·‖v‖. A igualdade
                    ocorre quando u e v são paralelos.
                </Paragrafo>
            </Caixa>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Ortogonalidade</Subtitulo>
            <Caixa tipo="definicao" titulo="Vetores ortogonais">
                <Paragrafo>
                    u e v são <Forte>ortogonais</Forte> (u ⊥ v) quando u · v = 0.
                    Isso significa ângulo de 90°, ou então um dos vetores é nulo.
                </Paragrafo>
            </Caixa>
            <Plano xmin={-2.5} xmax={3} ymin={-0.5} ymax={3} largura={280}>
                {(p) => (
                    <>
                        <Seta p={p} para={[2, 1]} cor={cores.azul} rotulo="u" desloc={[6, 6]} />
                        <Seta p={p} para={[-1, 2]} cor={cores.laranja} rotulo="v" desloc={[-6, -2]} />
                        <AnguloReto p={p} vertice={[0, 0]} d1={[2, 1]} d2={[-1, 2]} tam={12} />
                    </>
                )}
            </Plano>
            <Legenda>u = (2, 1) e v = (−1, 2): u · v = −2 + 2 = 0.</Legenda>

            <Paragrafo>
                Em ℝ³ não dá para desenhar tão fácil, mas o teste é o mesmo:
                (1, 2, 2) · (2, −2, 1) = 2 − 4 + 2 = 0, então são ortogonais.
            </Paragrafo>
            <Caixa tipo="info" titulo="Teorema de Pitágoras para vetores">
                <Paragrafo>
                    Se u ⊥ v, então ‖u + v‖² = ‖u‖² + ‖v‖². A conta usa
                    u · v = 0 no termo do meio de (u + v) · (u + v).
                </Paragrafo>
            </Caixa>
            <Paragrafo>
                <Forte>Para achar um vetor ortogonal no plano:</Forte> troque as
                coordenadas e mude o sinal de uma. De (a, b) sai (−b, a).
            </Paragrafo>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>Projeção ortogonal</Subtitulo>
            <Paragrafo>
                A projeção ortogonal de u sobre v é a "sombra" de u na reta de v,
                com a luz vindo na perpendicular. Ela é um vetor paralelo a v.
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Projeção de u sobre v (v não nulo)">
                <Expr>
                    <Expr>{"proj_v u = "}</Expr>
                    <Frac n="u · v" d="v · v" />
                    <Expr>{" · v"}</Expr>
                </Expr>
                <Paragrafo>
                    O número (u · v)/‖v‖ é a componente escalar de u na direção
                    de v. Ela pode ser negativa quando o ângulo é obtuso.
                </Paragrafo>
            </Caixa>

            <Paragrafo>
                <Forte>Exemplo.</Forte> u = (3, 4) e v = (1, 1).
            </Paragrafo>
            <Equacao>u · v = 3 + 4 = 7</Equacao>
            <Equacao>v · v = 1 + 1 = 2</Equacao>
            <Equacao>proj_v u = (7/2)·(1, 1) = (3,5; 3,5)</Equacao>
            <Plano xmin={-0.5} xmax={5} ymin={-0.5} ymax={5} largura={290}>
                {(p) => (
                    <>
                        <RetaInf p={p} ponto={[0, 0]} dir={[1, 1]} cor={cores.cinza} tracejado espessura={1.5} />
                        <Seta p={p} para={[3, 4]} cor={cores.azul} rotulo="u" desloc={[-8, -2]} />
                        <Seta p={p} para={[1, 1]} cor={cores.laranja} rotulo="v" desloc={[8, 10]} espessura={2.6} />
                        <Seta p={p} para={[3.5, 3.5]} cor={cores.verde} espessura={4} />
                        <Seg p={p} de={[3, 4]} para={[3.5, 3.5]} cor={cores.vermelho} tracejado />
                        <AnguloReto p={p} vertice={[3.5, 3.5]} d1={[-1, -1]} d2={[-1, 1]} tam={9} />
                        <Pt p={p} em={[3.5, 3.5]} cor={cores.verde} rotulo="proj" desloc={[10, 14]} />
                    </>
                )}
            </Plano>
            <Legenda>
                A projeção (verde) é a sombra de u (azul) sobre a reta de v
                (laranja). O segmento vermelho é perpendicular à reta.
            </Legenda>
            <Paragrafo>
                O que sobra de u depois de tirar a projeção é a componente
                ortogonal: u − proj_v u = (3, 4) − (3,5; 3,5) = (−0,5; 0,5). Confira
                que ela é perpendicular a v: −0,5 + 0,5 = 0.
            </Paragrafo>
            <Paragrafo>
                Resumindo, todo u se decompõe como u = (parte paralela a v) +
                (parte ortogonal a v). Essa decomposição é a base de ajuste de
                curvas e de bases ortogonais.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>u · v = u₁v₁ + … + uₙvₙ</Equacao>
                <Equacao>‖u‖ = √(u · u)</Equacao>
                <Equacao>cos θ = (u · v) / (‖u‖ ‖v‖)</Equacao>
                <Equacao>u ⊥ v ⇔ u · v = 0</Equacao>
                <Equacao>proj_v u = ((u · v) / (v · v)) · v</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Calcule o ângulo entre (1, 0, 1) e (0, 1, 1)."]}
                gabarito="u · v = 0 + 0 + 1 = 1. ‖u‖ = ‖v‖ = √2. cos θ = 1/2, então θ = 60°."
            />
            <Exercicio
                enunciado={["Ache k para que (k, 2, 1) seja ortogonal a (1, −3, 4)."]}
                dica="Faça o produto escalar igual a zero."
                gabarito="k − 6 + 4 = 0, logo k = 2."
            />
            <Exercicio
                enunciado={["Projete (2, 2) sobre (1, 0)."]}
                gabarito="u · v = 2, v · v = 1, então proj = 2·(1, 0) = (2, 0)."
            />
            <Exercicio
                enunciado={["Normalize o vetor (2, −3, 6)."]}
                dica="A norma é 7."
                gabarito="(2/7, −3/7, 6/7)."
            />
        </Secao>
    );
}

export default Dot_Product;
