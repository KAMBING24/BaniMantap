// Deklarasi tipe untuk dapil-map.js (kode peta asli web N8N)
export type SorotanPeta = Record<string, { label: string; value: string; detail: string }[]>;
export declare function initDapilMap(maplibregl: unknown, sorotan?: SorotanPeta): (() => void) | undefined;
