import { useParams, Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const { dispatch } = useContext(CartContext);

  const product = products.find((p) => p.id === Number(id));

  // ✅ Safe states
  const [mainImage, setMainImage] = useState(
    product?.images?.[0] || product?.image || ""
  );
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState("");
  const [activeTab, setActiveTab] = useState("desc");
  const [wishlist, setWishlist] = useState(false);
  const [toast, setToast] = useState("");

  if (!product) {
    return <h2 className="text-center mt-5">Product Not Found 😢</h2>;
  }

  // ✅ Discount
  const discount =
    product?.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;

  // ✅ Total Price
  const totalPrice = product.price * qty;

  // ✅ Related Products
  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  // ✅ Toast (React way)
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  // ✅ Add to Cart
  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      return showToast("Please select size");
    }

    if (product.colors?.length && !selectedColor) {
      return showToast("Please select color");
    }

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        ...product,
        qty,
        selectedSize,
        selectedColor,
      },
    });

    showToast("Added to cart ✅");
  };

  // ✅ Delivery Check
  const checkDelivery = () => {
    if (!/^[0-9]{6}$/.test(pincode)) {
      setDeliveryMsg("Enter valid 6-digit pincode ❌");
    } else {
      setDeliveryMsg("Delivery in 2-4 days 🚚");
    }
  };

  return (
    <div className="container mt-5">

      {/* 🔥 TOAST */}
      {toast && <div className="toast-box">{toast}</div>}

      <div className="row">

        {/* 🖼 IMAGE SECTION */}
        <div className="col-md-6">
          <div className="zoom-container">
            <img src={mainImage} className="main-img w-100" alt="product" />
          </div>

          <div className="d-flex mt-3 gap-2 flex-wrap">
            {(product.images || [product.image]).map((img, i) => (
              <img
                key={i}
                src={img}
                className={`thumb-img ${mainImage === img ? "active" : ""}`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* 📦 DETAILS */}
        <div className="col-md-6">

          <h2>{product.name}</h2>

          {/* ⭐ Rating */}
          <p className="rating">
            {"★".repeat(Math.floor(product.rating || 4))}
            {"☆".repeat(5 - Math.floor(product.rating || 4))}
          </p>

          {/* 💰 Price */}
          <h4>
            ₹{product.price}
            {product.oldPrice && (
              <span className="old">₹{product.oldPrice}</span>
            )}
          </h4>

          {discount > 0 && (
            <p className="text-success fw-bold">{discount}% OFF</p>
          )}

          {/* 📦 Stock */}
          <p className={product.stock > 0 ? "text-success" : "text-danger"}>
            {product.stock > 0
              ? `In Stock (${product.stock})`
              : "Out of Stock"}
          </p>

          {/* ❤️ Wishlist */}
          <button
            className="btn btn-outline-danger mb-3"
            onClick={() => setWishlist(!wishlist)}
          >
            {wishlist ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
          </button>

          {/* 📏 SIZE */}
          {product.sizes?.length > 0 && (
            <div className="mb-3">
              <strong>Size:</strong>
              <div className="d-flex gap-2 mt-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`btn ${
                      selectedSize === s
                        ? "btn-dark"
                        : "btn-outline-dark"
                    }`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 🎨 COLOR */}
          {product.colors?.length > 0 && (
            <div className="mb-3">
              <strong>Color:</strong>
              <div className="d-flex gap-2 mt-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    className={`btn ${
                      selectedColor === c
                        ? "btn-primary"
                        : "btn-outline-primary"
                    }`}
                    onClick={() => setSelectedColor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 🔢 QTY */}
          <div className="mb-3">
            <strong>Quantity:</strong>
            <div className="d-flex gap-2 mt-2 align-items-center">
              <button
                className="btn btn-secondary"
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
              >
                -
              </button>

              <span>{qty}</span>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  setQty(qty < product.stock ? qty + 1 : qty)
                }
              >
                +
              </button>
            </div>
          </div>

          {/* 💰 TOTAL */}
          <h5>Total: ₹{totalPrice}</h5>

          {/* 📍 PINCODE */}
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Enter pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
            <button
              className="btn btn-dark mt-2"
              onClick={checkDelivery}
            >
              Check Delivery
            </button>
            <p>{deliveryMsg}</p>
          </div>

          {/* 🛒 BUTTON */}
          <button
            className="btn btn-success w-100"
            disabled={product.stock === 0}
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

        </div>
      </div>

      {/* 🔥 TABS */}
      <div className="mt-5">
        <div className="tabs">
          <button onClick={() => setActiveTab("desc")}>Description</button>
          <button onClick={() => setActiveTab("reviews")}>Reviews</button>
          <button onClick={() => setActiveTab("specs")}>Specs</button>
        </div>

        <div className="mt-3">
          {activeTab === "desc" && <p>{product.description}</p>}
          {activeTab === "reviews" && <p>⭐ Reviews coming soon...</p>}
          {activeTab === "specs" && <p>High quality product specs</p>}
        </div>
      </div>

      {/* 🔥 RELATED */}
      <div className="mt-5">
        <h4>Related Products</h4>
        <div className="row">
          {related.map((p) => (
            <div className="col-md-3" key={p.id}>
              <div className="card p-2">
                <img
                  src={p.image || p.images?.[0]}
                  className="related-img"
                />
                <h6>{p.name}</h6>
                <p>₹{p.price}</p>
                <Link
                  to={`/product/${p.id}`}
                  className="btn btn-sm btn-primary"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 CSS */}
      <style>{`
        .main-img {
          height: 400px;
          object-fit: cover;
          border-radius: 10px;
        }

        .thumb-img {
          width: 70px;
          height: 70px;
          cursor: pointer;
          border-radius: 6px;
          border: 2px solid transparent;
        }

        .thumb-img.active {
          border: 2px solid black;
        }

        .rating {
          color: gold;
        }

        .old {
          text-decoration: line-through;
          margin-left: 10px;
          font-size: 14px;
        }

        .related-img {
          height: 150px;
          object-fit: cover;
        }

        .toast-box {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: black;
          color: white;
          padding: 10px 20px;
          border-radius: 5px;
        }

        .tabs button {
          margin-right: 10px;
          padding: 8px 12px;
          border: none;
          background: #eee;
          cursor: pointer;
        }

        .tabs button:hover {
          background: #ddd;
        }
      `}</style>

    </div>
  );
}

export default ProductDetails;