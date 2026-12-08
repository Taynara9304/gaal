import React, { ReactNode } from "react";
import { View, Text, StyleSheet } from "react-native";
import {
    Secao,
    Titulo,
    Subtitulo,
    Paragrafo,
    Forte,
    Equacao,
    Caixa,
    Exercicio,
    Tabela,
    Arvore,
    Espaco3D,
    Proj3,
    Reta3,
    Seg3,
    Pt3,
    Plano3,
    cores,
} from "../../components";

/** Miniatura 3D com título, para comparar casos lado a lado. */
function Mini({ titulo, desenho }: { titulo: string; desenho: (p: Proj3) => ReactNode }) {
    return (
        <View style={s.mini}>
            <Espaco3D L={1.4} largura={150} altura={150} eixos={false}>
                {desenho}
            </Espaco3D>
            <Text style={s.miniTitulo}>{titulo}</Text>
        </View>
    );
}

const pl = (cor: string): { cor: string; opacidade: number } => ({ cor, opacidade: 0.2 });

function Relative_Positions() {
    return (
        <Secao>
            <Titulo>Posição relativa</Titulo>
            <Paragrafo>
                Duas figuras no espaço podem se cruzar, ser paralelas, coincidir, ou
                (no caso de duas retas) nem se tocar nem ser paralelas. Nesta seção
                vemos como decidir cada caso com contas de vetores. As ferramentas
                são as das seções anteriores: paralelismo (múltiplo de vetor),
                produto escalar, produto vetorial e produto misto.
            </Paragrafo>

            {/* ============================ RETAS ============================ */}
            <Subtitulo>1. Entre duas retas</Subtitulo>
            <Paragrafo>
                Sejam r: A₁ + t·v₁ e s: A₂ + u·v₂. Há quatro casos:
            </Paragrafo>
            <View style={s.grade}>
                <Mini
                    titulo="Concorrentes"
                    desenho={(p) => (
                        <>
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[1, 1, 1]} t0={-1.2} t1={1.2} cor={cores.azul} />
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[1, -1, 0.5]} t0={-1.2} t1={1.2} cor={cores.laranja} />
                            <Pt3 p={p} em={[0, 0, 0]} cor={cores.vermelho} r={5} />
                        </>
                    )}
                />
                <Mini
                    titulo="Paralelas"
                    desenho={(p) => (
                        <>
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[1, 1, 0.5]} t0={-1.3} t1={1.3} cor={cores.azul} />
                            <Reta3 p={p} ponto={[0, 1.2, -0.6]} dir={[1, 1, 0.5]} t0={-1.3} t1={1.0} cor={cores.laranja} />
                        </>
                    )}
                />
                <Mini
                    titulo="Reversas"
                    desenho={(p) => (
                        <>
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[1, 0, 0]} t0={-1.5} t1={1.5} cor={cores.azul} />
                            <Reta3 p={p} ponto={[0, 0, 1]} dir={[0, 1, 0]} t0={-1.5} t1={1.5} cor={cores.laranja} />
                            <Seg3 p={p} de={[0, 0, 0]} para={[0, 0, 1]} cor={cores.vermelho} tracejado />
                        </>
                    )}
                />
                <Mini
                    titulo="Coincidentes"
                    desenho={(p) => (
                        <>
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[1, 1, 1]} t0={-1.2} t1={1.2} cor={cores.azul} espessura={5} />
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[1, 1, 1]} t0={-1.2} t1={1.2} cor={cores.laranja} espessura={2} tracejado />
                        </>
                    )}
                />
            </View>
            <Paragrafo>
                Reversas são retas que não são paralelas e também não se cruzam. Só
                existem no espaço, não no plano. As reversas não ficam no mesmo
                plano.
            </Paragrafo>

            <Caixa tipo="teorema" titulo="Como decidir">
                <Paragrafo>
                    <Forte>Passo 1.</Forte> Compare v₁ e v₂. São paralelos (um é
                    múltiplo do outro)?
                </Paragrafo>
                <Paragrafo>
                    <Forte>Passo 2.</Forte> Se paralelos: verifique se A₁ pertence a
                    s. Se sim, coincidentes. Se não, paralelas distintas.
                </Paragrafo>
                <Paragrafo>
                    <Forte>Passo 3.</Forte> Se não paralelos: calcule o produto misto
                    [v₁, v₂, A₁A₂] (determinante dos três vetores). Se for 0, as
                    retas são coplanares e se cruzam: concorrentes. Se for diferente
                    de 0, são reversas.
                </Paragrafo>
            </Caixa>
            <Arvore
                no={{
                    texto: "v₁ é paralelo a v₂?",
                    filhos: [
                        {
                            rotulo: "Sim",
                            no: {
                                texto: "A₁ pertence a s?",
                                filhos: [
                                    { rotulo: "Sim", no: { texto: "Coincidentes", cor: "verde" } },
                                    { rotulo: "Não", no: { texto: "Paralelas distintas", cor: "laranja" } },
                                ],
                            },
                        },
                        {
                            rotulo: "Não",
                            no: {
                                texto: "[v₁, v₂, A₁A₂] = 0 ?",
                                filhos: [
                                    { rotulo: "Sim", no: { texto: "Concorrentes", cor: "azul" } },
                                    { rotulo: "Não", no: { texto: "Reversas", cor: "vermelho" } },
                                ],
                            },
                        },
                    ],
                }}
            />

            <Paragrafo><Forte>Exemplo A.</Forte></Paragrafo>
            <Equacao>r: (1, 0, 2) + t(1, 1, 1)</Equacao>
            <Equacao>s: (0, −1, 1) + u(2, 1, 0)</Equacao>
            <Paragrafo>
                (1,1,1) e (2,1,0) não são múltiplos. A₁A₂ = (0,−1,1) − (1,0,2) =
                (−1,−1,−1). Como a terceira linha é o oposto da primeira, o
                determinante é 0: coplanares. Concorrentes. Ponto de encontro:
                igualando as coordenadas, 1 + t = 2u, t = −1 + u e 2 + t = 1. A
                última dá t = −1, então u = 0 e o ponto é (0, −1, 1).
            </Paragrafo>

            <Paragrafo><Forte>Exemplo B.</Forte></Paragrafo>
            <Equacao>r: (0, 0, 0) + t(1, 0, 0)</Equacao>
            <Equacao>s: (0, 0, 1) + u(0, 1, 0)</Equacao>
            <Paragrafo>
                Não paralelos. A₁A₂ = (0,0,1). O determinante de (1,0,0), (0,1,0),
                (0,0,1) é 1, diferente de 0. Reversas, como na miniatura.
            </Paragrafo>

            <Paragrafo><Forte>Exemplo C.</Forte></Paragrafo>
            <Equacao>r: (1, 2, 3) + t(1, −2, 2)</Equacao>
            <Equacao>s: (0, 0, 0) + u(2, −4, 4)</Equacao>
            <Paragrafo>
                v₂ = 2·v₁, paralelos. O ponto (1, 2, 3) está em s? Seria u = 1/2 pela
                primeira coordenada, que dá (1, −2, 2), diferente de (1, 2, 3).
                Não está: paralelas distintas.
            </Paragrafo>

            {/* ============================ PLANOS ============================ */}
            <Subtitulo>2. Entre dois planos</Subtitulo>
            <Paragrafo>
                Sejam π₁: a₁x + b₁y + c₁z = d₁ e π₂: a₂x + b₂y + c₂z = d₂, com normais
                n₁ e n₂.
            </Paragrafo>
            <View style={s.grade}>
                <Mini
                    titulo="Paralelos"
                    desenho={(p) => (
                        <>
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.5, 0, 0]} v={[0, 1.5, 0]} {...pl(cores.azul)} />
                            <Plano3 p={p} ponto={[0, 0, 1]} u={[1.5, 0, 0]} v={[0, 1.5, 0]} {...pl(cores.laranja)} />
                        </>
                    )}
                />
                <Mini
                    titulo="Secantes"
                    desenho={(p) => (
                        <>
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.4, 0, 0]} v={[0, 1.4, 0]} {...pl(cores.azul)} />
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.4, 0, 0]} v={[0, 0, 1.4]} {...pl(cores.laranja)} />
                            <Seg3 p={p} de={[-1.4, 0, 0]} para={[1.4, 0, 0]} cor={cores.vermelho} espessura={3} />
                        </>
                    )}
                />
                <Mini
                    titulo="Coincidentes"
                    desenho={(p) => (
                        <>
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.5, 0, 0]} v={[0, 1.5, 0]} {...pl(cores.azul)} />
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.1, 0, 0]} v={[0, 1.1, 0]} {...pl(cores.laranja)} />
                        </>
                    )}
                />
            </View>
            <Caixa tipo="teorema" titulo="Como decidir">
                <Paragrafo>
                    <Forte>Normais não paralelas</Forte> (n₁ não é múltiplo de n₂): os
                    planos são secantes e se cortam em uma reta, de direção n₁ × n₂.
                </Paragrafo>
                <Paragrafo>
                    <Forte>Normais paralelas</Forte>: se a quádrupla (a, b, c, d) de
                    um é múltipla da do outro, os planos coincidem. Se só (a, b, c) é
                    múltipla, mas d não acompanha, são paralelos distintos.
                </Paragrafo>
            </Caixa>

            <Paragrafo><Forte>Exemplos.</Forte></Paragrafo>
            <Tabela
                cabecalho={["Planos", "Resultado"]}
                pesos={[2.4, 1.6]}
                linhas={[
                    ["x + 2y − z = 3 e 2x + 4y − 2z = 6", "Coincidentes (tudo ×2)"],
                    ["x + 2y − z = 3 e 2x + 4y − 2z = 5", "Paralelos distintos"],
                    ["x + y + z = 1 e x − y = 0", "Secantes"],
                ]}
            />
            <Paragrafo>
                No terceiro caso, n₁ = (1,1,1) e n₂ = (1,−1,0). A reta de interseção
                tem direção n₁ × n₂ = (1, 1, −2). Um ponto: de x = y, tem-se
                2x + z = 1; escolhendo x = 0, sai y = 0 e z = 1. A reta é
                (0, 0, 1) + t(1, 1, −2).
            </Paragrafo>
            <Caixa tipo="info" titulo="Conexão com sistemas lineares">
                <Paragrafo>
                    Achar a interseção dos planos é resolver um sistema 2×3. Pelo
                    teorema de Rouché-Frobenius: p = q = 1 significa planos
                    coincidentes; p = 1 e q = 2, paralelos distintos; p = q = 2,
                    secantes em uma reta (1 variável livre).
                </Paragrafo>
            </Caixa>

            {/* ============================ RETA E PLANO ============================ */}
            <Subtitulo>3. Entre reta e plano</Subtitulo>
            <Paragrafo>
                Sejam r: A + t·v e π: n · X = d. A pergunta é como v se relaciona com
                a normal n.
            </Paragrafo>
            <View style={s.grade}>
                <Mini
                    titulo="Concorrentes"
                    desenho={(p) => (
                        <>
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.4, 0, 0]} v={[0, 1.4, 0]} {...pl(cores.azul)} />
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[0.5, 0.7, 1]} t0={-1.2} t1={1.4} cor={cores.laranja} />
                            <Pt3 p={p} em={[0, 0, 0]} cor={cores.vermelho} r={5} />
                        </>
                    )}
                />
                <Mini
                    titulo="Paralela"
                    desenho={(p) => (
                        <>
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.4, 0, 0]} v={[0, 1.4, 0]} {...pl(cores.azul)} />
                            <Reta3 p={p} ponto={[0, 0, 1]} dir={[1, 0.5, 0]} t0={-1.2} t1={1.2} cor={cores.laranja} />
                        </>
                    )}
                />
                <Mini
                    titulo="Contida"
                    desenho={(p) => (
                        <>
                            <Plano3 p={p} ponto={[0, 0, 0]} u={[1.4, 0, 0]} v={[0, 1.4, 0]} {...pl(cores.azul)} />
                            <Reta3 p={p} ponto={[0, 0, 0]} dir={[1, 0.6, 0]} t0={-1.1} t1={1.1} cor={cores.laranja} espessura={3} />
                        </>
                    )}
                />
            </View>
            <Caixa tipo="teorema" titulo="Como decidir">
                <Paragrafo>
                    <Forte>v · n ≠ 0:</Forte> a reta fura o plano em um único ponto
                    (concorrentes). Para achá-lo, substitua x, y, z da paramétrica na
                    equação do plano e resolva em t.
                </Paragrafo>
                <Paragrafo>
                    <Forte>v · n = 0:</Forte> a reta é paralela ao plano. Se A pertence
                    ao plano (n · A = d), a reta está contida nele. Senão, é paralela
                    distinta.
                </Paragrafo>
            </Caixa>

            <Paragrafo>
                <Forte>Exemplo 1.</Forte> r: (0,0,0) + t(1,1,1) e π: 2x − y + z = 4.
                v · n = 2 − 1 + 1 = 2, diferente de 0. Substituindo: 2t − t + t = 4,
                então t = 2 e o ponto é (2, 2, 2). Conferindo: 4 − 2 + 2 = 4 ✓.
            </Paragrafo>
            <Paragrafo>
                <Forte>Exemplo 2.</Forte> r: (1,0,2) + t(1,2,0) e o mesmo plano.
                v · n = 2 − 2 + 0 = 0. O ponto A = (1,0,2) dá 2 − 0 + 2 = 4 = d, então a
                reta está contida no plano.
            </Paragrafo>
            <Paragrafo>
                <Forte>Exemplo 3.</Forte> r: (0,0,0) + t(1,2,0) e o mesmo plano.
                v · n = 0, mas A = origem dá 0, diferente de 4. Paralela distinta.
            </Paragrafo>

            <Caixa titulo="Resumo" tipo="destaque">
                <Equacao>Retas: v₁ ∥ v₂? → coincidentes ou paralelas</Equacao>
                <Equacao>senão [v₁, v₂, A₁A₂] = 0 → concorrentes, ≠ 0 → reversas</Equacao>
                <Equacao>Planos: n₁ ∥ n₂? → coincidentes ou paralelos; senão secantes</Equacao>
                <Equacao>Reta e plano: v · n ≠ 0 → um ponto; = 0 → paralela ou contida</Equacao>
            </Caixa>

            <Subtitulo>Exercícios</Subtitulo>
            <Exercicio
                enunciado={["r: (1, 0, 0) + t(1, 2, 3)  e  s: (2, 2, 3) + u(2, 4, 6)", "Posição relativa?"]}
                dica="Os vetores são paralelos. O ponto (2, 2, 3) está em r?"
                gabarito="v₂ = 2v₁. Em r, (2,2,3) pede t = 1 e dá (2, 2, 3). Está em r, então as retas coincidem."
            />
            <Exercicio
                enunciado={["r: (0, 0, 0) + t(1, 1, 0)  e  s: (0, 0, 1) + u(1, −1, 0)", "Posição relativa?"]}
                gabarito="Não paralelos. A₁A₂ = (0, 0, 1). Determinante de (1,1,0), (1,−1,0), (0,0,1) = 1·(−1) − 1·1 = −2, diferente de 0. Reversas."
            />
            <Exercicio
                enunciado={["Planos 2x − y + 3z = 1 e 4x − 2y + 6z = 7."]}
                gabarito="Normais (2,−1,3) e (4,−2,6) são paralelas. 1·2 = 2, diferente de 7. Paralelos distintos."
            />
            <Exercicio
                enunciado={["Interseção da reta (1, 1, 1) + t(0, 1, 1) com o plano x + y + z = 6."]}
                gabarito="v · n = 0 + 1 + 1 = 2, diferente de 0. Substituindo: 1 + (1 + t) + (1 + t) = 6, logo t = 3/2 e o ponto é (1, 5/2, 5/2)."
            />
        </Secao>
    );
}

const s = StyleSheet.create({
    grade: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-around", marginVertical: 6 },
    mini: { width: 150, alignItems: "center", marginBottom: 8 },
    miniTitulo: { fontSize: 13, fontWeight: "700", color: cores.tinta, marginTop: -2 },
});

export default Relative_Positions;
