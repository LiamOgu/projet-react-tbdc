import { Link } from 'react-router';

function HomePage() {
  return (
    <main>
      <h1>Les films du Studio Ghibli</h1>
      <p>
        Parcourez les films du studio, leurs personnages et leurs lieux.
      </p>
      <Link to="/catalogue">Voir le catalogue</Link>
    </main>
  );
}

export default HomePage;
