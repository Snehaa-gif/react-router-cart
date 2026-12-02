import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

/**
 * Navbar: logo, links to the Products and Cart pages, and a badge with the number of items.
 */
function Navbar() {
  const { itemCount } = useCart();

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-indigo-600">
          <span aria-hidden="true">🛍️</span> ShopEasy
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/cart" className={linkClass} aria-label={`Cart, ${itemCount} items`}>
            <span className="flex items-center gap-2">
              🛒 Cart
              <span className="min-w-6 rounded-full bg-indigo-600 px-2 py-0.5 text-center text-xs font-semibold text-white">
                {itemCount}
              </span>
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
