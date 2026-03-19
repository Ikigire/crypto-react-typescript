import { useEffect } from "react"
import CriptoSearchForm from "./components/CriptoSearchForm"
import { useCriptoStore } from "./store"
import CryptoPriceDisplay from "./components/CryptoPriceDisplay"

function App() {
  const fetchCriptos = useCriptoStore((state) => state.fetchCriptos)
  useEffect(() => {
    fetchCriptos()
  })
  
  return (
    <>
      <div className="container">
        <h1 className="app-title">Cotizador de <span>Criptomonedas</span></h1>
      
        <div className="content">
          <CriptoSearchForm />
          <CryptoPriceDisplay />
        </div>      
      </div> 
    </>
  )
}

export default App
