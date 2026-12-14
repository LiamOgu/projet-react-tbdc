import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import FilmPage from './pages/FilmPage/FilmPage';
import NotFoundPage from './pages/NotFoundPage';
import { fetchFilms } from './ghibli-api';

function App() {
  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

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

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalogue">
          <Route index element={
            <CataloguePage
              films={films}
              isLoading={isLoading}
              error={error} />
          } />
          <Route path=":id" element={<FilmPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
