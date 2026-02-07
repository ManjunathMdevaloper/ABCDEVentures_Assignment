const express = require('express');
const router = express.Router();
const { carts, items } = require('../db');
const auth = require('../middleware/auth');

// Get user cart
router.get('/', auth, (req, res) => {
    let cart = carts.find(c => c.userId === req.user._id);
    if (!cart) {
        cart = { userId: req.user._id, items: [] };
        carts.push(cart);
    }

    // Populate items
    const populatedCart = {
        ...cart,
        items: cart.items.map(ci => ({
            ...ci,
            itemId: items.find(i => i._id === ci.itemId)
        }))
    };

    res.json(populatedCart);
});

// Add item to cart
router.post('/', auth, (req, res) => {
    const { itemId, quantity = 1 } = req.body;
    let cart = carts.find(c => c.userId === req.user._id);

    if (!cart) {
        cart = { userId: req.user._id, items: [{ itemId, quantity }] };
        carts.push(cart);
    } else {
        const itemIndex = cart.items.findIndex(p => p.itemId === itemId);
        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += quantity;
        } else {
            cart.items.push({ itemId, quantity });
        }
    }
    res.json(cart);
});

// Remove item from cart
router.delete('/:itemId', auth, (req, res) => {
    const { itemId } = req.params;
    let cart = carts.find(c => c.userId === req.user._id);

    if (cart) {
        cart.items = cart.items.filter(i => i.itemId !== itemId);
    }
    res.json(cart);
});

// Update quantity
router.put('/:itemId', auth, (req, res) => {
    const { itemId } = req.params;
    const { quantity } = req.body;
    let cart = carts.find(c => c.userId === req.user._id);

    if (cart) {
        const item = cart.items.find(i => i.itemId === itemId);
        if (item) {
            item.quantity = Math.max(1, quantity);
        }
    }
    res.json(cart);
});

module.exports = router;
