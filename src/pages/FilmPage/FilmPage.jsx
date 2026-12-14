import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";
import NotFoundPage from "../NotFoundPage";
import "./FilmPage.css";
import { fetchFilm, fetchPeople, fetchLocations } from "../../ghibli-api";

function FilmPage() {
  const { id } = useParams();
  const [film, setFilm] = useState(null);
  const [personnages, setPersonnages] = useState([]);
  const [lieux, setLieux] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function loadFilm() {
      try {
        setIsLoading(true);
        setError(null);
        setNotFound(false);
        const filmData = await fetchFilm(id);
        const people = await fetchPeople();
        const locations = await fetchLocations();
        if (ignore) return;
        setFilm(filmData);
        setPersonnages(people.filter((p) => p.films.includes(filmData.url)));
        setLieux(locations.filter((l) => l.films.includes(filmData.url)));
      } catch (err) {
        if (ignore) return;
        if (err.response?.status === 404) setNotFound(true);
        else setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadFilm();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (notFound) return <NotFoundPage />;

  return (
    <main>
      <Link to="/catalogue" className="back">
        Retour au catalogue
      </Link>
      {isLoading ? (
        <Loader message="Chargement du film..." />
      ) : error ? (
        <ErrorMessage titre="Impossible de charger le film" message={error} />
      ) : (
        <FilmDetails film={film} personnages={personnages} lieux={lieux} />
      )}
    </main>
  );
}

function FilmDetails({ film, personnages, lieux }) {
  return (
    <article className="film">
      <img
        className="film-poster"
        src={film.image}
        alt={`Affiche de ${film.title}`}
        width="600"
        height="900"
      />

      <div>
        <h1>{film.title}</h1>
        <p className="film-original">
          {film.original_title} ({film.original_title_romanised})
        </p>
        <p className="film-description">{film.description}</p>

        <dl className="facts">
          <dt>Réalisation</dt>
          <dd>{film.director}</dd>

          <dt>Production</dt>
          <dd>{film.producer}</dd>

          <dt>Sortie</dt>
          <dd>{film.release_date}</dd>

          <dt>Durée</dt>
          <dd>{film.running_time} min</dd>

          <dt>Note Rotten Tomatoes</dt>
          <dd>{film.rt_score}/100</dd>
        </dl>

        <h2>Personnages</h2>
        {personnages.length === 0 ? (
          <p>Aucun personnage référencé.</p>
        ) : (
          <ul className="chips">
            {personnages.map((p) => (
              <li key={p.id}>
                <Link to={`/personnages/${p.id}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        )}

        <h2>Lieux</h2>
        {lieux.length === 0 ? (
          <p>Aucun lieu référencé.</p>
        ) : (
          <ul className="chips">
            {lieux.map((l) => (
              <li key={l.id}>{l.name}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default FilmPage;
