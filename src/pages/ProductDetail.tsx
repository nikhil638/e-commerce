import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { ProductType } from "../context/CartContext";
import "./ProductDetail.css";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductType | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data: ProductType = await res.json();
        setProduct(data);
      } catch (error) {
        console.log("Error fetching product:", error);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (!product) {
    return <h2 style={{ padding: "20px" }}>Loading...</h2>;
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div style={{ padding: "30px", display: "flex", gap: "40px" }}>
      {/* Product Image */}
      <div>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "300px", height: "300px", objectFit: "contain" }}
        />
      </div>

      {/* Product Details */}
      <div style={{ maxWidth: "600px" }}>
        <h1>{product.title}</h1>
        <p style={{ fontSize: "20px", fontWeight: "bold" }}>${product.price}</p>
        <p style={{ marginTop: "10px" }}>
          <strong>Category:</strong> {product.category}
        </p>
        <p style={{ marginTop: "15px", lineHeight: "1.6" }}>
          {product.description}
        </p>

        <button
          onClick={handleAddToCart}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#111827",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>

        <div style={{ marginTop: "15px" }}>
          <Link to="/cart">Go to Cart</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
