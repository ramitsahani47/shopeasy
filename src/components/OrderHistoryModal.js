import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Button,
  Box,
  Divider,
  Card,
  CardContent,
  Grid,
} from "@mui/material";
import { Close as CloseIcon, ReceiptLong, LocalShipping } from "@mui/icons-material";

const OrderHistoryModal = ({ orders, open, onClose, onTrackOrder, formatPrice }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="pb-2">
        <Box className="flex justify-between items-center">
          <Typography variant="h6" className="font-extrabold text-gray-900 dark:text-white flex items-center">
            <ReceiptLong className="mr-2 text-blue-600" />
            My Order History
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers className="py-4">
        {orders.length === 0 ? (
          <Box className="py-12 text-center">
            <ReceiptLong sx={{ fontSize: 64, color: "gray" }} className="mb-3 mx-auto opacity-50" />
            <Typography variant="h6" color="text.secondary" className="font-semibold mb-1">
              No orders found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              You haven't placed any orders yet. Add products to cart and complete checkout!
            </Typography>
          </Box>
        ) : (
          <Box className="space-y-4">
            {orders.map((order) => (
              <Card
                key={order.orderId}
                className="border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow rounded-xl"
              >
                <CardContent className="p-4">
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={8}>
                      <Typography variant="caption" className="text-gray-400 block font-mono">
                        Order ID: {order.orderId}
                      </Typography>
                      <Typography variant="body2" className="text-gray-500 mb-2">
                        Placed on: {new Date(order.date).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </Typography>
                      <Typography variant="subtitle2" className="font-bold text-gray-800 dark:text-gray-100">
                        {order.items.length} {order.items.length === 1 ? "item" : "items"} | Total:{" "}
                        <span className="text-blue-600 dark:text-blue-400">
                          {formatPrice(order.amount)}
                        </span>
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4} className="sm:text-right">
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        startIcon={<LocalShipping />}
                        onClick={() => onTrackOrder(order)}
                        className="w-full sm:w-auto font-semibold border-blue-600 text-blue-600 hover:bg-blue-50"
                      >
                        Track Status
                      </Button>
                    </Grid>
                  </Grid>

                  {/* Thumbnail list */}
                  <Box className="flex gap-2 mt-3 overflow-x-auto py-1">
                    {order.items.map((item) => (
                      <img
                        key={item.id}
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded border border-gray-200"
                        title={`${item.name} (x${item.quantity})`}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default OrderHistoryModal;
