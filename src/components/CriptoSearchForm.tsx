import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { currencies } from "../data";
import { useCriptoStore } from "../store";
import type { Pair } from "../types";
import ErrorMessage from "./ErrorMessage";

export default function CriptoSearchForm() {
    const criptCurrencies = useCriptoStore((state) => state.criptoCurrencies)
    const fetchData = useCriptoStore((state) => state.fetchData)
    const [pair, setPair] = useState<Pair>({
        currency: '',
        criptoCurrency: ''
    })
    const [error, setError] = useState('')

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setPair({
            ...pair,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (Object.values(pair).includes('')) {
            setError('Todos los campos son obligatorios');
            return;
        }
        fetchData(pair);

        // Consultar la API con los datos del form
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            {error && <ErrorMessage>{error}</ErrorMessage>}
            <div className="field">
                <label htmlFor="currency">Moneda:</label>
                <select name="currency" id="currency" onChange={handleChange}>
                    <option value="">-- Selecciona tu moneda --</option>
                    {
                        currencies.map(currency => (
                            <option key={currency.code} value={currency.code}>{currency.name}</option>
                        ))
                    }
                </select>
            </div>
            <div className="field">
                <label htmlFor="criptoCurrency">Criptomoneda:</label>
                <select name="criptoCurrency" id="criptoCurrency" onChange={handleChange}>
                    <option value="">-- Selecciona tu Criptomoneda --</option>
                    {
                        criptCurrencies.map(criptoCurrency => (
                            <option key={criptoCurrency.SYMBOL} value={criptoCurrency.SYMBOL}>{criptoCurrency.NAME}</option>
                        ))
                    }
                </select>
            </div>
            <input type="submit" value="Cotizar" />
        </form>
    )
}
