import { Link, NavLink } from 'react-router';

function Navbar() {
  return (
    <header>
      <Link to="/">Studio Ghibli</Link>
      <nav aria-label="Navigation principale">
        <ul>
          <li><NavLink to="/" end>Accueil</NavLink></li>
          <li><NavLink to="/catalogue">Catalogue</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
