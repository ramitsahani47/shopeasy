import React, { useState } from "react";
import {
  Button,
  Alert,
  CircularProgress,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Card,
  CardContent,
  CardActionArea,
} from "@mui/material";
import {
  Payment as PaymentIcon,
  CreditCard as CreditCardIcon,
  AccountBalanceWallet as WalletIcon,
  PhoneAndroid as PhoneIcon,
  AccountBalance as BankIcon,
} from "@mui/icons-material";

const RazorpayPayment = ({ amount, items, onSuccess, formatPrice }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("");
  const [imageErrors, setImageErrors] = useState({});

  const paymentMethods = [
    {
      id: "credit_card",
      name: "Credit/Debit Card",
      icon: <CreditCardIcon />,
      description: "Visa, Mastercard, RuPay",
      color: "#1976d2",
      logo: null,
    },
    {
      id: "google_pay",
      name: "Google Pay",
      icon: <WalletIcon />,
      description: "Pay with Google Pay",
      color: "#4285f4",
      logo: "https://www.google.com/pay/static/images/google-pay-logo.svg",
    },
    {
      id: "phonepe",
      name: "PhonePe",
      icon: <PhoneIcon />,
      description: "Pay with PhonePe",
      color: "#5f259f",
      logo: "https://www.phonepe.com/webstatic/static/phonepe-logo.svg",
    },
    {
      id: "paytm",
      name: "Paytm",
      icon: <WalletIcon />,
      description: "Pay with Paytm",
      color: "#00baf2",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Paytm_logo.png/2560px-Paytm_logo.png",
    },
    {
      id: "amazon_pay",
      name: "Amazon Pay",
      icon: <WalletIcon />,
      description: "Pay with Amazon Pay",
      color: "#ff9900",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png",
    },
    {
      id: "netbanking",
      name: "Net Banking",
      icon: <BankIcon />,
      description: "All major banks",
      color: "#2e7d32",
      logo: null,
    },
  ];

  const handlePaymentClick = () => {
    setPaymentDialogOpen(true);
  };

  const handlePaymentMethodSelect = async (method) => {
    setSelectedMethod(method.name);
    setPaymentDialogOpen(false);
    setLoading(true);
    setError("");

    try {
      // Simulate payment processing delay
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Simulate successful payment
      const mockResponse = {
        razorpay_payment_id: `pay_${Date.now()}`,
        razorpay_order_id: `order_${Date.now()}`,
        razorpay_signature: `signature_${Date.now()}`,
        payment_method: method.name,
      };

      console.log("Payment successful:", mockResponse);
      const orderData = {
        orderId: mockResponse.razorpay_order_id,
        paymentId: mockResponse.razorpay_payment_id,
        method: method.name,
        amount: amount / 100,
        items: [...items],
        date: new Date().toISOString(),
      };
      setLoading(false);
      onSuccess(orderData);
    } catch (err) {
      console.error("Payment error:", err);
      setError("Payment failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <Alert severity="error" className="mb-4">
          {error}
        </Alert>
      )}

      <Button
        variant="contained"
        fullWidth
        size="large"
        startIcon={
          loading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            <PaymentIcon />
          )
        }
        onClick={handlePaymentClick}
        disabled={loading || amount === 0}
        className="bg-green-600 hover:bg-green-700 text-white"
      >
        {loading
          ? `Processing via ${selectedMethod}...`
          : `Pay ${formatPrice ? formatPrice(amount / 100) : `₹${(amount / 100).toLocaleString()}`}`}
      </Button>

      <div className="mt-2 text-center">
        <Typography variant="caption" color="text.secondary">
          Demo Payment (No real money charged)
        </Typography>
      </div>

      {/* Payment Method Selection Dialog */}
      <Dialog
        open={paymentDialogOpen}
        onClose={() => setPaymentDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" component="div">
            Choose Payment Method
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Amount: {formatPrice ? formatPrice(amount / 100) : `₹${(amount / 100).toLocaleString()}`}
          </Typography>
        </DialogTitle>

        <DialogContent>
          <Box sx={{ mt: 2 }}>
            {paymentMethods.map((method, index) => (
              <Card
                key={method.id}
                sx={{
                  mb: 2,
                  border: "1px solid #e0e0e0",
                  "&:hover": {
                    border: `2px solid ${method.color}`,
                    transform: "translateY(-2px)",
                    boxShadow: 3,
                  },
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <CardActionArea
                  onClick={() => handlePaymentMethodSelect(method)}
                >
                  <CardContent
                    sx={{ display: "flex", alignItems: "center", p: 2 }}
                  >
                    <Box
                      sx={{
                        mr: 2,
                        p: 1,
                        borderRadius: "50%",
                        backgroundColor: `${method.color}20`,
                        color: method.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 48,
                        height: 48,
                        minWidth: 48,
                        minHeight: 48,
                      }}
                    >
                      {method.logo && !imageErrors[method.id] ? (
                        <img
                          src={method.logo}
                          alt={method.name}
                          style={{
                            width: 32,
                            height: 32,
                            objectFit: "contain",
                          }}
                          onError={() => {
                            setImageErrors((prev) => ({
                              ...prev,
                              [method.id]: true,
                            }));
                          }}
                        />
                      ) : (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 32,
                            height: 32,
                          }}
                        >
                          {method.icon}
                        </Box>
                      )}
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" component="div">
                        {method.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {method.description}
                      </Typography>
                    </Box>
                    <Typography variant="h6" color="primary">
                      →
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setPaymentDialogOpen(false)} color="secondary">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default RazorpayPayment;
