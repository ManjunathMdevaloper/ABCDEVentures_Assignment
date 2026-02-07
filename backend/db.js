// This is my mock database. 
// I'm using an in-memory store so the app is easy to test without needing a real DB setup.
// Note: All data (users, carts) will reset if you restart the backend!

let users = [];

const categories = ['Laptops', 'Audio', 'Wearables', 'Gaming', 'Home Office', 'Cameras', 'Accessories'];

// Some initial items to fill the store
const seedItems = [
    { name: "Aura Gaming Laptop", price: 1299.99, cat: 'Laptops', desc: "High-performance gaming laptop with RTX 4070 and 32GB RAM.", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=300" },
    { name: "Nebula Wireless Headphones", price: 199.50, cat: 'Audio', desc: "Active noise-canceling headphones with 40-hour battery life.", img: "https://images.unsplash.com/photo-1546435770-a3e426ff472b?auto=format&fit=crop&q=80&w=300" },
    { name: "Nova Mechanical Keyboard", price: 149.00, cat: 'Gaming', desc: "RGB backlit mechanical keyboard with tactile brown switches.", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=300" },
    { name: "Eclipse Smartwatch", price: 249.99, cat: 'Wearables', desc: "Sleek smartwatch with heart rate monitoring and GPS.", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=300" },
    { name: "Zenith Studio Microphone", price: 89.99, cat: 'Audio', desc: "Professional condensation microphone for streaming and recording.", img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=300" },
    { name: "Quantum VR Headset", price: 499.00, cat: 'Gaming', desc: "Immersive virtual reality experience with 4K resolution per eye.", img: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=300" },
    { name: "Titan Gaming Chair", price: 349.99, cat: 'Gaming', desc: "Ergonomic leather gaming chair with lumbar support and 4D armrests.", img: "https://images.unsplash.com/photo-1598550476439-68477dd5f7d0?auto=format&fit=crop&q=80&w=300" },
    { name: "Skyline Ultra Monitor", price: 599.00, cat: 'Home Office', desc: "34-inch curved ultrawide monitor with 144Hz refresh rate.", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=300" }
];

// Quick loop to generate more items so the UI looks better (at least 50 total)
const generateItems = () => {
    const list = [];

    // Add my specific items first
    seedItems.forEach((item, i) => {
        list.push({
            _id: (i + 1).toString(),
            name: item.name,
            price: item.price,
            description: item.desc,
            image: item.img,
            category: item.cat
        });
    });

    // Mocking some extra products
    const prefixes = ['Pro', 'Lite', 'X', 'Ultra', 'Sleek'];
    const types = ['Tablet', 'Webcam', 'Charger', 'SSD', 'Router', 'Stand', 'Lens', 'Hub'];

    for (let i = 0; i < 45; i++) {
        const name = `${prefixes[i % prefixes.length]} ${types[i % types.length]} ${i + 1}`;
        list.push({
            _id: (list.length + 1).toString(),
            name: name,
            price: parseFloat((Math.random() * 300 + 15).toFixed(2)),
            description: `Quality ${name} for your tech collection. Reliable and high-perfomance.`,
            image: `https://images.unsplash.com/photo-${1510000000000 + (i * 1234567)}?auto=format&fit=crop&q=60&w=300`,
            category: categories[i % categories.length]
        });
    }

    return list;
};

let items = generateItems();
let carts = [];
let orders = [];

module.exports = {
    users,
    items,
    carts,
    orders
};
