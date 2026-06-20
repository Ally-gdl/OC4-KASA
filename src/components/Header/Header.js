import { NavLink } from 'react-router-dom';
import logo from '../../assets/logo.svg';

import './Header.scss';

function Header() {
  return (
    <header className="header">

      <NavLink to="/">
        <img src={logo} alt="Kasa" className="header__logo" />
      </NavLink>

      <nav className="header__nav">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'header__nav-link header__nav-link--active' : 'header__nav-link'
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? 'header__nav-link header__nav-link--active' : 'header__nav-link'
          }
        >
          About
        </NavLink>

      </nav>
    </header>
  );
}

export default Header;
