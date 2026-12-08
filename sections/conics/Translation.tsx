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
    Plano,
    Curva,
    Seta,
    RetaInf,
    Pt,
    cores,
} from "../../components";

const fmt = (n: number) => String(n).replace("-", "−");
const sinal = (n: number) => (n < 0 ? `+ ${-n}` : n > 0 ? `− ${n}` : "");

function Translation() {
    const [h, setH] = useState(2);
    const [k, setK] = useState(-1);
    const c = Math.sqrt(5);

    const termo = (v: string, n: number) => (n === 0 ? v : `(${v} ${sinal(n)})`);

    return (
        <Secao>
            <Titulo>Translação de cônicas</Titulo>
            <Paragrafo>
                Até aqui, as cônicas estavam centradas na origem. Na prática, elas
                aparecem em qualquer lugar. Transladar é deslizar a curva sem girar
                nem deformar: todas as medidas (a, b, c, p, excentricidade) ficam
                iguais, só a posição muda.
            </Paragrafo>

            <Subtitulo>A regra</Subtitulo>
            <Caixa tipo="teorema" titulo="Substituição">
                <Paragrafo>
                    Para deslocar uma curva h unidades na horizontal e k na vertical,
                    troque x por (x − h) e y por (y − k) na equação.
                </Paragrafo>
                <Equacao>x → x − h,   y → y − k</Equacao>
            </Caixa>
            <Paragrafo>
                O ponto que estava na origem (centro ou vértice) passa a ser (h, k).
                O sinal "contrário" confunde no início: (x − 2) desloca para a direita,
                porque o ponto novo é onde x − 2 = 0, ou seja, x = 2.
            </Paragrafo>

            <Subtitulo>Veja acontecer</Subtitulo>
            <Paragrafo>
                Elipse x²/9 + y²/4 = 1 (cinza, tracejada) deslocada para o centro
                (h, k). Mexa nos valores:
            </Paragrafo>
            <Stepper rotulo="h =" valor={h} min={-3} max={3} passo={1} onChange={setH} formato={fmt} />
            <Stepper rotulo="k =" valor={k} min={-2} max={2} passo={1} onChange={setK} formato={fmt} />
            <Plano xmin={-7} xmax={7} ymin={-5} ymax={5} largura={320}>
                {(p) => (
                    <>
                        <Curva p={p} f={(t) => [3 * Math.cos(t), 2 * Math.sin(t)]} t0={0} t1={2 * Math.PI} cor={cores.cinza} tracejado espessura={1.6} />
                        <Curva p={p} f={(t) => [h + 3 * Math.cos(t), k + 2 * Math.sin(t)]} t0={0} t1={2 * Math.PI} cor={cores.azul} />
                        {h !== 0 || k !== 0 ? <Seta p={p} para={[h, k]} cor={cores.laranja} espessura={2} /> : null}
                        <Pt p={p} em={[h, k]} cor={cores.vermelho} rotulo="C" desloc={[8, -8]} />
                        <Pt p={p} em={[h + c, k]} cor={cores.tinta} r={3} />
                        <Pt p={p} em={[h - c, k]} cor={cores.tinta} r={3} />
                    </>
                )}
            </Plano>
            <Legenda>
                {termo("x", h)}²/9 + {termo("y", k)}²/4 = 1. Centro ({fmt(h)}, {fmt(k)}) e
                focos ({fmt(Math.round((h - c) * 100) / 100)}; {fmt(k)}) e ({fmt(Math.round((h + c) * 100) / 100)}; {fmt(k)}).
            </Legenda>

            <Subtitulo>Equações canônicas transladadas</Subtitulo>
            <Tabela
                cabecalho={["Cônica", "Equação com centro/vértice em (h, k)"]}
                pesos={[1, 2.4]}
                linhas={[
                    ["Circunferência", "(x − h)² + (y − k)² = r²"],
                    ["Elipse (eixo maior horizontal)", "(x − h)²/a² + (y − k)²/b² = 1"],
                    ["Elipse (eixo maior vertical)", "(x − h)²/b² + (y − k)²/a² = 1"],
                    ["Hipérbole (focos horizontais)", "(x − h)²/a² − (y − k)²/b² = 1"],
                    ["Hipérbole (focos verticais)", "(y − k)²/a² − (x − h)²/b² = 1"],
                    ["Parábola (eixo horizontal)", "(y − k)² = 4p(x − h)"],
                    ["Parábola (eixo vertical)", "(x − h)² = 4p(y − k)"],
                ]}
            />
            <Caixa tipo="info" titulo="Todos os elementos se deslocam junto">
                <Lista
                    itens={[
                        "Centro (ou vértice) vai de (0, 0) para (h, k).",
                        "Focos, vértices e diretriz também ganham (h, k): por exemplo, focos horizontais (±c, 0) viram (h ± c, k).",
                        "Assíntotas passam pelo novo centro: y − k = ±(b/a)(x − h).",
                        "Diretriz de (y − k)² = 4p(x − h): reta x = h − p.",
                    ]}
                />
            </Caixa>

            <Subtitulo>Do formato geral para o reduzido</Subtitulo>
            <Paragrafo>
                Quando a equação aparece desenvolvida, como Ax² + Cy² + Dx + Ey + F = 0,
                completamos quadrados para descobrir tipo e elementos.
            </Paragrafo>
            <Caixa tipo="destaque" titulo="Roteiro">
                <Paragrafo><Forte>1.</Forte> Agrupe x com x e y com y, e passe a constante para o outro lado.</Paragrafo>
                <Paragrafo><Forte>2.</Forte> Coloque em evidência os coeficientes de x² e y².</Paragrafo>
                <Paragrafo><Forte>3.</Forte> Complete os quadrados (somando dos dois lados, multiplicando pelo fator em evidência).</Paragrafo>
                <Paragrafo><Forte>4.</Forte> Divida para ter 1 no lado direito (elipse, hipérbole) e identifique.</Paragrafo>
            </Caixa>

            <Paragrafo><Forte>Exemplo 1: elipse.</Forte> 4x² + 9y² − 16x + 18y − 11 = 0.</Paragrafo>
            <Equacao>4(x² − 4x) + 9(y² + 2y) = 11</Equacao>
            <Equacao>4(x² − 4x + 4) + 9(y² + 2y + 1) = 11 + 16 + 9</Equacao>
            <Equacao>4(x − 2)² + 9(y + 1)² = 36</Equacao>
            <Equacao>(x − 2)²/9 + (y + 1)²/4 = 1</Equacao>
            <Paragrafo>
                Elipse de centro (2, −1), a = 3 (horizontal), b = 2 e c = √5. Focos
                (2 ± √5, −1), vértices (−1, −1) e (5, −1). Era a elipse da figura
                acima com h = 2 e k = −1.
            </Paragrafo>

            <Paragrafo><Forte>Exemplo 2: hipérbole.</Forte> x² − 4y² − 2x − 8y − 7 = 0.</Paragrafo>
            <Equacao>(x² − 2x) − 4(y² + 2y) = 7</Equacao>
            <Equacao>(x² − 2x + 1) − 4(y² + 2y + 1) = 7 + 1 − 4</Equacao>
            <Equacao>(x − 1)² − 4(y + 1)² = 4</Equacao>
            <Equacao>(x − 1)²/4 − (y + 1)²/1 = 1</Equacao>
            <Paragrafo>
                Hipérbole de centro (1, −1), a = 2, b = 1, c = √5. Focos
                (1 ± √5, −1), assíntotas y + 1 = ±(1/2)(x − 1).
            </Paragrafo>

            <Paragrafo><Forte>Exemplo 3: parábola.</Forte> y² − 4y − 8x + 20 = 0.</Paragrafo>
            <Equacao>(y² − 4y) = 8x − 20</Equacao>
            <Equacao>(y − 2)² − 4 = 8x − 20</Equacao>
            <Equacao>(y − 2)² = 8x − 16 = 8(x − 2)</Equacao>
            <Paragrafo>
                Vértice (2, 2), 4p = 8, então p = 2 e abre para a direita. Foco
                (4, 2) e diretriz x = 0.
            </Paragrafo>

            <Caixa tipo="info" titulo="Se aparecer o termo xy">
                <Paragrafo>
                    Quando a equação tem Bxy, a cônica está girada. Primeiro gira-se
                    o sistema de eixos para eliminar xy (usando autovetores da matriz
                    [[A, B/2], [B/2, C]], veja a seção de diagonalização) e depois
                    faz-se a translação.
                </Paragrafo>
            </Caixa>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>x → x − h,  y → y − k</Equacao>
                <Equacao>Centro/vértice: (h, k)</Equacao>
                <Equacao>Forma geral → completar quadrados → forma reduzida</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Identifique x² + 4y² − 6x + 8y + 9 = 0."]}
                dica="Agrupe e complete quadrados."
                gabarito="(x − 3)² + 4(y + 1)² = −9 + 9 + 4 = 4, ou seja, (x − 3)²/4 + (y + 1)²/1 = 1. Elipse de centro (3, −1), a = 2, b = 1."
            />
            <Exercicio
                enunciado={["Ache vértice e foco de x² + 6x − 4y + 1 = 0."]}
                gabarito="(x + 3)² − 9 + 1 = 4y, então (x + 3)² = 4y + 8 = 4(y + 2). Vértice (−3, −2), p = 1, abre para cima. Foco (−3, −1)."
            />
            <Exercicio
                enunciado={["Equação da hipérbole de centro (1, 2), focos (1 ± 5, 2) e vértices (1 ± 3, 2)."]}
                gabarito="a = 3, c = 5, b² = 25 − 9 = 16. (x − 1)²/9 − (y − 2)²/16 = 1."
            />
            <Exercicio
                enunciado={["Circunferência de centro (−2, 3) passando por (1, 7)."]}
                gabarito="r² = (1 + 2)² + (7 − 3)² = 9 + 16 = 25. Equação: (x + 2)² + (y − 3)² = 25."
            />
        </Secao>
    );
}

export default Translation;
