import React, { useState } from "react";// eslint-disable-line no-unused-vars
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) {
      setError("Email already registered");
      return;
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError("Password must be at least 8 characters long and include:\n- One uppercase letter\n- One lowercase letter\n- One number");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format. Please enter a valid email address.");
      return;
    }
    const newUser = { name, email, password, contactNumber: contact, role };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    setSuccess("Signup successful! Please log in.");
    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="bg-light d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container flex-grow-1 d-flex align-items-center justify-content-center">
        <div className="row justify-content-center w-100">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h2 className="mb-4 text-center">Register</h2>
                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="signupName" className="form-label">Name</label>
                    <input type="text" className="form-control" id="signupName" value={name} onChange={e => setName(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="signupEmail" className="form-label">Email</label>
                    <input type="email" className="form-control" id="signupEmail" value={email} onChange={e => setEmail(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="contactNumber" className="form-label">Contact</label>
                    <input type="tel" className="form-control" id="contactNumber" pattern="\d{10}" maxLength="10" placeholder="Enter 10-digit number" title="Enter exactly 10 digits" value={contact} onChange={e => setContact(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="signupPassword" className="form-label">Password</label>
                    <input type="password" className="form-control" id="signupPassword" value={password} onChange={e => setPassword(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" id="confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="signupRole" className="form-label">Role</label>
                    <select className="form-select" id="signupRole" value={role} onChange={e => setRole(e.target.value)} required>
                      <option value="">Select Role</option>
                      <option value="Admin">Admin</option>
                      <option value="User">User</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">Sign Up</button>
                  <p className="mt-3 text-center">
                    Already have an account? <Link to="/login">Login here</Link>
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