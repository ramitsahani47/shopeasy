import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  InputBase,
  Box,
  Chip,
} from "@mui/material";
import {
  ShoppingCart,
  Search,
  Favorite,
  AccountCircle,
} from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const categories = ["All", "Electronics", "Sports", "Home", "Accessories", "Fashion", "Books", "Beauty"];

const Header = ({
  onCartClick,
  onWishlistClick,
  onSearch,
  onCategoryFilter,
  selectedCategory = "All",
  darkMode = true,
}) => {
  const { getTotalItems } = useCart();
  const { getWishlistCount } = useWishlist();
  const [searchQuery, setSearchQuery] = useState("");

  const t = darkMode
    ? {
        appBarBg: "rgba(15, 12, 41, 0.75)",
        appBarBorder: "rgba(255,255,255,0.1)",
        logoText: "linear-gradient(135deg, #fff 0%, #c3b1e1 100%)",
        searchBg: "rgba(255,255,255,0.07)",
        searchBorder: "rgba(255,255,255,0.15)",
        searchFocusBg: "rgba(255,255,255,0.12)",
        searchFocusBorder: "rgba(102,126,234,0.6)",
        searchFocusShadow: "0 0 0 3px rgba(102,126,234,0.15)",
        searchIcon: "rgba(255,255,255,0.4)",
        searchText: "white",
        searchPlaceholder: "rgba(255,255,255,0.4)",
        iconBg: "rgba(255,255,255,0.06)",
        iconBorder: "rgba(255,255,255,0.1)",
        iconColor: "rgba(255,255,255,0.8)",
        iconHoverBg: "rgba(255,255,255,0.14)",
        iconHoverBorder: "rgba(255,255,255,0.25)",
        catBarBorder: "rgba(255,255,255,0.07)",
        chipInactiveBg: "rgba(255,255,255,0.07)",
        chipInactiveBorder: "rgba(255,255,255,0.12)",
        chipInactiveColor: "rgba(255,255,255,0.6)",
        chipHoverBg: "rgba(255,255,255,0.13)",
        chipHoverBorder: "rgba(255,255,255,0.25)",
      }
    : {
        appBarBg: "rgba(255,255,255,0.82)",
        appBarBorder: "rgba(79,70,229,0.15)",
        logoText: "linear-gradient(135deg, #1e1b4b 0%, #4f46e5 100%)",
        searchBg: "rgba(79,70,229,0.07)",
        searchBorder: "rgba(79,70,229,0.2)",
        searchFocusBg: "rgba(79,70,229,0.1)",
        searchFocusBorder: "rgba(79,70,229,0.5)",
        searchFocusShadow: "0 0 0 3px rgba(79,70,229,0.1)",
        searchIcon: "rgba(79,70,229,0.5)",
        searchText: "#1e1b4b",
        searchPlaceholder: "rgba(79,70,229,0.4)",
        iconBg: "rgba(79,70,229,0.07)",
        iconBorder: "rgba(79,70,229,0.15)",
        iconColor: "#4f46e5",
        iconHoverBg: "rgba(79,70,229,0.15)",
        iconHoverBorder: "rgba(79,70,229,0.35)",
        catBarBorder: "rgba(79,70,229,0.1)",
        chipInactiveBg: "rgba(79,70,229,0.07)",
        chipInactiveBorder: "rgba(79,70,229,0.2)",
        chipInactiveColor: "#4f46e5",
        chipHoverBg: "rgba(79,70,229,0.14)",
        chipHoverBorder: "rgba(79,70,229,0.35)",
      };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: t.appBarBg,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: `1px solid ${t.appBarBorder}`,
        boxShadow: darkMode
          ? "0 4px 30px rgba(0,0,0,0.4)"
          : "0 4px 30px rgba(79,70,229,0.1)",
      }}
    >
      <Toolbar sx={{ py: 1, gap: 2 }}>
        {/* Logo */}
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1, mr: 3, cursor: "pointer" }}
          onClick={() => handleCategoryClick("All")}
        >
          <Box sx={{
            width: 36, height: 36,
            background: "linear-gradient(135deg, #667eea, #f093fb)",
            borderRadius: "10px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "18px",
            boxShadow: "0 4px 15px rgba(102,126,234,0.5)",
            transition: "transform 0.3s",
            "&:hover": { transform: "rotate(-8deg) scale(1.1)" }
          }}>
            🛍️
          </Box>
          <Typography variant="h6" sx={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: "1.25rem",
            background: t.logoText,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.5px",
          }}>
            ShopEasy
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box sx={{
          flex: 1,
          maxWidth: 480,
          display: "flex",
          alignItems: "center",
          background: t.searchBg,
          border: `1px solid ${t.searchBorder}`,
          borderRadius: "12px",
          px: 2, py: 0.5,
          transition: "all 0.3s",
          "&:focus-within": {
            background: t.searchFocusBg,
            borderColor: t.searchFocusBorder,
            boxShadow: t.searchFocusShadow,
          }
        }}>
          <Search sx={{ color: t.searchIcon, mr: 1, fontSize: 20 }} />
          <InputBase
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{
              flex: 1,
              color: t.searchText,
              fontSize: "0.9rem",
              "& input::placeholder": { color: t.searchPlaceholder },
            }}
          />
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Icon Buttons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          {[
            {
              icon: (
                <Badge badgeContent={getWishlistCount()} sx={{ "& .MuiBadge-badge": { background: "linear-gradient(135deg,#f093fb,#f5576c)", color: "white" } }}>
                  <Favorite sx={{ fontSize: 22 }} />
                </Badge>
              ),
              title: "Wishlist",
              onClick: onWishlistClick,
            },
            {
              icon: <AccountCircle sx={{ fontSize: 22 }} />,
              title: "Account",
              onClick: () => {},
            },
            {
              icon: (
                <Badge badgeContent={getTotalItems()} sx={{ "& .MuiBadge-badge": { background: "linear-gradient(135deg,#667eea,#764ba2)", color: "white" } }}>
                  <ShoppingCart sx={{ fontSize: 22 }} />
                </Badge>
              ),
              title: "Cart",
              onClick: onCartClick,
            },
          ].map((btn, i) => (
            <IconButton
              key={i}
              onClick={btn.onClick}
              title={btn.title}
              sx={{
                color: t.iconColor,
                background: t.iconBg,
                border: `1px solid ${t.iconBorder}`,
                borderRadius: "10px",
                width: 40, height: 40,
                transition: "all 0.25s",
                "&:hover": {
                  background: t.iconHoverBg,
                  borderColor: t.iconHoverBorder,
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                }
              }}
            >
              {btn.icon}
            </IconButton>
          ))}
        </Box>
      </Toolbar>

      {/* Categories Bar */}
      <Box sx={{
        borderTop: `1px solid ${t.catBarBorder}`,
        px: 3, py: 1,
        display: "flex", gap: 1, flexWrap: "wrap", justifyContent: "center",
      }}>
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <Chip
              key={cat}
              label={cat}
              onClick={() => handleCategoryClick(cat)}
              size="small"
              sx={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: active ? 700 : 500,
                fontSize: "0.75rem",
                cursor: "pointer",
                color: active ? "white" : t.chipInactiveColor,
                background: active
                  ? "linear-gradient(135deg, #667eea, #764ba2)"
                  : t.chipInactiveBg,
                border: "1px solid",
                borderColor: active ? "transparent" : t.chipInactiveBorder,
                boxShadow: active ? "0 4px 15px rgba(102,126,234,0.5)" : "none",
                transition: "all 0.25s",
                "&:hover": {
                  background: active
                    ? "linear-gradient(135deg, #667eea, #764ba2)"
                    : t.chipHoverBg,
                  borderColor: t.chipHoverBorder,
                  color: active ? "white" : (darkMode ? "white" : "#1e1b4b"),
                  transform: "translateY(-1px)",
                },
                "& .MuiChip-label": { px: 1.5, py: 0.5 },
              }}
            />
          );
        })}
      </Box>
    </AppBar>
  );
};

export default Header;
