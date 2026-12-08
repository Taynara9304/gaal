# Site de Álgebra Linear e Geometria Analítica

Estrutura (coloque `components/` e `sections/` lado a lado, por exemplo dentro de `src/`):

    components/        componentes reutilizáveis (texto, caixas, matrizes, figuras SVG)
    sections/
      index.ts         lista de capítulos e seções (para montar menu e navegação)
      linear_systems/  Gauss-Jordan, Rouché-Frobenius, inversa, adjunta
      vectors/         produto escalar e vetorial, retas, planos, posição relativa
      space/           subespaços, LI, base, coordenadas, autovalores, diagonalização
      conics/          visão geral, circunferência, elipse, hipérbole, parábola, translação

## Dependência nova

As figuras usam SVG:

    npx expo install react-native-svg        (projeto Expo)
    npm install react-native-svg             (React Native puro; depois, pod install no iOS)

## Como usar uma seção

    import Dot_Product from "./sections/vectors/Dot_Product";
    <Dot_Product />

Cada seção já traz seu próprio ScrollView (componente `Secao`).

## Componentes principais (`components/index.ts`)

Texto: Titulo, Subtitulo, Paragrafo, Forte, Equacao, Legenda, Lista, Expr, Frac
Blocos: Secao, Caixa (info | destaque | resultado | alerta | definicao | teorema),
        Passo, Exercicio (com dica e resposta), Stepper (−/+), Tabela, Arvore
Matrizes: Matriz, MatrizCorpo, Sequencia, Simbolo, Etapa
Figuras 2D: Plano + Seta, Seg, RetaInf, Pt, Rotulo, Curva, Arco, AnguloReto, Poli
Figuras 3D: Espaco3D + Seta3, Seg3, Reta3, Pt3, Rotulo3, Plano3, PlanoNormal3, Poli3
Cônicas: CorteCone
