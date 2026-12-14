import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import NotFoundPage from '../NotFoundPage';
import './PersonnagePage.css';
import { fetchPerson, fetchFilm } from '../../ghibli-api';

function PersonnagePage() {
  const { id } = useParams();
  const [personnage, setPersonnage] = useState(null);
  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function loadPersonnage() {
      try {
        setIsLoading(true);
        setError(null);
        setNotFound(false);
        const personData = await fetchPerson(id);

        const filmsData = [];
        for (const url of personData.films) {
          const filmId = url.split('/').pop();
          filmsData.push(await fetchFilm(filmId));
        }

        if (ignore) return;
        setPersonnage(personData);
        setFilms(filmsData);
      } catch (err) {
        if (ignore) return;
        if (err.response?.status === 404) setNotFound(true);
        else setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadPersonnage();
    return () => { ignore = true; };
  }, [id]);

  if (notFound) return <NotFoundPage />;

  return (
    <main>
      <Link to="/catalogue" className="back">Retour au catalogue</Link>
      {isLoading ? (
        <Loader message="Chargement du personnage..." />
      ) : error ? (
        <ErrorMessage titre="Impossible de charger le personnage" message={error} />
      ) : (
        <PersonnageDetails personnage={personnage} films={films} />
      )}
    </main>
  );
}

function PersonnageDetails({ personnage, films }) {
  return (
    <article className="personnage">
      <h1>{personnage.name}</h1>

      <dl className="facts">
        <dt>Genre</dt>
        <dd>{personnage.gender}</dd>

        <dt>Âge</dt>
        <dd>{personnage.age || 'Inconnu'}</dd>

        <dt>Yeux</dt>
        <dd>{personnage.eye_color}</dd>

        <dt>Cheveux</dt>
        <dd>{personnage.hair_color}</dd>
      </dl>

      <h2>Films</h2>
      <ul className="chips">
        {films.map((f) => (
          <li key={f.id}>
            <Link to={`/catalogue/${f.id}`}>{f.title}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default PersonnagePage;
