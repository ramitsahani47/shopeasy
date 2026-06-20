import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  InputBase,
  Box,
  Button,
  Menu,
  MenuItem,
  Chip,
} from "@mui/material";
import {
  ShoppingCart,
  Search,
  Menu as MenuIcon,
  AccountCircle,
  Favorite,
} from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Header = ({
  onCartClick,
  onWishlistClick,
  onSearch,
  onCategoryFilter,
  selectedCategory = "All",
}) => {
  const { getTotalItems } = useCart();
  const { getWishlistCount } = useWishlist();
  const [searchQuery, setSearchQuery] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);

  const categories = [
    "All",
    "Electronics",
    "Sports",
    "Home",
    "Accessories",
    "Fashion",
    "Books",
    "Beauty",
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    onSearch(e.target.value);
  };

  const handleCategoryClick = (category) => {
    onCategoryFilter(category);
    setSearchQuery(""); // Clear search input
    setAnchorEl(null);
  };

  const handleWishlistClick = () => {
    onWishlistClick();
  };

  return (
    <AppBar position="sticky" className="bg-blue-600 shadow-lg">
      {/* Main Header */}
      <Toolbar className="py-2">
        {/* Logo */}
        <Typography
          variant="h5"
          component="div"
          className="font-bold text-white mr-8 cursor-pointer"
          sx={{ fontWeight: "bold" }}
        >
          🛍️ ShopEasy
        </Typography>

        {/* Spacer to push icons to the right */}
        <Box className="flex-1" />

        {/* Right Side Icons */}
        <Box className="flex items-center space-x-1">
          {/* Categories Menu */}
          <IconButton
            color="inherit"
            onClick={(e) => setAnchorEl(e.currentTarget)}
            className="relative"
            title="Categories"
          >
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            className="mt-2"
          >
            {categories.map((category) => (
              <MenuItem
                key={category}
                onClick={() => handleCategoryClick(category)}
                className="min-w-32"
              >
                {category}
              </MenuItem>
            ))}
          </Menu>

          {/* Wishlist */}
          <IconButton
            color="inherit"
            className="relative"
            onClick={handleWishlistClick}
            title="Wishlist"
          >
            <Badge badgeContent={getWishlistCount()} color="secondary">
              <Favorite />
            </Badge>
          </IconButton>

          {/* Account */}
          <IconButton color="inherit" className="relative" title="Profile">
            <AccountCircle />
          </IconButton>

          {/* Cart */}
          <IconButton
            color="inherit"
            onClick={onCartClick}
            className="relative"
            title="Shopping Cart"
          >
            <Badge badgeContent={getTotalItems()} color="secondary">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>

      {/* Categories Bar with Search */}
      <Box className="bg-blue-700 px-4 py-2">
        {/* Search Bar */}
        <Box component="form" onSubmit={handleSearch} className="mb-3">
          <Box className="relative max-w-md mx-auto">
            <InputBase
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="bg-white rounded-lg px-4 py-2 w-full text-gray-800"
              startAdornment={<Search className="text-gray-500 mr-2" />}
              sx={{
                "& .MuiInputBase-input": {
                  padding: "8px 12px",
                  fontSize: "16px",
                },
              }}
            />
          </Box>
        </Box>

        {/* Categories */}
        <Box className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={() => {
                onCategoryFilter(category);
                setSearchQuery(""); // Clear search input
              }}
              className="text-white hover:bg-blue-500 cursor-pointer"
              variant={category === selectedCategory ? "filled" : "outlined"}
              sx={{
                color: category === selectedCategory ? "white" : "white",
                borderColor: "white",
                backgroundColor:
                  category === selectedCategory
                    ? "rgba(255,255,255,0.2)"
                    : "transparent",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.1)",
                },
              }}
            />
          ))}
        </Box>
      </Box>
    </AppBar>
  );
};

export default Header;
