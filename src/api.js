// TMDB API for movie posters
export const TMDB_API_URL = 'https://api.themoviedb.org/3/search/movie';
export const TMDB_API_KEY = 'c45a857c193f6302f2b5061c3b85e743'; // Free tier key
export const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

// TVMaze API
export const TVMAZE_API_URL = 'https://api.tvmaze.com/search/shows?q=';
export const TVMAZE_DEFAULT = 'https://api.tvmaze.com/shows';

// Popular Hindi movies with fallback posters
const POPULAR_HINDI_MOVIES = [
  {
    id: 'hindi-1',
    name: 'Dangal',
    premiered: '2016',
    image: { original: 'https://image.tmdb.org/t/p/w500/z8CzrHt5vs6aeo2VW6hVk8cVnMX.jpg' },
    rating: { average: 8.4 },
    genres: ['Drama', 'Sport'],
    summary: 'A former wrestler trains his daughters in wrestling to fulfill his dream'
  },
  {
    id: 'hindi-2',
    name: '3 Idiots',
    premiered: '2009',
    image: { original: 'https://image.tmdb.org/t/p/w500/gHx0TjiQTJv8VFSH9yt0I26TYrO.jpg' },
    rating: { average: 8.4 },
    genres: ['Comedy', 'Drama'],
    summary: 'Two friends set out to find their missing friend and recall their college days'
  },
  {
    id: 'hindi-3',
    name: 'Lagaan',
    premiered: '2001',
    image: { original: 'https://image.tmdb.org/t/p/w500/gTr7J9G1d8GLEpK5rVaYWPIMjqY.jpg' },
    rating: { average: 8.2 },
    genres: ['Drama', 'Sport'],
    summary: 'A village plays cricket against their British rulers to avoid unjust taxes'
  },
  {
    id: 'hindi-4',
    name: 'PK',
    premiered: '2014',
    image: { original: 'https://image.tmdb.org/t/p/w500/eo5i4xxE2DG3qxWEOx3m6sY9Q4K.jpg' },
    rating: { average: 8.0 },
    genres: ['Comedy', 'Drama'],
    summary: 'An alien lands on Earth and discovers the influence of religion'
  },
  {
    id: 'hindi-5',
    name: 'Bajrangi Bhaijaan',
    premiered: '2015',
    image: { original: 'https://image.tmdb.org/t/p/w500/dZEKCJQpKyhAHMwBZpWvBbV1a6i.jpg' },
    rating: { average: 8.1 },
    genres: ['Adventure', 'Drama'],
    summary: 'A Pakistani girl lost in India is helped by an Indian Muslim man to return home'
  },
  {
    id: 'hindi-6',
    name: 'Gully Boy',
    premiered: '2019',
    image: { original: 'https://image.tmdb.org/t/p/w500/5swTkprgonHXYmed0gK5zVQWK35.jpg' },
    rating: { average: 7.8 },
    genres: ['Drama', 'Music'],
    summary: 'A street rapper rises from slums to achieve his dreams'
  },
  {
    id: 'hindi-7',
    name: 'Taare Zameen Par',
    premiered: '2007',
    image: { original: 'https://image.tmdb.org/t/p/w500/lNJfVyQvK7O4J4j7_YmhBYC4aJ7.jpg' },
    rating: { average: 8.4 },
    genres: ['Comedy', 'Drama'],
    summary: 'A teacher discovers his student has dyslexia and helps him find his potential'
  },
  {
    id: 'hindi-8',
    name: 'Rang De Basanti',
    premiered: '2006',
    image: { original: 'https://image.tmdb.org/t/p/w500/tL1TZZjDjXKqYG5Yuj2BoqV9p3U.jpg' },
    rating: { average: 7.9 },
    genres: ['Drama', 'Action'],
    summary: 'A group of friends fight against corruption in their country'
  }
];

// Fetch Hindi movies from TMDB
const fetchFromTMDB = async (query = '') => {
  try {
    const searchQuery = query || 'hindi bollywood';
    const url = `${TMDB_API_URL}?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(searchQuery)}&language=en-US&include_adult=false`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
      return [];
    }
    
    return data.results
      .filter(movie => movie.poster_path) // Only include movies with posters
      .slice(0, 10)
      .map(movie => ({
        id: movie.id,
        name: movie.title,
        image: {
          original: `${TMDB_IMAGE_URL}${movie.poster_path}`
        },
        genres: [],
        summary: movie.overview || null,
        rating: {
          average: movie.vote_average || null
        },
        runtime: null,
        premiered: movie.release_date ? movie.release_date.substring(0, 4) : null
      }));
  } catch (error) {
    console.error("Error fetching from TMDB:", error);
    return [];
  }
};

// Fetch from TVMaze as fallback
const fetchFromTVMaze = async (query = '') => {
  try {
    const url = query ? `${TVMAZE_API_URL}${encodeURIComponent(query)}` : TVMAZE_DEFAULT;
    const response = await fetch(url);
    const data = await response.json();
    
    if (query) {
      return data.map(item => item.show);
    }
    return data.slice(0, 50);
  } catch (error) {
    console.error("Error fetching from TVMaze:", error);
    return [];
  }
};

export const fetchMovies = async (query = '') => {
  try {
    // For Hindi/Bollywood searches, return popular Hindi movies
    if (!query || query.toLowerCase().includes('hindi') || query.toLowerCase().includes('bollywood') || query.toLowerCase().includes('indian')) {
      return POPULAR_HINDI_MOVIES;
    }
    
    // Try TMDB first for other queries
    const tmdbResults = await fetchFromTMDB(query);
    if (tmdbResults.length > 0) {
      return tmdbResults;
    }
    
    // Fallback to TVMaze
    return await fetchFromTVMaze(query);
  } catch (error) {
    console.error("Error fetching movies:", error);
    return POPULAR_HINDI_MOVIES; // Return Hindi movies as fallback
  }
};
