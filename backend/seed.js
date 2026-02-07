const mongoose = require('mongoose');
const Item = require('./models/Item');
require('dotenv').config();

const items = [
    {
        name: "Aura Gaming Laptop",
        price: 1299.99,
        description: "High-performance gaming laptop with RTX 4070 and 32GB RAM.",
        image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Nebula Wireless Headphones",
        price: 199.50,
        description: "Active noise-canceling headphones with 40-hour battery life.",
        image: "https://images.unsplash.com/photo-1546435770-a3e426ff472b?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Nova Mechanical Keyboard",
        price: 149.00,
        description: "RGB backlit mechanical keyboard with tactile brown switches.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Eclipse Smartwatch",
        price: 249.99,
        description: "Sleek smartwatch with heart rate monitoring and GPS.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Zenith Studio Microphone",
        price: 89.99,
        description: "Professional condensation microphone for streaming and recording.",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=300"
    }
];

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/shopping_cart';

const seedDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        await Item.deleteMany({});
        await Item.insertMany(items);
        console.log("Database Seeded!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
