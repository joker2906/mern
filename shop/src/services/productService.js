import api from "./api";

const BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "http://localhost:5000";
const IMAGE_BASE = `${BASE_URL}/images/`;

// Helper function to infer category
const inferCategory = (product) => {
  const text = `${product.name || ""} ${product.description || ""}`.toLowerCase();
  
  if (text.includes("shoes") || text.includes("heels") || text.includes("footwear")) {
    return "Footwear";
  }
  if (text.includes("women") || text.includes("saree") || text.includes("western") || text.includes("ethnic")) {
    return "Women";
  }
  if (text.includes("men")) {
    return "Men";
  }
  if (text.includes("kids") || text.includes("child") || text.includes("baby")) {
    return "Kids";
  }
  if (text.includes("sunscreen") || text.includes("lip balm") || text.includes("perfume") || text.includes("shampoo")) {
    return "Beauty";
  }
  return product.category || "Other";
};

export const getAllProducts = async () => {
  try {
    console.log("Fetching products from:", `${api.defaults.baseURL}/products`);
    const res = await api.get("/products");
    console.log("API Response:", res);
    
    if (!res.data) {
      console.error("No data received from API");
      return [];
    }

    const products = Array.isArray(res.data) ? res.data : [];
    console.log(`Found ${products.length} products`);
    
    return products.map((p) => ({
      ...p,
      category: inferCategory(p),
      imageUrl: p.image ? `${IMAGE_BASE}${p.image}` : ''
    }));
    
  } catch (error) {
    console.error("Error fetching products:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      url: error.config?.url
    });
    return []; // Return empty array on error
  }
};