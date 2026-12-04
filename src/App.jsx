
import { Routes, Route } from "react-router";

import Header from "./components/Header";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Media from "./sections/Media";
import Publications from "./sections/Publications";

function PlaceholderPage({ title }) {
  return (
    <main id="main-content" className="placeholder-section">
      <h1>{title}</h1>
    </main>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo principal
      </a>

      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <main id="main-content">
              <Hero />
            </main>
          }
        />

        <Route
          path="/mestrado"
          element={<PlaceholderPage title="Mestrado" />}
        />

        <Route
          path="/projetos"
          element={<Projects />}
        />

        <Route
          path="/midia"
          element={<Media />}
        />

        <Route
          path="/publicacoes"
          element={<Publications />}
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
