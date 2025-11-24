// src/pages/Cart.tsx
import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "./Cart.css"; 

const Cart: React.FC = () => {
  const { cartItems, removeFromCart, clearCart, totalAmount, totalItems } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Your Cart is Empty</h1>
        <Link to="/products">Go to Products</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Cart</h1>
      <p>
        Total items: <strong>{totalItems}</strong>
      </p>
      <p>
        Total amount: <strong>${totalAmount.toFixed(2)}</strong>
      </p>

      <button
        onClick={clearCart}
        style={{
          marginBottom: "20px",
          padding: "8px 16px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: "#b91c1c",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Clear Cart
      </button>

      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "15px",
            borderBottom: "1px solid #e5e7eb",
            paddingBottom: "10px",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{ width: "80px", height: "80px", objectFit: "contain" }}
          />
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0 }}>{item.title}</h3>
            <p style={{ margin: "4px 0" }}>
              ${item.price} × {item.quantity} ={" "}
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </p>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            style={{
              padding: "6px 12px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#dc2626",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
