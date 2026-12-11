import Brand from "../common/Brand";
import Icon from "../common/Icon";
import { Link } from "react-router-dom";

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
            <Link className="header-action account-action" to="/login">
              <Icon name="user" />
              <span>
                <strong>Account</strong>
              </span>
            </Link>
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
              <span>
                <strong>View cart</strong>
              </span>
            </button>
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
          <Link
            className="category-nav"
            to="/categories"
            onClick={() => {
              onBrowse();
              closeMenu();
            }}
          >
            <Icon name="menu" size={18} /> Shop by category{" "}
            <Icon name="down" size={15} />
          </Link>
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
