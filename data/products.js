const products = [
  // 🍎 Fruits
  { id: 'f1', name: 'Organic Bananas', category: 'fruits', price: 1.29, unit: 'bunch', emoji: '🍌', description: 'Sweet, perfectly ripened organic bananas. Great for smoothies or snacking.', inStock: true, rating: 4.8 },
  { id: 'f2', name: 'Fresh Strawberries', category: 'fruits', price: 3.99, unit: '16 oz', emoji: '🍓', description: 'Juicy, hand-picked strawberries bursting with flavor.', inStock: true, rating: 4.9 },
  { id: 'f3', name: 'Hass Avocados', category: 'fruits', price: 1.79, unit: 'each', emoji: '🥑', description: 'Creamy, ripe avocados perfect for guacamole or toast.', inStock: true, rating: 4.7 },
  { id: 'f4', name: 'Alphonso Mangoes', category: 'fruits', price: 4.49, unit: 'each', emoji: '🥭', description: 'Premium Alphonso mangoes with rich, tropical sweetness.', inStock: true, rating: 4.9 },

  // 🥬 Vegetables
  { id: 'v1', name: 'Baby Spinach', category: 'vegetables', price: 2.99, unit: '5 oz', emoji: '🥬', description: 'Tender baby spinach leaves, triple-washed and ready to eat.', inStock: true, rating: 4.6 },
  { id: 'v2', name: 'Cherry Tomatoes', category: 'vegetables', price: 3.49, unit: 'pint', emoji: '🍅', description: 'Sweet, vine-ripened cherry tomatoes bursting with flavor.', inStock: true, rating: 4.7 },
  { id: 'v3', name: 'Bell Peppers', category: 'vegetables', price: 1.49, unit: 'each', emoji: '🫑', description: 'Crisp, colorful bell peppers — perfect for salads and stir-fry.', inStock: true, rating: 4.5 },
  { id: 'v4', name: 'Fresh Broccoli', category: 'vegetables', price: 2.29, unit: 'bunch', emoji: '🥦', description: 'Farm-fresh broccoli crowns, packed with nutrients.', inStock: true, rating: 4.4 },

  // 🥛 Dairy & Eggs
  { id: 'd1', name: 'Whole Milk', category: 'dairy', price: 3.79, unit: 'gallon', emoji: '🥛', description: 'Farm-fresh whole milk, vitamin D fortified.', inStock: true, rating: 4.8 },
  { id: 'd2', name: 'Greek Yogurt', category: 'dairy', price: 4.99, unit: '32 oz', emoji: '🫙', description: 'Thick, creamy Greek yogurt with live active cultures.', inStock: true, rating: 4.7 },
  { id: 'd3', name: 'Sharp Cheddar', category: 'dairy', price: 5.49, unit: '8 oz', emoji: '🧀', description: 'Aged sharp cheddar cheese with bold, complex flavor.', inStock: true, rating: 4.6 },
  { id: 'd4', name: 'Free-Range Eggs', category: 'dairy', price: 4.29, unit: 'dozen', emoji: '🥚', description: 'Pasture-raised, free-range eggs with rich golden yolks.', inStock: true, rating: 4.9 },

  // 🍞 Bakery
  { id: 'b1', name: 'Artisan Sourdough', category: 'bakery', price: 5.99, unit: 'loaf', emoji: '🍞', description: 'Hand-crafted sourdough with a perfectly crispy crust.', inStock: true, rating: 4.9 },
  { id: 'b2', name: 'Butter Croissants', category: 'bakery', price: 4.49, unit: '4 pack', emoji: '🥐', description: 'Flaky, golden French-style butter croissants.', inStock: true, rating: 4.8 },
  { id: 'b3', name: 'Whole Wheat Bread', category: 'bakery', price: 3.49, unit: 'loaf', emoji: '🍞', description: '100% whole wheat bread, soft and hearty.', inStock: true, rating: 4.5 },
  { id: 'b4', name: 'Everything Bagels', category: 'bakery', price: 3.99, unit: '6 pack', emoji: '🥯', description: 'New York-style bagels loaded with everything seasoning.', inStock: true, rating: 4.7 },

  // 🥤 Beverages
  { id: 'bv1', name: 'Fresh Orange Juice', category: 'beverages', price: 4.99, unit: '52 oz', emoji: '🧃', description: 'Not-from-concentrate, freshly squeezed orange juice.', inStock: true, rating: 4.8 },
  { id: 'bv2', name: 'Sparkling Water', category: 'beverages', price: 5.99, unit: '12 pack', emoji: '💧', description: 'Naturally carbonated mineral water with zero calories.', inStock: true, rating: 4.6 },
  { id: 'bv3', name: 'Oat Milk', category: 'beverages', price: 4.49, unit: '64 oz', emoji: '🥛', description: 'Creamy oat milk, barista edition — froths beautifully.', inStock: true, rating: 4.7 },
  { id: 'bv4', name: 'Organic Green Tea', category: 'beverages', price: 3.99, unit: '20 bags', emoji: '🍵', description: 'Premium Japanese sencha green tea, delicate and refreshing.', inStock: true, rating: 4.5 },

  // 🍿 Snacks
  { id: 's1', name: 'Mixed Nuts', category: 'snacks', price: 7.99, unit: '16 oz', emoji: '🥜', description: 'Roasted and lightly salted premium mixed nuts.', inStock: true, rating: 4.7 },
  { id: 's2', name: 'Dark Chocolate Bar', category: 'snacks', price: 3.49, unit: '3.5 oz', emoji: '🍫', description: '72% cacao dark chocolate, smooth and rich.', inStock: true, rating: 4.8 },
  { id: 's3', name: 'Protein Bars', category: 'snacks', price: 8.99, unit: '4 pack', emoji: '💪', description: 'Plant-based protein bars with 20g protein each.', inStock: true, rating: 4.4 },
  { id: 's4', name: 'Rice Crackers', category: 'snacks', price: 2.99, unit: '3.5 oz', emoji: '🍘', description: 'Crispy Japanese rice crackers with soy glaze.', inStock: true, rating: 4.6 },
];

module.exports = products;
