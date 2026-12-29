import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './Navbar.css';

import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, signOut } = useAuth();
  const { cartCount, wishlistCount } = useStore();

  // Wishlist count will be wired in Stage 8


  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            MD
          </span>
          <span className="brand-text">
            MONODESK<span className="brand-dot">.</span>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'navbar-link active' : 'navbar-link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <Link
            to="/wishlist"
            className="nav-icon-btn"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="nav-badge">{wishlistCount}</span>
            )}
          </Link>

          <Link
            to="/cart"
            className="nav-icon-btn"
            aria-label={`Shopping cart (${cartCount} items)`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className={cartCount > 0 ? 'nav-badge active' : 'nav-badge'}>
              {cartCount}
            </span>
          </Link>

          <button
            type="button"
            className="navbar-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={mobileMenuOpen ? 'burger-line open' : 'burger-line'}
            />
            <span
              className={mobileMenuOpen ? 'burger-line open' : 'burger-line'}
            />
          </button>
        </div>
        <div className="nav-auth">
          {user ? (
          <>
            <span className="nav-user-email" title={user.email}>
              {user.email.split('@')[0]}
            </span>
            <button type="button" onClick={signOut} className="nav-auth-btn">
              Sign Out
            </button>
          </>
           ) : (
          <Link to="/auth" className="nav-auth-btn">
            Sign In
          </Link>
            )}
          </div>
      </div>

            

      {mobileMenuOpen && (
        <nav className="navbar-mobile-menu" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'navbar-mobile-link active' : 'navbar-mobile-link'
              }
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="navbar-mobile-utils">
            <Link
              to="/wishlist"
              className="btn btn-outline mobile-util-btn"
              onClick={closeMenu}
            >
              Wishlist ({wishlistCount})
            </Link>
            <Link
              to="/cart"
              className="btn btn-primary mobile-util-btn"
              onClick={closeMenu}
            >
              Cart ({cartCount})
            </Link>
            
          </div>
        </nav>)}

    </header>
  );
}