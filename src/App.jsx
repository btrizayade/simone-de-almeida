import { useEffect, useRef } from "react";
import { Link, Route, Routes, useLocation } from "react-router";

import Header from "./components/Header";

import Hero from "./sections/Hero";
import Masters from "./sections/Masters";
import Projects from "./sections/Projects";
import Media from "./sections/Media";
import Publications from "./sections/Publications";
import Curriculum from "./sections/Curriculum";
import Contacts from "./sections/Contacts";

function handleSkipLink(event) {
  event.preventDefault();

  const mainContent = document.getElementById("main-content");

  if (!mainContent) {
    return;
  }

  mainContent.focus({ preventScroll: true });
  mainContent.scrollIntoView({ block: "start" });
}

function RouteFocusManager() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    if (previousPath.current === location.pathname) {
      return;
    }

    previousPath.current = location.pathname;

    const mainContent = document.getElementById("main-content");

    if (!mainContent) {
      return;
    }

    mainContent.focus({ preventScroll: true });
    mainContent.scrollIntoView({ block: "start" });
  }, [location.pathname]);

  return null;
}

function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <h1>Página não encontrada</h1>

      <p>
        A página que você está procurando não existe ou
        não está disponível.
      </p>

      <Link to="/">
        Voltar para a página inicial
      </Link>
    </main>
  );
}

function App() {
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={handleSkipLink}
      >
        Pular para o conteúdo principal
      </a>

      <Header />

      <RouteFocusManager />

      <Routes>
        <Route
          path="/"
          element={
            <main id="main-content" tabIndex={-1}>
              <Hero />
            </main>
          }
        />

        <Route
          path="/mestrado"
          element={<Masters />}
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
          element={<Curriculum />}
        />

        <Route
          path="/contatos"
          element={<Contacts />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  );
}

export default App;