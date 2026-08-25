import React, { useState, useEffect } from 'react';
import './Navbar.css';
import image from '../../assets/image.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const goHome = () => {
    setActive('home');
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setActive('home');
  }, []);

  const navItems = ['home', 'menu', 'services', 'offers'];

  return (
    <div className="navbar">
      <img
        src={image}
        className="image"
        alt="logo"
        onClick={goHome}
      />

      <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navItems.map((item) => (
          <li
            key={item}
            className={active === item ? 'active' : ''}
            onClick={() => scrollToSection(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </li>
        ))}
      </ul>

      <FontAwesomeIcon icon={faMagnifyingGlass} className="font" />

      <button onClick={() => scrollToSection('contact')}>Contact</button>

      <FontAwesomeIcon
        icon={menuOpen ? faXmark : faBars}
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      />
    </div>
  );
};

export default Navbar;