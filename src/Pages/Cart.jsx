import React from "react";
import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom,#fff0f5,#ffe4ec)",
      }}
    >
      <Navbar cartCount={cart.length} />

      <h1
        style={{
          textAlign: "center",
          paddingTop: "20px",
        }}
      >
        Your Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "50px",
          }}
        >
          <h2>Your cart is empty</h2>
          <button
            onClick={() => navigate("/home")}
            style={{
              padding: "15px 30px",
              background: "#ff6fa5",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div
          style={{
            maxWidth: "800px",
            margin: "auto",
            padding: "40px",
          }}
        >
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                background: "white",
                padding: "20px",
                borderRadius: "20px",
                marginBottom: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginRight: "20px",
                }}
              />

              <div style={{ flex: 1 }}>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() =>
                    updateQuantity(item.id, (item.quantity || 1) - 1)
                  }
                  style={{
                    padding: "5px 10px",
                    background: "#ff6fa5",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  -
                </button>

                <span>{item.quantity || 1}</span>

                <button
                  onClick={() =>
                    updateQuantity(item.id, (item.quantity || 1) + 1)
                  }
                  style={{
                    padding: "5px 10px",
                    background: "#ff6fa5",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
              </div>

              <div style={{ marginLeft: "20px" }}>
                <h4>₹{item.price * (item.quantity || 1)}</h4>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  marginLeft: "20px",
                  padding: "5px 10px",
                  background: "#ff4f81",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h2>Total: ₹{total}</h2>

            <button
              onClick={() => navigate("/checkout")}
              style={{
                padding: "15px 30px",
                background: "#ff4f81",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                marginTop: "20px",
                fontSize: "16px",
              }}
            >
              Proceed To Checkout 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
