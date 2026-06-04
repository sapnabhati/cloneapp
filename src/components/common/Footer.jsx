import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-navy-900 border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

                    <div className="col-span-1 md:col-span-1">
                        <h2 className="text-2xl font-bold tracking-tighter text-white mb-4">
                            PINE<span className="text-cyan-400">VIDEO</span>
                        </h2>
                        <p className="text-gray-400 mb-6 text-sm">
                            Your premium destination for cinematic storytelling. Stream the best movies and series with cutting-edge quality.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all duration-300 text-gray-400">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all duration-300 text-gray-400">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all duration-300 text-gray-400">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all duration-300 text-gray-400">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Navigation</h3>
                        <ul className="flex flex-col gap-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Home</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Movies</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Series</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Trending</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Support</h3>
                        <ul className="flex flex-col gap-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Account Settings</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Supported Devices</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Accessibility</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Legal</h3>
                        <ul className="flex flex-col gap-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Cookie Preferences</a></li>
                            <li><a href="#" className="hover:text-cyan-400 transition-colors">Corporate Information</a></li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} PineVideo Streaming Platform. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <span>Powered by Advanced Cinematic Tech</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
