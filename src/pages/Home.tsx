import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home: React.FC = () => {
  return (
    <div style={{ fontFamily: "sans-serif" }}>
      {/* Hero Section */}
      <section
        style={{
          background:
            "linear-gradient(to right, #1f2937, #111827)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <div style={{ maxWidth: "600px" }}>
          <h1 style={{ fontSize: "48px", fontWeight: "bold", lineHeight: "1.2" }}>
            Discover the Best Deals in Fashion, Electronics & More
          </h1>
          <p style={{ marginTop: "15px", fontSize: "18px", opacity: 0.9 }}>
            Shop the latest and trending products at the best prices.  
            Quality guaranteed with fast delivery.
          </p>

          <Link
            to="/products"
            style={{
              marginTop: "25px",
              display: "inline-block",
              padding: "12px 25px",
              backgroundColor: "#fbbf24",
              color: "#111827",
              borderRadius: "6px",
              fontWeight: "bold",
              textDecoration: "none",
            }}
          >
            Shop Now →
          </Link>
        </div>

       <div className="newImg">
         <img
          src="https://fakestoreapi.com/icons/logo.png"
          alt="Hero"
          style={{ width: "350px", marginLeft: "60px" }}
        />
       </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: "50px 30px" }}>
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Shop by Categories
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {[
            { name: "Men's Clothing", cat: "men's clothing" },
            { name: "Women's Clothing", cat: "women's clothing" },
            { name: "Electronics", cat: "electronics" },
            { name: "Jewellery", cat: "jewelery" },
          ].map((category) => (
            <Link
              key={category.cat}
              to={`/products?category=${category.cat}`}
              style={{
                textAlign: "center",
                padding: "20px",
                backgroundColor: "#f3f4f6",
                borderRadius: "12px",
                textDecoration: "none",
                color: "#111827",
                fontWeight: "600",
                fontSize: "18px",
                transition: "0.3s",
              }}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Banner */}
      <section
        style={{
          marginTop: "40px",
          padding: "50px",
          backgroundColor: "#111827",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "36px", fontWeight: "bold" }}>🔥 Best Sellers</h2>
        <p style={{ marginTop: "10px", opacity: 0.8 }}>
          Top-rated products chosen by our customers
        </p>

        <Link
          to="/products"
          style={{
            marginTop: "20px",
            display: "inline-block",
            padding: "12px 30px",
            backgroundColor: "#fbbf24",
            color: "#111827",
            borderRadius: "8px",
            fontWeight: "bold",
            textDecoration: "none",
          }}
        >
          Explore Best Sellers →
        </Link>
      </section>

      {/* Call to Action */}
      <section
        style={{
          padding: "60px 20px",
          textAlign: "center",
          backgroundColor: "#fbbf24",
        }}
      >
        <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "15px" }}>
          Ready to Shop?
        </h2>
        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
          Find the perfect products for your lifestyle.  
          From fashion to electronics — we have it all.
        </p>

        <Link
          to="/products"
          style={{
            padding: "12px 25px",
            backgroundColor: "#111827",
            color: "#fff",
            borderRadius: "6px",
            fontSize: "18px",
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          Browse Products →
        </Link>
      </section>
    </div>
  );
};

export default Home;
