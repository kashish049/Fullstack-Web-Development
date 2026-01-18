import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

function Header({ setSearchQuery }) {
  const { cart } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <h2 className="logo">MiniAmazon</h2>

      {/* SEARCH BAR */}
      <div className="search-bar">
        <select>
          <option>All</option>
        </select>

        <input
          type="text"
          placeholder="Search Amazon"
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button>🔍</button>
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">
          Cart <span className="badge">{cart.length}</span>
        </Link>

        {user ? (
          <>
            <Link to="/profile">Hello, {user.email}</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
