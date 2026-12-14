import { Link, NavLink } from 'react-router';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">FanBase Studio Ghibli</Link>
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
