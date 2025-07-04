import React, { useEffect, useState } from "react";// eslint-disable-line no-unused-vars
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const name = localStorage.getItem("loggedInUser");
    const role = localStorage.getItem("userRole");
    const user = users.find(u => u.name === name);
    if (!user || role !== "User") {
      navigate("/login");
    } else {
      setUserName(user.name);
    }
  }, [navigate]);

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      <Navbar />
      {/* Hero Banner */}
      <section className="hero text-white text-center py-5" style={{ background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)" }}>
        <div className="container">
          <h1 className="display-4" id="welcomeMessage">Welcome{userName && `, ${userName}`}</h1>
          <p className="lead">Explore top companies, apply for jobs, and attend virtual sessions – all in one place!</p>
        </div>
      </section>
      {/* Highlights Section */}
      <section id="highlights" className="event-highlights py-5 bg-light flex-grow-1">
        <div className="container">
          <h2 className="text-center mb-4">Your Dashboard Highlights</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>100+ Companies</h3>
                <p>Connect with top recruiters</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <Link to="/live-sessions" className="card shadow-sm p-4 d-block text-decoration-none text-dark">
                <h3>Live Events</h3>
                <p>Join sessions and workshops</p>
              </Link>
            </div>
            <div className="col-md-4 mb-3">
              <Link to="/job-applications" className="card shadow-sm p-4 d-block text-decoration-none text-dark">
                <h3>Job Applications</h3>
                <p>Apply and track your status</p>
              </Link>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>Saved Jobs</h3>
                <p>Bookmark jobs you&apos;re interested in</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>Resume Tips</h3>
                <p>Get tips to improve your resume</p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4">
                <h3>Support</h3>
                <p>Need help? Contact our support team</p>
              </div>
            </div>
          </div>
          <div id="contentArea" className="border p-3 bg-light">
            {/* Static content or leave empty */}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
} 