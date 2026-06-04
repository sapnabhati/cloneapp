import React from 'react';
import { cn } from '../../utils/cn';
import { Play, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie, className }) => {
    return (
        <div className={cn("group relative w-64 flex-shrink-0 cursor-pointer rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 hover:z-10 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]", className)}>
            {/* Poster Image */}
            <img
                src={movie.poster || movie.backdrop}
                alt={movie.title}
                className="w-full h-[360px] object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Hover Content */}
            <div className="absolute inset-0 p-4 flex flex-col justify-end translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <h3 className="text-lg font-bold text-white mb-2">{movie.title}</h3>

                <div className="flex items-center gap-2 text-xs font-medium mb-3">
                    <span className="text-cyan-400">{movie.match} Match</span>
                    <span className="border border-white/30 px-1 rounded text-gray-300">{movie.ageRating}</span>
                    <span className="text-gray-300">{movie.duration}</span>
                </div>

                <div className="flex gap-2">
                    <Link to={`/movie/${movie.id}`} className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-cyan-400 transition-colors">
                        <Play fill="currentColor" className="w-4 h-4 ml-1" />
                    </Link>
                    <button className="w-10 h-10 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white/20 transition-colors">
                        <Plus className="w-5 h-5" />
                    </button>
                </div>

                <div className="mt-3 text-xs text-gray-400 flex gap-2">
                    {movie.genres?.join(' • ')}
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
