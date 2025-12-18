// mern-frontend/src/Nav.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductStyles.css';

function Nav() {
  return (
    <header className="nav-bar">
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/" className="brand-name">
            <span className="logo-mark">S</span>
            <span className="brand-text">S-Shop</span>
          </Link>
        </div>

        <div className="nav-center">
          <div className="nav-search">
            <input
              type="search"
              placeholder="Search products, categories..."
              className="search-input"
              aria-label="Search products"
            />
          </div>
        </div>

        <div className="nav-links-right">
          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/contect" className="nav-link">
            Contact
          </Link>

          <Link to="/cart" className="nav-link cart-link">
            Cart <span className="cart-badge" aria-hidden>0</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Nav;