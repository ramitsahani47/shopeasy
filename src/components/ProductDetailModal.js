import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  Button,
  Box,
  Grid,
  Divider,
  TextField,
  Chip,
} from "@mui/material";
import {
  Close as CloseIcon,
  AddShoppingCart,
  Star,
  StarBorder,
  Favorite,
  FavoriteBorder,
} from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductDetailModal = ({
  product,
  open,
  onClose,
  onAddReview,
  formatPrice,
}) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Review Form state
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState("");
  const [formError, setFormError] = useState("");

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) {
      setFormError("Please fill out both Name and Review fields.");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: reviewerName,
      rating: parseFloat(reviewerRating),
      comment: reviewerComment,
      date: new Date().toISOString().split("T")[0],
    };

    onAddReview(product.id, newReview);

    // Reset Form
    setReviewerName("");
    setReviewerRating(5);
    setReviewerComment("");
    setFormError("");
  };

  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="text-amber-500" sx={{ fontSize: 20 }} />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<Star key={i} className="text-amber-500" sx={{ fontSize: 20 }} />);
      } else {
        stars.push(<StarBorder key={i} className="text-gray-300" sx={{ fontSize: 20 }} />);
      }
    }
    return stars;
  };

  // Stock indicators
  const getStockBadge = (stock) => {
    if (stock <= 3) {
      return (
        <Chip
          label={`Only ${stock} left in stock - Order Soon!`}
          color="error"
          size="small"
          className="font-semibold animate-pulse"
        />
      );
    } else if (stock <= 6) {
      return (
        <Chip
          label={`Limited Stock (${stock} left)`}
          color="warning"
          size="small"
          className="font-semibold"
        />
      );
    }
    return (
      <Chip
        label="In Stock"
        color="success"
        size="small"
        className="font-semibold"
      />
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      scroll="paper"
      PaperProps={{
        sx: {
          borderRadius: "16px",
          margin: { xs: 2, sm: 4 },
          maxHeight: "calc(100% - 64px)",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
        }
      }}
    >
      <Box className="relative">
        <IconButton
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-white/80 hover:bg-white shadow"
          size="small"
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent className="p-4 sm:p-6 md:p-8">
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {/* Left Side: Product Image & Specs */}
          <Grid item xs={12} md={6}>
            <Box className="overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center relative mb-4 group shadow-inner">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 sm:h-80 object-cover transform hover:scale-105 transition-transform duration-500"
              />
              <IconButton
                onClick={handleWishlistToggle}
                color={isInWishlist(product.id) ? "error" : "default"}
                className="absolute bottom-4 right-4 bg-white/90 hover:bg-white shadow-lg"
              >
                {isInWishlist(product.id) ? <Favorite /> : <FavoriteBorder />}
              </IconButton>
            </Box>

            {/* Specifications */}
            <Typography variant="subtitle1" className="font-bold mb-3 text-gray-800 dark:text-gray-200">
              Product Specifications
            </Typography>
            <Box className="border border-gray-200/60 dark:border-slate-800 rounded-xl overflow-hidden divide-y divide-gray-100 dark:divide-slate-800/60 bg-white dark:bg-slate-900/40 shadow-sm">
              {product.specs && Object.keys(product.specs).length > 0 ? (
                Object.entries(product.specs).map(([key, value]) => (
                  <Box key={key} className="flex justify-between items-center p-3 text-sm">
                    <Typography variant="body2" className="text-gray-500 font-medium">
                      {key}
                    </Typography>
                    <Typography variant="body2" className="text-gray-800 dark:text-gray-200 font-semibold text-right">
                      {value}
                    </Typography>
                  </Box>
                ))
              ) : (
                <Box className="p-4 text-center">
                  <Typography variant="body2" color="text.secondary">
                    No specs available for this product.
                  </Typography>
                </Box>
              )}
            </Box>
          </Grid>

          {/* Right Side: Product Details & Reviews */}
          <Grid item xs={12} md={6} sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Box>
              <Chip
                label={product.category}
                size="small"
                color="primary"
                variant="filled"
                sx={{ mb: 1 }}
              />
              <Typography variant="h4" className="font-extrabold text-gray-900 dark:text-white mb-2 leading-tight">
                {product.name}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                <Box sx={{ display: "flex" }}>{renderStars(product.rating || 0)}</Box>
                <Typography variant="body2" className="text-gray-600 dark:text-gray-400 font-medium">
                  {product.rating?.toFixed(1) || "0.0"} ({product.reviewCount || 0} customer reviews)
                </Typography>
              </Box>
            </Box>

            <Divider />

            {/* Description */}
            <Box>
              <Typography variant="body1" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {product.description}
              </Typography>
            </Box>

            {/* Price & Add to Cart Action Row */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "stretch", sm: "center" },
                justifyContent: "space-between",
                gap: 2,
                p: 2,
                backgroundColor: "rgba(249, 250, 251, 0.5)",
                borderRadius: "12px",
                border: "1px solid rgba(229, 231, 235, 0.6)",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
              }}
            >
              <Box>
                <Typography variant="h5" color="primary" className="font-extrabold">
                  {formatPrice(product.price)}
                </Typography>
                <Box sx={{ mt: 0.5 }}>{getStockBadge(product.stock)}</Box>
              </Box>
              <Button
                variant="contained"
                startIcon={<AddShoppingCart />}
                onClick={handleAddToCart}
                className="bg-blue-600 hover:bg-blue-700 py-2.5 px-6 rounded-lg font-bold"
                size="large"
                sx={{
                  textTransform: "none",
                  width: { xs: "100%", sm: "auto" }
                }}
              >
                Add to Cart
              </Button>
            </Box>

            <Divider />

            {/* Customer Reviews Section */}
            <Box>
              <Typography variant="h6" className="font-bold mb-3 text-gray-900 dark:text-white">
                Customer Reviews
              </Typography>

              {/* Review List */}
              <Box sx={{ maxHeight: 240, overflowY: "auto", pr: 1, display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((rev) => (
                    <Box
                      key={rev.id}
                      sx={{
                        p: 2,
                        backgroundColor: "background.paper",
                        borderRadius: "12px",
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                      }}
                    >
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                        <Typography variant="subtitle2" className="font-bold text-gray-800 dark:text-gray-200">
                          {rev.name}
                        </Typography>
                        <Typography variant="caption" className="text-gray-400">
                          {rev.date}
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", mb: 1, color: "amber.500" }}>{renderStars(rev.rating)}</Box>
                      <Typography variant="body2" className="text-gray-600 dark:text-gray-300 italic">
                        "{rev.comment}"
                      </Typography>
                    </Box>
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                    No reviews yet. Be the first to review this product!
                  </Typography>
                )}
              </Box>

              {/* Write a Review Form */}
              <Box
                component="form"
                onSubmit={handleSubmitReview}
                sx={{
                  p: 2,
                  backgroundColor: "rgba(249, 250, 251, 0.3)",
                  borderRadius: "12px",
                  border: "1px dashed rgba(229, 231, 235, 1)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 2
                }}
              >
                <Typography variant="subtitle2" className="font-bold text-gray-800 dark:text-white">
                  Write a Review
                </Typography>

                {formError && (
                  <Typography variant="caption" color="error" sx={{ display: "block" }}>
                    {formError}
                  </Typography>
                )}

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Your Name"
                      size="small"
                      fullWidth
                      required
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      label="Rating"
                      size="small"
                      fullWidth
                      value={reviewerRating}
                      onChange={(e) => setReviewerRating(parseInt(e.target.value))}
                      SelectProps={{ native: true }}
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                      <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                      <option value={3}>⭐⭐⭐ (3/5)</option>
                      <option value={2}>⭐⭐ (2/5)</option>
                      <option value={1}>⭐ (1/5)</option>
                    </TextField>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Your Review"
                      size="small"
                      multiline
                      rows={2}
                      fullWidth
                      required
                      value={reviewerComment}
                      onChange={(e) => setReviewerComment(e.target.value)}
                    />
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{ py: 1, fontWeight: "bold", borderRadius: "8px" }}
                >
                  Submit Review
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailModal;
