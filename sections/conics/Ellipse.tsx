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
    Seg,
    Pt,
    Rotulo,
    cores,
} from "../../components";

const f2 = (x: number) => (Math.round(x * 100) / 100).toString().replace(".", ",");

function Ellipse() {
    const a = 5;
    const [b, setB] = useState(3);
    const c = Math.sqrt(a * a - b * b);

    return (
        <Secao>
            <Titulo>Elipse</Titulo>
            <Paragrafo>
                A elipse é uma circunferência "achatada". Ela aparece nas órbitas dos
                planetas e em espelhos e salas especiais: um som emitido em um foco
                chega ao outro.
            </Paragrafo>

            <Caixa tipo="definicao" titulo="Definição">
                <Paragrafo>
                    Dados dois pontos F₁ e F₂ (os <Forte>focos</Forte>) e um número
                    2a maior que a distância entre eles, a elipse é o conjunto dos
                    pontos P tais que
                </Paragrafo>
                <Equacao>d(P, F₁) + d(P, F₂) = 2a</Equacao>
            </Caixa>
            <Paragrafo>
                Truque do jardineiro: prenda as pontas de um barbante em dois
                pregos e, com o barbante esticado, risque com um lápis. O lápis
                desenha uma elipse. O barbante tem comprimento 2a.
            </Paragrafo>

            <Subtitulo>Equação canônica (centro na origem)</Subtitulo>
            <Caixa tipo="teorema" titulo="Focos no eixo x (a maior que b)">
                <Equacao>x²/a² + y²/b² = 1</Equacao>
                <Equacao>c² = a² − b²</Equacao>
            </Caixa>
            <Paragrafo>
                Se os focos estão no eixo y, os papéis trocam: x²/b² + y²/a² = 1, e
                a continua sendo o maior semi-eixo (o denominador maior fica com a
                variável do eixo dos focos).
            </Paragrafo>

            <Subtitulo>Elementos</Subtitulo>
            <Tabela
                cabecalho={["Elemento", "Valor (focos em x)"]}
                pesos={[1.5, 2]}
                linhas={[
                    ["Centro", "(0, 0)"],
                    ["Vértices (eixo maior)", "(±a, 0)"],
                    ["Extremos do eixo menor", "(0, ±b)"],
                    ["Focos", "(±c, 0), com c² = a² − b²"],
                    ["Semi-eixos", "a (maior) e b (menor)"],
                    ["Excentricidade", "e = c/a, com 0 menor que e menor que 1"],
                    ["Latus rectum (corda focal)", "2b²/a"],
                ]}
            />

            <Paragrafo>
                <Forte>Exemplo.</Forte> x²/25 + y²/9 = 1. Aqui a² = 25 e b² = 9, então
                a = 5, b = 3 e c = √(25 − 9) = 4. Focos (±4, 0), vértices (±5, 0),
                extremos do eixo menor (0, ±3) e e = 4/5 = 0,8.
            </Paragrafo>
            <Plano xmin={-6.5} xmax={6.5} ymin={-5} ymax={5} largura={320}>
                {(p) => (
                    <>
                        <Curva p={p} f={(t) => [5 * Math.cos(t), 3 * Math.sin(t)]} t0={0} t1={2 * Math.PI} cor={cores.azul} />
                        <Seg p={p} de={[4, 0]} para={[3, 2.4]} cor={cores.laranja} />
                        <Seg p={p} de={[-4, 0]} para={[3, 2.4]} cor={cores.verde} />
                        <Pt p={p} em={[4, 0]} cor={cores.tinta} rotulo="F₂" desloc={[6, 16]} />
                        <Pt p={p} em={[-4, 0]} cor={cores.tinta} rotulo="F₁" desloc={[-6, 16]} />
                        <Pt p={p} em={[3, 2.4]} cor={cores.vermelho} rotulo="P" desloc={[8, -8]} />
                        <Pt p={p} em={[5, 0]} cor={cores.azul} r={3} />
                        <Pt p={p} em={[-5, 0]} cor={cores.azul} r={3} />
                        <Pt p={p} em={[0, 3]} cor={cores.azul} r={3} />
                        <Pt p={p} em={[0, -3]} cor={cores.azul} r={3} />
                    </>
                )}
            </Plano>
            <Legenda>
                P = (3; 2,4) está na elipse (9/25 + 5,76/9 = 1). As distâncias são
                PF₂ = 2,6 e PF₁ = 7,4, e 2,6 + 7,4 = 10 = 2a.
            </Legenda>

            <Subtitulo>Mexa no achatamento</Subtitulo>
            <Paragrafo>
                Fixe a = 5 e varie b. Veja os focos se afastarem do centro quando a
                elipse achata, e coincidirem com o centro quando b = a (um círculo).
            </Paragrafo>
            <Stepper rotulo="b =" valor={b} min={1} max={5} passo={1} onChange={setB} formato={(v) => String(v)} />
            <Plano xmin={-6.5} xmax={6.5} ymin={-5.5} ymax={5.5} largura={320}>
                {(p) => (
                    <>
                        <Curva p={p} f={(t) => [a * Math.cos(t), b * Math.sin(t)]} t0={0} t1={2 * Math.PI} cor={cores.azul} />
                        <Pt p={p} em={[c, 0]} cor={cores.vermelho} rotulo="F" desloc={[0, 16]} />
                        <Pt p={p} em={[-c, 0]} cor={cores.vermelho} rotulo="F" desloc={[0, 16]} />
                    </>
                )}
            </Plano>
            <Legenda>
                x²/25 + y²/{b * b} = 1: c = {f2(c)} e e = c/a = {f2(c / a)}.
            </Legenda>

            <Subtitulo>Excentricidade</Subtitulo>
            <Paragrafo>
                e = c/a mede o achatamento. Com e perto de 0, a elipse é quase um
                círculo. Com e perto de 1, é muito alongada. Para os planetas, a
                Terra tem e ≈ 0,017 (quase circular).
            </Paragrafo>

            <Subtitulo>Como obter a equação</Subtitulo>
            <Paragrafo>
                <Forte>Exemplo.</Forte> Focos (±3, 0) e vértices (±5, 0). Então c = 3
                e a = 5, logo b² = a² − c² = 16 e a equação é x²/25 + y²/16 = 1.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>PF₁ + PF₂ = 2a</Equacao>
                <Equacao>x²/a² + y²/b² = 1,  c² = a² − b²,  e = c/a</Equacao>
                <Equacao>Focos no eixo do maior denominador</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Elementos de 16x² + 25y² = 400."]}
                dica="Divida por 400."
                gabarito="x²/25 + y²/16 = 1. a = 5, b = 4, c = 3. Focos (±3, 0), vértices (±5, 0), extremos do eixo menor (0, ±4), e = 3/5."
            />
            <Exercicio
                enunciado={["Elementos de x²/4 + y²/9 = 1."]}
                dica="O maior denominador é o de y."
                gabarito="a² = 9 (eixo y), b² = 4, c = √5. Focos (0, ±√5), vértices (0, ±3), extremos do eixo menor (±2, 0), e = √5/3."
            />
            <Exercicio
                enunciado={["Elipse com focos (0, ±2) e eixo menor de comprimento 6."]}
                gabarito="c = 2 e b = 3 (semi-eixo menor). a² = b² + c² = 13. Equação: x²/9 + y²/13 = 1."
            />
        </Secao>
    );
}

export default Ellipse;
