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
    Espaco3D,
    Seta3,
    Reta3,
    Pt3,
    cores,
} from "../../components";

const A: [number, number, number] = [1, 2, 1];
const V: [number, number, number] = [1, -1, 2];
const fmt = (n: number) => String(n).replace("-", "−");

function Lines() {
    const [t, setT] = useState(0.5);
    const P: [number, number, number] = [A[0] + t * V[0], A[1] + t * V[1], A[2] + t * V[2]];

    return (
        <Secao>
            <Titulo>Equações da reta no espaço</Titulo>
            <Paragrafo>
                Para descrever uma reta no espaço, só precisamos de duas coisas: um
                ponto por onde ela passa e uma direção. A direção é dada por um
                vetor, chamado vetor diretor. Todas as formas de equação da reta
                são maneiras diferentes de escrever essa mesma informação.
            </Paragrafo>

            <Caixa tipo="destaque" titulo="A ideia">
                <Paragrafo>
                    Partindo de A e caminhando na direção de v, cada passo t
                    (um número real) leva a um ponto da reta. Com t = 0 estamos em A,
                    com t = 1 em A + v, com t negativo andamos para trás.
                </Paragrafo>
            </Caixa>

            <Paragrafo>
                Neste exemplo, A = (1, 2, 1) e v = (1, −1, 2). Mexa em t e veja o ponto
                P se mover pela reta.
            </Paragrafo>
            <Stepper rotulo="t =" valor={t} min={-1} max={1.5} passo={0.5} onChange={setT} formato={(v) => fmt(v)} />
            <Espaco3D L={4} altura={320}>
                {(p) => (
                    <>
                        <Reta3 p={p} ponto={A} dir={V} t0={-1} t1={1.5} cor={cores.azul} />
                        <Seta3 p={p} de={A} para={[A[0] + V[0], A[1] + V[1], A[2] + V[2]]} cor={cores.laranja} rotulo="v" espessura={3} desloc={[8, 0]} />
                        <Pt3 p={p} em={A} cor={cores.tinta} rotulo="A" desloc={[-8, 4]} />
                        <Pt3 p={p} em={P} cor={cores.vermelho} rotulo="P" desloc={[10, -6]} r={5} />
                    </>
                )}
            </Espaco3D>
            <Legenda>
                P = ({fmt(P[0])}, {fmt(P[1])}, {fmt(P[2])}) quando t = {fmt(t)}.
            </Legenda>

            {/* ------------------------------------------------------------ */}
            <Subtitulo>1. Equação vetorial</Subtitulo>
            <Caixa tipo="definicao" titulo="Forma vetorial">
                <Equacao>(x, y, z) = A + t·v,  t ∈ ℝ</Equacao>
                <Paragrafo>
                    com A = (x₀, y₀, z₀) um ponto da reta e v = (a, b, c) ≠ 0 um
                    vetor diretor.
                </Paragrafo>
            </Caixa>
            <Equacao>(x, y, z) = (1, 2, 1) + t·(1, −1, 2)</Equacao>

            <Subtitulo>2. Equações paramétricas</Subtitulo>
            <Paragrafo>
                Separando a equação vetorial coordenada por coordenada:
            </Paragrafo>
            <Caixa tipo="definicao" titulo="Forma paramétrica">
                <Equacao>x = x₀ + a·t</Equacao>
                <Equacao>y = y₀ + b·t</Equacao>
                <Equacao>z = z₀ + c·t</Equacao>
            </Caixa>
            <Equacao>x = 1 + t,  y = 2 − t,  z = 1 + 2t</Equacao>
            <Paragrafo>
                Para testar se um ponto está na reta, ache o t pela primeira
                coordenada e veja se as outras duas confirmam o mesmo t. O ponto
                (3, 0, 5): x = 3 dá t = 2; y = 2 − 2 = 0 ✓; z = 1 + 4 = 5 ✓. Então
                pertence.
            </Paragrafo>

            <Subtitulo>3. Equações simétricas</Subtitulo>
            <Paragrafo>
                Isolando t em cada paramétrica e igualando (só quando a, b e c são
                todos diferentes de zero):
            </Paragrafo>
            <Caixa tipo="definicao" titulo="Forma simétrica">
                <Equacao>(x − x₀)/a = (y − y₀)/b = (z − z₀)/c</Equacao>
            </Caixa>
            <Equacao>(x − 1)/1 = (y − 2)/(−1) = (z − 1)/2</Equacao>
            <Caixa tipo="alerta" titulo="Quando uma componente é zero">
                <Paragrafo>
                    Se, por exemplo, a = 0, não se pode dividir por zero. Escreve-se
                    a coordenada constante à parte:
                </Paragrafo>
                <Equacao>v = (0, 1, 2), A = (3, 0, 0):</Equacao>
                <Equacao>x = 3  e  y / 1 = z / 2</Equacao>
                <Paragrafo>
                    A reta fica inteira no plano x = 3.
                </Paragrafo>
            </Caixa>

            <Subtitulo>4. Equações reduzidas</Subtitulo>
            <Paragrafo>
                Escrevem-se duas das variáveis em função da terceira, em geral y e
                z em função de x. A reta vira a interseção de dois planos. Da forma
                simétrica do exemplo, com t = x − 1:
            </Paragrafo>
            <Equacao>y = 2 − (x − 1) = −x + 3</Equacao>
            <Equacao>z = 1 + 2(x − 1) = 2x − 1</Equacao>
            <Paragrafo>
                Isso funciona quando a (a componente de x) é diferente de zero. Se
                a = 0, escolhe-se outra variável como referência.
            </Paragrafo>
            <Paragrafo>
                <Forte>Caminho de volta.</Forte> Nas reduzidas y = −x + 3 e
                z = 2x − 1, tome x = t. Vira x = t, y = 3 − t, z = −1 + 2t, que dá o
                ponto (0, 3, −1) e o vetor diretor (1, −1, 2). É a mesma reta
                (A está nela: t = 1 leva ao ponto (1, 2, 1)).
            </Paragrafo>

            <Subtitulo>Reta por dois pontos</Subtitulo>
            <Paragrafo>
                Se a reta passa por A e B, o vetor diretor pode ser v = B − A, e A
                é o ponto de partida. Para A(1, 2, 1) e B(2, 1, 3):
            </Paragrafo>
            <Equacao>v = B − A = (1, −1, 2)</Equacao>
            <Paragrafo>
                É o mesmo vetor do exemplo, portanto a mesma reta. Qualquer vetor
                paralelo a v serviria, como (2, −2, 4), e qualquer ponto da reta
                serviria como partida. Por isso uma mesma reta tem muitas equações.
            </Paragrafo>

            <Tabela
                cabecalho={["Forma", "Para que serve"]}
                pesos={[1, 2]}
                linhas={[
                    ["Vetorial", "Enxergar o ponto e a direção"],
                    ["Paramétrica", "Gerar pontos e testar pertinência"],
                    ["Simétrica", "Ler a direção rapidamente (a, b, c)"],
                    ["Reduzida", "Ver a reta como interseção de dois planos"],
                ]}
            />

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>(x, y, z) = A + t·v</Equacao>
                <Equacao>x = x₀ + at, y = y₀ + bt, z = z₀ + ct</Equacao>
                <Equacao>(x−x₀)/a = (y−y₀)/b = (z−z₀)/c</Equacao>
                <Equacao>v = B − A  (reta por dois pontos)</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["Escreva as paramétricas da reta pela origem e por B(1, 2, 3). O ponto (2, 4, 6) pertence a ela?"]}
                gabarito="v = (1, 2, 3). x = t, y = 2t, z = 3t. Com t = 2 obtemos (2, 4, 6), logo pertence."
            />
            <Exercicio
                enunciado={["Dê as equações simétricas da reta por A(1, 0, −1) com v = (2, 3, 4)."]}
                gabarito="(x − 1)/2 = y/3 = (z + 1)/4."
            />
            <Exercicio
                enunciado={["Reduzidas: y = 2x + 1 e z = −x + 3. Dê um ponto e um vetor diretor."]}
                dica="Faça x = t."
                gabarito="x = t, y = 1 + 2t, z = 3 − t. Ponto (0, 1, 3) e vetor (1, 2, −1)."
            />
            <Exercicio
                enunciado={["O ponto (3, 0, 5) está na reta (x, y, z) = (1, 2, 1) + t(1, −1, 2)?"]}
                gabarito="x: 1 + t = 3 → t = 2. y: 2 − 2 = 0 ✓. z: 1 + 4 = 5 ✓. Sim."
            />
        </Secao>
    );
}

export default Lines;
