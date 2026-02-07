import React, { useState } from 'react';
import axios from 'axios';
import { ShoppingCart, History, LogOut, Package, X, Trash2, ChevronRight, CreditCard, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const Navbar = ({ onLogout, cartCount, fetchCart }) => {
    const { addToast } = useToast();
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [cartData, setCartData] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    const openCart = async () => {
        setIsCartOpen(true);
        setLoading(true);
        try {
            const res = await axios.get('/carts');
            setCartData(res.data);
        } catch (err) {
            addToast('Failed to fetch cart', 'error');
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (itemId, newQty) => {
        if (newQty < 1) return;
        try {
            await axios.put(`/carts/${itemId}`, { quantity: newQty });
            // Refresh local data
            const res = await axios.get('/carts');
            setCartData(res.data);
            fetchCart();
        } catch (err) {
            addToast('Failed to update quantity', 'error');
        }
    };

    const removeItem = async (itemId) => {
        try {
            await axios.delete(`/carts/${itemId}`);
            addToast('Item removed');
            const res = await axios.get('/carts');
            setCartData(res.data);
            fetchCart();
        } catch (err) {
            addToast('Failed to remove item', 'error');
        }
    };

    const openHistory = async () => {
        setIsHistoryOpen(true);
        setLoading(true);
        try {
            const res = await axios.get('/orders');
            setOrders(res.data);
        } catch (err) {
            addToast('Failed to fetch history', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleCheckout = async () => {
        if (cartCount === 0) {
            addToast('Your cart is empty', 'info');
            return;
        }
        setLoading(true);
        try {
            await axios.post('/orders');
            addToast('Order placed successfully!', 'success');
            setIsCartOpen(false);
            fetchCart();
        } catch (err) {
            addToast('Checkout failed', 'error');
        } finally {
            setLoading(false);
        }
    };

    const totalAmount = cartData?.items?.reduce((acc, curr) => acc + (curr.itemId?.price * curr.quantity), 0) || 0;

    return (
        <>
            <nav className="sticky top-0 z-40 glass shadow-md px-6 py-4">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <motion.div
                            whileHover={{ rotate: 10 }}
                            className="bg-primary-600 p-2 rounded-lg text-white"
                        >
                            <Package size={24} />
                        </motion.div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">ABCDE<span className="text-primary-600">Ventures</span></span>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={openCart}
                            className="group flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition relative"
                        >
                            <ShoppingCart size={20} className="group-hover:scale-110 transition" />
                            <span className="font-semibold hidden sm:inline">Cart</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <button
                            onClick={openHistory}
                            className="group flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                        >
                            <History size={20} className="group-hover:scale-110 transition" />
                            <span className="font-semibold hidden sm:inline">History</span>
                        </button>

                        <div className="h-6 w-px bg-slate-200 mx-1"></div>

                        <button
                            onClick={onLogout}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition group"
                            title="Logout"
                        >
                            <LogOut size={22} className="group-hover:translate-x-1 transition" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Cart Sidebar */}
            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 transition-opacity"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[60] shadow-2xl flex flex-col"
                        >
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                    <ShoppingCart size={24} className="text-primary-600" />
                                    Your Cart
                                </h2>
                                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {loading ? (
                                    <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div></div>
                                ) : cartData?.items?.length > 0 ? (
                                    cartData.items.map((item, idx) => (
                                        <motion.div
                                            layout
                                            key={item.itemId?._id || idx}
                                            className="flex gap-4 group"
                                        >
                                            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                                                <img src={item.itemId?.image} alt={item.itemId?.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="font-bold text-slate-800 leading-tight">{item.itemId?.name}</h4>
                                                        <button
                                                            onClick={() => removeItem(item.itemId?._id)}
                                                            className="text-slate-300 hover:text-red-500 transition"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                    <p className="text-primary-600 font-bold mt-1">${item.itemId?.price?.toFixed(2)}</p>
                                                </div>

                                                <div className="flex items-center gap-3 bg-slate-50 w-fit rounded-lg p-1 border border-slate-100">
                                                    <button
                                                        onClick={() => updateQuantity(item.itemId?._id, item.quantity - 1)}
                                                        className="p-1 hover:bg-white hover:shadow-sm rounded transition text-slate-500"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="text-sm font-bold min-w-[20px] text-center text-slate-700">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.itemId?._id, item.quantity + 1)}
                                                        className="p-1 hover:bg-white hover:shadow-sm rounded transition text-slate-500"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="text-center py-20">
                                        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-inner">
                                            <ShoppingCart size={28} className="text-slate-300" />
                                        </div>
                                        <p className="text-slate-400 font-medium">Your cart is empty</p>
                                        <button onClick={() => setIsCartOpen(false)} className="mt-4 text-primary-600 font-bold hover:underline py-2 px-4">
                                            Continue Shopping
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="p-8 border-t border-slate-100 bg-slate-50/50 backdrop-blur-md">
                                <div className="space-y-3 mb-8">
                                    <div className="flex justify-between text-slate-500 text-sm font-medium">
                                        <span>Subtotal</span>
                                        <span>${totalAmount.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-500 text-sm font-medium">
                                        <span>Shipping</span>
                                        <span className="text-green-600">FREE</span>
                                    </div>
                                    <div className="h-px bg-slate-200 w-full my-2"></div>
                                    <div className="flex justify-between items-center text-slate-800">
                                        <span className="font-bold">Total</span>
                                        <span className="text-2xl font-black">${totalAmount.toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    disabled={loading || cartCount === 0}
                                    onClick={handleCheckout}
                                    className="w-full py-5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl transition shadow-xl shadow-primary-200 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:shadow-none"
                                >
                                    <CreditCard size={22} className="group-hover:scale-110 transition" />
                                    Place Order Now
                                    <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* History Modal */}
            <AnimatePresence>
                {isHistoryOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsHistoryOpen(false)}
                            className="absolute inset-0 bg-black/40 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 30 }}
                            className="relative bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] border border-white"
                        >
                            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                                <div>
                                    <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                                        <div className="bg-primary-600/10 p-2 rounded-xl text-primary-600">
                                            <History size={24} />
                                        </div>
                                        Order History
                                    </h2>
                                    <p className="text-slate-500 text-sm mt-1">Review your past transactions</p>
                                </div>
                                <button onClick={() => setIsHistoryOpen(false)} className="p-3 hover:bg-slate-100 rounded-full transition text-slate-400">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-10 space-y-6 bg-slate-50/20">
                                {loading ? (
                                    <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>
                                ) : orders.length > 0 ? (
                                    orders.map((order) => (
                                        <motion.div
                                            key={order._id}
                                            whileHover={{ scale: 1.01 }}
                                            className="p-6 rounded-[1.5rem] border border-slate-100 bg-white shadow-sm hover:shadow-md transition group"
                                        >
                                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 pb-6 border-b border-slate-50">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                                                        <Package size={24} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Transaction ID</p>
                                                        <p className="text-sm font-mono font-bold text-slate-600 tracking-tight">#{order._id}</p>
                                                    </div>
                                                </div>
                                                <span className="w-fit px-4 py-1 bg-green-500/10 text-green-600 rounded-full text-xs font-black uppercase tracking-wider">
                                                    {order.status}
                                                </span>
                                            </div>

                                            <div className="flex justify-between items-end">
                                                <div className="grid grid-cols-2 gap-8">
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-1">Date</p>
                                                        <p className="text-sm font-bold text-slate-700">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-1">Items</p>
                                                        <p className="text-sm font-bold text-slate-700">{order.items.reduce((acc, i) => acc + i.quantity, 0)} Units</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-1">Paid Amount</p>
                                                    <p className="text-2xl font-black text-primary-600 tracking-tighter">${order.totalAmount.toFixed(2)}</p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="text-center py-20">
                                        <History size={60} className="text-slate-100 mx-auto mb-4" />
                                        <p className="text-slate-400 font-bold">No orders found.</p>
                                        <p className="text-slate-300 text-sm">Start shopping to see your history!</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
