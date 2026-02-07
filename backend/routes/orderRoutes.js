const express = require('express');
const router = express.Router();
const { carts, orders, items } = require('../db');
const auth = require('../middleware/auth');

// Convert Cart to Order (Checkout)
router.post('/', auth, (req, res) => {
    const cart = carts.find(c => c.userId === req.user._id);
    if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: 'Cart is empty' });
    }

    let totalAmount = 0;
    const orderItems = cart.items.map(ci => {
        const item = items.find(i => i._id === ci.itemId);
        totalAmount += item.price * ci.quantity;
        return {
            itemId: ci.itemId,
            quantity: ci.quantity,
            price: item.price
        };
    });

    const order = {
        _id: Date.now().toString(),
        userId: req.user._id,
        items: orderItems,
        totalAmount,
        status: 'Completed',
        createdAt: new Date()
    };

    orders.push(order);

    // Clear cart
    cart.items = [];

    res.status(201).json(order);
});

// Get user order history
router.get('/', auth, (req, res) => {
    const userOrders = orders.filter(o => o.userId === req.user._id);
    res.json(userOrders);
});

module.exports = router;
