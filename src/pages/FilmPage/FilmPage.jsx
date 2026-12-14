import { Link, useParams } from 'react-router';

function FilmPage() {
  const { id } = useParams();

  return (
    <main>
      <Link to="/catalogue">← Retour au catalogue</Link>
      <h1>Film {id}</h1>
    </main>
  );
}

export default FilmPage;
