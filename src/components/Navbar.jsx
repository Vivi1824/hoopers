import React from 'react';
import { Heart, Search, Trophy } from 'lucide-react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <NavLink className="brand" to="/">
        <Trophy size={24} />
        <span>Hoopers</span>
      </NavLink>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">NBA Teams</NavLink>
        <NavLink to="/players">
          <Search size={18} />
          Players
        </NavLink>
        <NavLink to="/favorites">
          <Heart size={18} />
          Preferiti
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
