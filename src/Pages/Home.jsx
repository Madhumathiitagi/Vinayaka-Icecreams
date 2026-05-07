import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import IceCreamCard from "../Components/IceCreamCard";
import products from "../Data/data";

const Home = ({ cart, setCart, wishlist, setWishlist }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (item) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  return (
    <div
      style={{
        background:
          "linear-gradient(to bottom,#fff0f5,#ffe4ec)",
        minHeight: "100vh",
      }}
    >
      <Navbar cartCount={cart.length} />

      <h1
        style={{
          textAlign: "center",
          paddingTop: "20px",
          color: "#ff6fa5",
        }}
      >
        Vinayaka Desserts Menu 🍦
      </h1>

      {/* Search and Filter Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search desserts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "15px",
            width: "300px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
            minWidth: "150px",
          }}
        >
          <option>All</option>
          <option>Ice Cream</option>
          <option>Milkshake</option>
          <option>DBC</option>
          <option>Brownie</option>
          <option>Waffle</option>
        </select>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          justifyContent: "center",
          padding: "40px",
        }}
      >
        {products
          .filter((item) => {
            return (
              item.name
                .toLowerCase()
                .includes(search.toLowerCase()) &&
              (category === "All" ||
                item.category === category)
            );
          })
          .map((item) => (
            <IceCreamCard
              key={item.id}
              item={item}
              addToCart={addToCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          ))}
      </div>
    </div>
  );
};

export default Home;
