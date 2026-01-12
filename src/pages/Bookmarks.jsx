import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { useAppContext } from '../context/AppContext';

const Bookmarks = () => {
    const { movies } = useAppContext();
    const [search, setSearch] = useState('');

    const bookmarkedMovies = movies.filter(m => m.isBookmarked && m.category === 'Movie');
    const bookmarkedSeries = movies.filter(m => m.isBookmarked && m.category === 'TV Series');

    const filteredMovies = bookmarkedMovies.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    const filteredSeries = bookmarkedSeries.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="page-container container">
            <SearchBar onSearch={setSearch} placeholder="Search for bookmarked shows" />

            {filteredMovies.length > 0 && (
                <section className="mb-8">
                    <h2 className="heading-l section-title">Bookmarked Movies</h2>
                    <div className="media-grid">
                        {filteredMovies.map((movie, i) => (
                            <MovieCard key={i} movie={movie} />
                        ))}
                    </div>
                </section>
            )}

            {filteredSeries.length > 0 && (
                <section>
                    <h2 className="heading-l section-title" style={{ marginTop: '3rem' }}>Bookmarked TV Series</h2>
                    <div className="media-grid">
                        {filteredSeries.map((movie, i) => (
                            <MovieCard key={i} movie={movie} />
                        ))}
                    </div>
                </section>
            )}

            {filteredMovies.length === 0 && filteredSeries.length === 0 && (
                <div className="text-center" style={{ marginTop: '4rem' }}>
                    <h2 className="heading-m">No bookmarks found</h2>
                </div>
            )}
        </div>
    );
};

export default Bookmarks;
