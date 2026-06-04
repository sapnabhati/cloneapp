import React, { useState, useEffect } from 'react';
import { Search, Bell, Menu, X, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">

                {/* Logo & Desktop Links */}
                <div className="flex items-center gap-8">
                    <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
                        PINE<span className="text-cyan-400">VIDEO</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <button className="hover:text-white transition-colors" onClick={() => alert('Movies category coming soon!')}>Movies</button>
                        <button className="hover:text-white transition-colors" onClick={() => alert('Series catalog coming soon!')}>Series</button>
                        <Link to="/profile" className="hover:text-white transition-colors">My List</Link>
                    </div>
                </div>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-6">
                    <div className="relative flex items-center">
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="text-gray-300 hover:text-white transition-colors z-10"
                        >
                            <Search className="w-5 h-5" />
                        </button>
                        <div
                            className={`absolute right-0 flex items-center bg-black/40 border border-white/20 backdrop-blur-md rounded-full overflow-hidden transition-all duration-300 ease-in-out ${isSearchOpen ? 'w-64 opacity-100 pl-4 py-2' : 'w-0 opacity-0 py-2'}`}
                        >
                            <input
                                type="text"
                                placeholder="Movies, shows, and more..."
                                className="bg-transparent border-none outline-none text-sm text-white w-full pr-10"
                                autoFocus={isSearchOpen}
                            />
                        </div>
                    </div>
                    <button className="text-gray-300 hover:text-white transition-colors animate-pulse">
                        <Bell className="w-5 h-5" />
                    </button>
                    <Link to="/auth" className="w-8 h-8 rounded-full overflow-hidden border border-white/20 hover:scale-110 transition-transform">
                        <div className="w-full h-full bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                        </div>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <button className="text-gray-300 hover:text-white">
                        <Search className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="text-gray-300 hover:text-white"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass-dark border-t border-white/10 py-4 px-4 flex flex-col gap-4">
                    <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
                    <button className="text-gray-300 hover:text-white transition-colors text-left" onClick={() => alert('Movies category coming soon!')}>Movies</button>
                    <button className="text-gray-300 hover:text-white transition-colors text-left" onClick={() => alert('Series catalog coming soon!')}>Series</button>
                    <Link to="/profile" className="text-gray-300 hover:text-white transition-colors">My List</Link>
                    <Link to="/profile" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                        <User className="w-5 h-5" /> Profile
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
