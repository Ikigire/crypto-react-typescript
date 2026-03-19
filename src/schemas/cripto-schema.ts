import { z } from "zod";

export const currencySchema = z.object({
    code: z.string(),
    name: z.string()
})

export const criptoCurrencySchema = z.object({
    SYMBOL: z.string(),
    NAME: z.string(),
    LOGO_URL: z.string()
})

export const criptoCurrenciesResponseSchema = z.object({
    LIST: z.array(criptoCurrencySchema),
})

export const pairSchema = z.object({
    currency: z.string(),
    criptoCurrency: z.string()
})

export const CryptoPriceEschema = z.object({
    IMAGEURL: z.string(),
    PRICE: z.string(),
    HIGHDAY: z.string(),
    LOWDAY: z.string(),
    CHANGEPCT24HOUR: z.string(),
    LASTUPDATE: z.string()
});