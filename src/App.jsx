import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import { fetchMovies } from './api';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadMovies = async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchMovies(query);
      setMovies(results);
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load default movies on component mount
    loadMovies();
  }, []);

  const handleSearch = (query) => {
    loadMovies(query);
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-primary/20 blur-[150px] -z-10 rounded-full mix-blend-screen opacity-50 transform -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/20 blur-[150px] -z-10 rounded-full mix-blend-screen opacity-50"></div>
      
      <Header onSearch={handleSearch} />
      
      <main className="container mx-auto px-6 py-12 max-w-7xl">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            {movies.length > 0 ? 'Featured & Trending' : 'No Results'}
          </span>
          <div className="h-[2px] flex-grow bg-gradient-to-r from-white/10 to-transparent"></div>
        </h2>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-400 p-8 glass rounded-2xl">
            <p className="text-xl">{error}</p>
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center text-white/50 p-12 glass rounded-2xl">
            <h3 className="text-2xl font-bold mb-2">No movies found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
