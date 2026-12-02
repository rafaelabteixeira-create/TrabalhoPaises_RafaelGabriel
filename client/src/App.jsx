import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    fetchPaises();
  }, []);

  async function fetchPaises() {
    try {
      setLoading(true);
      setErro("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Erro ao obter os países.");
      }

      const data = await response.json();
      setPaises(data);
    } catch (error) {
      setErro("Não foi possível ligar ao servidor. Verifica se o Express está ativo.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>World Collection</h1>
        <p>A minha coleção de países</p>
      </header>

      <main>
        <h2>Lista de Países</h2>

        {loading && <p>A carregar países...</p>}

        {erro && (
          <div className="error">
            <p>{erro}</p>
            <button onClick={fetchPaises}>Tentar novamente</button>
          </div>
        )}

        {!loading && !erro && paises.length === 0 && (
          <p>Ainda não existem países na coleção.</p>
        )}

        <div className="paises-lista">
          {paises.map((pais) => (
            <div className="pais-card" key={pais.id}>
              <h3>{pais.nome}</h3>
              <p>Capital: {pais.capital}</p>
              <p>Continente: {pais.continente}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


export default App
