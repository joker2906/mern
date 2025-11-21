import api from "./api";
const BASE_URL = (import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "http://localhost:5000");
const IMAGE_BASE = `${BASE_URL}/images/`;
// Try to infer a category if backend did not send one
const inferCategory = (product) => {
  const text = `${product.name || ""} ${product.description || ""}`.toLowerCase();
  // Footwear FIRST: anything clearly about footwear (men or women)
  if (
    text.includes("shoes") ||
    text.includes("heels") ||
    text.includes("footwear") ||
    text.includes("women's footwear")
  ) {
    return "Footwear"
  }
  // Women: clothing keywords for women/
  if (
    text.includes("women") ||
    text.includes("saree wear") ||
    text.includes("western wear") ||
    text.includes("ethnic wear")
  ) {
    return "Women";
  }
  // Men
  if (text.includes("men")) {
    return "Men";
  }

  // Kids
  if (text.includes("kids") || text.includes("child") || text.includes("baby")) {
    return "Kids";
  }

  // Beauty
  if (
    text.includes("sunscreen") ||
    text.includes("lip balm") ||
    text.includes("perfume") ||
    text.includes("shampoo")
  ) {
    return "Beauty";
  }

  return product.category || "";
};

export const getAllProducts = async () => {
  const res = await api.get("/products");
  console.log("PRODUCTS FROM BACKEND:", res.data);
  return res.data.map((p) => {
    const category = inferCategory(p);
    const imageFile = p.name === "Formal Shoes" ? "fromalshoes.jpg" : p.image;
    return {
      ...p,
      category,
      imageUrl: IMAGE_BASE + imageFile,
    };
  });
};
