import React from 'react';

const MovieCard = ({ movie }) => {
  // Use a placeholder if no image exists
  const imageUrl = movie.image?.original || 'https://via.placeholder.com/210x295?text=No+Image';

  return (
    <div className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-2 bg-secondary border border-white/5 flex flex-col h-full cursor-pointer">
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={movie.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
           {movie.summary && (
              <p className="text-sm text-gray-200 line-clamp-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: movie.summary }} />
           )}
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-white mb-1 line-clamp-1">{movie.name}</h3>
        <div className="flex justify-between items-center mt-auto pt-2">
          <span className="text-sm text-textMuted flex items-center gap-1">
            <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            {movie.rating?.average ? movie.rating.average : 'N/A'}
          </span>
          <span className="text-xs font-semibold bg-white/10 px-2 py-1 rounded-md text-textMuted">
            {movie.premiered ? movie.premiered.substring(0,4) : 'Unknown'}
          </span>
        </div>
        {movie.genres?.length > 0 && (
          <div className="flex gap-2 mt-3 flex-wrap">
            {movie.genres.slice(0, 2).map((genre, index) => (
              <span key={index} className="text-xs px-2 py-1 bg-primary/20 text-primary-200 rounded-full border border-primary/30">
                {genre}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
