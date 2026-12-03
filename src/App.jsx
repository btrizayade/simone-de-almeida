import { Routes, Route } from "react-router";

import Header from "./components/Header";
import Hero from "./sections/Hero";

function PlaceholderPage({ title }) {
  return (
    <main className="placeholder-section">
      <h1>{title}</h1>
    </main>
  );
}

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route
          path="/mestrado"
          element={<PlaceholderPage title="Mestrado" />}
        />
        <Route
          path="/projetos"
          element={<PlaceholderPage title="Projetos" />}
        />
        <Route
          path="/midia"
          element={<PlaceholderPage title="Mídia" />}
        />
        <Route
          path="/publicacoes"
          element={<PlaceholderPage title="Publicações" />}
        />
        <Route
          path="/curriculo"
          element={<PlaceholderPage title="Currículo" />}
        />
        <Route
          path="/contatos"
          element={<PlaceholderPage title="Contatos" />}
        />
      </Routes>
    </>
  );
}

export default App;