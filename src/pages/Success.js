import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="container text-center mt-5">
      <h1 className="text-success">🎉 Order Placed Successfully!</h1>
      <p>Your items will be delivered soon 🚚</p>

      <Link to="/products" className="btn btn-primary mt-3">
        Continue Shopping
      </Link>
    </div>
  );
}

export default Success;