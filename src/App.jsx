import "./App.css";
import { useState } from "react";
import {
  ShoppingCart,
  Sparkles,
  ArrowRight,
  Play,
  Check,
  Menu,
  Rocket,
  Trash2,
  Plus,
} from "lucide-react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Product images
import designTool from "./assets/products/design-tool.png";
import operation from "./assets/products/operation.png";
import portfolio from "./assets/products/portfolio.png";
import shoppingCart from "./assets/products/shopping-cart.png";
import socialMedia from "./assets/products/social-media.png";
import writing from "./assets/products/writing.png";

import heroImage from "./assets/banner.png";

// Product data
const products = [
  {
    id: 1,
    name: "AI Writing Pro",
    description: "Generate high-quality content, blogs, and marketing copy in seconds.",
    price: 29,
    period: "Monthly",
    tag: "Best Seller",
    tagType: "best",
    icon: writing,
    features: [
      "Unlimited AI generations",
      "50+ Writing templates",
      "SEO content checker",
      "Grammar checker",
    ],
  },
  {
    id: 2,
    name: "Design Templates Pack",
    description: "2000+ premium templates for social media, presentations, and marketing.",
    price: 49,
    period: "One-time",
    tag: "Popular",
    tagType: "popular",
    icon: designTool,
    features: [
      "2000+ templates",
      "Multiple layouts",
      "Commercial license",
      "Easy customization",
    ],
  },
  {
    id: 3,
    name: "Premium Stock Assets",
    description: "Access millions of royalty-free photos, videos, and graphics.",
    price: 19,
    period: "Monthly",
    tag: "New",
    tagType: "new",
    icon: portfolio,
    features: [
      "10M+ assets",
      "Commercial use",
      "High resolution",
      "No attribution",
    ],
  },
  {
    id: 4,
    name: "Automation Toolkit",
    description: "Automate repetitive tasks and streamline your workflow.",
    price: 79,
    period: "One-time",
    tag: "Popular",
    tagType: "popular",
    icon: operation,
    features: [
      "50+ automations",
      "API access",
      "Custom workflows",
      "Priority support",
    ],
  },
  {
    id: 5,
    name: "Resume Builder Pro",
    description: "Create professional resumes and cover letters that stand out.",
    price: 15,
    period: "One-time",
    tag: "New",
    tagType: "new",
    icon: portfolio,
    features: [
      "100+ templates",
      "ATS optimization",
      "PDF export",
      "Cover letter builder",
    ],
  },
  {
    id: 6,
    name: "Social Media Content Kit",
    description: "Complete toolkit for creating engaging social media content.",
    price: 39,
    period: "Monthly",
    tag: "Best Seller",
    tagType: "best",
    icon: socialMedia,
    features: [
      "500+ post templates",
      "Content calendar",
      "Hashtag generator",
      "Multiple platforms",
    ],
  },
  {
    id: 7,
    name: "E-commerce Toolkit",
    description: "Everything you need to manage and grow your online store.",
    price: 59,
    period: "Monthly",
    tag: "Popular",
    tagType: "popular",
    icon: shoppingCart,
    features: [
      "Store management",
      "Product analytics",
      "Sales tracking",
      "Inventory tools",
    ],
  },
  {
    id: 8,
    name: "Creative Design Suite",
    description: "Professional creative tools for your next big project.",
    price: 89,
    period: "Yearly",
    tag: "New",
    tagType: "new",
    icon: designTool,
    features: [
      "Advanced editing",
      "Premium resources",
      "Cloud storage",
      "Team collaboration",
    ],
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("products");
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  // Add product to cart
  const addToCart = (product) => {
    const alreadyAdded = cart.some((item) => item.id === product.id);

    if (alreadyAdded) {
      toast.info("This product is already in your cart!");
      return;
    }

    setCart((previous) => [...previous, product]);
    toast.success(`${product.name} added to cart!`);
  };

  // Remove product
  const removeFromCart = (id) => {
    const product = cart.find((item) => item.id === id);

    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );

    toast.error(`${product?.name || "Product"} removed from cart!`);
  };

  // Checkout
  const checkout = () => {
    if (cart.length === 0) {
      toast.warning("Your cart is empty!");
      return;
    }

    setCart([]);
    toast.success("Checkout successful! Thank you for shopping.");
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
    setActiveTab("products");
  };

  return (
    <div className="digitools">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="logo">
          Digi<span>Tools</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu />
        </button>

        <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>FAQ</a>
        </div>

        <div className="nav-actions">
          <button
            className="nav-cart"
            onClick={() => {
              setActiveTab("cart");
              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <ShoppingCart size={19} />
            {cart.length > 0 && (
              <span className="cart-count">{cart.length}</span>
            )}
          </button>

          <a href="#pricing" className="login-btn">Login</a>
          <a href="#pricing" className="primary-btn small-btn">
            Get Started
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            New: AI-Powered Tools Available
          </div>

          <h1>
            Supercharge Your
            <br />
            Digital Workflow
          </h1>

          <p>
            Access premium AI tools, design assets, templates, and
            productivity software—all in one place. Start creating
            faster today.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={scrollToProducts}>
              Explore Products <ArrowRight size={17} />
            </button>

            <button
              className="secondary-btn"
              onClick={() => document.getElementById("features")?.scrollIntoView({
                behavior: "smooth",
              })}
            >
              <Play size={15} /> Watch Demo
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="Digital technology illustration" />
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-item">
          <h2>50K+</h2>
          <p>Active Users</p>
        </div>

        <div className="stat-item">
          <h2>200+</h2>
          <p>Premium Tools</p>
        </div>

        <div className="stat-item">
          <h2>4.9</h2>
          <p>Average Rating</p>
        </div>
      </section>

      {/* PRODUCTS AND CART */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <h2>Premium Digital Tools</h2>
          <p>
            Choose from our curated collection of premium digital
            products designed to boost your productivity and creativity.
          </p>

          <div className="tabs">
            <button
              className={activeTab === "products" ? "tab active" : "tab"}
              onClick={() => setActiveTab("products")}
            >
              Products
            </button>

            <button
              className={activeTab === "cart" ? "tab active" : "tab"}
              onClick={() => setActiveTab("cart")}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>

        {/* PRODUCT GRID */}
        {activeTab === "products" && (
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-top">
                  <img
                    src={product.icon}
                    alt={product.name}
                    className="product-icon"
                  />

                  <span className={`product-tag ${product.tagType}`}>
                    {product.tag}
                  </span>
                </div>

                <h3>{product.name}</h3>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-price">
                  ${product.price}
                  <span>/{product.period === "One-time" ? "Once" : product.period}</span>
                </div>

                <ul className="features-list">
                  {product.features.map((feature, index) => (
                    <li key={index}>
                      <Check size={15} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className="buy-btn"
                  onClick={() => addToCart(product)}
                  disabled={cart.some((item) => item.id === product.id)}
                >
                  {cart.some((item) => item.id === product.id)
                    ? "Added to Cart ✓"
                    : "Buy Now"}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* CART SECTION */}
        {activeTab === "cart" && (
          <div className="cart-container">
            <div className="cart-box">
              <h3>Your Cart</h3>

              {cart.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={55} />
                  <h3>Your cart is empty!</h3>
                  <p>Looks like you haven't added any products yet.</p>

                  <button
                    className="primary-btn"
                    onClick={() => setActiveTab("products")}
                  >
                    Explore Products
                  </button>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item) => (
                      <div className="cart-item" key={item.id}>
                        <img src={item.icon} alt={item.name} />

                        <div className="cart-item-info">
                          <h4>{item.name}</h4>
                          <p>${item.price}</p>
                        </div>

                        <button
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="cart-total">
                    <span>Total ({cart.length} products)</span>
                    <strong>${totalPrice}</strong>
                  </div>

                  <button className="checkout-btn" onClick={checkout}>
                    Proceed To Checkout
                    <ArrowRight size={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </section>

      {/* GET STARTED STEPS */}
      <section className="steps-section" id="features">
        <div className="section-heading">
          <h2>Get Started In 3 Steps</h2>
          <p>Start your digital journey in just a few simple steps.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon">
              <Plus size={27} />
            </div>
            <h3>Create Account</h3>
            <p>Sign up for free in seconds. No credit card required.</p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <div className="step-icon">
              <ShoppingCart size={27} />
            </div>
            <h3>Choose Products</h3>
            <p>Browse our catalog and select the tools that fit your needs.</p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon">
              <Rocket size={27} />
            </div>
            <h3>Start Creating</h3>
            <p>Download and start using your premium tools immediately.</p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section" id="pricing">
        <div className="section-heading">
          <h2>Simple, Transparent Pricing</h2>
          <p>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <p>Perfect for getting started</p>
            <h2>$0<span>/Month</span></h2>

            <ul>
              <li><Check /> Access to 10 free tools</li>
              <li><Check /> Basic templates</li>
              <li><Check /> Community support</li>
              <li><Check /> 1 project per month</li>
            </ul>

            <button className="buy-btn" onClick={() => toast.success("Starter plan selected!")}>
              Get Started Free
            </button>
          </div>

          <div className="pricing-card featured-plan">
            <span className="popular-label">Most Popular</span>
            <h3>Pro</h3>
            <p>Best for professionals</p>
            <h2>$29<span>/Month</span></h2>

            <ul>
              <li><Check /> Access to all premium tools</li>
              <li><Check /> Unlimited templates</li>
              <li><Check /> Priority support</li>
              <li><Check /> Unlimited projects</li>
              <li><Check /> Cloud sync</li>
              <li><Check /> Advanced analytics</li>
            </ul>

            <button className="plan-white-btn" onClick={() => toast.success("Pro trial selected!")}>
              Start Pro Trial
            </button>
          </div>

          <div className="pricing-card">
            <h3>Enterprise</h3>
            <p>For teams and businesses</p>
            <h2>$99<span>/Month</span></h2>

            <ul>
              <li><Check /> Everything in Pro</li>
              <li><Check /> Team collaboration</li>
              <li><Check /> Custom integrations</li>
              <li><Check /> Dedicated support</li>
              <li><Check /> SLA guarantee</li>
              <li><Check /> Custom branding</li>
            </ul>

            <button className="buy-btn" onClick={() => toast.info("Contact our sales team!")}>
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready To Transform Your Workflow?</h2>
        <p>
          Join thousands of professionals who are already using DigiTools
          to work smarter. Start your free trial today!
        </p>

        <div className="cta-buttons">
          <button className="cta-white-btn" onClick={scrollToProducts}>
            Explore Products
          </button>

          <a href="#pricing" className="cta-outline-btn">
            View Pricing
          </a>
        </div>

        <small>14-day free trial • No credit card required • Cancel anytime</small>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="footer">
        <div className="footer-main">
          <div className="footer-about">
            <h2>DigiTools</h2>
            <p>
              Premium digital tools for creators, professionals, and
              businesses. Work smarter with our suite of powerful tools.
            </p>
          </div>

          <div className="footer-column">
            <h4>Product</h4>
            <a href="#products">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#products">Templates</a>
            <a href="#products">Integrations</a>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <a href="#footer">About</a>
            <a href="#footer">Blog</a>
            <a href="#footer">Careers</a>
            <a href="#footer">Press</a>
          </div>

          <div className="footer-column">
            <h4>Resources</h4>
            <a href="#footer">Documentation</a>
            <a href="#footer">Help Center</a>
            <a href="#footer">Community</a>
            <a href="#footer">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Social Links</h4>
            <div className="social-links">
              <a href="#footer" aria-label="Instagram">◎</a>
              <a href="#footer" aria-label="Facebook">f</a>
              <a href="#footer" aria-label="Twitter">𝕏</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 DigiTools. All rights reserved.</p>
          <div>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms of Service</a>
            <a href="#footer">Cookies</a>
          </div>
        </div>
      </footer>

      {/* TOAST NOTIFICATIONS */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="light"
        newestOnTop
      />

    </div>
  );
}

export default App;
