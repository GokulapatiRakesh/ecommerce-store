import { useState, useEffect } from "react";

function Profile() {
  const [activeTab, setActiveTab] = useState("profile");

  const [user, setUser] = useState({
    name: "Rakesh",
    email: "rakesh@gmail.com",
    phone: "9876543210",
  });

  const [edit, setEdit] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const [password, setPassword] = useState({ old: "", new: "" });

  // ✅ Load data safely
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedOrders = JSON.parse(localStorage.getItem("orders"));
    const storedAddresses = JSON.parse(localStorage.getItem("addresses"));

    if (storedUser) setUser(storedUser);
    if (storedOrders) setOrders(storedOrders);
    if (storedAddresses) setAddresses(storedAddresses);
  }, []);

  // ✅ Save
  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("addresses", JSON.stringify(addresses));
  }, [addresses]);

  // 👤 Avatar initials
  const getInitials = (name) =>
    name.split(" ").map(n => n[0]).join("").toUpperCase();

  // ✅ validation
  const validateProfile = () => {
    let err = {};
    if (!user.name) err.name = "Name required";
    if (!/^[0-9]{10}$/.test(user.phone)) err.phone = "Invalid phone";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSave = () => {
    if (!validateProfile()) return;
    setEdit(false);
    setMessage("✅ Profile updated!");
    setTimeout(() => setMessage(""), 2000);
  };

  // 📍 Address
  const addAddress = () => {
    if (!newAddress.trim()) return;

    if (editingIndex !== null) {
      const updated = [...addresses];
      updated[editingIndex] = newAddress;
      setAddresses(updated);
      setEditingIndex(null);
    } else {
      setAddresses([...addresses, newAddress]);
    }

    setNewAddress("");
  };

  const editAddress = (i) => {
    setNewAddress(addresses[i]);
    setEditingIndex(i);
  };

  const deleteAddress = (i) => {
    setAddresses(addresses.filter((_, idx) => idx !== i));
  };

  // 🔐 password strength
  const getStrength = (pwd) => {
    if (pwd.length > 8) return "Strong";
    if (pwd.length > 4) return "Medium";
    return "Weak";
  };

  const handlePassword = () => {
    if (!password.old || !password.new) {
      setMessage("⚠️ Fill all fields");
      return;
    }

    setMessage("✅ Password updated!");
    setPassword({ old: "", new: "" });
  };

  return (
    <div className="container mt-4">

      {message && <div className="alert alert-info">{message}</div>}

      <div className="row">

        {/* LEFT SIDEBAR */}
        <div className="col-md-3">
          <div className="card p-3 shadow-sm text-center">

            {/* Avatar */}
            <div className="avatar mb-2">
              {getInitials(user.name)}
            </div>

            <h6>{user.name}</h6>
            <small className="text-muted">{user.email}</small>

            <hr />

            {["profile", "orders", "address", "settings"].map(tab => (
              <div
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-item ${activeTab === tab ? "active-tab" : ""}`}
              >
                {tab.toUpperCase()}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-md-9">

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="card p-4 shadow-sm">
              <div className="d-flex justify-content-between">
                <h5>Profile</h5>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => edit ? handleSave() : setEdit(true)}
                >
                  {edit ? "Save" : "Edit"}
                </button>
              </div>

              <input
                className="form-control mt-2"
                value={user.name}
                disabled={!edit}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
              />
              <small className="text-danger">{errors.name}</small>

              <input className="form-control mt-2" value={user.email} disabled />

              <input
                className="form-control mt-2"
                value={user.phone}
                disabled={!edit}
                onChange={(e) => setUser({ ...user, phone: e.target.value })}
              />
              <small className="text-danger">{errors.phone}</small>
            </div>
          )}

          {/* ORDERS - TIMELINE UI */}
          {activeTab === "orders" && (
            <div className="card p-4 shadow-sm">
              <h5>Orders</h5>

              {orders.length === 0 ? (
                <p>No orders found</p>
              ) : (
                orders.map(order => (
                  <div key={order.id} className="order-card">

                    <div>
                      <strong>Order #{order.id}</strong>
                      <div className="text-muted small">
                        Items: {order.items.length}
                      </div>
                    </div>

                    <div>
                      <span className="badge bg-success">{order.payment}</span>
                      <button
                        className="btn btn-sm btn-outline-primary ms-2"
                        onClick={() => setSelectedOrder(order)}
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ADDRESS - CARD UI */}
          {activeTab === "address" && (
            <div className="card p-4 shadow-sm">
              <h5>Saved Addresses</h5>

              <div className="d-flex mb-3">
                <input
                  className="form-control"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                />
                <button className="btn btn-success ms-2" onClick={addAddress}>
                  {editingIndex !== null ? "Update" : "Add"}
                </button>
              </div>

              {addresses.map((addr, i) => (
                <div key={i} className="address-card">
                  <span>{addr}</span>

                  <div>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => editAddress(i)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => deleteAddress(i)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === "settings" && (
            <div className="card p-4 shadow-sm">
              <h5>Security</h5>

              <input
                type="password"
                className="form-control mb-2"
                placeholder="Old Password"
                value={password.old}
                onChange={(e) => setPassword({ ...password, old: e.target.value })}
              />

              <input
                type="password"
                className="form-control mb-1"
                placeholder="New Password"
                value={password.new}
                onChange={(e) => setPassword({ ...password, new: e.target.value })}
              />

              <small>
                Strength: <b>{getStrength(password.new)}</b>
              </small>

              <button className="btn btn-warning mt-3" onClick={handlePassword}>
                Update Password
              </button>

              <button
                className="btn btn-danger mt-3 w-100"
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}
              >
                Logout
              </button>
            </div>
          )}

        </div>
      </div>

      {/* ORDER MODAL */}
      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h5>Order #{selectedOrder.id}</h5>

            {selectedOrder.items.map((item, i) => (
              <p key={i}>
                {item.name} x {item.qty}
              </p>
            ))}

            <h6>Total: ₹{selectedOrder.total}</h6>

            <button className="btn btn-danger" onClick={() => setSelectedOrder(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* CSS */}
      <style>{`
        .avatar {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: #343a40;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          margin: auto;
        }

        .tab-item {
          padding: 10px;
          cursor: pointer;
          border-radius: 6px;
          margin-top: 5px;
        }

        .tab-item:hover {
          background: #f1f1f1;
        }

        .active-tab {
          background: #0d6efd;
          color: white;
        }

        .order-card, .address-card {
          display: flex;
          justify-content: space-between;
          padding: 10px;
          border: 1px solid #eee;
          border-radius: 8px;
          margin-bottom: 10px;
        }

        .modal-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-box {
          background: white;
          padding: 20px;
          border-radius: 10px;
          width: 350px;
        }
      `}</style>
    </div>
  );
}

export default Profile;