import React from 'react';
import { Bookmark, Film, Tv, Play } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './MovieCard.css';

import { fetchVideo } from '../api/tmdb';

const MovieCard = ({ movie, variant = 'regular' }) => {
    const { id, title, thumbnail, year, category, rating, isBookmarked } = movie;
    const { toggleBookmark, openVideo } = useAppContext();

    const handlePlay = async (e) => {
        e.stopPropagation();
        const videoKey = await fetchVideo(id, category);
        if (videoKey) {
            openVideo(videoKey);
        } else {
            alert("No trailer available for this title.");
        }
    };

    // Choose image based on variant
    // Fallbacks are just in case, but data should be complete
    const imageSrc = variant === 'trending'
        ? (thumbnail.trending?.large || thumbnail.regular.large)
        : thumbnail.regular.medium;

    const MetaInfo = () => (
        <div className="movie-info">
            <span className="body-m">{year}</span>
            <span className="dot">•</span>
            <span className="category body-m">
                {category === 'Movie' ? <Film size={16} /> : <Tv size={16} />}
                {category}
            </span>
            <span className="dot">•</span>
            <span className="body-m">{rating}</span>
        </div>
    );

    return (
        <div className={`movie-card ${variant === 'trending' ? 'movie-card--trending' : ''}`} onClick={handlePlay}>
            <div className="movie-card__media">
                <img src={imageSrc} alt={title} className="movie-image" />

                <div className="movie-overlay">
                    <div className="play-button" onClick={handlePlay}>
                        <div className="play-icon-bg">
                            <Play fill="white" size={20} className="play-icon" />
                        </div>
                        <span>Play</span>
                    </div>
                </div>

                <button className="bookmark-btn" onClick={(e) => { e.stopPropagation(); toggleBookmark(title); }}>
                    <Bookmark size={20} fill={isBookmarked ? 'white' : 'none'} stroke="white" />
                </button>

                {variant === 'trending' && (
                    <div className="movie-content-overlay">
                        <MetaInfo />
                        <h3 className="heading-s">{title}</h3>
                    </div>
                )}
            </div>

            {variant !== 'trending' && (
                <div className="movie-content">
                    <MetaInfo />
                    <h3 className="heading-xs">{title}</h3>
                </div>
            )}
        </div>
    );
};

export default MovieCard;
