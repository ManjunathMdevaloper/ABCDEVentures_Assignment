import React, { useState } from 'react';
import axios from 'axios';
import { LogIn, UserPlus, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const Login = ({ onLogin }) => {
    const { addToast } = useToast();
    const [isLogin, setIsLogin] = useState(true);

    // Using a single state for the form inputs
    const [form, setForm] = useState({
        username: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);

    const updateForm = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleAuth = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                // Logging in
                const res = await axios.post('/users/login', form);
                onLogin(res.data.token, res.data.username);
            } else {
                // Signing up
                await axios.post('/users/signup', form);
                addToast("Account created! Go ahead and login.", "success");
                setIsLogin(true);
            }
        } catch (err) {
            // My custom error handling for the single-device rule
            if (err.response?.status === 403) {
                addToast("You're already logged in on another device/tab!", "error");
            } else {
                addToast(err.response?.data?.message || "Oops, something went wrong.", "error");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4">
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl space-y-8"
            >
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-slate-900">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p className="text-slate-500 mt-2">
                        {isLogin ? 'Good to see you again!' : 'Join us to start shopping.'}
                    </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-slate-700">Username</label>
                        <input
                            name="username"
                            type="text"
                            required
                            className="w-full mt-1 p-3 rounded-lg border border-slate-200 focus:outline-primary-500 focus:ring-1"
                            placeholder="my_username"
                            value={form.username}
                            onChange={updateForm}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            className="w-full mt-1 p-3 rounded-lg border border-slate-200 focus:outline-primary-500 focus:ring-1"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={updateForm}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-lg transition disabled:bg-slate-400"
                    >
                        {loading ? 'Wait a moment...' : (isLogin ? 'Login' : 'Signup')}
                    </button>
                </form>

                <div className="text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-primary-600 font-semibold hover:underline"
                    >
                        {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
                    </button>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl flex gap-3 items-start border border-blue-100">
                    <ShieldAlert className="text-blue-500 shrink-0" size={20} />
                    <p className="text-xs text-blue-700">
                        Note: We only allow one active session per user. Please logout from other devices before logging in here.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
