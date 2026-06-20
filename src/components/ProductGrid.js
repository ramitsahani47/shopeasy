import React, { useState, useEffect } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
} from "@mui/material";
import { AddShoppingCart, Favorite, FavoriteBorder } from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High-quality wireless headphones with noise cancellation",
    category: "Electronics",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 8999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Advanced smartwatch with health monitoring features",
    category: "Electronics",
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 4999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Comfortable running shoes for all terrains",
    category: "Sports",
  },
  {
    id: 4,
    name: "Coffee Maker",
    price: 3499,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
    description: "Automatic coffee maker for perfect brew every time",
    category: "Home",
  },
  {
    id: 5,
    name: "Laptop Backpack",
    price: 1999,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Durable laptop backpack with multiple compartments",
    category: "Accessories",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 2499,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    description: "Portable Bluetooth speaker with excellent sound quality",
    category: "Electronics",
  },
];

const ProductGrid = ({ searchQuery = "", selectedCategory = "All" }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory]);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleWishlistToggle = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="mb-8">
      <Box className="flex justify-between items-center mb-6">
        <Typography variant="h4" component="h2" className="text-gray-800">
          {selectedCategory === "All"
            ? "All Products"
            : `${selectedCategory} Products`}
        </Typography>
        <Typography variant="body2" className="text-gray-600">
          {filteredProducts.length} product
          {filteredProducts.length !== 1 ? "s" : ""} found
        </Typography>
      </Box>

      {filteredProducts.length === 0 ? (
        <Box className="text-center py-12">
          <Typography variant="h6" className="text-gray-500 mb-2">
            No products found
          </Typography>
          <Typography variant="body2" className="text-gray-400">
            Try adjusting your search or category filter
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card className="h-full flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    height: 200,
                    objectFit: "cover",
                    width: "100%",
                  }}
                />
                <CardContent className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <Typography
                      variant="h6"
                      component="h3"
                      className="font-semibold"
                    >
                      {product.name}
                    </Typography>
                    <div className="flex items-center gap-2">
                      <Chip
                        label={product.category}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      <IconButton
                        onClick={() => handleWishlistToggle(product)}
                        color={isInWishlist(product.id) ? "error" : "default"}
                        size="small"
                        title={
                          isInWishlist(product.id)
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                      >
                        {isInWishlist(product.id) ? (
                          <Favorite />
                        ) : (
                          <FavoriteBorder />
                        )}
                      </IconButton>
                    </div>
                  </div>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="mb-3"
                  >
                    {product.description}
                  </Typography>
                  <Typography
                    variant="h6"
                    color="primary"
                    className="font-bold"
                  >
                    ₹{product.price.toLocaleString()}
                  </Typography>
                </CardContent>
                <CardActions className="p-4">
                  <Button
                    variant="contained"
                    startIcon={<AddShoppingCart />}
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    size="large"
                  >
                    Add to Cart
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
};

export default ProductGrid;
