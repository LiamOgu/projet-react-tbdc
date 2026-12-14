import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <main>
      <h1>Page introuvable</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/catalogue">Retour au catalogue</Link>
    </main>
  );
}

export default NotFoundPage;
