import './FilmGrid.css';
import FilmCard from '../FilmCard/FilmCard';
import Loader from '../Loader';
import ErrorMessage from '../ErrorMessage';

function FilmGrid({ films, isLoading, error }) {
  if (isLoading) return <Loader message="Chargement des films..." />;
  if (error) return <ErrorMessage titre="Impossible de charger les films" message={error} />;
  if (films.length === 0) return <p className="empty">Aucun film trouvé.</p>;
  return (
    <section className="grid">
      {films.map((film) => (
        <FilmCard
          key={film.id}
          id={film.id}
          title={film.title}
          image={film.image}
          director={film.director}
          releaseDate={film.release_date}
          rtScore={film.rt_score} />
      ))}
    </section>
  );
}

export default FilmGrid;
