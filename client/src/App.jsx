import { useEffect, useState } from "react";
import "./App.css";
import GerirPaises from "./GerirPaises";

const API_URL = "http://localhost:3000/paises";

function App() {
  const [pagina, setPagina] = useState("inicio");

  const [paises, setPaises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Todas");
  const [pesquisa, setPesquisa] = useState("");
  const [erro, setErro] = useState("");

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
      setErro(
        "Não foi possível ligar ao servidor. Verifica se o Express está ativo."
      );
    } finally {
      setLoading(false);
    }
  }

  const continentes = [
    ...new Set(paises.map((pais) => pais.continente))
  ];

  const paisesVisiveis = paises.filter((pais) => {
    const correspondeContinente =
      filter === "Todas" || pais.continente === filter;

    const correspondePesquisa =
      pais.nome.toLowerCase().includes(pesquisa.toLowerCase());

    return correspondeContinente && correspondePesquisa;
  });

  useEffect(() => {
    fetchPaises();
  }, []);

  return (
    <div className="app">

      {pagina === "inicio" ? (

        <>
          <header>
            <h1>World Collection</h1>
            <p>A minha coleção de países</p>
          </header>

          <main>
            <h2>Lista de Países</h2>

            <button onClick={() => setPagina("gerir")}>
              Gerir Países
            </button>
            <p></p>
            <div className="barra-pesquisa">
              <input
                type="text"
                placeholder="Pesquisar país..."
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
              />
              </div>

            <div>
              <button onClick={() => setFilter("Todas")}>
                Todos
              </button>

              {continentes.map((continente) => (
                <button
                  key={continente}
                  onClick={() => setFilter(continente)}
                >
                  {continente}
                </button>
              ))}
            </div>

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
              {
                paisesVisiveis.filter(pais =>
                  pais.nome.toLowerCase().includes(pesquisa.toLowerCase())
                )
                  .map((pais) => (
                    <div className="pais-card" key={pais.id}>
                      <img
                        className="bandeira"
                        src={pais.bandeira}
                        alt={`Bandeira de ${pais.nome}`}
                      />
                      <h3>{pais.nome}</h3>
                      <p>Capital: {pais.capital}</p>
                      <p>Continente: {pais.continente}</p>
                    </div>
                  ))

              }
            </div>

          </main>
        </>

      ) : (

        <GerirPaises
          voltar={() => {
            setPagina("inicio");
            fetchPaises();
          }}
        />

      )}

    </div>
  );
}

export default App;
