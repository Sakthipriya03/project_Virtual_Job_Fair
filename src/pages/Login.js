import React, { useState } from "react";// eslint-disable-line no-unused-vars
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password && u.role === role);
    if (user) {
      localStorage.setItem("loggedInUser", user.name);
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userEmail", user.email);
      setError("");
      if (user.role === "User") {
        navigate("/dashboard");
      } else if (user.role === "Admin") {
        navigate("/admin-dashboard"); // You can add this route/component later
      }
    } else {
      setError("Invalid Username or Password. Please try again!");
    }
  };

  return (
    <div className="bg-light d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container flex-grow-1 d-flex align-items-center justify-content-center">
        <div className="row justify-content-center w-100">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h2 className="mb-4 text-center">Login</h2>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="loginEmail" className="form-label">Email</label>
                    <input type="email" className="form-control" id="loginEmail" value={email} onChange={e => setEmail(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="loginPassword" className="form-label">Password</label>
                    <input type="password" className="form-control" id="loginPassword" value={password} onChange={e => setPassword(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="loginRole" className="form-label">Role</label>
                    <select className="form-select" id="loginRole" value={role} onChange={e => setRole(e.target.value)} required>
                      <option value="">Select Role</option>
                      <option value="Admin">Admin</option>
                      <option value="User">User</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Login</button>
                  <p className="mt-3 text-center">
                    Don&apos;t have an account? <Link to="/register">Register here</Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
} 