import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
} from "@mui/material";
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
} from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      component="footer"
      className="bg-gray-900 text-white mt-16"
      sx={{ py: 6 }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              🛍️ ShopEasy
            </Typography>
            <Typography variant="body2" className="text-gray-300 mb-4">
              Your one-stop destination for quality products at amazing prices.
              Shop with confidence and enjoy fast delivery.
            </Typography>
            <Box className="flex space-x-2">
              <IconButton
                size="small"
                className="text-white hover:bg-blue-600"
                href="#"
              >
                <Facebook />
              </IconButton>
              <IconButton
                size="small"
                className="text-white hover:bg-blue-600"
                href="#"
              >
                <Twitter />
              </IconButton>
              <IconButton
                size="small"
                className="text-white hover:bg-blue-600"
                href="#"
              >
                <Instagram />
              </IconButton>
              <IconButton
                size="small"
                className="text-white hover:bg-blue-600"
                href="#"
              >
                <LinkedIn />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              Quick Links
            </Typography>
            <Box className="space-y-2">
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                About Us
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Contact
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Shipping Info
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Returns
              </Link>
            </Box>
          </Grid>

          {/* Categories */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              Categories
            </Typography>
            <Box className="space-y-2">
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Electronics
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Sports
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Home & Garden
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Fashion
              </Link>
              <Link
                href="#"
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Books
              </Link>
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="font-bold mb-4">
              Contact Info
            </Typography>
            <Box className="space-y-3">
              <Box className="flex items-center">
                <LocationOn className="text-blue-400 mr-2" />
                <Typography variant="body2" className="text-gray-300">
                  123 Shopping Street, City, State 12345
                </Typography>
              </Box>
              <Box className="flex items-center">
                <Phone className="text-blue-400 mr-2" />
                <Typography variant="body2" className="text-gray-300">
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box className="flex items-center">
                <Email className="text-blue-400 mr-2" />
                <Typography variant="body2" className="text-gray-300">
                  support@shopeasy.com
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider className="my-6 bg-gray-700" />

        {/* Bottom Section */}
        <Box className="flex flex-col md:flex-row justify-between items-center">
          <Typography variant="body2" className="text-gray-400">
            © 2024 ShopEasy. All rights reserved.
          </Typography>
          <Box className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Cookie Policy
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
