import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { useAppContext } from '../context/AppContext';
import './Home.css';

const Home = () => {
    const { movies, isLoading } = useAppContext();
    const [search, setSearch] = useState('');

    if (isLoading) {
        return <div className="container heading-l" style={{ marginTop: '2rem' }}>Loading...</div>;
    }

    const trendingMovies = movies.filter(m => m.isTrending);
    const recommendedMovies = movies.filter(m => !m.isTrending);

    const filteredMovies = movies.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="page-container container">
            <SearchBar onSearch={setSearch} placeholder="Search for movies or TV series" />

            {search ? (
                <div className="search-results">
                    <h2 className="heading-l section-title">
                        Found {filteredMovies.length} results for '{search}'
                    </h2>
                    <div className="media-grid">
                        {filteredMovies.map((movie, i) => (
                            <MovieCard key={i} movie={movie} />
                        ))}
                    </div>
                </div>
            ) : (
                <>
                    <section className="trending-section">
                        <h2 className="heading-l section-title">Trending</h2>
                        <div className="trending-list">
                            {trendingMovies.map((movie, i) => (
                                <MovieCard key={i} movie={movie} variant="trending" />
                            ))}
                        </div>
                    </section>

                    <section className="recommended-section">
                        <h2 className="heading-l section-title">Recommended for you</h2>
                        <div className="media-grid">
                            {recommendedMovies.map((movie, i) => (
                                <MovieCard key={i} movie={movie} />
                            ))}
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

export default Home;
