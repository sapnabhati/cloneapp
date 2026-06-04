import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies = [] }) => {
    const rowRef = useRef(null);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (!movies.length) return null;

    return (
        <div className="py-8">
            <h2 className="text-2xl font-bold text-white px-4 md:px-8 mb-6">{title}</h2>

            <div className="relative group">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-0 bottom-0 z-40 w-12 bg-row-gradient-right flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 disabled:opacity-0"
                >
                    <ChevronLeft className="w-8 h-8 text-white hover:scale-125 transition-transform" />
                </button>

                <div
                    ref={rowRef}
                    className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-10 pt-4 scrollbar-hide snap-x"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {movies.map((movie) => (
                        <div key={movie.id} className="snap-start shrink-0">
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>

                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-0 bottom-0 z-40 w-12 bg-row-gradient-left flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                    <ChevronRight className="w-8 h-8 text-white hover:scale-125 transition-transform" />
                </button>
            </div>
        </div>
    );
};

export default MovieRow;
