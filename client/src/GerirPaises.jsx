
import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000";

function GerirPaises({ voltar }) {
    const [paises, setPaises] = useState([]);
    const [nome, setNome] = useState("");
    const [capital, setCapital] = useState("");
    const [continente, setContinente] = useState("");
    const [sigla, setSigla] = useState("");

    const [mensagem, setMensagem] = useState("");

    async function fetchPaises() {
        try {
            const response = await fetch(`${API_URL}/paises`);
            const data = await response.json();
            setPaises(data);
        } catch (error) {
            setMensagem("Erro ao carregar países.");
        }
    }

    useEffect(() => {
        fetchPaises();
    }, []);

    async function adicionarPais(e) {
        e.preventDefault();
        setMensagem("");

        try {
            const response = await fetch(`${API_URL}/criar`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome,
                    capital,
                    continente,
                    sigla
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setMensagem(data.mensagem);
                return;
            }

            setMensagem(data.mensagem);

            setNome("");
            setCapital("");
            setContinente("");
            setSigla("");

            fetchPaises();

        } catch (error) {
            setMensagem("Erro ao comunicar com o servidor.");
        }
    }

    async function apagarPais(id) {
        const confirmar = window.confirm(
            "Tens a certeza que queres apagar este país?"
        );

        if (!confirmar) return;

        try {
            const response = await fetch(`${API_URL}/apagar`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id })
            });

            const data = await response.json();

            setMensagem(data.mensagem);

            if (response.ok) {
                fetchPaises();
            }

        } catch (error) {
            setMensagem("Erro ao comunicar com o servidor.");
        }
    }

    return (
        <div className="gerir-paises">

            <header>
                <h1>Gerir Países</h1>
                <p>Adiciona ou remove países da tua coleção.</p>

            </header>

            <main>
                <div className="centrar">
                    <button onClick={voltar}>
                        Voltar à Página Principal
                    </button>
                    </div>
                <section>
                    <h2>Adicionar País</h2>

                    <form onSubmit={adicionarPais}>

                        <input
                            type="text"
                            placeholder="Nome do país"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Capital"
                            value={capital}
                            onChange={(e) => setCapital(e.target.value)}
                            required
                        />

                        <select
                            value={continente}
                            onChange={(e) => setContinente(e.target.value)}
                            required
                        >
                            <option value="">Selecionar continente</option>
                            <option value="Europa">Europa</option>
                            <option value="Ásia">Ásia</option>
                            <option value="África">África</option>
                            <option value="América do Norte">América do Norte</option>
                            <option value="América do Sul">América do Sul</option>
                            <option value="Oceânia">Oceânia</option>
                            <option value="Antártida">Antártida</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Sigla (ex: PT)"
                            value={sigla}
                            onChange={(e) => setSigla(e.target.value.toUpperCase())}
                            maxLength="2"
                            required
                        />

                        <button type="submit">
                            Adicionar País
                        </button>

                    </form>

                    {mensagem && <p>{mensagem}</p>}
                </section>

                <section>
                    <h2>Remover Países</h2>

                    <div className="paises-lista">

                        {paises.map((pais) => (
                            <div className="pais-card" key={pais.id}>

                                <img
                                    className="bandeira"
                                    src={pais.bandeira}
                                    alt={`Bandeira de ${pais.nome}`}
                                />

                                <h3>{pais.nome}</h3>
                                <p>Capital: {pais.capital}</p>
                                <p>Continente: {pais.continente}</p>

                                <button
                                    onClick={() => apagarPais(pais.id)}
                                >
                                    Apagar País
                                </button>

                            </div>
                        ))}

                    </div>
                </section>

            </main>
        </div>
    );
}

export default GerirPaises;
