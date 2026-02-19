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

  const eseguiFetch = useCallback(debounce((query) => {
    fetch(`http://localhost:3333/products?search=${query}`)
      .then(res => res.json())
      .then(data => setProdotti(data))
      .catch(err => console.log(err))

    console.log("API call:", query)
  }, 300), [])

  useEffect(() => {
    eseguiFetch(query)
  }, [query])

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
                  <p>{prodotto.name}</p>
                </li>
              ))
            }
          </ul>
        </div>
      </main>

    </>
  )
}

export default App
