<<<<<<< HEAD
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
=======
import { BrowserRouter, Routes, Route } from "react-router-dom";
import InicioPage from "./pages/inicio";
import LoginPage from "./pages/login";
import CadastroPage from "./pages/cadastro";
import MeusAnunciosPage from "./pages/meusAnunciosPage";
import DetalheAnuncio from "./pages/detalheAnuncio";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<InicioPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroPage />} />
        <Route path="/meus-anuncios" element={<MeusAnunciosPage />} />
        <Route path="/:slugId" element={<DetalheAnuncio />} />
      </Routes>
    </BrowserRouter>
>>>>>>> 351fe124212db69cf89d969003962795f51c5c94
  );
}
