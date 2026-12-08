import { Platform } from "react-native";

export { cores, corFundo, corTexto } from "./cores";
export type { NomeCor } from "./cores";

export const MONO: string = Platform.select({
    ios: "Menlo",
    android: "monospace",
    default: "monospace",
}) as string;
