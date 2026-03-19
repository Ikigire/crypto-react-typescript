import { create } from "zustand";
import type { CriptoCurrency, CryptoPrice, Pair } from "./types";
import { devtools } from "zustand/middleware";
import { fetchCriptoPrice, getCiptos } from "./services/CriptoService";

type CriptoStore = {
    criptoCurrencies: CriptoCurrency[],
    result: CryptoPrice,
    loading: boolean,
    fetchCriptos: () => Promise<void>,
    fetchData: (pari: Pair) => Promise<void>
}



export const useCriptoStore = create<CriptoStore>()(devtools(
    (set) => ({
        criptoCurrencies: [],
        result: {} as CryptoPrice,
        loading: false,
        fetchCriptos: async () => {
            const { LIST: criptoCurrencies } = await getCiptos();
            set(() => ({criptoCurrencies}));
        },
        fetchData: async (pair: Pair) => {
            set(() => ({loading: true}));
            const result = await fetchCriptoPrice(pair);
            set(() => ({result, loading: false}));
        }
    })
)
)