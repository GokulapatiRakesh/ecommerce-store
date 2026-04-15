import { Link } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function Home() {
  const { dispatch } = useContext(CartContext);

  const [wishlist, setWishlist] = useState([]);

  // ✅ Load wishlist
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(saved);
  }, []);

  // ✅ Toggle wishlist
  const toggleWishlist = (product) => {
    let updated;
    if (wishlist.find((w) => w.id === product.id)) {
      updated = wishlist.filter((w) => w.id !== product.id);
    } else {
      updated = [...wishlist, product];
    }
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const slides = [
    {
      img: "https://images.unsplash.com/photo-1521334884684-d80222895322",
      text: "Trending Fashion Deals"
    },
    {
      img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
      text: "New Arrivals"
    },
    {
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
      text: "Furniture Collection"
    }
  ];

  // ✅ Dynamic trending (top rating)
  const trending = [...products]
    .sort((a, b) => (b.rating || 4) - (a.rating || 4))
    .slice(0, 4);

  return (
    <div>

      {/* 🔥 CAROUSEL */}
      <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">

        {/* Indicators */}
        <div className="carousel-indicators">
          {slides.map((_, i) => (
            <button key={i} data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to={i} className={i === 0 ? "active" : ""}>
            </button>
          ))}
        </div>

        <div className="carousel-inner">
          {slides.map((slide, i) => (
            <div className={`carousel-item ${i === 0 ? "active" : ""}`} key={i}>
              <img
                src={`${slide.img}?auto=format&fit=crop&w=1600&q=80`}
                className="d-block w-100"
                style={{ height: "450px", objectFit: "cover" }}
              />
              <div className="carousel-caption">
                <h2>{slide.text}</h2>
                <Link to="/products" className="btn btn-warning">Shop Now</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 CATEGORY */}
      <div className="container mt-5 text-center">
        <h3>Shop by Category</h3>
        <div className="row mt-3">
          {["clothing", "furniture", "electronics", "accessories"].map(cat => (
            <div className="col-md-3" key={cat}>
              <Link to={`/products?cat=${cat}`}>
                <div className="card p-4 hover-card">
                  <h5>{cat.toUpperCase()}</h5>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 TRENDING */}
      <div className="container mt-5">
        <h3>🔥 Trending</h3>
        <div className="row">
          {trending.map(p => (
            <div className="col-md-3" key={p.id}>
              <div className="card product-card">

                {/* ❤️ Wishlist */}
                <span
                  className="wishlist"
                  onClick={() => toggleWishlist(p)}
                >
                  {wishlist.find(w => w.id === p.id) ? "❤️" : "🤍"}
                </span>

                <img src={p.image} className="product-img" />

                <div className="card-body text-center">
                  <h6>{p.name}</h6>
                  <p>₹{p.price}</p>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() =>
                      dispatch({ type: "ADD_TO_CART", payload: p })
                    }
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 NEWSLETTER */}
      <div className="container mt-5 mb-5">
        <div className="bg-light p-5 text-center rounded shadow">
          <h4>Subscribe for Offers</h4>
          <input
            className="form-control w-50 mx-auto mt-3"
            placeholder="Enter email"
          />
          <button className="btn btn-primary mt-2">Subscribe</button>
        </div>
      </div>

      {/* 🔥 FOOTER */}
      <footer className="bg-dark text-white pt-4 pb-3">
        <div className="container">
          <div className="row">

            <div className="col-md-3">
              <h5>Shop</h5>
              <p>Clothing</p>
              <p>Electronics</p>
              <p>Furniture</p>
            </div>

            <div className="col-md-3">
              <h5>Company</h5>
              <p>About</p>
              <p>Careers</p>
              <p>Blog</p>
            </div>

            <div className="col-md-3">
              <h5>Support</h5>
              <p>Help Center</p>
              <p>Returns</p>
              <p>Contact</p>
            </div>

            <div className="col-md-3">
              <h5>Follow Us</h5>
              <p>Instagram</p>
              <p>Facebook</p>
              <p>Twitter</p>
            </div>

          </div>

          <hr />

          <div className="text-center">
            <p>© 2026 MyShop. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* 🔥 CSS */}
      <style>{`
        .product-card {
          position: relative;
          transition: 0.3s;
        }

        .product-card:hover {
          transform: translateY(-5px);
        }

        .product-img {
          height: 200px;
          object-fit: cover;
        }

        .wishlist {
          position: absolute;
          right: 10px;
          top: 10px;
          cursor: pointer;
          font-size: 20px;
        }

        .hover-card:hover {
          transform: scale(1.05);
        }

        footer p {
          cursor: pointer;
          margin: 5px 0;
        }

        footer p:hover {
          text-decoration: underline;
        }
      `}</style>

    </div>
  );
}

export default Home;