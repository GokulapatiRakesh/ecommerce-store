import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function Navbar({ setSearch }) {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  // ✅ Cart total quantity
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);

  // ✅ Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (input.trim()) {
        const filtered = products.filter(p =>
          p.name.toLowerCase().includes(input.toLowerCase())
        );
        setSuggestions(filtered.slice(0, 5));
        setShowDropdown(true);
      } else {
        setShowDropdown(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [input]);

  // ✅ Search submit
  const handleSearch = () => {
    setSearch(input);
    navigate("/products");
    setShowDropdown(false);
  };

  // ✅ Enter key
  const handleKey = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 sticky-top shadow">

      {/* LOGO */}
      <Link to="/" className="navbar-brand fw-bold fs-4">
        🛒 ShopX
      </Link>

      {/* MOBILE */}
      <button
        className="navbar-toggler"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">

        {/* MENU */}
        <ul className="navbar-nav me-auto">
          {["Home", "Products", "About", "Contact"].map((item, i) => (
            <li className="nav-item" key={i}>
              <Link
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="nav-link"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* 🔍 SEARCH */}
        <div className="position-relative me-3" style={{ width: "300px" }}>
          <input
            className="form-control"
            placeholder="Search products..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            onFocus={() => input && setShowDropdown(true)}
          />

          <button
            className="btn btn-warning position-absolute end-0 top-0"
            onClick={handleSearch}
          >
            🔍
          </button>

          {/* 🔥 DROPDOWN */}
          {showDropdown && (
            <div className="dropdown-menu show w-100 shadow">
              {suggestions.length > 0 ? (
                suggestions.map((s) => (
                  <div
                    key={s.id}
                    className="dropdown-item cursor-pointer"
                    onClick={() => {
                      setSearch(s.name);
                      navigate("/products");
                      setShowDropdown(false);
                    }}
                  >
                    {s.name}
                  </div>
                ))
              ) : (
                <div className="dropdown-item text-muted">
                  No results found
                </div>
              )}
            </div>
          )}
        </div>

        {/* ❤️ WISHLIST */}
        <Link to="/wishlist" className="btn btn-outline-light me-2">
          ❤️
        </Link>

        {/* 🛒 CART */}
        <Link to="/cart" className="btn btn-success position-relative me-2">
          🛒
          {totalQty > 0 && (
            <span className="badge bg-danger cart-badge">
              {totalQty}
            </span>
          )}
        </Link>

        {/* 👤 USER */}
        <div className="dropdown">
          <button
            className="btn btn-outline-light dropdown-toggle"
            data-bs-toggle="dropdown"
          >
            👤
          </button>

          <ul className="dropdown-menu dropdown-menu-end">
            <li><Link to="/profile" className="dropdown-item">Profile</Link></li>
            <li><Link to="/orders" className="dropdown-item">Orders</Link></li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <button
                className="dropdown-item text-danger"
                onClick={() => {
                  localStorage.clear();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* 🔥 CSS */}
      <style>{`
        .cart-badge {
          position: absolute;
          top: -5px;
          right: -8px;
          font-size: 10px;
        }

        .dropdown-menu {
          max-height: 250px;
          overflow-y: auto;
        }

        .dropdown-item {
          cursor: pointer;
        }

        .dropdown-item:hover {
          background: #f8f9fa;
        }

        input.form-control {
          padding-right: 50px;
        }
      `}</style>

    </nav>
  );
}

export default Navbar;