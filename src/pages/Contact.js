import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // ✅ Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Validation
  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      err.email = "Enter valid email";
    if (!form.message || form.message.length < 10)
      err.message = "Message must be at least 10 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ✅ Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");

    if (!validate()) return;

    setLoading(true);

    // 🔥 Simulate API
    setTimeout(() => {
      setLoading(false);
      setSuccess("✅ Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    }, 1200);
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">📞 Contact Us</h2>

      <div className="row">

        {/* 📩 FORM */}
        <div className="col-md-6">
          <div className="card p-4 shadow-sm">
            <h4>Send Message</h4>

            {success && (
              <div className="alert alert-success">{success}</div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
                />
                <small className="text-danger">{errors.name}</small>
              </div>

              <div className="mb-3">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                />
                <small className="text-danger">{errors.email}</small>
              </div>

              <div className="mb-3">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="4"
                  className="form-control"
                  value={form.message}
                  onChange={handleChange}
                ></textarea>

                <small className="text-muted">
                  {form.message.length}/200
                </small>

                <br />
                <small className="text-danger">{errors.message}</small>
              </div>

              <button
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>
          </div>
        </div>

        {/* 📍 DETAILS */}
        <div className="col-md-6">
          <div className="card p-4 shadow-sm">

            <h4>Contact Information</h4>

            <p>📍 Address: Hyderabad, India</p>
            <p>📞 Phone: +91 9876543210</p>
            <p>📧 Email: support@amazonclone.com</p>

            <hr />

            <h5>Working Hours</h5>
            <p>Mon - Fri: 9 AM - 6 PM</p>
            <p>Sat: 10 AM - 4 PM</p>
            <p>Sun: Closed</p>

          </div>
        </div>

      </div>

      {/* 🗺 MAP */}
      <div className="mt-5">
        <h4 className="text-center mb-3">📍 Our Location</h4>

        <iframe
          title="map"
          src="https://www.google.com/maps?q=hyderabad&output=embed"
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
        ></iframe>
      </div>

      {/* 🔥 EXTRA STYLING */}
      <style>{`
        .card {
          border-radius: 12px;
        }

        button {
          font-weight: 500;
        }

        textarea {
          resize: none;
        }
      `}</style>

    </div>
  );
}

export default Contact;