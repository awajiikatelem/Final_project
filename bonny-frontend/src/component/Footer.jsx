import React from "react";

export default function Footer() {
  return (
    <footer>
      <div className="container text-center text-white">
        <h5 className="mb-3">BonnySafe - Environmental Protection Platform</h5>
        <p className="mb-2">© 2026 BonnySafe. All rights reserved.</p>
        <div>
          <a href="#" className="text-white me-3"><i className="fab fa-facebook fa-lg"></i></a>
          <a href="#" className="text-white me-3"><i className="fab fa-twitter fa-lg"></i></a>
          <a href="#" className="text-white me-3"><i className="fab fa-instagram fa-lg"></i></a>
          <a href="#" className="text-white"><i className="fab fa-linkedin fa-lg"></i></a>
        </div>
      </div>
    </footer>
  );
}
