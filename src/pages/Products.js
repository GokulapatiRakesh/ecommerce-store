import {
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function Products({ search = "" }) {
  const { dispatch } = useContext(CartContext);

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);

  const [loading, setLoading] = useState(true);

  const [params, setParams] = useSearchParams();

  // ✅ Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // ✅ URL category sync
  useEffect(() => {
    const urlCat = params.get("cat");
    if (urlCat) setCategory(urlCat);
  }, [params]);

  const handleCategory = (cat) => {
    setCategory(cat);
    cat === "all" ? setParams({}) : setParams({ cat });
  };

  // ✅ Simulate API loading
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [debouncedSearch, category, sort, priceRange, ratingFilter, inStockOnly]);

  // ✅ Filter + Sort (REAL LOGIC)
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch = p.name
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase());

        const matchesCategory =
          category === "all" || p.category === category;

        const matchesPrice =
          p.price >= priceRange[0] && p.price <= priceRange[1];

        const matchesRating = (p.rating || 0) >= ratingFilter;

        const matchesStock = inStockOnly ? p.stock > 0 : true;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesPrice &&
          matchesRating &&
          matchesStock
        );
      })
      .sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
        return 0;
      });
  }, [
    debouncedSearch,
    category,
    sort,
    priceRange,
    ratingFilter,
    inStockOnly,
  ]);

  return (
    <div className="container mt-4">
      <div className="row">

        {/* 🔥 SIDEBAR FILTERS */}
        <div className="col-md-3">
          <div className="card p-3 shadow-sm sticky-top" style={{ top: "80px" }}>
            <h5 className="mb-3">Filters</h5>

            {/* Category */}
            <h6>Category</h6>
            {["all", "clothing", "furniture", "electronics", "accessories"].map(
              (cat) => (
                <button
                  key={cat}
                  className={`btn btn-sm w-100 mb-2 ${
                    category === cat ? "btn-dark" : "btn-outline-dark"
                  }`}
                  onClick={() => handleCategory(cat)}
                >
                  {cat.toUpperCase()}
                </button>
              )
            )}

            {/* Price */}
            <h6 className="mt-3">Max Price: ₹{priceRange[1]}</h6>
            <input
              type="range"
              min="0"
              max="100000"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([0, Number(e.target.value)])
              }
              className="form-range"
            />

            {/* Rating */}
            <h6 className="mt-3">Rating</h6>
            <select
              className="form-select"
              onChange={(e) =>
                setRatingFilter(Number(e.target.value))
              }
            >
              <option value="0">All</option>
              <option value="4">4★ & above</option>
              <option value="3">3★ & above</option>
            </select>

            {/* Stock */}
            <div className="form-check mt-3">
              <input
                type="checkbox"
                className="form-check-input"
                onChange={(e) =>
                  setInStockOnly(e.target.checked)
                }
              />
              <label className="form-check-label">
                In Stock Only
              </label>
            </div>
          </div>
        </div>

        {/* 🔥 PRODUCTS */}
        <div className="col-md-9">

          {/* TOP BAR */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5>Products ({filteredProducts.length})</h5>

            <select
              className="form-select w-auto"
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Sort</option>
              <option value="low">Price Low → High</option>
              <option value="high">Price High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="text-center mt-5">
              <div className="spinner-border text-primary" />
              <p>Loading products...</p>
            </div>
          ) : (
            <div className="row">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => {
                  const rating = p.rating || 4;

                  const discount =
                    p.oldPrice && p.oldPrice > p.price
                      ? Math.round(
                          ((p.oldPrice - p.price) / p.oldPrice) * 100
                        )
                      : 0;

                  return (
                    <div className="col-md-4 mb-4" key={p.id}>
                      <div className="card product-card h-100 shadow-sm">

                        {discount > 0 && (
                          <span className="badge bg-danger position-absolute m-2">
                            {discount}% OFF
                          </span>
                        )}

                        <img
                          src={p.image}
                          className="card-img-top product-img"
                          alt={p.name}
                        />

                        <div className="card-body text-center">
                          <h6>{p.name}</h6>

                          <div className="rating">
                            {"★".repeat(Math.floor(rating))}
                            {"☆".repeat(5 - Math.floor(rating))}
                          </div>

                          <p>
                            <span className="fw-bold">₹{p.price}</span>{" "}
                            {p.oldPrice && (
                              <span className="text-muted text-decoration-line-through">
                                ₹{p.oldPrice}
                              </span>
                            )}
                          </p>

                          <p
                            className={
                              p.stock > 0
                                ? "text-success"
                                : "text-danger"
                            }
                          >
                            {p.stock > 0
                              ? "In Stock"
                              : "Out of Stock"}
                          </p>

                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-success w-100"
                              disabled={p.stock === 0}
                              onClick={() =>
                                dispatch({
                                  type: "ADD_TO_CART",
                                  payload: p,
                                })
                              }
                            >
                              Add
                            </button>

                            <Link
                              to={`/product/${p.id}`}
                              className="btn btn-outline-primary"
                            >
                              View
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center mt-5">
                  <h4>No Products Found 😢</h4>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .product-card {
          transition: 0.3s;
          border-radius: 12px;
          overflow: hidden;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        .product-img {
          height: 200px;
          object-fit: cover;
        }

        .rating {
          color: #f5c518;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}

export default Products;