import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="min-h-screen relative flex items-center justify-center pt-20 pb-12 overflow-hidden">
            {/* Background imagery */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
                    alt="Cinema Background"
                    className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-hero-gradient"></div>
                <div className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm"></div>
            </div>

            <div className="relative z-10 w-full max-w-md px-4">
                <div className="glass-dark p-8 md:p-10 rounded-3xl w-full relative overflow-hidden">

                    {/* Glowing accent orb */}
                    <div className="absolute -top-16 -right-16 w-32 h-32 bg-cyan-500 rounded-full blur-[80px] opacity-50 mix-blend-screen pointer-events-none"></div>
                    <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-purple-600 rounded-full blur-[80px] opacity-40 mix-blend-screen pointer-events-none"></div>

                    <h2 className="text-3xl font-bold text-center mb-2">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p className="text-gray-400 text-center text-sm mb-8">
                        {isLogin ? 'Enter your details to sign in to your account.' : 'Join PineVideo for premium cinematic streaming.'}
                    </p>

                    <form className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0, y: -20 }}
                                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                                    exit={{ opacity: 0, height: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-1">
                                <label className="block text-sm font-medium text-gray-300">Password</label>
                                {isLogin && <a href="#" className="text-xs text-cyan-400 hover:text-cyan-300">Forgot Password?</a>}
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <Button
                            type="button"
                            variant="primary"
                            className="w-full mt-6 !py-3 font-semibold text-lg"
                            onClick={(e) => {
                                e.preventDefault();
                                window.location.href = '/';
                            }}
                        >
                            {isLogin ? 'Sign In' : 'Sign Up'}
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm text-gray-400">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            type="button"
                            className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? 'Sign up for free' : 'Sign in'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
