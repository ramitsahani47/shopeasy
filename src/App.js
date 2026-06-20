import React, { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3b82f6",
    },
    secondary: {
      main: "#f59e0b",
    },
  },
});

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    setSearchQuery(""); // Clear search when category is selected
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <WishlistProvider>
          <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header
              onCartClick={() => setCartOpen(true)}
              onWishlistClick={() => setWishlistOpen(true)}
              onSearch={handleSearch}
              onCategoryFilter={handleCategoryFilter}
              selectedCategory={selectedCategory}
            />

            <main className="container mx-auto px-4 py-8 flex-grow">
              <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  Welcome to ShopEasy
                </h1>
                <p className="text-gray-600 text-lg">
                  Discover amazing products at great prices
                </p>
              </div>

              <ProductGrid
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
              />
            </main>

            <Footer />
            <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
            <Wishlist
              open={wishlistOpen}
              onClose={() => setWishlistOpen(false)}
            />
          </div>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
