import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import Login from './components/Login';
import ItemList from './components/ItemList';
import Navbar from './components/Navbar';
import { useToast } from './context/ToastContext';

// Pointing to my local backend
axios.defaults.baseURL = 'http://localhost:5000/api';

function App() {
    const { addToast } = useToast();
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [cartCount, setCartCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const startup = async () => {
            // If we have a token, set up the default header
            if (token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                await fetchCart();
            }
            setLoading(false);
        };
        startup();
    }, [token]);

    // Helper to sync the cart count across the app
    const fetchCart = async () => {
        try {
            const res = await axios.get('/carts');
            setCartCount(res.data.items.reduce((acc, curr) => acc + curr.quantity, 0));
        } catch (err) {
            if (err.response?.status === 401) {
                handleLogout();
            }
        }
    };

    const handleLogin = (newToken, username) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
        setUser(username);
        addToast(`Hi ${username}! You're logged in now.`);
    };

    const handleLogout = async () => {
        try {
            if (token) {
                await axios.post('/users/logout');
                addToast("See you later!");
            }
        } catch (err) {
            console.log("Error during logout", err);
        } finally {
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
            setCartCount(0);
        }
    };

    if (loading) return <div className="p-10 text-center">Loading app...</div>;

    return (
        <div className="min-h-screen bg-slate-50">
            <AnimatePresence mode="wait">
                {!token ? (
                    <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <Login onLogin={handleLogin} />
                    </motion.div>
                ) : (
                    <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <Navbar
                            user={user}
                            onLogout={handleLogout}
                            cartCount={cartCount}
                            fetchCart={fetchCart}
                        />
                        <main className="container mx-auto px-4 py-10">
                            <ItemList onUpdateCart={fetchCart} />
                        </main>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
