import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold" href="/">Eco<b className="n">Safe</b></a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <a className="nav-link active" href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/report">Report Hazard</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/map">Map</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/awareness">Awareness</a>
            </li>
            <li className="nav-item ms-3">
              <a className="btn btn-outline-light me-2" href="/login">Login</a>
            </li>
            <li className="nav-item">
              <a className="btn btn-light text-primary" href="/register">Sign Up</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
