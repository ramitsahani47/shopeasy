import React, { useState, useEffect, useMemo } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Box, Fab, Tooltip, Badge, Menu, MenuItem, Typography } from "@mui/material";
import {
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  ReceiptLong as OrdersIcon,
} from "@mui/icons-material";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { initialProducts } from "./data/products";
import ProductDetailModal from "./components/ProductDetailModal";
import OrderStatusTracker from "./components/OrderStatusTracker";
import OrderHistoryModal from "./components/OrderHistoryModal";

const CURRENCY_CONVERSION = {
  INR: { symbol: "₹", rate: 1 },
  USD: { symbol: "$", rate: 0.012 },
  EUR: { symbol: "€", rate: 0.011 },
};

const formatPrice = (priceInINR, currency) => {
  const { symbol, rate } =
    CURRENCY_CONVERSION[currency] || CURRENCY_CONVERSION.INR;
  return `${symbol}${(priceInINR * rate).toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

const buildTheme = (darkMode) => createTheme({
  palette: {
    mode: darkMode ? "dark" : "light",
    primary: { main: darkMode ? "#667eea" : "#4f46e5" },
    secondary: { main: darkMode ? "#f093fb" : "#7c3aed" },
    background: {
      default: darkMode ? "#0f0c29" : "#f0f4ff",
      paper: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.85)",
    },
    text: {
      primary: darkMode ? "#ffffff" : "#1e1b4b",
      secondary: darkMode ? "rgba(255,255,255,0.6)" : "rgba(30,27,75,0.65)",
    },
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          background: darkMode ? "rgba(20, 20, 40, 0.75)" : "rgba(255,255,255,0.82)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(100,80,200,0.15)",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: darkMode ? "rgba(15,12,41,0.9)" : "rgba(255,255,255,0.92)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          borderLeft: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(100,80,200,0.15)",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: darkMode ? "rgba(15,12,41,0.92)" : "rgba(255,255,255,0.94)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          border: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(100,80,200,0.15)",
        },
      },
    },
  },
});

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState(initialProducts);
  const [currency, setCurrency] = useState("INR");
  const [orders, setOrders] = useState([]);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState(null);
  const [orderHistoryOpen, setOrderHistoryOpen] = useState(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState(null);
  const [currencyAnchorEl, setCurrencyAnchorEl] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  // Build MUI theme reactively whenever darkMode changes
  const theme = useMemo(() => buildTheme(darkMode), [darkMode]);

  // Sync body background with theme
  useEffect(() => {
    if (darkMode) {
      document.body.style.background = "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)";
      document.body.style.backgroundAttachment = "fixed";
    } else {
      document.body.style.background = "linear-gradient(135deg, #e0e7ff 0%, #f0f4ff 50%, #fdf4ff 100%)";
      document.body.style.backgroundAttachment = "fixed";
    }
  }, [darkMode]);

  const handleSearch = (query) => setSearchQuery(query);

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    setSearchQuery("");
  };

  const handleFormatPrice = (price) => formatPrice(price, currency);

  const handleAddReview = (productId, newReview) => {
    const updater = (products) =>
      products.map((p) => {
        if (p.id !== productId) return p;
        const updatedReviews = [newReview, ...p.reviews];
        const newRating =
          updatedReviews.reduce((s, r) => s + r.rating, 0) /
          updatedReviews.length;
        return { ...p, reviews: updatedReviews, reviewCount: updatedReviews.length, rating: newRating };
      });
    setProducts(updater);
    setSelectedProductForDetail((prev) => prev ? updater([prev])[0] : prev);
  };

  const handleCheckoutSuccess = (orderData) => {
    setOrders((prev) => [orderData, ...prev]);
    setActiveTrackingOrder(orderData);
  };

  const handleTrackOrderFromHistory = (order) => {
    setOrderHistoryOpen(false);
    setActiveTrackingOrder(order);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <WishlistProvider>
          <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <Header
              onCartClick={() => setCartOpen(true)}
              onWishlistClick={() => setWishlistOpen(true)}
              onSearch={handleSearch}
              onCategoryFilter={handleCategoryFilter}
              selectedCategory={selectedCategory}
            />

            <main style={{ flex: 1, position: "relative", zIndex: 1 }}>
              <Box sx={{ maxWidth: "1200px", mx: "auto", px: { xs: 2, md: 4 }, py: 6 }}>
                {/* Hero Section */}
                <Box sx={{ textAlign: "center", mb: 7 }}>
                  <Typography
                    variant="h3"
                    component="h1"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 900,
                      fontSize: { xs: "2rem", sm: "2.8rem", md: "3.5rem" },
                      background: "linear-gradient(135deg, #ffffff 0%, #667eea 40%, #f093fb 80%, #4facfe 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      letterSpacing: "-1.5px",
                      lineHeight: 1.1,
                      mb: 2,
                    }}
                  >
                    Welcome to ShopEasy
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: { xs: "1rem", sm: "1.15rem" },
                      color: "rgba(255,255,255,0.55)",
                      letterSpacing: "0.5px",
                      mb: 4,
                    }}
                  >
                    Discover amazing products at great prices ✨
                  </Typography>

                  {/* Stats row */}
                  <Box sx={{ display: "flex", justifyContent: "center", gap: 3, flexWrap: "wrap" }}>
                    {[
                      { label: "Products", value: "500+" },
                      { label: "Happy Customers", value: "10K+" },
                      { label: "Categories", value: "8" },
                      { label: "Fast Delivery", value: "24h" },
                    ].map((stat) => (
                      <Box
                        key={stat.label}
                        sx={{
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          backdropFilter: "blur(10px)",
                          borderRadius: "14px",
                          px: 3,
                          py: 1.5,
                          minWidth: 90,
                          transition: "all 0.3s",
                          "&:hover": {
                            background: "rgba(255,255,255,0.1)",
                            borderColor: "rgba(102,126,234,0.4)",
                            transform: "translateY(-3px)",
                          },
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 800,
                            fontSize: "1.3rem",
                            background: "linear-gradient(135deg, #667eea, #f093fb)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          {stat.value}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "0.72rem",
                            color: "rgba(255,255,255,0.4)",
                            letterSpacing: "0.5px",
                          }}
                        >
                          {stat.label}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                <ProductGrid
                  searchQuery={searchQuery}
                  selectedCategory={selectedCategory}
                  products={products}
                  onProductClick={setSelectedProductForDetail}
                  formatPrice={handleFormatPrice}
                />
              </Box>
            </main>

            <Footer />

            <Cart
              open={cartOpen}
              onClose={() => setCartOpen(false)}
              formatPrice={handleFormatPrice}
              onCheckoutSuccess={handleCheckoutSuccess}
            />
            <Wishlist
              open={wishlistOpen}
              onClose={() => setWishlistOpen(false)}
              formatPrice={handleFormatPrice}
            />
            <ProductDetailModal
              product={selectedProductForDetail}
              open={Boolean(selectedProductForDetail)}
              onClose={() => setSelectedProductForDetail(null)}
              onAddReview={handleAddReview}
              formatPrice={handleFormatPrice}
            />
            <OrderHistoryModal
              orders={orders}
              open={orderHistoryOpen}
              onClose={() => setOrderHistoryOpen(false)}
              onTrackOrder={handleTrackOrderFromHistory}
              formatPrice={handleFormatPrice}
            />
            <OrderStatusTracker
              order={activeTrackingOrder}
              open={Boolean(activeTrackingOrder)}
              onClose={() => setActiveTrackingOrder(null)}
              formatPrice={handleFormatPrice}
            />

            {/* Floating Action Console */}
            <Box
              sx={{
                position: "fixed",
                bottom: 28,
                right: 24,
                zIndex: 1300,
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
                alignItems: "center",
              }}
            >
              {/* Theme Toggle */}
              <Tooltip title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"} placement="left">
                <Fab
                  size="medium"
                  onClick={() => setDarkMode((prev) => !prev)}
                  sx={{
                    width: 48, height: 48,
                    background: darkMode
                      ? "rgba(255,255,255,0.08)"
                      : "linear-gradient(135deg, rgba(99,102,241,0.7), rgba(139,92,246,0.7))",
                    backdropFilter: "blur(16px)",
                    border: "1px solid",
                    borderColor: darkMode ? "rgba(255,255,255,0.15)" : "rgba(99,102,241,0.3)",
                    color: darkMode ? "rgba(255,255,255,0.85)" : "white",
                    boxShadow: darkMode
                      ? "0 8px 32px rgba(0,0,0,0.35)"
                      : "0 8px 32px rgba(99,102,241,0.4)",
                    "&:hover": {
                      background: darkMode ? "rgba(255,255,255,0.15)" : "linear-gradient(135deg, rgba(99,102,241,0.9), rgba(139,92,246,0.9))",
                      transform: "scale(1.1) rotate(15deg)",
                    },
                    transition: "all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
                  }}
                >
                  {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                </Fab>
              </Tooltip>

              {/* Currency */}
              <Tooltip title="Switch Currency" placement="left">
                <Fab
                  size="medium"
                  onClick={(e) => setCurrencyAnchorEl(e.currentTarget)}
                  sx={{
                    width: 48, height: 48,
                    background: "linear-gradient(135deg, rgba(245,158,11,0.7), rgba(251,191,36,0.7))",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "white",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 800,
                    fontSize: "18px",
                    boxShadow: "0 8px 32px rgba(245,158,11,0.4)",
                    "&:hover": { boxShadow: "0 12px 40px rgba(245,158,11,0.6)", transform: "scale(1.05)" },
                    transition: "all 0.3s",
                  }}
                >
                  {currency === "INR" ? "₹" : currency === "USD" ? "$" : "€"}
                </Fab>
              </Tooltip>
              <Menu
                anchorEl={currencyAnchorEl}
                open={Boolean(currencyAnchorEl)}
                onClose={() => setCurrencyAnchorEl(null)}
                anchorOrigin={{ vertical: "top", horizontal: "left" }}
                transformOrigin={{ vertical: "bottom", horizontal: "right" }}
                PaperProps={{
                  sx: {
                    borderRadius: "14px",
                    background: "rgba(15,12,41,0.9)",
                    backdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                    minWidth: 150,
                    "& .MuiMenuItem-root": {
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.8)",
                      borderRadius: "8px",
                      mx: 0.5,
                      my: 0.25,
                      "&:hover": {
                        background: "rgba(255,255,255,0.08)",
                        color: "white",
                      },
                    },
                  },
                }}
              >
                <MenuItem onClick={() => { setCurrency("INR"); setCurrencyAnchorEl(null); }}>₹ INR – Rupee</MenuItem>
                <MenuItem onClick={() => { setCurrency("USD"); setCurrencyAnchorEl(null); }}>$ USD – Dollar</MenuItem>
                <MenuItem onClick={() => { setCurrency("EUR"); setCurrencyAnchorEl(null); }}>€ EUR – Euro</MenuItem>
              </Menu>

              {/* Orders */}
              <Tooltip title="My Orders" placement="left">
                <Fab
                  size="medium"
                  onClick={() => setOrderHistoryOpen(true)}
                  sx={{
                    width: 48, height: 48,
                    background: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "rgba(255,255,255,0.75)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
                    "&:hover": { background: "rgba(255,255,255,0.14)", transform: "scale(1.05)" },
                    transition: "all 0.3s",
                  }}
                >
                  <Badge
                    badgeContent={orders.length}
                    sx={{ "& .MuiBadge-badge": { background: "linear-gradient(135deg,#f093fb,#f5576c)", color: "white", fontFamily: "'Inter', sans-serif" } }}
                  >
                    <OrdersIcon />
                  </Badge>
                </Fab>
              </Tooltip>
            </Box>
          </div>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
