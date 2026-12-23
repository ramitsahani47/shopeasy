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

const socialLinks = [
  { icon: <Facebook sx={{ fontSize: 20 }} />, href: "#", color: "#4267B2" },
  { icon: <Twitter sx={{ fontSize: 20 }} />, href: "#", color: "#1DA1F2" },
  { icon: <Instagram sx={{ fontSize: 20 }} />, href: "#", color: "#E1306C" },
  { icon: <LinkedIn sx={{ fontSize: 20 }} />, href: "#", color: "#0077B5" },
];

const Footer = ({ darkMode = true }) => {
  const t = darkMode
    ? {
        footerBg: "rgba(0,0,0,0.45)",
        footerBorder: "rgba(255,255,255,0.08)",
        logoGrad: "linear-gradient(135deg, #fff 0%, #c3b1e1 100%)",
        body: "rgba(255,255,255,0.45)",
        heading: "white",
        link: "rgba(255,255,255,0.45)",
        linkHover: "rgba(255,255,255,0.9)",
        iconBg: "rgba(255,255,255,0.06)",
        iconBorder: "rgba(255,255,255,0.1)",
        iconColor: "rgba(255,255,255,0.55)",
        divider: "rgba(255,255,255,0.08)",
        copyright: "rgba(255,255,255,0.3)",
        accentIcon: "#667eea",
      }
    : {
        footerBg: "rgba(255,255,255,0.7)",
        footerBorder: "rgba(79,70,229,0.12)",
        logoGrad: "linear-gradient(135deg, #1e1b4b 0%, #4f46e5 100%)",
        body: "rgba(30,27,75,0.6)",
        heading: "#1e1b4b",
        link: "rgba(30,27,75,0.55)",
        linkHover: "#1e1b4b",
        iconBg: "rgba(79,70,229,0.07)",
        iconBorder: "rgba(79,70,229,0.15)",
        iconColor: "#4f46e5",
        divider: "rgba(79,70,229,0.12)",
        copyright: "rgba(30,27,75,0.4)",
        accentIcon: "#4f46e5",
      };

  return (
    <Box
      component="footer"
      sx={{
        mt: 10,
        background: t.footerBg,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderTop: `1px solid ${t.footerBorder}`,
        position: "relative",
        zIndex: 1,
      }}
    >
      <Container maxWidth="lg" sx={{ py: 7 }}>
        <Grid container spacing={5}>
          {/* Brand */}
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
              <Box sx={{
                width: 32, height: 32,
                background: "linear-gradient(135deg, #667eea, #f093fb)",
                borderRadius: "8px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px",
                boxShadow: "0 4px 15px rgba(102,126,234,0.4)",
              }}>
                🛍️
              </Box>
              <Typography variant="h6" sx={{
                fontFamily: "'Inter', sans-serif", fontWeight: 800,
                background: t.logoGrad,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                ShopEasy
              </Typography>
            </Box>
            <Typography variant="body2" sx={{
              color: t.body, fontFamily: "'Inter', sans-serif",
              lineHeight: 1.8, fontSize: "0.82rem", mb: 2.5,
            }}>
              Your one-stop destination for quality products at amazing prices. Shop with confidence and enjoy fast delivery.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {socialLinks.map((s, i) => (
                <IconButton key={i} href={s.href} size="small" sx={{
                  width: 34, height: 34,
                  background: t.iconBg,
                  border: `1px solid ${t.iconBorder}`,
                  borderRadius: "8px",
                  color: t.iconColor,
                  transition: "all 0.25s",
                  "&:hover": {
                    background: s.color + "22",
                    borderColor: s.color + "66",
                    color: s.color,
                    transform: "translateY(-3px)",
                    boxShadow: `0 6px 20px ${s.color}44`,
                  },
                }}>
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700,
              color: t.heading, mb: 2, fontSize: "0.9rem", letterSpacing: "0.5px",
            }}>
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {["About Us", "Contact", "FAQ", "Shipping Info", "Returns"].map((text) => (
                <Link key={text} href="#" underline="none" sx={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.82rem",
                  color: t.link, transition: "all 0.2s", width: "fit-content",
                  "&:hover": { color: t.linkHover, paddingLeft: "6px" },
                }}>
                  {text}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Categories */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700,
              color: t.heading, mb: 2, fontSize: "0.9rem", letterSpacing: "0.5px",
            }}>
              Categories
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {["Electronics", "Sports", "Home & Garden", "Fashion", "Books"].map((text) => (
                <Link key={text} href="#" underline="none" sx={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.82rem",
                  color: t.link, transition: "all 0.2s", width: "fit-content",
                  "&:hover": { color: t.linkHover, paddingLeft: "6px" },
                }}>
                  {text}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" sx={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700,
              color: t.heading, mb: 2, fontSize: "0.9rem", letterSpacing: "0.5px",
            }}>
              Contact
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {[
                { icon: <LocationOn sx={{ fontSize: 16 }} />, text: "123 Shopping Street, City, 12345" },
                { icon: <Phone sx={{ fontSize: 16 }} />, text: "+1 (555) 123-4567" },
                { icon: <Email sx={{ fontSize: 16 }} />, text: "support@shopeasy.com" },
              ].map((item, i) => (
                <Box key={i} sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                  <Box sx={{ color: t.accentIcon, mt: "1px", flexShrink: 0, filter: `drop-shadow(0 0 6px ${t.accentIcon}88)` }}>
                    {item.icon}
                  </Box>
                  <Typography variant="body2" sx={{
                    color: t.body, fontFamily: "'Inter', sans-serif",
                    fontSize: "0.82rem", lineHeight: 1.6,
                  }}>
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: t.divider }} />

        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, justifyContent: "space-between", alignItems: "center", gap: 2 }}>
          <Typography variant="body2" sx={{
            color: t.copyright, fontFamily: "'Inter', sans-serif", fontSize: "0.78rem",
          }}>
            © 2024 ShopEasy. All rights reserved.
          </Typography>
          <Box sx={{ display: "flex", gap: 3 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((text) => (
              <Link key={text} href="#" underline="none" sx={{
                color: t.copyright, fontFamily: "'Inter', sans-serif",
                fontSize: "0.78rem", transition: "color 0.2s",
                "&:hover": { color: t.linkHover },
              }}>
                {text}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
