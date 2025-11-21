import React, { useEffect, useState } from "react";
import api from "./services/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  const baseURL = (import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "http://localhost:5000");

  const getImageUrl = (imageValue) => {
    if (!imageValue) return "";
    if (typeof imageValue === "string" && imageValue.startsWith("http")) {
      return imageValue;
    }
    return `${baseURL}/images/${imageValue.replace(/^\/+/, "")}`;
  };

  useEffect(() => {
    api.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>🛍️ Product List</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {products.map((p) => (
          <div key={p._id} style={{ border: "1px solid #ddd", padding: 10, width: 200 }}>
            <img src={getImageUrl(p.image)} alt={p.name} width="100%" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
