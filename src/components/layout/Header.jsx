import { useState,useEffect } from "react";
import Brand from "../common/Brand";
import Icon from "../common/Icon";
import { Link } from "react-router-dom";
import { categories } from "../../data/catalogue";


function SearchBar({ query, onQueryChange, onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <Icon name="search" size={19} />
      <input
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        aria-label="Search products"
        placeholder="Search products, brands, categories..."
      />
      <button type="submit" aria-label="Search">
        <Icon name="arrow" size={19} />
      </button>
    </form>
  );
}



function Header({
  query,
  onQueryChange,
  favoritesCount,
  cartCount,
  menuOpen,
  onMenuChange,
  onWishlist,
  onOpenCart,
  onSearch,
  onBrowse,
 }) {
  const [categoryOpen, setCategoryOpen] = useState(false);
const [hidden, setHidden] = useState(false);

useEffect(() => {
  const HIDE_AFTER = 180; // itna scroll hone par (hero ke paas) header chhup jaye
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y <= HIDE_AFTER) setHidden(false);
      else if (y > lastY + 4) setHidden(true); // neeche scroll
      else if (y < lastY - 4) setHidden(false); // upar scroll
      lastY = y;
      ticking = false;
    });
  };

  // Magnetic: mouse screen ke top edge par aaye to header wapas khinch aaye
  const onMouseMove = (event) => {
    if (event.clientY < 12) setHidden(false);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("mousemove", onMouseMove);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("mousemove", onMouseMove);
  };
}, []);

// Mobile menu ya category dropdown khula ho to header chhupna nahi chahiye
const hideHeader = hidden && !menuOpen && !categoryOpen;

  const closeMenu = () => onMenuChange(false);

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            Welcome to a healthier tomorrow{" "}
            <span className="utility-sparkle">✦</span>
          </span>
          <div>
            <Link to="/services/wholesale">Wholesale / B2B</Link>
            <Link to="/services/regulatory">Regulatory consultancy</Link>
            <Link to="/prescriptions">Prescription support</Link>
          </div>
        </div>
      </div>
      
      <header className="main-header">
        <div className="container header-inner">
          <Brand />
          <SearchBar
            query={query}
            onQueryChange={onQueryChange}
            onSearch={onSearch}
          />
          <div className="header-actions">
            {/* <Link className="header-action account-action" to="/login">
              <Icon name="user" />
              {/* <span>
                <strong>Account</strong>
              </span> 
            </Link> */}
            <button
              className="icon-action"
              aria-label={`View wishlist, ${favoritesCount} saved`}
              onClick={onWishlist}
            >
              <Icon name="heart" />
              {favoritesCount > 0 && (
                <span className="count">{favoritesCount}</span>
              )}
              
            </button>
            <button
              className="header-action cart-action"
              onClick={onOpenCart}
              aria-label={`Open cart, ${cartCount} items`}
            >
              <span className="cart-icon">
                <Icon name="bag" />
                <span className="count">{cartCount}</span>
              </span>
              
            </button>
            <Link className="login-button" to="/login" aria-label="Log in">
              <Icon name="lock" size={17} />
              <span>Log in</span>
            </Link>




            <button
              className="mobile-menu-button"
              onClick={() => onMenuChange(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
        <div className="container mobile-search">
          <SearchBar
            query={query}
            onQueryChange={onQueryChange}
            onSearch={onSearch}
          />
        </div>
      </header>
      <nav
        className={`nav-bar ${menuOpen ? "nav-open" : ""}`}
        aria-label="Main navigation"
      >
        <div className="container nav-inner">
          <div
            className="category-menu"
            onMouseEnter={() => setCategoryOpen(true)}
            onMouseLeave={() => setCategoryOpen(false)}
            onFocus={() => setCategoryOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setCategoryOpen(false);
              }
            }}
          >
            <Link
              className="category-nav"
              to="/categories"
              aria-haspopup="true"
              aria-expanded={categoryOpen}
              onClick={() => {
                onBrowse();
                closeMenu();
              }}
            >
              <Icon name="menu" size={18} /> Shop by category{" "}
              <span
                style={{
                  display: "inline-flex",
                  transition: "transform 0.3s ease",
                  transform: categoryOpen ? "rotateX(360deg)" : "rotateX(0deg)",
                }}
              >
                <Icon name={categoryOpen ? "up" : "down"} size={15} />
              </span>
            </Link>

            <ul className="category-submenu" role="menu">
              {categories.map((category) => (
                <li key={category.name} role="none">
                  <Link
                    role="menuitem"
                    className="category-submenu-item"
                    to={`/catalogue?category=${encodeURIComponent(
                      category.name
                    )}`}
                    onClick={() => {
                      onBrowse();
                      closeMenu();
                    }}
                  >
                    <span className={`submenu-icon tone-${category.color}`}>
                      <Icon name={category.icon} size={18} />
                    </span>
                    <span className="submenu-text">
                      <strong>{category.name}</strong>
                      <small>{category.detail}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="nav-links">
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
            <Link
              to="/catalogue"
              onClick={() => {
                onBrowse();
                closeMenu();
              }}
            >
              Shop products
            </Link>
            <Link to="/services/wholesale" onClick={closeMenu}>
              Wholesale & B2B
            </Link>
            <Link to="/services/regulatory" onClick={closeMenu}>
              Regulatory services
            </Link>
            <Link to="/resources" onClick={closeMenu}>
              Health resources
            </Link>
            <Link
              className="mobile-account-link"
              to="/login"
              onClick={closeMenu}
            >
              Sign in / Register
            </Link>
          </div>
          <Link className="nav-help" to="/prescriptions">
            <Icon name="support" size={18} /> Here for your health
          </Link>
        </div>
      </nav>
    </>
  );
}

export default Header;