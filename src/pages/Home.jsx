import React, { useState, useEffect } from 'react';
import Hero from '../components/movies/Hero';
import MovieRow from '../components/movies/MovieRow';
import mockData from '../data/mockMovies.json';

const Home = () => {
    const [data, setData] = useState({ featured: null, trending: [], topRated: [] });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate data fetching
        const timer = setTimeout(() => {
            setData({
                featured: mockData.featured,
                trending: mockData.trending,
                topRated: mockData.topRated
            });
            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-navy-900 animate-pulse flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="pb-20">
            <Hero movie={data.featured} />

            <div className="container mx-auto mt-[-50px] relative z-20 space-y-8">
                <MovieRow title="Trending Now" movies={data.trending} />
                <MovieRow title="Top Rated" movies={data.topRated} />
                <MovieRow title="New Releases" movies={[...data.trending].reverse()} />
            </div>
        </div>
    );
};

export default Home;
