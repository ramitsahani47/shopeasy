import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Typography,
  Box,
  Button,
  Card,
  CardMedia,
  CardContent,
  Divider,
  Badge,
} from "@mui/material";
import {
  Close as CloseIcon,
  Delete as DeleteIcon,
  ShoppingCart as ShoppingCartIcon,
  Favorite,
} from "@mui/icons-material";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

const Wishlist = ({ open, onClose, formatPrice }) => {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  const handleClearWishlist = () => {
    clearWishlist();
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: 400,
          maxWidth: "90vw",
        },
      }}
    >
      <Box className="h-full flex flex-col">
        {/* Header */}
        <Box className="p-4 border-b border-gray-200">
          <Box className="flex items-center justify-between">
            <Box className="flex items-center">
              <Favorite className="text-red-500 mr-2" />
              <Typography variant="h6" component="h2" className="font-semibold">
                Wishlist
              </Typography>
              <Badge
                badgeContent={items.length}
                color="secondary"
                className="ml-2"
              />
            </Box>
            <IconButton onClick={onClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Content */}
        <Box className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <Box className="p-8 text-center">
              <Favorite className="text-gray-300 text-6xl mb-4 mx-auto" />
              <Typography variant="h6" className="text-gray-500 mb-2">
                Your wishlist is empty
              </Typography>
              <Typography variant="body2" className="text-gray-400">
                Add items you love to your wishlist
              </Typography>
            </Box>
          ) : (
            <List className="p-0">
              {items.map((item, index) => (
                <React.Fragment key={item.id}>
                  <ListItem className="px-4 py-3">
                    <Card className="w-full" sx={{ boxShadow: "none" }}>
                      <Box className="flex">
                        <CardMedia
                          component="img"
                          sx={{
                            width: 80,
                            height: 80,
                            objectFit: "cover",
                            borderRadius: 1,
                          }}
                          image={item.image}
                          alt={item.name}
                        />
                        <CardContent className="flex-1 p-2">
                          <Typography
                            variant="subtitle1"
                            className="font-medium mb-1"
                            sx={{
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                            }}
                          >
                            {item.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            className="mb-2"
                            sx={{
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                            }}
                          >
                            {item.description}
                          </Typography>
                          <Typography
                            variant="h6"
                            color="primary"
                            className="font-bold"
                          >
                            {formatPrice(item.price)}
                          </Typography>
                        </CardContent>
                        <ListItemSecondaryAction>
                          <Box className="flex flex-col space-y-1">
                            <IconButton
                              edge="end"
                              onClick={() => handleMoveToCart(item)}
                              color="primary"
                              size="small"
                              title="Move to Cart"
                            >
                              <ShoppingCartIcon />
                            </IconButton>
                            <IconButton
                              edge="end"
                              onClick={() => handleRemoveFromWishlist(item.id)}
                              color="error"
                              size="small"
                              title="Remove from Wishlist"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        </ListItemSecondaryAction>
                      </Box>
                    </Card>
                  </ListItem>
                  {index < items.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </Box>

        {/* Footer */}
        {items.length > 0 && (
          <Box className="p-4 border-t border-gray-200">
            <Box className="flex space-x-2">
              <Button
                variant="outlined"
                onClick={handleClearWishlist}
                className="flex-1"
                color="error"
              >
                Clear All
              </Button>
              <Button
                variant="contained"
                onClick={onClose}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Continue Shopping
              </Button>
            </Box>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default Wishlist;
