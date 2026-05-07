import React from "react";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom,#fff0f5,#ffe4ec)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "60px 40px",
          borderRadius: "30px",
          textAlign: "center",
          boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          maxWidth: "500px",
        }}
      >
        <div
          style={{
            fontSize: "80px",
            marginBottom: "20px",
            animation: "bounce 1s infinite",
          }}
        >
          🎉
        </div>

        <h1
          style={{
            color: "#ff4f81",
            marginBottom: "20px",
          }}
        >
          Order Placed Successfully!
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Your order has been confirmed. You'll receive it soon! 🚚
        </p>

        <div
          style={{
            background: "#f5f5f5",
            padding: "20px",
            borderRadius: "15px",
            marginBottom: "30px",
          }}
        >
          <p style={{ fontSize: "16px", color: "#333" }}>
            Thank you for ordering from <strong>Vinayaka Icecreams!</strong>
          </p>
          <p style={{ fontSize: "14px", color: "#999", marginTop: "10px" }}>
            Order confirmation has been sent to your email.
          </p>
        </div>

        <button
          onClick={() => navigate("/home")}
          style={{
            padding: "15px 40px",
            background: "#ff4f81",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          Continue Shopping
        </button>

        <button
          onClick={() => navigate("/home")}
          style={{
            padding: "15px 40px",
            background: "#444",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Go Home
        </button>
      </div>

      <style>
        {`
          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }
        `}
      </style>
    </div>
  );
};

export default OrderSuccess;