import React from "react";
import { Link, useLocation } from "react-router-dom";

/**
 * Navigation component
 * Displays top navigation bar with links to different views
 */
const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="nav">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          👥 User Manager
        </Link>
        <ul className="nav-links">
          <li>
            <Link
              to="/"
              className={`nav-link ${isActive("/") ? "active" : ""}`}
            >
              All Users
            </Link>
          </li>
          <li>
            <Link
              to="/create"
              className={`nav-link ${isActive("/create") ? "active" : ""}`}
            >
              Add User
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
