import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Plus, ThumbsUp, ArrowLeft, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import mockData from '../data/mockMovies.json';
import MovieRow from '../components/movies/MovieRow';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        // Simulate loading
        const timer = setTimeout(() => {
            // Search through all movie arrays
            let foundMovie = mockData.featured.id === id ? mockData.featured
                : mockData.trending.find(m => m.id === id)
                || mockData.topRated.find(m => m.id === id)
                || mockData.featured;

            setMovie(foundMovie);
            setIsLoading(false);
            window.scrollTo(0, 0);
        }, 300);

        return () => clearTimeout(timer);
    }, [id]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-navy-900 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin"></div>
            </div>
        );
    }

    if (!movie) return <div className="min-h-screen bg-navy-900"></div>;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    };

    if (!movie) return <div className="min-h-screen bg-navy-900"></div>;

    return (
        <motion.div className="pb-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            {/* Cinematic Hero Backdrop */}
            <div className="relative w-full h-[70vh] overflow-hidden">
                <motion.div
                    className="absolute inset-0 z-0"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <img
                        src={movie.backdrop || 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564'}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/60 to-transparent"></div>
                </motion.div>

                <motion.div
                    className="container mx-auto px-4 md:px-8 relative z-10 h-full flex flex-col justify-end pb-16"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants}>
                        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors w-max group">
                            <motion.div whileHover={{ x: -5 }}>
                                <ArrowLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </motion.div>
                            Back to Home
                        </Link>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400"
                    >
                        {movie.title}
                    </motion.h1>

                    <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6 text-sm flex-wrap">
                        {movie.rating && (
                            <motion.div
                                className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-3 py-1 rounded-full"
                                whileHover={{ scale: 1.05 }}
                            >
                                <Star className="w-4 h-4 fill-current" />
                                <span className="font-bold text-white">{movie.rating}/10</span>
                            </motion.div>
                        )}
                        <span className="text-green-400 font-bold bg-green-400/10 px-3 py-1 rounded-full">{movie.match || '90%'} Match</span>
                        <span className="border border-white/30 px-2 py-1 rounded text-gray-300">{movie.year || '2026'}</span>
                        <span className="border border-white/30 px-2 py-1 rounded text-gray-300">{movie.ageRating || 'PG-13'}</span>
                        <span className="text-gray-300">{movie.duration || '2h 15m'}</span>
                        <span className="bg-white/10 px-2 py-1 rounded text-gray-200">4K</span>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="flex gap-4 flex-wrap"
                    >
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button variant="primary" size="lg" icon={<Play fill="currentColor" />}>
                                Play
                            </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button variant="secondary" size="lg" icon={<Plus />}>
                                My List
                            </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button variant="secondary" size="lg" icon={<ThumbsUp />}>
                                Rate
                            </Button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Details Section */}
            <motion.div
                className="container mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 md:grid-cols-3 gap-12"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <motion.div className="md:col-span-2 space-y-8" variants={itemVariants}>
                    <motion.div variants={itemVariants}>
                        <h3 className="text-2xl font-bold mb-4">Storyline</h3>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            {movie.description || "An immersive cinematic experience that challenges the boundaries of storytelling and visual effects. Join the characters on an unforgettable journey."}
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h3 className="text-2xl font-bold mb-4 text-white">Cast & Crew</h3>
                        <div className="flex flex-wrap gap-4">
                            {(movie.cast || ['Actor 1', 'Actor 2', 'Actor 3']).map((actor, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(6,182,212,0.2)" }}
                                    className="flex items-center gap-3 bg-white/5 rounded-full pr-4 pl-1 py-1 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-sm font-bold text-white">
                                        {actor.charAt(0)}
                                    </div>
                                    <span className="text-sm font-medium">{actor}</span>
                                </motion.div>
                            ))}
                        </div>
                        {movie.director && (
                            <motion.div variants={itemVariants} className="mt-4 text-sm text-gray-400">
                                <span className="text-gray-500">Director:</span> <span className="text-gray-300 font-semibold">{movie.director}</span>
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>

                <motion.div
                    variants={itemVariants}
                    className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 h-fit backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                    whileHover={{ boxShadow: "0 20px 40px rgba(6,182,212,0.2)" }}
                >
                    <h3 className="text-xl font-bold mb-4 text-white">Details</h3>
                    <div className="space-y-4 text-sm">
                        <motion.div variants={itemVariants}>
                            <span className="text-gray-500 block mb-2 text-xs uppercase tracking-widest">Genres</span>
                            <div className="flex flex-wrap gap-2">
                                {(movie.genres || ['Action', 'Thriller']).map(genre => (
                                    <motion.span
                                        key={genre}
                                        whileHover={{ scale: 1.1 }}
                                        className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs font-semibold border border-cyan-500/30 cursor-pointer"
                                    >
                                        {genre}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <span className="text-gray-500 block mb-1 text-xs uppercase tracking-widest">Audio</span>
                            <span className="text-gray-300">English, Spanish, French, German</span>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <span className="text-gray-500 block mb-1 text-xs uppercase tracking-widest">Subtitles</span>
                            <span className="text-gray-300">English, Spanish, French, German, Japanese</span>
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>

            <motion.div
                className="container mx-auto mt-16 pb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <MovieRow title="More Like This" movies={mockData.trending} />
            </motion.div>
        </motion.div>
    );
};

export default MovieDetails;
