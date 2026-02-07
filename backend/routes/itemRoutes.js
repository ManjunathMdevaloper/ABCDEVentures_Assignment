const express = require('express');
const router = express.Router();
const { items } = require('../db');

// List all items
router.get('/', (req, res) => {
    res.json(items);
});

module.exports = router;
