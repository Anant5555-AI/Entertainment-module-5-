import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { useAppContext } from '../context/AppContext';

const TVSeries = () => {
    const { movies } = useAppContext();
    const [search, setSearch] = useState('');

    const series = movies.filter(m => m.category === 'TV Series');
    const filteredSeries = series.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="page-container container">
            <SearchBar onSearch={setSearch} placeholder="Search for TV series" />

            <div className="series-section">
                <h2 className="heading-l section-title">
                    {search ? `Found ${filteredSeries.length} results for '${search}'` : 'TV Series'}
                </h2>
                <div className="media-grid">
                    {filteredSeries.map((movie, i) => (
                        <MovieCard key={i} movie={movie} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TVSeries;
