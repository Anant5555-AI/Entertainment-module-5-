const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const normalizeData = (item, category = null, isTrending = false) => {
    return {
        id: item.id,
        title: item.title || item.name,
        thumbnail: {
            regular: {
                small: item.backdrop_path ? `${IMAGE_BASE_URL}${item.backdrop_path}` : `${IMAGE_BASE_URL}${item.poster_path}`,
                medium: item.backdrop_path ? `${IMAGE_BASE_URL}${item.backdrop_path}` : `${IMAGE_BASE_URL}${item.poster_path}`,
                large: item.backdrop_path ? `${IMAGE_BASE_URL}${item.backdrop_path}` : `${IMAGE_BASE_URL}${item.poster_path}`,
            }
        },
        year: new Date(item.release_date || item.first_air_date || Date.now()).getFullYear(),
        category: category || (item.media_type === 'tv' ? 'TV Series' : 'Movie'),
        rating: item.adult ? '18+' : 'PG',
        isBookmarked: false,
        isTrending: isTrending,
        vote_average: item.vote_average
    };
};

export const fetchAppData = async () => {
    if (!API_KEY || API_KEY === 'enter_your_api_key_here') {
        throw new Error("Missing API Key");
    }

    try {
        const [trendingRes, moviesRes, seriesRes] = await Promise.all([
            fetch(`${BASE_URL}/trending/all/week?api_key=${API_KEY}`),
            fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`),
            fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}`)
        ]);

        const trendingData = await trendingRes.json();
        const moviesData = await moviesRes.json();
        const seriesData = await seriesRes.json();

        const trending = trendingData.results.slice(0, 10).map(item => normalizeData(item, null, true));
        const movies = moviesData.results.slice(0, 20).map(item => normalizeData(item, 'Movie', false));
        const series = seriesData.results.slice(0, 20).map(item => normalizeData(item, 'TV Series', false));

        // Combine and dedup by ID (trending might be in popular)
        const allItems = [...trending, ...movies, ...series];
        const uniqueItems = Array.from(new Map(allItems.map(item => [item.id, item])).values());

        return uniqueItems;

    } catch (error) {
        console.error("Failed to fetch TMDB data:", error);
        return [];
    }
};

export const searchTMDB = async (query) => {
    if (!query) return [];
    try {
        const res = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
        const data = await res.json();
        return data.results.map(item => normalizeData(item));
    } catch (error) {
        console.error("Search failed:", error);
        return [];
    }
};

export const fetchVideo = async (id, category) => {
    try {
        const type = category === 'TV Series' ? 'tv' : 'movie';
        const res = await fetch(`${BASE_URL}/${type}/${id}/videos?api_key=${API_KEY}`);
        const data = await res.json();

        // Find first Trailer or Teaser
        const trailer = data.results?.find(
            vid => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
        );

        return trailer ? trailer.key : null;
    } catch (error) {
        console.error("Failed to fetch video:", error);
        return null;
    }
};
