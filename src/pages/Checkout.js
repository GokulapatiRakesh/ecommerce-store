import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart = [] } = useContext(CartContext);
  const navigate = useNavigate();

  // ✅ Address
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [payment, setPayment] = useState("UPI");
  const [loading, setLoading] = useState(false);

  // ✅ Payment Details
  const [paymentDetails, setPaymentDetails] = useState({
    upi: "",
    cardNumber: "",
    cardName: "",
    cvv: "",
  });

  // ✅ Load saved address
  useEffect(() => {
    const saved = localStorage.getItem("address");
    if (saved) setAddress(JSON.parse(saved));
  }, []);

  // ✅ Save address
  useEffect(() => {
    localStorage.setItem("address", JSON.stringify(address));
  }, [address]);

  // ✅ Normalize cart
  const normalizedCart = cart.map((item) => ({
    ...item,
    price: Number(item.price) || 0,
    qty: item.qty > 0 ? item.qty : 1,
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

  const formatPrice = (val) =>
    new Intl.NumberFormat("en-IN").format(val);

  // ✅ Handle input
  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Validation
  const validate = () => {
    let err = {};

    // Address
    if (!address.name) err.name = "Name required";
    if (!/^[0-9]{10}$/.test(address.phone))
      err.phone = "Enter valid 10-digit phone";
    if (!address.city) err.city = "City required";
    if (!/^[0-9]{6}$/.test(address.pincode))
      err.pincode = "Invalid pincode";

    // Payment
    if (payment === "UPI") {
      if (!paymentDetails.upi.includes("@"))
        err.upi = "Enter valid UPI ID";
    }

    if (payment === "CARD") {
      if (!/^[0-9]{16}$/.test(paymentDetails.cardNumber))
        err.cardNumber = "Invalid card number";
      if (!paymentDetails.cardName)
        err.cardName = "Card holder name required";
      if (!/^[0-9]{3}$/.test(paymentDetails.cvv))
        err.cvv = "Invalid CVV";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ✅ Place Order
  const handlePayment = () => {
    if (!validate()) return;

    if (normalizedCart.length === 0) {
      alert("Cart is empty");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      const order = {
        id: Date.now(),
        items: normalizedCart,
        total,
        address,
        payment,
      };

      const orders =
        JSON.parse(localStorage.getItem("orders")) || [];
      localStorage.setItem(
        "orders",
        JSON.stringify([...orders, order])
      );

      navigate("/success");
    }, 1200);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">💳 Checkout</h2>

      <div className="row">
        {/* LEFT */}
        <div className="col-md-6">

          {/* ADDRESS */}
          <div className="card p-4 shadow mb-4">
            <h4>Delivery Address</h4>

            <input name="name" placeholder="Full Name" className="form-control mb-1"
              value={address.name} onChange={handleChange} />
            <small className="text-danger">{errors.name}</small>

            <input name="phone" placeholder="Phone" className="form-control mb-1"
              value={address.phone} onChange={handleChange} />
            <small className="text-danger">{errors.phone}</small>

            <input name="city" placeholder="City" className="form-control mb-1"
              value={address.city} onChange={handleChange} />
            <small className="text-danger">{errors.city}</small>

            <input name="pincode" placeholder="Pincode" className="form-control mb-1"
              value={address.pincode} onChange={handleChange} />
            <small className="text-danger">{errors.pincode}</small>
          </div>

          {/* PAYMENT */}
          <div className="card p-4 shadow">
            <h4>Payment</h4>

            {["UPI", "CARD", "COD"].map((method) => (
              <div className="form-check" key={method}>
                <input type="radio" className="form-check-input"
                  checked={payment === method}
                  onChange={() => setPayment(method)} />
                <label className="form-check-label">{method}</label>
              </div>
            ))}

            {/* 🔥 Dynamic UI */}
            {payment === "UPI" && (
              <div className="mt-3">
                <input type="text" name="upi"
                  placeholder="example@upi"
                  className="form-control"
                  onChange={handlePaymentChange} />
                <small className="text-danger">{errors.upi}</small>
              </div>
            )}

            {payment === "CARD" && (
              <div className="mt-3">
                <input type="text" name="cardNumber"
                  placeholder="Card Number"
                  className="form-control mb-2"
                  onChange={handlePaymentChange} />
                <small className="text-danger">{errors.cardNumber}</small>

                <input type="text" name="cardName"
                  placeholder="Card Holder Name"
                  className="form-control mb-2"
                  onChange={handlePaymentChange} />
                <small className="text-danger">{errors.cardName}</small>

                <input type="password" name="cvv"
                  placeholder="CVV"
                  className="form-control"
                  onChange={handlePaymentChange} />
                <small className="text-danger">{errors.cvv}</small>
              </div>
            )}

            {payment === "COD" && (
              <div className="alert alert-info mt-3">
                Pay when you receive the order 🚚
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-md-6">
          <div className="card p-4 shadow">
            <h4>Order Summary</h4>

            {normalizedCart.map((item) => (
              <div key={item.id} className="d-flex justify-content-between">
                <span>{item.name} × {item.qty}</span>
                <span>₹{formatPrice(item.price * item.qty)}</span>
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between">
              <span>Subtotal</span>
              <span>₹{formatPrice(subtotal)}</span>
            </div>

            <div className="d-flex justify-content-between text-success">
              <span>Discount</span>
              <span>-₹{formatPrice(discount)}</span>
            </div>

            <div className="d-flex justify-content-between">
              <span>Delivery</span>
              <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
            </div>

            <div className="d-flex justify-content-between">
              <span>Tax</span>
              <span>₹{formatPrice(tax)}</span>
            </div>

            <hr />

            <h5 className="d-flex justify-content-between">
              <span>Total</span>
              <span>₹{formatPrice(total)}</span>
            </h5>

            <button
              className="btn btn-success w-100 mt-3"
              onClick={handlePayment}
              disabled={loading}
            >
              {loading ? "Processing..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;