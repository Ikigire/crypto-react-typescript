import axios from "axios";
import { criptoCurrenciesResponseSchema, CryptoPriceEschema } from "./../schemas/cripto-schema";
import type { Pair } from "../types";



export async function getCiptos() {
    const url = "https://data-api.coindesk.com/asset/v1/top/list?page=1&page_size=20&sort_by=CIRCULATING_MKT_CAP_USD&sort_direction=DESC&groups=ID,BASIC,SUPPLY,PRICE,MKT_CAP,VOLUME,CHANGE,TOPLIST_RANK&toplist_quote_asset=USD"

    const {data: {Data}} = await axios.get(url)
    const result = criptoCurrenciesResponseSchema.safeParse(Data);
    if (!result.success) {
        throw new Error("Failed to fetch criptos");
    }
    return result.data;
}

export async function fetchCriptoPrice(pair: Pair) {
    const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptoCurrency}&tsyms=${pair.currency}`;
    const { data: { DISPLAY } } = await axios.get(url);

    const result = CryptoPriceEschema.safeParse(DISPLAY[pair.criptoCurrency][pair.currency]);
    if (!result.success) {
        throw new Error("Failed to fetch cripto price");
    }
    return result.data;
}