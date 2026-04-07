const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const cartRouter = require('./cart');

// In-memory orders storage
const orders = [];

// POST /api/orders - Place an order
router.post('/', (req, res) => {
  const { customer } = req.body;
  const cart = cartRouter.getCart();

  if (!cart.items || cart.items.length === 0) {
    return res.status(400).json({ success: false, error: 'Cart is empty' });
  }

  if (!customer || !customer.name || !customer.address || !customer.phone) {
    return res.status(400).json({
      success: false,
      error: 'Customer name, address, and phone are required'
    });
  }

  const total = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const order = {
    id: uuidv4().slice(0, 8).toUpperCase(),
    items: cart.items.map(item => ({
      productId: item.productId,
      name: item.product.name,
      emoji: item.product.emoji,
      price: item.product.price,
      quantity: item.quantity,
      subtotal: item.product.price * item.quantity
    })),
    total,
    customer,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  cartRouter.clearCart();

  res.status(201).json({ success: true, data: order });
});

// GET /api/orders - List all orders
router.get('/', (req, res) => {
  res.json({ success: true, data: orders, count: orders.length });
});

// GET /api/orders/:id - Get single order
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }
  res.json({ success: true, data: order });
});

module.exports = router;
