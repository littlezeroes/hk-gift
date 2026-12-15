import runtime from "./runtime.json";
export const v15Runtime=runtime as typeof runtime & {searchUI:typeof runtime.searchUI & {liquidGlass:typeof runtime.searchUI.liquidGlass & {mode:'standard'}}};
