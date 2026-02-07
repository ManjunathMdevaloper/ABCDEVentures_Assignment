const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Pulling in my route files
const userRoutes = require('./routes/userRoutes');
const itemRoutes = require('./routes/itemRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json());

// Setting up my routes
app.use('/api/users', userRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/carts', cartRoutes);
app.use('/api/orders', orderRoutes);

// Just a quick test route to make sure the server is up
app.get('/', (req, res) => {
    res.send('API is running... 🚀');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
    console.log('Database (in-memory) is ready!');
});
