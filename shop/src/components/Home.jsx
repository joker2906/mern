import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { FaBars, FaSearch, FaTimes, FaSignOutAlt, FaHome, FaUser, FaShoppingBag, FaBaby, FaSpa, FaShoePrints } from "react-icons/fa";
import { useCart } from "./useCartHook";
import Footer from "./Footer";
import { getAllProducts } from "../services/productService";
import { getImageUrl } from "../services/imageUrl";

export default function Home() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart, wishlist, searchQuery, setSearchQuery, clearCart } = useCart();

  const [products, setProducts] = useState([]);
  const logoImage = getImageUrl("logo.jpg");

  useEffect(() => {
    getAllProducts()
      .then((res) => {
        console.log("PRODUCTS:", res);
        console.log("CATEGORIES:", [...new Set(res.map((p) => p.category))]);
        setProducts(res);
      })
      .catch((err) => {
        console.error("Failed to load products", err);
      });
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    clearCart();
    navigate("/login");
    setIsMenuOpen(false);
  };

  const handleProductClick = (product) => {
    const name = (product.name || "").toLowerCase();

    // Mens
    if (name.includes("casual wear")) return navigate("/casual");
    if (name.includes("formal wear")) return navigate("/formal");
    if (name.includes("jeans")) return navigate("/jeans");
    if (name.includes("shorts")) return navigate("/shorts");
    if (name.includes("track pants")) return navigate("/trackpants");
    if (name.includes("t-shirt") || name.includes("tshirt")) return navigate("/Tshirts");

    // Womens
    if (name.includes("dress")) return navigate("/dress");
    if (name.includes("saree wear")) return navigate("/sareewear");
    if (name.includes("western wear")) return navigate("/westernwear");
    if (name.includes("ethnic wear")) return navigate("/ethnicwear");

    // Kids
    if (name.includes("baby dress")) return navigate("/babydress");
    if (name.includes("child boy wear")) return navigate("/childboywear");
    if (name.includes("child dress")) return navigate("/childdress");
    if (name.includes("kids wear")) return navigate("/kidswear");

    // Beauty
    if (name.includes("sunscreen")) return navigate("/sunscreen");
    if (name.includes("lip balm")) return navigate("/lipbalm");
    if (name.includes("perfume")) return navigate("/perfume");
    if (name.includes("shampoo")) return navigate("/shampoo");

    // Footwear
    if (name.includes("formal shoes")) return navigate("/formalshoes");
    if (name.includes("running shoes")) return navigate("/runningshoes");
    if (name.includes("high heels")) return navigate("/footheels");
    if (name.includes("women's footwear")) return navigate("/footwearwomen");

    // Fallback: generic product page
    return navigate("/product/" + product._id);
  };

  const filterCategory = (cat) => {
    const target = (cat || "").toLowerCase();
    return products.filter((p) => {
      const c = (p.category || "").toLowerCase();
      return c === target;
    });
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        {/* HEADER */}
        <header className="header">
          <div className="logo-container">
            <img src={logoImage} alt="Logo" className="logo" />
          </div>

          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-button" style={{ color: "#000" }}>
              <FaSearch />
            </button>
          </div>

          <div className="auth-container">
            <span onClick={() => navigate("/wishlist")}>
              ❤️ ({wishlist.length})
            </span>
            <span onClick={() => navigate("/cart")}>🛒 ({cart.length})</span>
          </div>
        </header>

        {/* NAV MENU */}
        <nav className="nav">
          <button
            className="hamburger-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <div className={`side-menu ${isMenuOpen ? "open" : ""}`}>
            <div className="menu-header">
              <h3>Categories</h3>
              <FaTimes
                className="close-menu"
                onClick={() => setIsMenuOpen(false)}
              />
            </div>
            <div className="menu-items-container">
              <div className="menu-item" onClick={() => { navigate("/men"); setIsMenuOpen(false); }}>
                <FaUser className="menu-icon" />
                <span>Men</span>
              </div>
              <div className="menu-item" onClick={() => { navigate("/women"); setIsMenuOpen(false); }}>
                <FaUser className="menu-icon" />
                <span>Women</span>
              </div>
              <div className="menu-item" onClick={() => { navigate("/kids"); setIsMenuOpen(false); }}>
                <FaBaby className="menu-icon" />
                <span>Kids</span>
              </div>
              <div className="menu-item" onClick={() => { navigate("/beauty"); setIsMenuOpen(false); }}>
                <FaSpa className="menu-icon" />
                <span>Beauty</span>
              </div>
              <div className="menu-item" onClick={() => { navigate("/footwear"); setIsMenuOpen(false); }}>
                <FaShoePrints className="menu-icon" />
                <span>Footwear</span>
              </div>
              <div className="menu-divider"></div>
              <div className="menu-item logout" onClick={() => { navigate("/"); setIsMenuOpen(false); }}>
                <FaSignOutAlt className="menu-icon" />
                <span>Logout</span>
              </div>
            </div>
          </div>

          {isMenuOpen && (
            <div className="overlay" onClick={() => setIsMenuOpen(false)} />
          )}
        </nav>

        <main className="main-content">
          {/* MEN SECTION */}
          <section id="mens-section" className="mens-section">
            <h2 className="section-title">Mens</h2>
            <div className="product-grid">
              {filterCategory("Men").map((p) => (
                <div
                  className="product-card"
                  key={p._id}
                  onClick={() => handleProductClick(p)}
                >
                  <img src={p.imageUrl} alt={p.name} className="product-image" />
                  <h3 className="product-title">{p.name}</h3>
                  <p className="product-price">₹{p.price}</p>
                </div>
              ))}
            </div>
          </section>

          {/* WOMEN SECTION */}
          <section id="womens-section" className="womens-section">
            <h2 className="section-title">Womens</h2>
            <div className="product-grid">
              {filterCategory("Women").map((p) => (
                <div
                  className="product-card"
                  key={p._id}
                  onClick={() => handleProductClick(p)}
                >
                  <img src={p.imageUrl} alt={p.name} className="product-image" />
                  <h3 className="product-title">{p.name}</h3>
                  <p className="product-price">₹{p.price}</p>
                </div>
              ))}
            </div>
          </section>

          {/* KIDS */}
          <section id="kids-section" className="kids-section">
            <h2 className="section-title">Kids</h2>
            <div className="product-grid">
              {filterCategory("Kids").map((p) => (
                <div
                  className="product-card"
                  key={p._id}
                  onClick={() => handleProductClick(p)}
                >
                  <img src={p.imageUrl} alt={p.name} className="product-image" />
                  <h3 className="product-title">{p.name}</h3>
                  <p className="product-price">₹{p.price}</p>
                </div>
              ))}
            </div>
          </section>

          {/* BEAUTY */}
          <section id="beauty-section" className="kids-section">
            <h2 className="section-title">Beauty</h2>
            <div className="product-grid">
              {filterCategory("Beauty").map((p) => (
                <div
                  className="product-card"
                  key={p._id}
                  onClick={() => handleProductClick(p)}
                >
                  <img src={p.imageUrl} alt={p.name} className="product-image" />
                  <h3 className="product-title">{p.name}</h3>
                  <p className="product-price">₹{p.price}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FOOTWEAR */}
          <section id="footwear-section" className="kids-section">
            <h2 className="section-title">Footwear</h2>
            <div className="product-grid">
              {filterCategory("Footwear").map((p) => (
                <div
                  className="product-card"
                  key={p._id}
                  onClick={() => handleProductClick(p)}
                >
                  <img src={p.imageUrl} alt={p.name} className="product-image" />
                  <h3 className="product-title">{p.name}</h3>
                  <p className="product-price">₹{p.price}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}
