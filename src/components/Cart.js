import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Typography,
  Button,
  Box,
  Divider,
  TextField,
  Alert,
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCart as ShoppingCartIcon,
} from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import RazorpayPayment from "./RazorpayPayment";

const Cart = ({ open, onClose, formatPrice, onCheckoutSuccess }) => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } =
    useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity);
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: 400 },
      }}
    >
      <Box className="p-4 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <Typography variant="h5" component="h2" className="flex items-center">
            <ShoppingCartIcon className="mr-2" />
            Shopping Cart
          </Typography>
          <IconButton onClick={onClose}>×</IconButton>
        </div>

        {items.length === 0 ? (
          <Box className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <ShoppingCartIcon sx={{ fontSize: 64, color: "gray" }} />
              <Typography variant="h6" color="text.secondary" className="mt-2">
                Your cart is empty
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add some products to get started
              </Typography>
            </div>
          </Box>
        ) : (
          <>
            <List className="flex-1 overflow-y-auto">
              {items.map((item) => (
                <React.Fragment key={item.id}>
                  <ListItem className="px-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded mr-3"
                    />
                    <ListItemText
                      primary={item.name}
                      secondary={
                        <div>
                          <Typography variant="body2" color="text.secondary">
                            {formatPrice(item.price)} each
                          </Typography>
                          <div className="flex items-center mt-2">
                            <IconButton
                              size="small"
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity - 1)
                              }
                            >
                              <RemoveIcon />
                            </IconButton>
                            <TextField
                              value={item.quantity}
                              onChange={(e) => {
                                const newQuantity =
                                  parseInt(e.target.value) || 0;
                                handleQuantityChange(item.id, newQuantity);
                              }}
                              size="small"
                              type="number"
                              inputProps={{ min: 0, max: 99 }}
                              sx={{ width: 60, mx: 1 }}
                            />
                            <IconButton
                              size="small"
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity + 1)
                              }
                            >
                              <AddIcon />
                            </IconButton>
                          </div>
                        </div>
                      }
                    />
                    <ListItemSecondaryAction>
                      <div className="text-right">
                        <Typography
                          variant="subtitle1"
                          className="font-semibold"
                        >
                          {formatPrice(item.price * item.quantity)}
                        </Typography>
                        <IconButton
                          edge="end"
                          onClick={() => handleRemoveItem(item.id)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </div>
                    </ListItemSecondaryAction>
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))}
            </List>

            <Box className="mt-4">
              <Divider className="mb-4" />
              <div className="flex justify-between items-center mb-4">
                <Typography variant="h6">
                  Total: {formatPrice(getTotalPrice())}
                </Typography>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={clearCart}
                  size="small"
                >
                  Clear Cart
                </Button>
              </div>

              <RazorpayPayment
                amount={getTotalPrice() * 100} // Convert to paise
                items={items}
                onSuccess={(orderData) => {
                  clearCart();
                  onClose();
                  onCheckoutSuccess(orderData);
                }}
                formatPrice={formatPrice}
              />
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
};

export default Cart;
