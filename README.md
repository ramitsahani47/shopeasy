# ShopEasy

A modern e-commerce website built with React, Tailwind CSS, Material-UI, and Razorpay payment integration.

## Features

- 🛍️ Product catalog with beautiful UI
- 🛒 Shopping cart functionality
- 💳 Razorpay payment integration
- 📱 Responsive design
- 🎨 Modern Material-UI components
- ⚡ Fast and lightweight

## Technologies Used

- **React 18** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Material-UI** - React component library
- **Razorpay** - Payment gateway integration
- **Context API** - State management

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd ecommerce-website
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Razorpay Setup

To enable payments, you need to:

1. Sign up for a Razorpay account at [https://razorpay.com](https://razorpay.com)
2. Get your API keys from the Razorpay dashboard
3. Replace the test key in `src/components/RazorpayPayment.js`:

```javascript
key: 'rzp_test_YOUR_KEY_HERE', // Replace with your Razorpay test key
```

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── ProductGrid.js     # Product listing
│   ├── Cart.js           # Shopping cart drawer
│   └── RazorpayPayment.js # Payment integration
├── context/
│   └── CartContext.js    # Cart state management
├── App.js               # Main app component
├── index.js            # App entry point
└── index.css           # Global styles
```

## Features Overview

### Product Catalog

- Displays featured products with images, descriptions, and prices
- Category tags for easy browsing
- Responsive grid layout

### Shopping Cart

- Add/remove products
- Update quantities
- Real-time total calculation
- Persistent cart state

### Payment Integration

- Secure Razorpay payment processing
- Order confirmation
- Error handling

## Customization

### Adding Products

Edit the `products` array in `src/components/ProductGrid.js` to add or modify products.

### Styling

- Tailwind CSS classes for utility styling
- Material-UI theme customization in `src/App.js`
- Custom colors and components

### Payment Configuration

Modify payment options in `src/components/RazorpayPayment.js` to customize:

- Payment methods
- Prefill data
- Theme colors
- Success/error handling

## Deployment

1. Build the project:

```bash
npm run build
```

2. Deploy the `build` folder to your hosting service.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@example.com or create an issue in the repository.
