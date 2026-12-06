import "./MovieList.css";
import MovieCard from "../MovieCard/MovieCard.jsx";

function MovieList({ movies }) {
  return (
    <div className="movie-list">
      {movies.map((item) => (
        <MovieCard
          key={item.id}
          title={item.title}
          poster={item.poster}
          rating={item.rating}
          isFavorite={item.isFavorite}
        />
      ))}
    </div>
  );
}

export default MovieList;
