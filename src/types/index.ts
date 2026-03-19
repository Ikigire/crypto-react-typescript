import {z} from 'zod';
import { criptoCurrencySchema, CryptoPriceEschema, currencySchema, pairSchema } from '../schemas/cripto-schema';

export type Currency = z.infer<typeof currencySchema>

export type CriptoCurrency = z.infer<typeof criptoCurrencySchema>;

export type Pair = z.infer<typeof pairSchema>;

export type CryptoPrice = z.infer<typeof CryptoPriceEschema>