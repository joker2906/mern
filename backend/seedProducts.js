import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI, { dbName: "test" })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const products = [
  { name: "Casual Wear", price: 299.99, image: "casual.jpg", category: "Men", description: "Casual wear" },
  { name: "Formal Wear", price: 499.99, image: "formal.jpg", category: "Men", description: "Formal wear" },
  { name: "Jeans", price: 949.99, image: "jeans.jpg", category: "Men", description: "Men jeans" },
  { name: "Shorts", price: 199.99, image: "shorts.jpg", category: "Men", description: "Men shorts" },
  { name: "Track Pants", price: 349.99, image: "trackpants.jpg", category: "Men", description: "Men track pants" },
  { name: "T-Shirt", price: 249.99, image: "tshirt.jpg", category: "Men", description: "Men tshirt" },

  { name: "Dress", price: 599.99, image: "dress.jpg", category: "Women", description: "Women's dress" },
  { name: "Saree Wear", price: 799.99, image: "sareewear.jpg", category: "Women", description: "Saree wear" },
  { name: "Western Wear", price: 399.99, image: "westernwear.jpg", category: "Women", description: "Women's western wear" },
  { name: "Ethnic Wear", price: 499.99, image: "ethnicwear.jpg", category: "Women", description: "Ethnic wear" },

  { name: "Baby Dress", price: 199.99, image: "babydress.jpg", category: "Kids", description: "Baby dress" },
  { name: "Child Boy Wear", price: 299.99, image: "childboy.jpg", category: "Kids", description: "Child boy wear" },
  { name: "Child Dress", price: 249.99, image: "childshirt.jpg", category: "Kids", description: "Child dress" },
  { name: "Kids Wear", price: 349.99, image: "kidswear.jpg", category: "Kids", description: "Kids wear" },

  { name: "Sunscreen", price: 299.99, image: "sunscreen.jpg", category: "Beauty", description: "Skin sunscreen" },
  { name: "Lip Balm", price: 149.99, image: "lipbalm.jpg", category: "Beauty", description: "Lip balm" },
  { name: "Perfume", price: 799.99, image: "perfume.jpg", category: "Beauty", description: "Perfume" },
  { name: "Shampoo", price: 349.99, image: "shampoo.jpg", category: "Beauty", description: "Shampoo" },

  { name: "Formal Shoes", price: 799.99, image: "fromalshoes.jpg", category: "Footwear", description: "Formal shoes" },
  { name: "Running Shoes", price: 599.99, image: "runningshoes.jpg", category: "Footwear", description: "Running shoes" },
  { name: "High Heels", price: 699.99, image: "footheels.jpg", category: "Footwear", description: "High heels" },
  { name: "Women's Footwear", price: 499.99, image: "footwearwomens.jpg", category: "Footwear", description: "Women's footwear" }
];

const seed = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products seeded successfully");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seed();
