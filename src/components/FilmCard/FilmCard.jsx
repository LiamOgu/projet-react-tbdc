import { Link } from 'react-router';

function FilmCard({ id, title, director, releaseDate, rtScore }) {
  return (
    <article>
      <h2>
        <Link to={`/catalogue/${id}`}>{title}</Link>
      </h2>
      <p>{releaseDate} - {director}</p>
      <p>Note {rtScore}/100</p>
    </article>
  );
}

export default FilmCard;
