export const baseImageURL =
  (import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "http://localhost:5000") +
  "/images";

export const getImageUrl = (imageValue) => {
  if (!imageValue) return "";
  if (typeof imageValue === "string" && imageValue.startsWith("http")) {
    return imageValue;
  }
  return `${baseImageURL}/${String(imageValue).replace(/^\/+/, "")}`;
};
