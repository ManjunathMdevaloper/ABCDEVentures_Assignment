import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'success') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, x: 20, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.9 }}
                            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border ${toast.type === 'success' ? 'bg-white border-green-100 text-green-800' :
                                    toast.type === 'error' ? 'bg-white border-red-100 text-red-800' :
                                        'bg-white border-blue-100 text-blue-800'
                                }`}
                        >
                            {toast.type === 'success' && <CheckCircle className="text-green-500" size={20} />}
                            {toast.type === 'error' && <AlertCircle className="text-red-500" size={20} />}
                            {toast.type === 'info' && <Info className="text-blue-500" size={20} />}

                            <span className="font-medium text-sm">{toast.message}</span>

                            <button
                                onClick={() => removeToast(toast.id)}
                                className="ml-2 hover:bg-slate-100 p-1 rounded-full text-slate-400 transition"
                            >
                                <X size={14} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);
