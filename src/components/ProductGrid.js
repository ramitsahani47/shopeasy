import React, { useState, useEffect } from "react";
import {
  Grid,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
} from "@mui/material";
import {
  AddShoppingCart,
  Favorite,
  FavoriteBorder,
  Star,
  StarBorder,
  Visibility,
} from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductGrid = ({
  searchQuery = "",
  selectedCategory = "All",
  products = [],
  onProductClick,
  formatPrice,
  darkMode = true,
}) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    let filtered = products;
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory, products]);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) =>
      i < Math.round(rating) ? (
        <Star key={i} sx={{ fontSize: 14, color: "#fbbf24" }} />
      ) : (
        <StarBorder key={i} sx={{ fontSize: 14, color: darkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)" }} />
      )
    );

  const getCategoryGradient = (category) => {
    const map = {
      Electronics: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      Sports: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      Home: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      Accessories: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
      Fashion: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      Books: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      Beauty: "linear-gradient(135deg, #f77062 0%, #fe5196 100%)",
      All: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    };
    return map[category] || map["All"];
  };

  // Theme tokens
  const t = darkMode
    ? {
        cardBg: "rgba(255,255,255,0.07)",
        cardBorder: "rgba(255,255,255,0.12)",
        cardHoverBg: "rgba(255,255,255,0.12)",
        cardHoverBorder: "rgba(255,255,255,0.22)",
        sectionTitleGrad: "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.6) 100%)",
        countBg: "rgba(255,255,255,0.08)",
        countBorder: "rgba(255,255,255,0.12)",
        countColor: "rgba(255,255,255,0.6)",
        emptyBg: "rgba(255,255,255,0.04)",
        emptyBorder: "rgba(255,255,255,0.15)",
        emptyTitle: "rgba(255,255,255,0.7)",
        emptySubtitle: "rgba(255,255,255,0.4)",
        productName: "white",
        productDesc: "rgba(255,255,255,0.5)",
        ratingCount: "rgba(255,255,255,0.5)",
        wishlistBtnBg: "rgba(0,0,0,0.4)",
        wishlistBtnBorder: "rgba(255,255,255,0.15)",
        wishlistBtnColor: "rgba(255,255,255,0.7)",
      }
    : {
        cardBg: "rgba(255,255,255,0.75)",
        cardBorder: "rgba(79,70,229,0.15)",
        cardHoverBg: "rgba(255,255,255,0.95)",
        cardHoverBorder: "rgba(79,70,229,0.3)",
        sectionTitleGrad: "linear-gradient(135deg, #1e1b4b 0%, #4f46e5 100%)",
        countBg: "rgba(79,70,229,0.08)",
        countBorder: "rgba(79,70,229,0.15)",
        countColor: "#4f46e5",
        emptyBg: "rgba(255,255,255,0.6)",
        emptyBorder: "rgba(79,70,229,0.2)",
        emptyTitle: "#1e1b4b",
        emptySubtitle: "rgba(30,27,75,0.5)",
        productName: "#1e1b4b",
        productDesc: "rgba(30,27,75,0.6)",
        ratingCount: "rgba(30,27,75,0.5)",
        wishlistBtnBg: "rgba(255,255,255,0.8)",
        wishlistBtnBorder: "rgba(79,70,229,0.2)",
        wishlistBtnColor: "#4f46e5",
      };

  return (
    <div className="mb-8 page-content">
      {/* Section Header */}
      <Box sx={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        mb: 4, pb: 2,
        borderBottom: `1px solid ${darkMode ? "rgba(255,255,255,0.1)" : "rgba(79,70,229,0.15)"}`,
      }}>
        <Typography variant="h4" component="h2" sx={{
          fontFamily: "'Inter', sans-serif", fontWeight: 800,
          fontSize: { xs: "1.5rem", sm: "1.8rem" },
          background: t.sectionTitleGrad,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          letterSpacing: "-0.5px",
        }}>
          {selectedCategory === "All" ? "All Products" : `${selectedCategory} Products`}
        </Typography>
        <Box sx={{
          background: t.countBg, border: `1px solid ${t.countBorder}`,
          borderRadius: "20px", px: 2, py: 0.5,
        }}>
          <Typography variant="body2" sx={{
            color: t.countColor, fontSize: "0.8rem",
            fontFamily: "'Inter', sans-serif",
          }}>
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
          </Typography>
        </Box>
      </Box>

      {/* Empty State */}
      {filteredProducts.length === 0 ? (
        <Box sx={{
          textAlign: "center", py: 10,
          background: t.emptyBg,
          backdropFilter: "blur(16px)",
          border: `1px dashed ${t.emptyBorder}`,
          borderRadius: "20px",
        }}>
          <Typography variant="h2" sx={{ mb: 2 }}>🔍</Typography>
          <Typography variant="h6" sx={{ color: t.emptyTitle, mb: 1, fontFamily: "'Inter', sans-serif" }}>
            No products found
          </Typography>
          <Typography variant="body2" sx={{ color: t.emptySubtitle, fontFamily: "'Inter', sans-serif" }}>
            Try adjusting your search or category filter
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Box
                sx={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  background: t.cardBg,
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: `1px solid ${t.cardBorder}`,
                  boxShadow: darkMode
                    ? "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)"
                    : "0 8px 32px rgba(79,70,229,0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
                  transition: "all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
                  "&:hover": {
                    background: t.cardHoverBg,
                    borderColor: t.cardHoverBorder,
                    boxShadow: darkMode
                      ? "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)"
                      : "0 20px 60px rgba(79,70,229,0.15), inset 0 1px 0 rgba(255,255,255,0.9)",
                    transform: "translateY(-6px)",
                  },
                }}
              >
                {/* Product Image */}
                <Box
                  onClick={() => onProductClick(product)}
                  sx={{
                    cursor: "pointer", position: "relative", overflow: "hidden",
                    "&:hover .overlay": { opacity: 1 },
                    "&:hover img": { transform: "scale(1.07)" },
                  }}
                >
                  <Box
                    component="img"
                    src={product.image}
                    alt={product.name}
                    sx={{
                      width: "100%", height: 200, objectFit: "cover", display: "block",
                      transition: "transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)",
                    }}
                  />
                  {/* Hover Overlay */}
                  <Box className="overlay" sx={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(135deg, rgba(102,126,234,0.55), rgba(118,75,162,0.55))",
                    backdropFilter: "blur(4px)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    opacity: 0, transition: "opacity 0.3s ease",
                  }}>
                    <Box sx={{
                      display: "flex", alignItems: "center", gap: 1,
                      background: "rgba(255,255,255,0.15)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      borderRadius: "10px", px: 2, py: 1,
                      color: "white", fontSize: "0.85rem",
                      fontFamily: "'Inter', sans-serif", fontWeight: 600,
                    }}>
                      <Visibility sx={{ fontSize: 18 }} />
                      View Details
                    </Box>
                  </Box>

                  {/* Wishlist button */}
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product);
                    }}
                    size="small"
                    sx={{
                      position: "absolute", top: 10, right: 10,
                      background: t.wishlistBtnBg,
                      backdropFilter: "blur(8px)",
                      border: `1px solid ${t.wishlistBtnBorder}`,
                      color: isInWishlist(product.id) ? "#f5576c" : t.wishlistBtnColor,
                      width: 34, height: 34,
                      transition: "all 0.25s",
                      "&:hover": { background: "rgba(245,87,108,0.15)", color: "#f5576c", transform: "scale(1.1)" }
                    }}
                  >
                    {isInWishlist(product.id) ? <Favorite sx={{ fontSize: 16 }} /> : <FavoriteBorder sx={{ fontSize: 16 }} />}
                  </IconButton>
                </Box>

                {/* Card Content */}
                <Box sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column", gap: 1.5 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
                    <Typography variant="h6" sx={{
                      fontFamily: "'Inter', sans-serif", fontWeight: 700,
                      fontSize: "0.95rem", color: t.productName, lineHeight: 1.3, flex: 1,
                    }}>
                      {product.name}
                    </Typography>
                    <Chip
                      label={product.category}
                      size="small"
                      sx={{
                        fontSize: "0.65rem", fontWeight: 600,
                        fontFamily: "'Inter', sans-serif",
                        background: getCategoryGradient(product.category),
                        color: "white", border: "none", height: 22,
                        "& .MuiChip-label": { px: 1 }, flexShrink: 0,
                      }}
                    />
                  </Box>

                  {/* Stars */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Box sx={{ display: "flex" }}>{renderStars(product.rating || 0)}</Box>
                    <Typography variant="caption" sx={{
                      color: t.ratingCount, fontSize: "0.7rem",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {product.rating?.toFixed(1)} ({product.reviewCount || 0})
                    </Typography>
                  </Box>

                  {/* Description */}
                  <Typography variant="body2" sx={{
                    color: t.productDesc, fontSize: "0.8rem",
                    fontFamily: "'Inter', sans-serif", lineHeight: 1.6,
                    display: "-webkit-box", WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical", overflow: "hidden", flexGrow: 1,
                  }}>
                    {product.description}
                  </Typography>

                  {/* Price + Add to Cart */}
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: "auto" }}>
                    <Typography variant="h6" sx={{
                      fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: "1.15rem",
                      background: "linear-gradient(135deg, #667eea, #f093fb)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    }}>
                      {formatPrice(product.price)}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<AddShoppingCart sx={{ fontSize: 16 }} />}
                      onClick={() => addToCart(product)}
                      sx={{
                        fontFamily: "'Inter', sans-serif", fontWeight: 700,
                        fontSize: "0.75rem", borderRadius: "10px",
                        px: 2, py: 0.8,
                        background: "linear-gradient(135deg, #667eea, #764ba2)",
                        boxShadow: "0 4px 15px rgba(102,126,234,0.4)",
                        textTransform: "none", letterSpacing: "0",
                        border: "1px solid rgba(255,255,255,0.15)",
                        transition: "all 0.25s",
                        "&:hover": {
                          background: "linear-gradient(135deg, #5a6fd6, #6a3d9a)",
                          boxShadow: "0 6px 20px rgba(102,126,234,0.6)",
                          transform: "translateY(-2px)",
                        }
                      }}
                    >
                      Add to Cart
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
};

export default ProductGrid;
