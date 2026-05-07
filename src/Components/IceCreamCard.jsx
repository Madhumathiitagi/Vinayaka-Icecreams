import React from "react";
import { useNavigate } from "react-router-dom";

const IceCreamCard = ({ item, addToCart, wishlist, setWishlist }) => {
  const navigate = useNavigate();

  const isInWishlist = wishlist.some((w) => w.id === item.id);

  const toggleWishlist = () => {
    if (isInWishlist) {
      setWishlist(wishlist.filter((w) => w.id !== item.id));
    } else {
      setWishlist([...wishlist, item]);
    }
  };

  return (
    <div
      style={{
        width: "250px",
        background: "white",
        padding: "20px",
        borderRadius: "20px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "15px",
        }}
      />

      <p
        style={{
          background: "#ffe4ec",
          color: "#ff4f81",
          display: "inline-block",
          padding: "5px 10px",
          borderRadius: "20px",
          fontSize: "13px",
          marginBottom: "10px",
        }}
      >
        {item.category}
      </p>

      <h2>{item.name}</h2>

      <p>{item.description}</p>

      <h3>₹{item.price}</h3>

      <button
        onClick={() => addToCart(item)}
        style={btn}
      >
        Add to Cart
      </button>

      <button
        onClick={() => navigate(`/product/${item.id}`)}
        style={{
          ...btn,
          marginTop: "10px",
          background: "#444",
        }}
      >
        View Details
      </button>
    </div>
  );
};

const btn = {
  padding: "12px",
  border: "none",
  background: "#ff6fa5",
  color: "white",
  borderRadius: "10px",
  cursor: "pointer",
  width: "100%",
};

export default IceCreamCard;
