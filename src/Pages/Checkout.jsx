import React from "react";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    setCart([]);
    localStorage.removeItem("cart");
    navigate("/order-success");
  };

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom,#fff0f5,#ffe4ec)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#ff4f81",
        }}
      >
        Checkout 🍨
      </h1>

      <div
        style={{
          maxWidth: "600px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        {cart.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "15px",
            }}
          >
            <h3>{item.name}</h3>

            <h3>
              ₹{item.price} × {item.quantity}
            </h3>
          </div>
        ))}

        <hr />

        <h2>Total: ₹{total}</h2>

        <button
          onClick={placeOrder}
          style={{
            width: "100%",
            padding: "15px",
            background: "#ff4f81",
            color: "white",
            border: "none",
            borderRadius: "12px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          Place Order 🚀
        </button>
      </div>
    </div>
  );
};

export default Checkout;