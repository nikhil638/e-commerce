// src/components/Layout.tsx
import React from "react";
import { Outlet, Link } from "react-router-dom";

const Layout: React.FC = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header
        style={{
          padding: "15px 30px",
          backgroundColor: "#ADD8E6",
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link to="/"><h2 style={{ margin: 0 }}>My Store</h2></Link>

        <nav style={{ display: "flex", gap: "15px" }}>
          {/* <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
            Home
          </Link> */}
          <Link to="/products" style={{ color: "#fff", textDecoration: "none" }}>
            Products
          </Link>
          <Link to="/cart" style={{ color: "#fff", textDecoration: "none" }}>
            Cart
          </Link>
        </nav>
      </header>

      {/* Page Content */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer
        style={{
          padding: "10px 20px",
          backgroundColor: "#f3f4f6",
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        <p style={{ margin: 0 }}>© {new Date().getFullYear()} My Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
