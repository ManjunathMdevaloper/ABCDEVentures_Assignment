import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Check, Search, Filter, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const ItemList = ({ onUpdateCart }) => {
    const { addToast } = useToast();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addedIds, setAddedIds] = useState(new Set());
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await axios.get('/items');
                setItems(res.data);
            } catch (err) {
                addToast('Error fetching items', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, []);

    const addToCart = async (itemId) => {
        try {
            await axios.post('/carts', { itemId });
            onUpdateCart();
            addToast('Added to cart!');

            setAddedIds(prev => new Set(prev).add(itemId));
            setTimeout(() => {
                setAddedIds(prev => {
                    const next = new Set(prev);
                    next.delete(itemId);
                    return next;
                });
            }, 1500);
        } catch (err) {
            addToast('Failed to add item', 'error');
        }
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex flex-col justify-center items-center h-96 gap-4">
            <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <ShoppingBag className="text-primary-600" size={20} />
                </div>
            </div>
            <p className="text-slate-500 font-medium animate-pulse">Loading catalog...</p>
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Discover Items</h2>
                    <p className="text-slate-500">Find the best tech gadgets for your needs</p>
                </div>

                <div className="relative w-full md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search items..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition shadow-sm"
                    />
                </div>
            </div>

            {filteredItems.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100">
                    <Search size={48} className="text-slate-200 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-700">No items found</h3>
                    <p className="text-slate-500">Try searching for something else</p>
                    <button onClick={() => setSearchTerm('')} className="mt-4 text-primary-600 font-bold hover:underline">
                        Clear search
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                layout
                                key={item._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 card-hover group flex flex-col h-full"
                            >
                                <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-primary-600 font-bold text-sm shadow-sm ring-1 ring-black/5">
                                            ${item.price.toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-1">
                                    <h3 className="font-bold text-slate-800 text-lg leading-tight mb-2 group-hover:text-primary-600 transition truncate">{item.name}</h3>
                                    <p className="text-slate-500 text-sm mb-6 line-clamp-2 flex-1">{item.description}</p>

                                    <button
                                        onClick={() => addToCart(item._id)}
                                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl transition font-bold shadow-md active:scale-95 ${addedIds.has(item._id)
                                                ? 'bg-green-500 text-white'
                                                : 'bg-primary-600 text-white hover:bg-primary-700'
                                            }`}
                                    >
                                        {addedIds.has(item._id) ? (
                                            <>
                                                <Check size={18} />
                                                <span>Added!</span>
                                            </>
                                        ) : (
                                            <>
                                                <Plus size={18} />
                                                <span>Add to Cart</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default ItemList;
