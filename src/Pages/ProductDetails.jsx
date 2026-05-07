import React from "react";
import { useParams } from "react-router-dom";
import products from "../Data/data";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === parseInt(id)
  );

  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        width="300"
      />

      <h1>{product.name}</h1>

      <p>{product.description}</p>

      <h2>₹{product.price}</h2>
    </div>
  );
};

export default ProductDetails;
