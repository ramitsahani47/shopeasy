import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Grid,
} from "@mui/material";
import {
  CheckCircle,
  LocalShipping,
  ShoppingBag,
  AccessTime,
  HomeWork,
} from "@mui/icons-material";

const steps = [
  { label: "Order Placed", icon: <ShoppingBag /> },
  { label: "Processing", icon: <AccessTime /> },
  { label: "Shipped", icon: <LocalShipping /> },
  { label: "Out for Delivery", icon: <LocalShipping /> },
  { label: "Delivered", icon: <HomeWork /> },
];

const OrderStatusTracker = ({ order, open, onClose, formatPrice }) => {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-simulate order progression for rich interactive feel
  useEffect(() => {
    if (!open || !order) return;

    // Reset step
    setActiveStep(0);

    const interval = setInterval(() => {
      setActiveStep((prevStep) => {
        if (prevStep < steps.length - 1) {
          return prevStep + 1;
        } else {
          clearInterval(interval);
          return prevStep;
        }
      });
    }, 5000); // Advance step every 5 seconds for simulation

    return () => clearInterval(interval);
  }, [open, order]);

  if (!order) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="pb-2">
        <Box className="flex justify-between items-center">
          <Typography variant="h6" className="font-extrabold text-gray-900 dark:text-white">
            📦 Track Order
          </Typography>
          <Typography variant="caption" className="text-gray-500 font-mono bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
            ID: {order.orderId}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent dividers className="py-6">
        {/* Dynamic Stepper */}
        <Box className="mb-8 mt-2">
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((step, index) => {
              const isCompleted = index < activeStep;
              const isActive = index === activeStep;
              return (
                <Step key={step.label}>
                  <StepLabel
                    StepIconComponent={() => (
                      <Box
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${
                          isCompleted
                            ? "bg-green-500"
                            : isActive
                            ? "bg-blue-600 animate-pulse"
                            : "bg-gray-300 dark:bg-slate-700 text-gray-500"
                        }`}
                      >
                        {isCompleted ? <CheckCircle sx={{ fontSize: 18 }} /> : step.icon}
                      </Box>
                    )}
                  >
                    <Typography
                      variant="caption"
                      className={`font-semibold block mt-1 ${
                        isActive
                          ? "text-blue-600 font-bold"
                          : isCompleted
                          ? "text-green-600"
                          : "text-gray-500"
                      }`}
                    >
                      {step.label}
                    </Typography>
                  </StepLabel>
                </Step>
              );
            })}
          </Stepper>
        </Box>

        {/* Order Details */}
        <Box className="mb-4">
          <Typography variant="subtitle1" className="font-bold text-gray-800 dark:text-gray-200 mb-2">
            Order Items
          </Typography>
          <Box className="space-y-3 bg-gray-50 dark:bg-slate-800/40 p-4 rounded-xl border border-gray-100 dark:border-slate-800">
            {order.items.map((item) => (
              <Grid container key={item.id} alignItems="center" spacing={2}>
                <Grid item xs={3}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded shadow-sm"
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" className="font-semibold text-gray-800 dark:text-gray-100">
                    {item.name}
                  </Typography>
                  <Typography variant="caption" className="text-gray-400">
                    Qty: {item.quantity}
                  </Typography>
                </Grid>
                <Grid item xs={3} className="text-right">
                  <Typography variant="body2" className="font-bold text-gray-800 dark:text-gray-100">
                    {formatPrice(item.price * item.quantity)}
                  </Typography>
                </Grid>
              </Grid>
            ))}
            <Divider className="my-2" />
            <Box className="flex justify-between items-center mt-2">
              <Typography variant="subtitle2" className="font-bold text-gray-600 dark:text-gray-400">
                Total Paid
              </Typography>
              <Typography variant="subtitle1" className="font-extrabold text-blue-600 dark:text-blue-400">
                {formatPrice(order.amount)}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Shipping details */}
        <Box className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-xl border border-blue-100/50 dark:border-blue-900/30">
          <Typography variant="subtitle2" className="font-bold text-blue-800 dark:text-blue-300 mb-1">
            Shipping Information
          </Typography>
          <Typography variant="body2" className="text-blue-700 dark:text-blue-400">
            Estimated Delivery: 2-3 Business Days.
          </Typography>
          <Typography variant="caption" className="text-blue-500 dark:text-blue-500 block mt-1">
            Carrier: ShopEasy Express | Tracking ID: SE-{order.orderId.substring(6)}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions className="p-4">
        <Button
          onClick={onClose}
          variant="contained"
          className="bg-blue-600 hover:bg-blue-700 font-bold px-6 py-2 rounded-lg w-full"
        >
          Close & Continue Shopping
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default OrderStatusTracker;
