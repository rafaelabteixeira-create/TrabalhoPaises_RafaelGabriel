import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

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
    <div>
      <h1>World Collection</h1>
      <p></p>
    </div>
  );
}


export default App
