import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { useAppContext } from '../context/AppContext';

const Movies = () => {
    const { movies } = useAppContext();
    const [search, setSearch] = useState('');

    const movieCategory = movies.filter(m => m.category === 'Movie');
    const filteredMovies = movieCategory.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="page-container container">
            <SearchBar onSearch={setSearch} placeholder="Search for movies" />

            <div className="movies-section">
                <h2 className="heading-l section-title">
                    {search ? `Found ${filteredMovies.length} results for '${search}'` : 'Movies'}
                </h2>
                <div className="media-grid">
                    {filteredMovies.map((movie, i) => (
                        <MovieCard key={i} movie={movie} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Movies;
