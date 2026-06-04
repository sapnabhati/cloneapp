import React from 'react';
import { User, Settings, CreditCard, LogOut, History, Film } from 'lucide-react';
import Button from '../components/common/Button';

const Profile = () => {
    return (
        <div className="pt-24 pb-12 min-h-screen bg-navy-900">
            <div className="container mx-auto px-4 md:px-8 max-w-5xl">
                <h1 className="text-3xl md:text-5xl font-bold mb-8 tracking-tighter">My Account</h1>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Sidebar */}
                    <div className="col-span-1 border-r border-white/10 pr-4">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center border-2 border-white/20">
                                <User className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">John Doe</h3>
                                <span className="text-gray-400 text-sm">Premium Member</span>
                            </div>
                        </div>

                        <nav className="flex flex-col gap-2">
                            <span className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/10 text-cyan-400 font-medium cursor-pointer">
                                <User className="w-5 h-5" /> Profile Settings
                            </span>
                            <span className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors cursor-pointer">
                                <CreditCard className="w-5 h-5" /> Subscription
                            </span>
                            <span className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors cursor-pointer">
                                <History className="w-5 h-5" /> Watch History
                            </span>
                            <span className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors cursor-pointer">
                                <Settings className="w-5 h-5" /> Preferences
                            </span>
                            <div className="my-4 border-t border-white/10"></div>
                            <span className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors cursor-pointer">
                                <LogOut className="w-5 h-5" /> Sign Out
                            </span>
                        </nav>
                    </div>

                    {/* Main Content Area */}
                    <div className="col-span-1 md:col-span-3">
                        <div className="glass-dark p-8 rounded-2xl mb-8">
                            <h2 className="text-2xl font-bold mb-6">Personal Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                                    <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white">John Doe</div>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Email Address</label>
                                    <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white">john@example.com</div>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                                    <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white">+1 (555) 123-4567</div>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Location</label>
                                    <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white">New York, USA</div>
                                </div>
                            </div>
                            <div className="mt-6">
                                <Button variant="outline">Edit Details</Button>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-navy-800 to-navy-900 border border-cyan-500/30 p-8 rounded-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[60px]"></div>
                            <h2 className="text-2xl font-bold mb-2 relative z-10">Current Plan</h2>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-cyan-400 font-bold text-xl">Cinematic Ultra 4K</span>
                                        <span className="bg-cyan-500/20 text-cyan-300 text-xs px-2 py-1 rounded border border-cyan-500/50">Active</span>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-1">Next billing date: <strong className="text-white">Oct 15, 2026</strong></p>
                                    <p className="text-gray-400 text-sm">Amount: <strong className="text-white">$19.99/mo</strong></p>
                                </div>
                                <Button variant="primary">Manage Plan</Button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Profile;
