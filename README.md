# 🛒 FreshCart - Premium Grocery Shopping App

A modern, responsive grocery shopping web application built with Node.js, Express, and vanilla JavaScript. FreshCart provides a seamless shopping experience with product browsing, cart management, and order placement functionality.

## ✨ Features

### For Customers
- **Product Catalog**: Browse a wide variety of grocery items including fruits, vegetables, dairy, bakery, beverages, and snacks
- **Category Filtering**: Filter products by category with an intuitive tab-based interface
- **Search Functionality**: Real-time search across product names, descriptions, and categories
- **Shopping Cart**: Add, update quantities, and remove items from your cart
- **Order Placement**: Complete checkout process with delivery information
- **Order History**: View and track all your past orders
- **Responsive Design**: Fully responsive interface that works on desktop, tablet, and mobile devices

### For Developers
- **RESTful API**: Clean, well-documented API endpoints
- **SPA Architecture**: Single-page application with smooth navigation
- **In-Memory Storage**: Quick setup with in-memory data storage (demo purposes)
- **Modular Structure**: Organized codebase with clear separation of concerns

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing support
- **UUID** - Unique identifier generation

### Frontend
- **Vanilla JavaScript** - No frameworks, pure JS
- **Fetch API** - HTTP requests
- **CSS3** - Modern styling with animations

### Data
- **In-memory storage** - Products, cart, and orders stored in memory
- **JSON format** - Data exchange

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Demo app"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
freshcart/
├── public/
│   ├── css/
│   │   └── styles.css          # Application styles
│   ├── js/
│   │   ├── api.js              # API client functions
│   │   └── app.js              # Main application logic
│   └── index.html              # Main HTML file
├── routes/
│   ├── products.js             # Product API routes
│   ├── cart.js                 # Cart API routes
│   └── orders.js               # Order API routes
├── data/
│   └── products.js             # Product data
├── server.js                   # Express server setup
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🔌 API Documentation

### Products

#### Get All Products
```http
GET /api/products?category=<category>&search=<query>
```

**Query Parameters:**
- `category` (optional): Filter by category (fruits, vegetables, dairy, bakery, beverages, snacks)
- `search` (optional): Search term for products

**Response:**
```json
{
  "success": true,
  "data": [...],
  "count": 24
}
```

#### Get Single Product
```http
GET /api/products/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "f1",
    "name": "Organic Bananas",
    "category": "fruits",
    "price": 1.29,
    "unit": "bunch",
    "emoji": "🍌",
    "description": "Sweet, perfectly ripened organic bananas...",
    "inStock": true,
    "rating": 4.8
  }
}
```

### Cart

#### Get Cart
```http
GET /api/cart
```

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "itemCount": 3,
    "total": 15.97
  }
}
```

#### Add to Cart
```http
POST /api/cart
Content-Type: application/json

{
  "productId": "f1",
  "quantity": 2
}
```

#### Update Cart Item
```http
PUT /api/cart/:productId
Content-Type: application/json

{
  "quantity": 3
}
```

#### Remove from Cart
```http
DELETE /api/cart/:productId
```

#### Clear Cart
```http
DELETE /api/cart
```

### Orders

#### Place Order
```http
POST /api/orders
Content-Type: application/json

{
  "customer": {
    "name": "John Doe",
    "phone": "+1 (555) 000-0000",
    "address": "123 Main St, New York, NY 10001",
    "notes": "Leave at door"
  }
}
```

#### Get All Orders
```http
GET /api/orders
```

#### Get Single Order
```http
GET /api/orders/:id
```

## 🎨 Features Overview

### Product Categories
- 🍎 **Fruits**: Organic bananas, strawberries, avocados, mangoes
- 🥬 **Vegetables**: Baby spinach, cherry tomatoes, bell peppers, broccoli
- 🥛 **Dairy & Eggs**: Whole milk, Greek yogurt, cheddar cheese, free-range eggs
- 🍞 **Bakery**: Sourdough bread, croissants, whole wheat bread, bagels
- 🥤 **Beverages**: Orange juice, sparkling water, oat milk, green tea
- 🍿 **Snacks**: Mixed nuts, dark chocolate, protein bars, rice crackers

### Shopping Experience
- **Product Cards**: Beautiful cards with emojis, ratings, and prices
- **Rating System**: Star ratings for all products
- **Stock Information**: In-stock status for all items
- **Cart Badge**: Real-time item count in header
- **Toast Notifications**: Feedback for all user actions

### Order Management
- **Free Delivery**: On orders over $35
- **Order Confirmation**: Detailed confirmation page with order ID
- **Order History**: Track all past orders with timestamps
- **Order Details**: Complete item breakdown and totals

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔧 Configuration

### Port Configuration
Set the port using the `PORT` environment variable:

```bash
PORT=8080 npm start
```

Default port: `3000`

## 🚀 Future Enhancements

- **Database Integration**: Connect to MongoDB, PostgreSQL, or MySQL
- **User Authentication**: Add user accounts and authentication
- **Payment Integration**: Integrate payment gateways (Stripe, PayPal)
- **Admin Dashboard**: Add product management and order tracking for admins
- **Real-time Updates**: WebSocket integration for live cart updates
- **Email Notifications**: Order confirmation and status updates
- **Address Book**: Save multiple delivery addresses
- **Wishlist**: Save favorite products
- **Reviews and Ratings**: Allow users to review products
- **Inventory Management**: Track product availability in real-time

## 📝 License

This project is for demonstration purposes.

## 👨‍💻 Development

### Running in Development Mode
```bash
npm run dev
```

### Code Style
- Use ES6+ JavaScript features
- Follow Airbnb JavaScript Style Guide
- Maintain consistent indentation (2 spaces)
- Add meaningful comments for complex logic

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For questions or support, please open an issue in the repository.

---

Made with ❤️ by <a href="https://faizan-ali-portfolio.vercel.app/">Faizan Ali
