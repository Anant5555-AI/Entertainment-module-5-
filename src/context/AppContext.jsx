import React, { createContext, useState, useContext, useEffect } from 'react';
import { moviesData as mockData } from '../data/movies';
import { fetchAppData } from '../api/tmdb';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [useMock, setUseMock] = useState(false);

    // Load bookmarks from local storage
    const getStoredBookmarks = () => {
        try {
            const stored = localStorage.getItem('bookmarks');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            return [];
        }
    };

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            try {
                const tmdbData = await fetchAppData();

                if (tmdbData.length === 0) {
                    console.warn("No data from TMDB (check API Key). Falling back to mock data.");
                    setMovies(mockData);
                    setUseMock(true);
                } else {
                    // Merge with local bookmarks
                    const bookmarks = getStoredBookmarks();
                    const mergedData = tmdbData.map(item => ({
                        ...item,
                        isBookmarked: bookmarks.includes(item.title)
                    }));
                    setMovies(mergedData);
                }
            } catch (error) {
                console.error("Error loading data:", error);
                setMovies(mockData);
                setUseMock(true);
            } finally {
                setIsLoading(false);
            }
        };

        loadData();
    }, []);

    const toggleBookmark = (title) => {
        setMovies(prevMovies => {
            const newMovies = prevMovies.map(movie =>
                movie.title === title ? { ...movie, isBookmarked: !movie.isBookmarked } : movie
            );

            // Persist to local storage
            const bookmarkedTitles = newMovies.filter(m => m.isBookmarked).map(m => m.title);
            localStorage.setItem('bookmarks', JSON.stringify(bookmarkedTitles));

            return newMovies;
        });
    };

    const [user, setUser] = useState(null);

    // Load user from local storage
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (email, password) => {
        // Mock login
        const mockUser = {
            email,
            name: email.split('@')[0], // derived name
            avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=random`
        };
        setUser(mockUser);
        localStorage.setItem('user', JSON.stringify(mockUser));
        return true;
    };

    const signup = (email, password) => {
        // Mock signup (same as login for this demo)
        return login(email, password);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    const [activeVideo, setActiveVideo] = useState(null);

    const openVideo = (videoKey) => setActiveVideo(videoKey);
    const closeVideo = () => setActiveVideo(null);

    return (
        <AppContext.Provider value={{
            movies,
            toggleBookmark,
            isLoading,
            useMock,
            activeVideo,
            openVideo,
            closeVideo,
            user,
            login,
            signup,
            logout
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);
