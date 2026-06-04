import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/common/Navbar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import Footer from './components/common/Footer';
import PageTransition from './components/common/PageTransition';

const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                <Route path="/movie/:id" element={<PageTransition><MovieDetails /></PageTransition>} />
                <Route path="/auth" element={<PageTransition><Auth /></PageTransition>} />
                <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
            </Routes>
        </AnimatePresence>
    );
};

function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-navy-900 text-white font-sans flex flex-col selection:bg-cyan-500/30">
                <Navbar />
                <main className="flex-grow w-full relative">
                    <AnimatedRoutes />
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
