import React from 'react';
import { Play, Info } from 'lucide-react';
import Button from '../common/Button';
import { cn } from '../../utils/cn';

const Hero = ({ movie, className }) => {
    if (!movie) return null;

    return (
        <div className={cn("relative w-full h-[85vh] md:h-[90vh] flex items-center", className)}>
            {/* Background Image/Video */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src={movie.backdrop}
                    alt={movie.title}
                    className="w-full h-full object-cover animate-image-pan"
                />
                {/* Gradient overlays for cinematic effect */}
                <div className="absolute inset-0 bg-hero-gradient"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/50 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 md:px-8 relative z-10 w-full mt-24">
                <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-4 text-sm font-medium">
                        <span className="text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">New Release</span>
                        <span className="text-green-400">{movie.match} Match</span>
                        <span className="border border-gray-400 px-2 rounded text-gray-300">{movie.ageRating}</span>
                        <span className="text-gray-300">{movie.year}</span>
                        <span className="text-gray-300">{movie.duration}</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
                        {movie.title}
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl drop-shadow-md">
                        {movie.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mb-8">
                        <div className="flex -space-x-4">
                            {/* Dummy cast avatars */}
                            <div className="w-10 h-10 rounded-full border-2 border-navy-900 bg-gray-600"></div>
                            <div className="w-10 h-10 rounded-full border-2 border-navy-900 bg-gray-500"></div>
                            <div className="w-10 h-10 rounded-full border-2 border-navy-900 bg-gray-400"></div>
                        </div>
                        <span className="text-sm text-gray-400">
                            Starring {movie.cast?.join(', ')}
                        </span>
                    </div>

                    <div className="flex gap-4">
                        <Button variant="primary" size="lg" icon={<Play fill="currentColor" />}>
                            Play Now
                        </Button>
                        <Button variant="secondary" size="lg" icon={<Info />}>
                            More Info
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
