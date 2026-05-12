function debounce(callback, delay) {
  let timer;

  return (value) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(value);
    }, delay);
  };
}

import { useEffect, useState, useCallback } from "react"

function App() {

  const [query, setQuery] = useState("")

  const [prodotti, setProdotti] = useState([])

  const [prodottoSelezionato, setProdottoSelezionato] = useState(null)

  const eseguiFetch = useCallback(debounce((query) => {
    fetch(`http://localhost:3333/products?search=${query}`)
      .then(res => res.json())
      .then(data => setProdotti(data))
      .catch(err => console.log(err))

    console.log("API call:", query)
  }, 300), [])

  useEffect(() => {
    eseguiFetch(query)
  }, [query, eseguiFetch])

  const fetchDettaglioProdotto = async (id) => {
    try {
      const res = await fetch(`http://localhost:3333/products/${id}`)
      const data = await res.json()

      setProdottoSelezionato(data)
      setProdotti([])
    }
    catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <header>
        <h1 className="pt-1 pb-2 text-center">Campo di ricerca intelligente</h1>
      </header>

      <main className="bg-light vh-100">
        <div className="container">
          <input
            className="mt-4 mb-2"
            type="text"
            placeholder="Cerca..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="lista container p-0">
          <ul>
            {
              query && prodotti.map((prodotto) => (
                <li key={prodotto.id}>
                  <p onClick={() => fetchDettaglioProdotto(prodotto.id)}>{prodotto.name}</p>
                </li>
              ))
            }
          </ul>

          {prodottoSelezionato && (
            <div className="card">
              <h2>{prodottoSelezionato.name}</h2>
              <img src={prodottoSelezionato.image} />
              <p>{prodottoSelezionato.description}</p>
              <p>{prodottoSelezionato.price}</p>
            </div>
          )}
        </div>
      </main>

    </>
  )
}

export default App
