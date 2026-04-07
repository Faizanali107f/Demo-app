const express = require('express');
const router = express.Router();
const products = require('../data/products');

// In-memory cart storage (single user for demo)
let cart = { items: [] };

// Helper: calculate cart total
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
}

// Helper: enrich cart response
function getCartResponse() {
  return {
    success: true,
    data: {
      items: cart.items,
      itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0),
      total: calculateTotal(cart.items)
    }
  };
}

// GET /api/cart - Get current cart
router.get('/', (req, res) => {
  res.json(getCartResponse());
});

// POST /api/cart - Add item to cart
router.post('/', (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ success: false, error: 'productId is required' });
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }

  if (!product.inStock) {
    return res.status(400).json({ success: false, error: 'Product is out of stock' });
  }

  const existingItem = cart.items.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ productId, quantity, product });
  }

  res.status(201).json(getCartResponse());
});

// PUT /api/cart/:productId - Update item quantity
router.put('/:productId', (req, res) => {
  const { quantity } = req.body;
  const { productId } = req.params;

  if (quantity === undefined || quantity < 0) {
    return res.status(400).json({ success: false, error: 'Valid quantity is required' });
  }

  const itemIndex = cart.items.findIndex(item => item.productId === productId);
  if (itemIndex === -1) {
    return res.status(404).json({ success: false, error: 'Item not found in cart' });
  }

  if (quantity === 0) {
    cart.items.splice(itemIndex, 1);
  } else {
    cart.items[itemIndex].quantity = quantity;
  }

  res.json(getCartResponse());
});

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', (req, res) => {
  const { productId } = req.params;
  const itemIndex = cart.items.findIndex(item => item.productId === productId);

  if (itemIndex === -1) {
    return res.status(404).json({ success: false, error: 'Item not found in cart' });
  }

  cart.items.splice(itemIndex, 1);
  res.json(getCartResponse());
});

// DELETE /api/cart - Clear entire cart
router.delete('/', (req, res) => {
  cart.items = [];
  res.json(getCartResponse());
});

// Export cart reference for orders
router.getCart = () => cart;
router.clearCart = () => { cart.items = []; };

module.exports = router;
