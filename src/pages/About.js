import { Link } from "react-router-dom";

function About() {
  return (
    <div className="container mt-5">

      {/* 🔥 HERO */}
      <div className="text-center mb-5">
        <h1>About Our Store</h1>
        <p className="text-muted">
          Your trusted destination for shopping
        </p>
      </div>

      {/* 🧩 ABOUT */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
            className="img-fluid rounded shadow"
            alt="store"
          />
        </div>

        <div className="col-md-6">
          <h3>Who We Are</h3>
          <p>
            We are a modern e-commerce platform delivering high-quality products
            across clothing, furniture, and electronics.
          </p>
          <p>
            Our mission is to provide the best shopping experience with fast delivery,
            affordable pricing, and secure payments.
          </p>

          <Link to="/products" className="btn btn-primary">
            Explore Products
          </Link>
        </div>
      </div>

      {/* 🔥 STATS */}
      <div className="row text-center mb-5">
        <div className="col-md-3">
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>
        <div className="col-md-3">
          <h2>500+</h2>
          <p>Products</p>
        </div>
        <div className="col-md-3">
          <h2>50+</h2>
          <p>Brands</p>
        </div>
        <div className="col-md-3">
          <h2>24/7</h2>
          <p>Support</p>
        </div>
      </div>

      {/* 🔥 FEATURES */}
      <div className="row text-center mb-5">
        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h5>🚚 Fast Delivery</h5>
            <p>Quick delivery at your doorstep</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h5>💰 Best Prices</h5>
            <p>Affordable deals everyday</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 shadow-sm">
            <h5>🔒 Secure Payment</h5>
            <p>Safe & trusted transactions</p>
          </div>
        </div>
      </div>

      {/* 👨‍💻 TEAM */}
      <div className="mb-5">
        <h3 className="text-center mb-4">Our Team</h3>

        <div className="row text-center">
          <div className="col-md-4">
            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              className="rounded-circle mb-2"
              width="120"
            />
            <h6>Rakesh</h6>
            <p>Frontend Developer</p>
          </div>

          <div className="col-md-4">
            <img
              src="https://randomuser.me/api/portraits/women/2.jpg"
              className="rounded-circle mb-2"
              width="120"
            />
            <h6>Anjali</h6>
            <p>UI/UX Designer</p>
          </div>

          <div className="col-md-4">
            <img
              src="https://randomuser.me/api/portraits/men/3.jpg"
              className="rounded-circle mb-2"
              width="120"
            />
            <h6>Rahul</h6>
            <p>Backend Developer</p>
          </div>
        </div>
      </div>

      {/* 💬 TESTIMONIALS */}
      <div className="mb-5">
        <h3 className="text-center mb-4">What Our Customers Say</h3>

        <div className="row">
          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <p>⭐⭐⭐⭐⭐</p>
              <p>Great shopping experience. Fast delivery!</p>
              <h6>- Customer 1</h6>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <p>⭐⭐⭐⭐</p>
              <p>Good quality products at best prices.</p>
              <h6>- Customer 2</h6>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow-sm">
              <p>⭐⭐⭐⭐⭐</p>
              <p>Highly recommend this platform!</p>
              <h6>- Customer 3</h6>
            </div>
          </div>
        </div>
      </div>

      {/* 📞 CONTACT PREVIEW */}
      <div className="text-center bg-light p-5 rounded">
        <h3>Need Help?</h3>
        <p>We are here to assist you anytime</p>
        <Link to="/contact" className="btn btn-dark">
          Contact Us
        </Link>
      </div>

    </div>
  );
}

export default About;