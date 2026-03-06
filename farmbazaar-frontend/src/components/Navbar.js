import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">FarmBazaar</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/yield">Yield Prediction</Link>
            </li>
            {/* <li className="nav-item">
              <Link className="nav-link" to="/price">Price Prediction</Link>
            </li> */}
            <li className="nav-item">
              <Link className="nav-link" to="/disease">Disease Detection</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/chat">Chatbot</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
