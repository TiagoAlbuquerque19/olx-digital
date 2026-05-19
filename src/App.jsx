import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function carregarAnuncios() {
      setLoading(true);
      const response = await fetch(
        "https://dc-classificados.up.railway.app/api/anuncios/getAllAnuncios",
        { method: "GET" },
      );
      const anuncios = await response.json();
      setData(anuncios);

      setLoading(false);
    }
    carregarAnuncios();
  }, []);

  console.log(data);

  return (
    <div>
      <h1>Todos os anúncios</h1>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        data.map((item, idx) => {
          return (
            <div key={idx}>
              <h2>{item.titulo}</h2>
              <img src={item.imagem} alt={item.titulo} />
            </div>
          );
        })
      )}
    </div>
  );
}
