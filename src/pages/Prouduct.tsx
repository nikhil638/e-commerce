import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Product.css";

interface ProductType {
  id: number;
  title: string;
  price: number;
  image: string;
}

const Product: React.FC = () => {
  const [products, setProducts] = useState<ProductType[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data: ProductType[] = await res.json();
        setProducts(data);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{ width: "150px", height: "150px", objectFit: "contain" }}
              />
              <h3 style={{ fontSize: "16px", marginTop: "10px" }}>
                {product.title}
              </h3>
              <p style={{ fontWeight: "bold" }}>${product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Product;
