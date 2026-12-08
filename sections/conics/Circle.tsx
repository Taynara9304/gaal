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
    Plano,
    Curva,
    Seg,
    Pt,
    Rotulo,
    cores,
} from "../../components";

function Circle() {
    return (
        <Secao>
            <Titulo>Circunferência</Titulo>
            <Paragrafo>
                A circunferência é a cônica mais simples: todos os pontos estão à
                mesma distância de um ponto fixo.
            </Paragrafo>

            <Caixa tipo="definicao" titulo="Definição">
                <Paragrafo>
                    Circunferência de centro C = (h, k) e raio r é o conjunto dos
                    pontos P = (x, y) tais que a distância de P a C é r.
                </Paragrafo>
            </Caixa>

            <Subtitulo>Equação reduzida</Subtitulo>
            <Paragrafo>
                Da fórmula da distância, d(P, C) = r, e elevando ao quadrado:
            </Paragrafo>
            <Caixa tipo="teorema" titulo="Equação reduzida (centro em (h, k))">
                <Equacao>(x − h)² + (y − k)² = r²</Equacao>
                <Paragrafo>
                    Se o centro é a origem, fica a equação canônica x² + y² = r².
                </Paragrafo>
            </Caixa>
            <Plano xmin={-2} xmax={8} ymin={-7} ymax={3} largura={300}>
                {(p) => (
                    <>
                        <Curva p={p} f={(t) => [3 + 4 * Math.cos(t), -2 + 4 * Math.sin(t)]} t0={0} t1={2 * Math.PI} cor={cores.azul} />
                        <Seg p={p} de={[3, -2]} para={[7, -2]} cor={cores.laranja} />
                        <Rotulo p={p} em={[5, -2]} desloc={[0, -8]} cor={cores.laranja} negrito>r = 4</Rotulo>
                        <Pt p={p} em={[3, -2]} cor={cores.vermelho} rotulo="C(3, −2)" desloc={[8, 16]} />
                    </>
                )}
            </Plano>
            <Legenda>(x − 3)² + (y + 2)² = 16: centro (3, −2), raio 4.</Legenda>
            <Paragrafo>
                Cuidado com os sinais: (y + 2)² é (y − (−2))², então k = −2.
            </Paragrafo>

            <Subtitulo>Equação geral</Subtitulo>
            <Paragrafo>
                Desenvolvendo os quadrados, a equação vira
            </Paragrafo>
            <Equacao>x² + y² + Dx + Ey + F = 0</Equacao>
            <Paragrafo>
                com D = −2h, E = −2k e F = h² + k² − r². Assim, a partir da geral:
            </Paragrafo>
            <Equacao>centro = (−D/2, −E/2)</Equacao>
            <Equacao>r² = D²/4 + E²/4 − F</Equacao>
            <Paragrafo>
                Só existe circunferência (de verdade) se r² for maior que 0. Se for
                0, é um único ponto; se for negativo, não há pontos.
            </Paragrafo>

            <Subtitulo>Completando quadrados</Subtitulo>
            <Paragrafo>
                <Forte>Exemplo.</Forte> x² + y² − 6x + 4y − 3 = 0. Agrupe os termos
                de x e de y, e complete os quadrados:
            </Paragrafo>
            <Equacao>(x² − 6x) + (y² + 4y) = 3</Equacao>
            <Equacao>(x² − 6x + 9) + (y² + 4y + 4) = 3 + 9 + 4</Equacao>
            <Equacao>(x − 3)² + (y + 2)² = 16</Equacao>
            <Paragrafo>
                Centro (3, −2) e raio 4. Pela fórmula: D = −6, E = 4, F = −3 dão
                centro (3, −2) e r² = 9 + 4 + 3 = 16. É o mesmo que está na figura.
            </Paragrafo>
            <Caixa tipo="info" titulo="Regra do quadrado perfeito">
                <Paragrafo>
                    Para completar x² + bx, some (b/2)². Lembre de somar o mesmo valor
                    ao outro lado da equação.
                </Paragrafo>
            </Caixa>

            <Subtitulo>Posição de um ponto</Subtitulo>
            <Paragrafo>
                Calcule d = distância do ponto ao centro e compare com r: d menor que
                r (dentro), d = r (na circunferência) ou d maior que r (fora).
                Equivalente: substituir o ponto em (x − h)² + (y − k)² e comparar com r².
            </Paragrafo>
            <Paragrafo>
                Exemplo: (3, 1) em (x − 3)² + (y + 2)² = 16 dá 0 + 9 = 9, menor que 16,
                então está dentro.
            </Paragrafo>

            <Subtitulo>Tangente</Subtitulo>
            <Paragrafo>
                A reta tangente em um ponto P₀ = (x₀, y₀) da circunferência é
                perpendicular ao raio CP₀:
            </Paragrafo>
            <Equacao>(x₀ − h)(x − h) + (y₀ − k)(y − k) = r²</Equacao>
            <Paragrafo>
                Exemplo: em x² + y² = 25 no ponto (3, 4), a tangente é 3x + 4y = 25.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>(x − h)² + (y − k)² = r²</Equacao>
                <Equacao>x² + y² + Dx + Ey + F = 0</Equacao>
                <Equacao>C = (−D/2, −E/2),  r² = D²/4 + E²/4 − F</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Ache centro e raio de x² + y² + 2x − 4y − 4 = 0."]}
                dica="Complete os quadrados: x² + 2x e y² − 4y."
                gabarito="(x + 1)² + (y − 2)² = 4 + 1 + 4 = 9. Centro (−1, 2) e raio 3."
            />
            <Exercicio
                enunciado={["Equação da circunferência com diâmetro de extremos A(1, 1) e B(5, 5)."]}
                gabarito="Centro = ponto médio (3, 3). Raio = metade do diâmetro: AB = 4√2, r = 2√2, r² = 8. Equação: (x − 3)² + (y − 3)² = 8."
            />
            <Exercicio
                enunciado={["O ponto (2, 2) está dentro, fora ou sobre x² + y² = 8?"]}
                gabarito="4 + 4 = 8, então está sobre a circunferência."
            />
        </Secao>
    );
}

export default Circle;
