import { servicePages } from "@/data/servicePages";
import { useState, useEffect, useRef } from "react";
import Brand from "../common/Brand";
import Icon from "../common/Icon";
import { Link, NavLink, useLocation } from "react-router-dom";
import { showWarning } from "@/utils/toast";
import LoginModal from "../modals/LoginModal";
import {
  FiHeart,
  FiMenu,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";

function SearchBar({
  query,
  onQueryChange,
  onSearch,
  inputClassName = "",
  className = "",
  placeholder = "Search medicines, supplements, devices...",
}) {
  function handleSubmit(event) {
    event.preventDefault();
    if (!query.trim()) {
      showWarning("Enter a product, brand, or category to search.");
      return;
    }
    onSearch();
  }

  return (
    <form
      className={`search-bar modern-search-bar ${className}`}
      role="search"
      onSubmit={handleSubmit}
    >
      <span className="modern-search-icon" aria-hidden="true">
        <FiSearch size={19} />
      </span>
      <input
        type="text"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        aria-label="Search products"
        placeholder={placeholder}
        className={`modern-search-input ${inputClassName}`}
      />
      {query && (
        <button
          type="button"
          className="modern-search-clear"
          onClick={() => onQueryChange("")}
          aria-label="Clear search"
        >
          <FiX size={16} />
        </button>
      )}
      <button
        type="submit"
        className="modern-search-submit"
        aria-label="Search products"
      >
        Search
      </button>
    </form>
  );
}

export default function Header({
  query,
  onQueryChange,
  onSearch,
  onWishlist,
  onOpenCart,
  onMenuChange,
  onBrowse,
  cartCount = 0,
  favoritesCount = 0,
  menuOpen = false,
}) {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavHidden, setIsNavHidden] = useState(false);
  const lastScrollY = useRef(0);
  const scrollDistance = useRef(0);
  const scrollLockUntil = useRef(0);
  const [servicesTabOpen, setServicesTabOpen] = useState(false);
  const [joinTabOpen, setJoinTabOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = Math.max(window.scrollY, 0);
      const scrollDelta = currentScrollY - lastScrollY.current;
      setIsScrolled(currentScrollY > 10);

      if (currentScrollY <= 10) {
        setIsNavHidden(false);
        scrollDistance.current = 0;
        scrollLockUntil.current = 0;
      } else if (lastScrollY.current <= 10) {
        scrollDistance.current = 0;
        scrollLockUntil.current = performance.now() + 260;
      } else if (performance.now() < scrollLockUntil.current) {
        scrollDistance.current = 0;
      } else {
        scrollDistance.current =
          Math.sign(scrollDistance.current) === Math.sign(scrollDelta)
            ? scrollDistance.current + scrollDelta
            : scrollDelta;

        if (scrollDistance.current > 14) {
          setIsNavHidden(true);
          scrollDistance.current = 0;
          scrollLockUntil.current = performance.now() + 320;
        } else if (scrollDistance.current < -14) {
          setIsNavHidden(false);
          scrollDistance.current = 0;
          scrollLockUntil.current = performance.now() + 320;
        }
      }

      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isNavHidden) {
      setServicesTabOpen(false);
      setJoinTabOpen(false);
    }
  }, [isNavHidden]);

  const closeAll = () => {
    if (menuOpen) onMenuChange(false);
    setServicesTabOpen(false);
    setJoinTabOpen(false);
  };

  return (
    <div
      className={`site-header-shell ${isScrolled ? "is-scrolled" : ""} ${
        isNavHidden ? "nav-hidden" : ""
      }`}
    >
      {/* Main Header - Sticky */}
      <div
        className={`site-header-main bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-lg" : "shadow-sm border-b border-neutral-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="site-header-row flex items-center justify-between gap-3 md:gap-6 h-16 md:h-20">
            {/* Left: Brand */}
            <div className="flex-shrink-0">
              <Brand />
            </div>

            {/* Center: Search Bar (Desktop) */}
            <SearchBar
              query={query}
              onQueryChange={onQueryChange}
              onSearch={onSearch}
              placeholder="Search medicines, brands, or wellness products"
              className="site-header-desktop-search"
            />

            {/* Right: User Actions */}
            <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
              {/* Mobile Search Toggle */}
              <div className="hidden sm:block md:hidden">
                <button
                  type="button"
                  className="mobile-search-toggle"
                  onClick={() => document.querySelector(".mobile-search-input")?.focus()}
                  aria-label="Focus product search"
                >
                  <FiSearch size={20} />
                </button>
              </div>

              {/* Wishlist */}
              <button
                type="button"
                className="site-header-icon-button relative p-2 md:p-2.5 text-neutral-700 rounded-lg"
                aria-label={`Wishlist, ${favoritesCount} saved`}
                onClick={onWishlist}
                title="Saved Items"
              >
                <FiHeart size={20} />
                {favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {favoritesCount > 9 ? "9+" : favoritesCount}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button
                type="button"
                className="site-header-icon-button relative p-2 md:p-2.5 text-neutral-700 rounded-lg"
                onClick={onOpenCart}
                aria-label={`Cart, ${cartCount} items`}
                title="Shopping Bag"
              >
                <FiShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-700 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>

              {/* Sign In Button - Opens Modal */}
              <button
                onClick={() => setLoginModalOpen(true)}
                className="hidden md:flex items-center gap-2 px-3 md:px-4 py-2 text-neutral-700 rounded-lg transition-all duration-200 font-medium text-sm header-sign-in-btn"
              >
                <FiUser size={19} />
                <span className="hidden lg:inline">Sign In</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                className="mobile-menu-button"
                onClick={() => onMenuChange(!menuOpen)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar - Collapsible */}
          <div className="mobile-search-row md:hidden py-2 border-t border-neutral-100">
            <SearchBar
              query={query}
              onQueryChange={onQueryChange}
              onSearch={onSearch}
              placeholder="Search products"
              inputClassName="mobile-search-input"
            />
          </div>
        </div>
      </div>

      {/* Navigation & Tabs Bar - Sticky */}
      <div className="site-header-nav bg-gradient-to-r from-neutral-50 to-green-50/30 border-b border-neutral-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="site-navigation-row flex items-center gap-0 h-14 md:h-16">
            {/* Left Navigation - Desktop Only */}
            <div className="hidden lg:flex items-center gap-0">
              {/* Home */}
              <NavLink
                to="/"
                  className={({ isActive }) =>
                    `site-navigation-link flex items-center gap-2 px-4 h-full font-medium text-xs transition-all no-underline smooth-scroll ${
                    isActive
                      ? "text-green-700 bg-green-100/40"
                      : "text-neutral-600 hover:text-green-700 hover:bg-green-100/40"
                  }`
                }
                onClick={closeAll}
              >
                <span>Home</span>
              </NavLink>

              {/* Products */}
              <NavLink
                to="/catalogue"
                data-active={pathname.startsWith("/products/")}
                className={({ isActive }) =>
                  `site-navigation-link flex items-center gap-2 px-4 h-full font-medium text-xs transition-all no-underline smooth-scroll ${
                    isActive || pathname.startsWith("/products")
                      ? "text-green-700 bg-green-100/40"
                      : "text-neutral-600 hover:text-green-700 hover:bg-green-100/40"
                  }`
                }
                onClick={() => {
                  onBrowse();
                  closeAll();
                }}
              >
                <span>Products</span>
              </NavLink>

              {/* Wholesale */}
              <NavLink
                to="/services/wholesale"
                className={({ isActive }) =>
                  `site-navigation-link flex items-center gap-2 px-4 h-full font-medium text-xs transition-all no-underline smooth-scroll ${
                    isActive
                      ? "text-green-700 bg-green-100/40"
                      : "text-neutral-600 hover:text-green-700 hover:bg-green-100/40"
                  }`
                }
                onClick={closeAll}
              >
                <span>Wholesale</span>
              </NavLink>

              {/* Regulatory */}
              <NavLink
                to="/services/regulatory"
                className={({ isActive }) =>
                  `site-navigation-link flex items-center gap-2 px-4 h-full font-medium text-xs transition-all no-underline smooth-scroll ${
                    isActive
                      ? "text-green-700 bg-green-100/40"
                      : "text-neutral-600 hover:text-green-700 hover:bg-green-100/40"
                  }`
                }
                onClick={closeAll}
              >
                <span>Regulatory</span>
              </NavLink>

              {/* Resources */}
              <NavLink
                to="/resources"
                className={({ isActive }) =>
                  `site-navigation-link flex items-center gap-2 px-4 h-full font-medium text-xs transition-all no-underline smooth-scroll ${
                    isActive
                      ? "text-green-700 bg-green-100/40"
                      : "text-neutral-600 hover:text-green-700 hover:bg-green-100/40"
                  }`
                }
                onClick={closeAll}
              >
                <span>Resources</span>
              </NavLink>

              {/* Spacer */}
              <div className="flex-1"></div>
            </div>

            {/* Center Tabs - Desktop Only */}
            <div className="hidden lg:flex items-center gap-0">
              {/* Our Presence Tab */}
              <Link
                to="/#our-presence"
                className="site-navigation-link flex items-center gap-2 px-4 h-full text-neutral-600 font-medium text-xs transition-all no-underline smooth-scroll"
                onClick={(e) => e.preventDefault()}
              >
                <span>Presence</span>
              </Link>

              {/* Services Tab */}
              <div
                className="flex h-full relative"
                onPointerEnter={event => {
                  if (event.pointerType === "mouse") setServicesTabOpen(true)
                }}
                onPointerLeave={event => {
                  if (event.pointerType === "mouse") setServicesTabOpen(false)
                }}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesTabOpen(false)
                }}
                onKeyDown={event => {
                  if (event.key === "Escape") {
                    event.currentTarget.querySelector("button").focus()
                    setServicesTabOpen(false)
                  }
                }}
              >
                <button
                  aria-expanded={servicesTabOpen}
                  onClick={event => {
                    if (event.detail === 0 || event.nativeEvent.pointerType !== "mouse") {
                      setServicesTabOpen(open => !open)
                    }
                  }}
                  className={`site-navigation-dropdown-toggle flex items-center gap-2 px-4 border-none bg-transparent font-medium text-xs transition-all cursor-pointer smooth-scroll ${
                    servicesTabOpen
                      ? "text-green-700 bg-green-100/40"
                      : "text-neutral-600 hover:text-green-700 hover:bg-green-100/40"
                  }`}
                >
                  <span>Services</span>
                  <Icon name="down" size={20} />
                </button>

                {/* Services Dropdown */}
                {servicesTabOpen && (
                  <div className="absolute top-full right-0 mt-0 w-96 bg-white rounded-lg shadow-xl border border-neutral-200 p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="space-y-3">
                      {/* Product Categories Section */}
                      <div>
                        <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wide mb-2">
                          Product Categories
                        </h4>
                        <div className="space-y-2">
                          <Link
                            to="/services/pharma" onClick={closeAll}
                            className="flex gap-2 items-start p-2 rounded-lg hover:bg-green-50 transition-all text-neutral-700 no-underline group"
                          >
                            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded flex items-center justify-center group-hover:bg-green-200 transition-colors">
                              <Icon
                                name="pills"
                                size={14}
                                className="text-green-700"
                              />
                            </div>
                            <div className="text-xs">
                              <strong className="block">Pharma</strong>
                              <small className="text-neutral-500">
                                Prescription
                              </small>
                            </div>
                          </Link>
                          <Link
                            to="/services/supplements" onClick={closeAll}
                            className="flex gap-2 items-start p-2 rounded-lg hover:bg-green-50 transition-all text-neutral-700 no-underline group"
                          >
                            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded flex items-center justify-center group-hover:bg-green-200 transition-colors">
                              <Icon
                                name="leaf"
                                size={14}
                                className="text-green-700"
                              />
                            </div>
                            <div className="text-xs">
                              <strong className="block">Supplements</strong>
                              <small className="text-neutral-500">
                                Vitamins
                              </small>
                            </div>
                          </Link>
                          <Link
                            to="/services/medical-devices" onClick={closeAll}
                            className="flex gap-2 items-start p-2 rounded-lg hover:bg-green-50 transition-all text-neutral-700 no-underline group"
                          >
                            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded flex items-center justify-center group-hover:bg-green-200 transition-colors">
                              <Icon
                                name="shield"
                                size={14}
                                className="text-green-700"
                              />
                            </div>
                            <div className="text-xs">
                              <strong className="block">Medical Devices</strong>
                              <small className="text-neutral-500">
                                Healthcare equipment
                              </small>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Consultancy Section */}
                      <div>
                        <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wide mb-2">
                          Consultancy
                        </h4>
                        <div className="space-y-2">
                          <Link
                            to="/services/nafdac" onClick={closeAll}
                            className="flex gap-2 items-start p-2 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 transition-all text-neutral-700 no-underline group"
                          >
                            <div className="flex-shrink-0 w-8 h-8 bg-amber-200 rounded flex items-center justify-center group-hover:bg-amber-300 transition-colors">
                              <Icon
                                name="checkmark"
                                size={14}
                                className="text-amber-700"
                              />
                            </div>
                            <div className="text-xs">
                              <strong className="block text-amber-900">
                                NAFDAC Approval
                              </strong>
                              <small className="text-amber-700">
                                Regulatory compliance
                              </small>
                            </div>
                          </Link>
                          <Link
                            to="/import-export" onClick={closeAll}
                            className="flex gap-2 items-start p-2 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 transition-all text-neutral-700 no-underline group"
                          >
                            <div className="flex-shrink-0 w-8 h-8 bg-amber-200 rounded flex items-center justify-center group-hover:bg-amber-300 transition-colors">
                              <Icon
                                name="briefcase"
                                size={14}
                                className="text-amber-700"
                              />
                            </div>
                            <div className="text-xs">
                              <strong className="block text-amber-900">
                                Exports/Imports
                              </strong>
                              <small className="text-amber-700">
                                Trade solutions
                              </small>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* How You Can Join Tab */}
              <div
                className="flex h-full relative"
                onPointerEnter={event => {
                  if (event.pointerType === "mouse") setJoinTabOpen(true)
                }}
                onPointerLeave={event => {
                  if (event.pointerType === "mouse") setJoinTabOpen(false)
                }}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setJoinTabOpen(false)
                }}
                onKeyDown={event => {
                  if (event.key === "Escape") {
                    event.currentTarget.querySelector("button").focus()
                    setJoinTabOpen(false)
                  }
                }}
              >
                <button
                  aria-expanded={joinTabOpen}
                  onClick={event => {
                    if (event.detail === 0 || event.nativeEvent.pointerType !== "mouse") {
                      setJoinTabOpen(open => !open)
                    }
                  }}
                  className={`site-navigation-dropdown-toggle flex items-center gap-2 px-4 border-none bg-transparent font-medium text-xs transition-all cursor-pointer smooth-scroll ${
                    joinTabOpen
                      ? "text-green-700 bg-green-100/40"
                      : "text-neutral-600 hover:text-green-700 hover:bg-green-100/40"
                  }`}
                >
                  <span>Join Us</span>
                  <Icon name="down" size={20} />
                </button>

                {/* Partnership Dropdown */}
                {joinTabOpen && (
                  <div className="absolute top-full right-0 mt-0 w-80 bg-white rounded-lg shadow-xl border border-neutral-200 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        to="/join-us/partnership" onClick={closeAll}
                        className="p-3 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 transition-all text-neutral-700 no-underline group text-center"
                      >
                        <div className="flex justify-center mb-2">
                          <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center group-hover:bg-blue-300 transition-colors">
                            <Icon
                              name="handshake"
                              size={14}
                              className="text-blue-700"
                            />
                          </div>
                        </div>
                        <strong className="block text-xs text-blue-900">
                          Partnership
                        </strong>
                        <small className="text-blue-700 text-xs">
                          Collaborate
                        </small>
                      </Link>
                      <Link
                        to="/join-us/dealership" onClick={closeAll}
                        className="p-3 rounded-lg border border-purple-200 bg-purple-50 hover:bg-purple-100 transition-all text-neutral-700 no-underline group text-center"
                      >
                        <div className="flex justify-center mb-2">
                          <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center group-hover:bg-purple-300 transition-colors">
                            <Icon
                              name="store"
                              size={14}
                              className="text-purple-700"
                            />
                          </div>
                        </div>
                        <strong className="block text-xs text-purple-900">
                          Dealership
                        </strong>
                        <small className="text-purple-700 text-xs">
                          Distribute
                        </small>
                      </Link>
                      <Link
                        to="/join-us/retail" onClick={closeAll}
                        className="p-3 rounded-lg border border-pink-200 bg-pink-50 hover:bg-pink-100 transition-all text-neutral-700 no-underline group text-center"
                      >
                        <div className="flex justify-center mb-2">
                          <div className="w-8 h-8 bg-pink-200 rounded-full flex items-center justify-center group-hover:bg-pink-300 transition-colors">
                            <Icon
                              name="shopping-bag"
                              size={14}
                              className="text-pink-700"
                            />
                          </div>
                        </div>
                        <strong className="block text-xs text-pink-900">
                          Retail
                        </strong>
                        <small className="text-pink-700 text-xs">Stock</small>
                      </Link>
                      <Link
                        to="/join-us/affiliate" onClick={closeAll}
                        className="p-3 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 transition-all text-neutral-700 no-underline group text-center"
                      >
                        <div className="flex justify-center mb-2">
                          <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center group-hover:bg-amber-300 transition-colors">
                            <Icon
                              name="link"
                              size={14}
                              className="text-amber-700"
                            />
                          </div>
                        </div>
                        <strong className="block text-xs text-amber-900">
                          Affiliate
                        </strong>
                        <small className="text-amber-700 text-xs">
                          Partner
                        </small>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-100 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="px-4 py-3 space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg transition-all no-underline font-medium text-base smooth-scroll ${
                  isActive
                    ? "bg-green-100 text-green-700"
                    : "text-neutral-700 hover:bg-green-50"
                }`
              }
              onClick={closeAll}
            >
              Home
            </NavLink>
            <NavLink
              to="/catalogue"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg transition-all no-underline font-medium text-base smooth-scroll ${
                  isActive || pathname.startsWith("/products")
                    ? "bg-green-100 text-green-700"
                    : "text-neutral-700 hover:bg-green-50"
                }`
              }
              onClick={() => {
                onBrowse();
                closeAll();
              }}
            >
              Shop Products
            </NavLink>
            <NavLink
              to="/services/wholesale"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg transition-all no-underline font-medium text-base smooth-scroll ${
                  isActive
                    ? "bg-green-100 text-green-700"
                    : "text-neutral-700 hover:bg-green-50"
                }`
              }
              onClick={closeAll}
            >
              Wholesale & B2B
            </NavLink>
            <NavLink
              to="/services/regulatory"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg transition-all no-underline font-medium text-base smooth-scroll ${
                  isActive
                    ? "bg-green-100 text-green-700"
                    : "text-neutral-700 hover:bg-green-50"
                }`
              }
              onClick={closeAll}
            >
              Regulatory Services
            </NavLink>
            <NavLink
              to="/resources"
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg transition-all no-underline font-medium text-base smooth-scroll ${
                  isActive
                    ? "bg-green-100 text-green-700"
                    : "text-neutral-700 hover:bg-green-50"
                }`
              }
              onClick={closeAll}
            >
              Health Resources
            </NavLink>
            {["Services", "Join Us"].map(group => (
              <details key={group} className="mobile-service-group">
                <summary>{group}</summary>
                {servicePages.filter(page => page.path.startsWith("/join-us/") === (group === "Join Us")).map(page => (
                  <NavLink key={page.path} to={page.path} onClick={() => {
                    closeAll();
                  }}>{page.label}</NavLink>
                ))}
              </details>
            ))}
            <button
              type="button"
              className="mobile-login-link"
              onClick={() => {
                closeAll();
                setLoginModalOpen(true);
              }}
            >
              <span>Sign in</span>
            </button>
          </div>
        </div>
      )}

      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .smooth-scroll {
          scroll-behavior: smooth;
        }
        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
          .smooth-scroll {
            scroll-behavior: auto;
          }
        }
      `}</style>

      <LoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </div>
  );
}
