import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart = [], dispatch } = useContext(CartContext);

  // ✅ Normalize cart (IMPORTANT FIX 🔥)
  const normalizedCart = cart.map((item) => ({
    ...item,
    price: Number(item.price) || 0,
    qty: item.qty && item.qty > 0 ? item.qty : 1, // ✅ always >= 1
  }));

  // ✅ Calculations
  const subtotal = normalizedCart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const discount = Math.round(subtotal * 0.1);
  const delivery = subtotal > 1000 ? 0 : subtotal === 0 ? 0 : 100;
  const tax = Math.round(subtotal * 0.05);

  const total = subtotal - discount + delivery + tax;

  const totalItems = normalizedCart.reduce(
    (acc, item) => acc + item.qty,
    0
  );

  // ✅ Currency format
  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN").format(value);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 fw-bold">🛒 Shopping Cart</h2>

      {normalizedCart.length === 0 ? (
        <div className="text-center mt-5">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            width="150"
            alt="empty-cart"
          />
          <h4 className="mt-3">Your cart is empty 😢</h4>
          <Link to="/products" className="btn btn-primary mt-3">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row">
          {/* LEFT */}
          <div className="col-lg-8">
            {normalizedCart.map((item) => (
              <div
                className="card mb-3 p-3 shadow-sm cart-card"
                key={item.id}
              >
                <div className="row align-items-center">
                  {/* IMAGE */}
                  <div className="col-md-3 text-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded product-img"
                    />
                  </div>

                  {/* DETAILS */}
                  <div className="col-md-4">
                    <h5>{item.name}</h5>

                    <div className="text-success small">In Stock</div>

                    <div className="rating">★★★★☆</div>

                    <div>
                      <span className="fw-bold text-danger fs-5">
                        ₹{formatPrice(item.price)}
                      </span>
                      <span className="text-muted ms-2 text-decoration-line-through">
                        ₹{formatPrice(item.oldPrice || item.price + 500)}
                      </span>
                    </div>

                    {/* BONUS */}
                    <div className="small text-muted mt-1">
                      {item.qty} × ₹{formatPrice(item.price)}
                    </div>
                  </div>

                  {/* QTY */}
                  <div className="col-md-3">
                    <div className="qty-box">
                      <button
                        onClick={() =>
                          dispatch({
                            type: "DECREASE_QTY",
                            payload: item.id,
                          })
                        }
                      >
                        -
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() =>
                          dispatch({
                            type: "INCREASE_QTY",
                            payload: item.id,
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* PRICE */}
                  <div className="col-md-2 text-end">
                    <h6 className="fw-bold">
                      ₹{formatPrice(item.price * item.qty)}
                    </h6>

                    <button
                      className="btn btn-link text-danger p-0 mt-2"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: item.id,
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <div className="col-lg-4">
            <div className="card p-4 shadow summary-card">
              <h4 className="fw-bold mb-3">Order Summary</h4>

              <div className="d-flex justify-content-between">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Subtotal</span>
                <span>₹{formatPrice(subtotal)}</span>
              </div>

              <div className="d-flex justify-content-between text-success">
                <span>Discount (10%)</span>
                <span>-₹{formatPrice(discount)}</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Delivery</span>
                <span>
                  {delivery === 0 ? "FREE" : `₹${formatPrice(delivery)}`}
                </span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Tax (5%)</span>
                <span>₹{formatPrice(tax)}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>₹{formatPrice(total)}</span>
              </div>

              <Link to="/checkout" className="btn btn-warning w-100 mt-3">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* CSS */}
      <style>{`
        .cart-card {
          transition: 0.3s;
        }

        .cart-card:hover {
          transform: scale(1.01);
          box-shadow: 0 8px 16px rgba(0,0,0,0.15);
        }

        .summary-card {
          position: sticky;
          top: 90px;
        }

        .product-img {
          height: 120px;
          object-fit: cover;
        }

        .rating {
          color: #f5c518;
          font-size: 14px;
        }

        .qty-box {
          display: flex;
          align-items: center;
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
          width: fit-content;
        }

        .qty-box button {
          border: none;
          background: #f8f9fa;
          padding: 5px 10px;
          cursor: pointer;
        }

        .qty-box span {
          padding: 0 12px;
          font-weight: bold;
        }

        .qty-box button:hover {
          background: #ddd;
        }
      `}</style>
    </div>
  );
}

export default Cart;