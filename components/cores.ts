export const cores = {
    tinta: "#1B2A41",
    tintaSuave: "#4A5A72",
    fundo: "#F6F8FB",
    branco: "#FFFFFF",
    azul: "#2F5DA8",
    azulClaro: "#E3ECF9",
    linha: "#D3DBE8",
    grade: "#E6EBF3",
    verde: "#2E8B4F",
    verdeClaro: "#E4F4E8",
    laranja: "#D9822B",
    laranjaClaro: "#FFF1E0",
    vermelho: "#C0392B",
    vermelhoClaro: "#FBE7E4",
    roxo: "#7A4FB5",
    roxoClaro: "#EFE8F8",
    cinza: "#8895A7",
    cinzaClaro: "#E8ECF2",
} as const;

export type NomeCor = "azul" | "verde" | "laranja" | "vermelho" | "roxo" | "cinza";

export const corFundo: Record<NomeCor, string> = {
    azul: cores.azulClaro,
    verde: cores.verdeClaro,
    laranja: cores.laranjaClaro,
    vermelho: cores.vermelhoClaro,
    roxo: cores.roxoClaro,
    cinza: cores.cinzaClaro,
};

export const corTexto: Record<NomeCor, string> = {
    azul: cores.azul,
    verde: cores.verde,
    laranja: cores.laranja,
    vermelho: cores.vermelho,
    roxo: cores.roxo,
    cinza: cores.cinza,
};
