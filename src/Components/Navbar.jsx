import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 40px",
        background: "#ff6fa5",
        color: "white",
      }}
    >
      <h2>Vinayaka Icecreams 🍦</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/home" style={linkStyle}>
          Home
        </Link>

        <Link to="/cart" style={linkStyle}>
          Cart ({cartCount})
        </Link>

        <Link to="/login" style={linkStyle}>
          Logout
        </Link>
      </div>
    </nav>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

export default Navbar;
