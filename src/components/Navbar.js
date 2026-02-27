import React from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' }
];

function Navbar() {
  return (
    <header className="top-nav-wrap">
      <nav className="top-nav">
        <a className="brand" href="#home" aria-label="Go to home">
          <span className="brand-mark">WL</span>
          <span>Wai Yan Moe Lwin</span>
        </a>
        <ul className="top-nav-links">
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
