import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <main className="not-found">
      <h1>Page introuvable</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/catalogue" className="button">Retour au catalogue</Link>
    </main>
  );
}

export default NotFoundPage;
