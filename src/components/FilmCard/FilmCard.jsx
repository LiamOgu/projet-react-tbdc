import { Link } from 'react-router';
import './FilmCard.css';

function FilmCard({ id, title, image, director, releaseDate, rtScore }) {
  return (
    <article className="card">
      <img src={image} alt="" loading="lazy" width="600" height="900" />
      <div className="card-body">
        <h2>
          <Link to={`/catalogue/${id}`}>{title}</Link>
        </h2>
        <p>{releaseDate} - {director}</p>
        <p className="score">Note {rtScore}/100</p>
      </div>
    </article>
  );
}

export default FilmCard;
