import type { ComponentType } from "react";

import Gauss_Jordan from "./linear_systems/Gauss_Jordan";
import Rouche_Forbenius from "./linear_systems/Rouche_Forbenius";
import Inverse_Matrix from "./linear_systems/Inverse_Matrix";
import Adjugate_Matrix from "./linear_systems/Adjugate_Matrix";

import Dot_Product from "./vectors/Dot_Product";
import Cross_Product from "./vectors/Cross_Product";
import Lines from "./vectors/Lines";
import Planes from "./vectors/Planes";
import Relative_Positions from "./vectors/Relative_Positions";

import Vector_Spaces from "./space/Vector_Spaces";
import Linear_Independence from "./space/Linear_Independence";
import Basis_Dimension from "./space/Basis_Dimension";
import Coordinates from "./space/Coordinates";
import Eigen from "./space/Eigen";
import Diagonalization from "./space/Diagonalization";

import Conics_Intro from "./conics/Conics_Intro";
import Circle from "./conics/Circle";
import Ellipse from "./conics/Ellipse";
import Hyperbola from "./conics/Hyperbola";
import Parabola from "./conics/Parabola";
import Translation from "./conics/Translation";

export type SecaoInfo = {
    id: string;
    titulo: string;
    Componente: ComponentType;
};

export type Capitulo = {
    id: string;
    titulo: string;
    secoes: SecaoInfo[];
};

/** Índice do site: use para montar menus e a navegação entre seções. */
export const capitulos: Capitulo[] = [
    {
        id: "linear_systems",
        titulo: "Sistemas lineares e matriz inversa",
        secoes: [
            { id: "gauss_jordan", titulo: "Eliminação de Gauss-Jordan", Componente: Gauss_Jordan },
            { id: "rouche_frobenius", titulo: "Teorema de Rouché-Frobenius", Componente: Rouche_Forbenius },
            { id: "inverse_matrix", titulo: "Matriz inversa", Componente: Inverse_Matrix },
            { id: "adjugate_matrix", titulo: "Matriz adjunta e inversa", Componente: Adjugate_Matrix },
        ],
    },
    {
        id: "vectors",
        titulo: "Vetores, retas e planos",
        secoes: [
            { id: "dot_product", titulo: "Produto escalar, norma e ângulo", Componente: Dot_Product },
            { id: "cross_product", titulo: "Produto vetorial", Componente: Cross_Product },
            { id: "lines", titulo: "Equações da reta", Componente: Lines },
            { id: "planes", titulo: "Equações do plano", Componente: Planes },
            { id: "relative_positions", titulo: "Posição relativa", Componente: Relative_Positions },
        ],
    },
    {
        id: "space",
        titulo: "Espaços vetoriais",
        secoes: [
            { id: "vector_spaces", titulo: "Espaços e subespaços", Componente: Vector_Spaces },
            { id: "linear_independence", titulo: "Independência linear", Componente: Linear_Independence },
            { id: "basis_dimension", titulo: "Bases e dimensão", Componente: Basis_Dimension },
            { id: "coordinates", titulo: "Coordenadas e mudança de base", Componente: Coordinates },
            { id: "eigen", titulo: "Autovalores e autovetores", Componente: Eigen },
            { id: "diagonalization", titulo: "Diagonalização", Componente: Diagonalization },
        ],
    },
    {
        id: "conics",
        titulo: "Cônicas",
        secoes: [
            { id: "conics_intro", titulo: "Visão geral", Componente: Conics_Intro },
            { id: "circle", titulo: "Circunferência", Componente: Circle },
            { id: "ellipse", titulo: "Elipse", Componente: Ellipse },
            { id: "hyperbola", titulo: "Hipérbole", Componente: Hyperbola },
            { id: "parabola", titulo: "Parábola", Componente: Parabola },
            { id: "translation", titulo: "Translação de cônicas", Componente: Translation },
        ],
    },
];
