import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Check login status
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    const storedName = localStorage.getItem("userName");
    
    setIsLoggedIn(loggedIn);
    if (storedName) {
      setUserName(storedName);
    }

    const savedCart = localStorage.getItem("cart");
    const savedWishlist = localStorage.getItem("wishlist");
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    
    // Check if user just logged in and should be redirected to home
    const redirectAfterLogin = localStorage.getItem("redirectAfterLogin");
    if (redirectAfterLogin === "home" && loggedIn) {
      localStorage.removeItem("redirectAfterLogin");
      // Stay on home page
      showNotification("Welcome back! You're now logged in.", "success");
    }
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const showNotification = (message, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
  };

  // Protected action handler - redirects to login if not logged in
  const handleProtectedAction = (action, data = null) => {
    if (!isLoggedIn) {
      // Store the intended action to redirect after login
      localStorage.setItem("intendedAction", action);
      if (data) {
        localStorage.setItem("actionData", JSON.stringify(data));
      }
      // Redirect to login page
      navigate("/login");
    } else {
      // User is logged in, perform the action
      performAction(action, data);
    }
  };

  // Perform the actual action after login check
  const performAction = (action, data) => {
    switch(action) {
      case "getStarted":
        document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "explore":
        document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "enroll":
        if (data) {
          showNotification(`✨ Successfully enrolled in ${data}!`, "success");
        }
        break;
      case "addToCart":
        if (data) {
          const existingItem = cart.find(item => item.id === data.id);
          if (existingItem) {
            showNotification(`${data.title} is already in cart!`, "info");
          } else {
            setCart([...cart, { ...data, quantity: 1 }]);
            showNotification(`${data.title} added to cart! 🛒`, "success");
            setTimeout(() => setShowCart(true), 500);
          }
        }
        break;
      case "addToWishlist":
        if (data) {
          const existingItem = wishlist.find(item => item.id === data.id);
          if (existingItem) {
            showNotification(`${data.title} is already in wishlist!`, "info");
          } else {
            setWishlist([...wishlist, data]);
            showNotification(`${data.title} added to wishlist! ❤️`, "success");
            setTimeout(() => setShowWishlist(true), 500);
          }
        }
        break;
      case "newsletter":
        if (email) {
          showNotification(`🎉 Thanks for subscribing!`, "success");
          setEmail("");
        }
        break;
      default:
        break;
    }
  };

  const handleGetStarted = () => {
    handleProtectedAction("getStarted");
  };

  const handleExploreCourses = () => {
    handleProtectedAction("explore");
  };

  const addToCart = (course) => {
    handleProtectedAction("addToCart", course);
  };

  const addToWishlist = (course) => {
    handleProtectedAction("addToWishlist", course);
  };

  const removeFromCart = (courseId) => {
    if (!isLoggedIn) {
      handleProtectedAction("removeFromCart");
      return;
    }
    setCart(cart.filter(item => item.id !== courseId));
    showNotification("Item removed from cart", "info");
  };

  const removeFromWishlist = (courseId) => {
    if (!isLoggedIn) {
      handleProtectedAction("removeFromWishlist");
      return;
    }
    setWishlist(wishlist.filter(item => item.id !== courseId));
    showNotification("Item removed from wishlist", "info");
  };

  const updateQuantity = (courseId, newQuantity) => {
    if (!isLoggedIn) {
      handleProtectedAction("updateQuantity");
      return;
    }
    if (newQuantity < 1) return;
    setCart(cart.map(item => 
      item.id === courseId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.price === "Free" ? 0 : parseFloat(item.price.replace("$", ""));
      return total + (price * item.quantity);
    }, 0);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      handleProtectedAction("checkout");
      return;
    }
    if (cart.length === 0) {
      showNotification("Your cart is empty!", "error");
      return;
    }
    showNotification(`Proceeding to checkout for ${cart.length} course(s)...`, "success");
    setTimeout(() => {
      setCart([]);
      setShowCart(false);
      showNotification("Order placed successfully! 🎉", "success");
    }, 2000);
  };

  const handleEnroll = (courseTitle) => {
    handleProtectedAction("enroll", courseTitle);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("intendedAction");
    localStorage.removeItem("actionData");
    setIsLoggedIn(false);
    showNotification("Logged out successfully!", "info");
    // Stay on home page after logout
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    handleProtectedAction("newsletter");
  };

  const categories = ["All", "Development", "Data Science", "Design", "Programming", "AI/ML", "Business"];

  const allCourses = [
    { 
      id: 1, 
      title: "Complete Web Development Bootcamp", 
      students: "125,345", 
      rating: 4.8, 
      price: "Free",
      originalPrice: "$99.99",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Development",
      instructor: "Dr. Angela Yu",
      level: "Beginner",
      duration: "40 hours",
      enrolled: false
    },
    { 
      id: 2, 
      title: "Data Science & Machine Learning", 
      students: "89,421", 
      rating: 4.9, 
      price: "$49.99",
      originalPrice: "$199.99",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Data Science",
      instructor: "Prof. Andrew Ng",
      level: "Intermediate",
      duration: "50 hours",
      enrolled: false
    },
    { 
      id: 3, 
      title: "UI/UX Design Masterclass", 
      students: "56,543", 
      rating: 4.7, 
      price: "$39.99",
      originalPrice: "$149.99",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Design",
      instructor: "Daniel Walter",
      level: "All Levels",
      duration: "35 hours",
      enrolled: false
    },
    { 
      id: 4, 
      title: "Python Programming Mastery", 
      students: "215,678", 
      rating: 4.8, 
      price: "Free",
      originalPrice: "$79.99",
      image:  "https://images.unsplash.com/photo-1526379095098-d4fd4341c767?w=400&h=240&fit=crop",
      category: "Programming",
      instructor: "Jose Portilla",
      level: "Beginner",
      duration: "30 hours",
      enrolled: false
    },
    { 
      id: 5, 
      title: "Artificial Intelligence A-Z", 
      students: "79,234", 
      rating: 4.9, 
      price: "$59.99",
      originalPrice: "$249.99",
      image: "https://images.unsplash.com/photo-1488229297570-58520851e868?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "AI/ML",
      instructor: "Kirill Eremenko",
      level: "Advanced",
      duration: "60 hours",
      enrolled: false
    },
    { 
      id: 6, 
      title: "Business Strategy & Analytics", 
      students: "44,567", 
      rating: 4.6, 
      price: "$44.99",
      originalPrice: "$129.99",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Business",
      instructor: "Chris Haroun",
      level: "Intermediate",
      duration: "45 hours",
      enrolled: false
    }
  ];

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const features = [
    { icon: "fas fa-chalkboard-user", title: "Expert Instructors", desc: "Learn from industry professionals with real-world experience" },
    { icon: "fas fa-certificate", title: "Shareable Certificates", desc: "Earn recognized credentials to showcase your skills" },
    { icon: "fas fa-infinity", title: "Lifetime Access", desc: "Learn at your own pace with lifetime access to courses" },
    { icon: "fas fa-headset", title: "24/7 Support", desc: "Get help whenever you need it from our support team" }
  ];

  return (
    <div className="home-container">
      {/* Notification Toast */}
      {notification.show && (
        <div className={`notification-toast ${notification.type}`}>
          <i className={`fas ${notification.type === "success" ? "fa-check-circle" : notification.type === "error" ? "fa-exclamation-circle" : "fa-info-circle"}`}></i>
          {notification.message}
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && isLoggedIn && (
        <div className="cart-sidebar">
          <div className="cart-header">
            <h3><i className="fas fa-shopping-cart"></i> Your Cart ({cart.length})</h3>
            <button className="close-cart" onClick={() => setShowCart(false)}>✕</button>
          </div>
          <div className="cart-items">
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-details">
                    <h4>{item.title}</h4>
                    <p>{item.instructor}</p>
                    <div className="cart-item-price">
                      <span className="current-price">{item.price === "Free" ? "Free" : `$${item.price.replace("$", "")}`}</span>
                      {item.originalPrice && <span className="original-price">{item.originalPrice}</span>}
                    </div>
                    {item.price !== "Free" && (
                      <div className="cart-item-quantity">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                    )}
                  </div>
                  <button className="remove-item" onClick={() => removeFromCart(item.id)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && (
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <span className="total-amount">${getCartTotal()}</span>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      )}

      {/* Wishlist Sidebar */}
      {showWishlist && isLoggedIn && (
        <div className="wishlist-sidebar">
          <div className="wishlist-header">
            <h3><i className="fas fa-heart"></i> Your Wishlist ({wishlist.length})</h3>
            <button className="close-wishlist" onClick={() => setShowWishlist(false)}>✕</button>
          </div>
          <div className="wishlist-items">
            {wishlist.length === 0 ? (
              <p className="empty-wishlist">Your wishlist is empty</p>
            ) : (
              wishlist.map(item => (
                <div key={item.id} className="wishlist-item">
                  <img src={item.image} alt={item.title} />
                  <div className="wishlist-item-details">
                    <h4>{item.title}</h4>
                    <p>{item.instructor}</p>
                    <div className="course-price">
                      <span className="current-price">{item.price === "Free" ? "Free" : `$${item.price.replace("$", "")}`}</span>
                      {item.originalPrice && <span className="original-price">{item.originalPrice}</span>}
                    </div>
                    <button className="add-to-cart-from-wishlist" onClick={() => {
                      addToCart(item);
                      removeFromWishlist(item.id);
                    }}>
                      Add to Cart
                    </button>
                  </div>
                  <button className="remove-item" onClick={() => removeFromWishlist(item.id)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Navigation Bar with Wishlist and Cart Icons */}
      <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="nav-content">
          <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <i className="fas fa-graduation-cap"></i> EduFlow
          </div>
          <div className="search-bar">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search for courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#courses">Courses</a>
            <a href="#features">Features</a>
          </div>
          <div className="nav-buttons">
            {isLoggedIn ? (
              <>
                {/* Wishlist Icon with Badge */}
                <button className="icon-btn" onClick={() => setShowWishlist(!showWishlist)}>
                  <i className="fas fa-heart"></i>
                  {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
                </button>
                {/* Cart Icon with Badge */}
                <button className="icon-btn" onClick={() => setShowCart(!showCart)}>
                  <i className="fas fa-shopping-cart"></i>
                  {cart.length > 0 && <span className="badge">{cart.length}</span>}
                </button>
                <span className="user-greeting">Hi, {userName || "User"}!</span>
                <button className="btn-logout" onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </>
            ) : (
              <>
                <button className="btn-login" onClick={() => navigate("/login")}>Log In</button>
                <button className="btn-signup" onClick={() => navigate("/signup")}>Sign Up</button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Learn Without Limits
            <span className="hero-highlight">Transform Your Future Today</span>
          </h1>
          <p className="hero-subtitle">
            Join 50+ million learners and access 8,000+ courses in technology, business, design, and more.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={handleGetStarted}>
              Start Learning Now <i className="fas fa-arrow-right"></i>
            </button>
            <button className="btn-secondary" onClick={handleExploreCourses}>
              Explore Courses <i className="fas fa-play"></i>
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">8,000+</span>
              <span className="stat-label">Courses</span>
            </div>
            <div className="stat">
              <span className="stat-number">50M+</span>
              <span className="stat-label">Learners</span>
            </div>
            <div className="stat">
              <span className="stat-number">100+</span>
              <span className="stat-label">Countries</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose EduFlow?</h2>
            <p>Everything you need to succeed in your learning journey</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="courses">
        <div className="container">
          <div className="section-header">
            <h2>Popular Courses</h2>
            <p>Start with these highly-rated courses loved by thousands</p>
          </div>
          
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {searchTerm && (
            <div className="search-results-info">
              Found {filteredCourses.length} courses for "{searchTerm}"
            </div>
          )}

          <div className="courses-grid">
            {filteredCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                  <span className="course-category">{course.category}</span>
                  <span className="course-price-badge">{course.price === "Free" ? "Free" : `$${course.price.replace("$", "")}`}</span>
                  <button 
                    className={`wishlist-btn ${wishlist.some(item => item.id === course.id) ? "active" : ""}`}
                    onClick={() => addToWishlist(course)}
                  >
                    <i className={`fas fa-heart ${wishlist.some(item => item.id === course.id) ? "active" : ""}`}></i>
                  </button>
                </div>
                <div className="course-info">
                  <h3>{course.title}</h3>
                  <p className="instructor"><i className="fas fa-user"></i> {course.instructor}</p>
                  <p className="course-level"><i className="fas fa-signal"></i> {course.level}</p>
                  <p className="course-duration"><i className="fas fa-clock"></i> {course.duration}</p>
                  <div className="course-meta">
                    <span><i className="fas fa-users"></i> {course.students}</span>
                    <span className="rating"><i className="fas fa-star"></i> {course.rating}</span>
                  </div>
                  <div className="course-price">
                    <span className="current-price">{course.price === "Free" ? "Free" : `$${course.price.replace("$", "")}`}</span>
                    {course.originalPrice && <span className="original-price">{course.originalPrice}</span>}
                  </div>
                  <div className="course-actions">
                    <button className="enroll-btn" onClick={() => handleEnroll(course.title)}>
                      Enroll Now <i className="fas fa-chevron-right"></i>
                    </button>
                    <button className="cart-btn" onClick={() => addToCart(course)}>
                      <i className="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Learning Journey?</h2>
            <p>Join millions of learners and get access to world-class education</p>
            <button className="btn-cta" onClick={handleGetStarted}>
              Get Started For Free <i className="fas fa-user-plus"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="contact" className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter for new courses and exclusive offers</p>
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>EduFlow</h4>
              <p>Transform your future with quality education</p>
              <div className="social-links">
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-linkedin-in"></i>
                <i className="fab fa-instagram"></i>
              </div>
            </div>
            <div className="footer-section">
              <h4>Platform</h4>
              <a href="#">Courses</a>
              <a href="#">Resources</a>
              <a href="#">Community</a>
              <a href="#">Blog</a>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Contact Us</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
            <div className="footer-section">
              <h4>Get the App</h4>
              <button className="app-btn"><i className="fab fa-apple"></i> App Store</button>
              <button className="app-btn"><i className="fab fa-google-play"></i> Google Play</button>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 EduFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;