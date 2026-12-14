import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import FilmPage from './pages/FilmPage/FilmPage';
import PersonnagePage from './pages/PersonnagePage/PersonnagePage';
import NotFoundPage from './pages/NotFoundPage';
import { fetchFilms } from './ghibli-api';

function App() {
  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState('');
  const [realisateur, setRealisateur] = useState('');
  const [tri, setTri] = useState('titre');

  useEffect(() => {
    let ignore = false;
    async function loadFilms() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchFilms();
        if (!ignore) setFilms(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadFilms();
    return () => { ignore = true; };
  }, []);

  const realisateurs = [];
  films.forEach((f) => {
    if (!realisateurs.includes(f.director)) realisateurs.push(f.director);
  });
  realisateurs.sort();

  let filmsVisibles = films.filter((f) =>
    f.title.toLowerCase().includes(recherche.toLowerCase())
  );

  if (realisateur !== '') {
    filmsVisibles = filmsVisibles.filter((f) => f.director === realisateur);
  }

  if (tri === 'annee') {
    filmsVisibles.sort((a, b) => a.release_date - b.release_date);
  } else {
    filmsVisibles.sort((a, b) => (a.title > b.title ? 1 : -1));
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalogue">
          <Route index element={
            <CataloguePage
              films={filmsVisibles}
              isLoading={isLoading}
              error={error}
              recherche={recherche}
              onRechercheChange={setRecherche}
              realisateur={realisateur}
              onRealisateurChange={setRealisateur}
              realisateurs={realisateurs}
              tri={tri}
              onTriChange={setTri} />
          } />
          <Route path=":id" element={<FilmPage />} />
        </Route>
        <Route path="/personnages/:id" element={<PersonnagePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
