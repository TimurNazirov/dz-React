import "./MovieCard.css";

function MovieCard({ title, poster, rating, isFavorite }) {
  return (
    <div className="moviecard">
      <div className="poster-wrapper">
        <img src={poster} alt={title} />
        <div className="rating">
          <img src="/star.svg" alt="logo-star" />
          {rating}
        </div>
      </div>
      <h3 className="title">{title}</h3>
      <button
        className={`favorite-button ${isFavorite ? "active" : ""}`}
        type="button"
      >
        <img src={isFavorite ? "/bookmark.svg" : "/like.svg"} alt="" />
        {isFavorite ? "В избранном" : "В избранное"}
      </button>
    </div>
  );
}

export default MovieCard;
