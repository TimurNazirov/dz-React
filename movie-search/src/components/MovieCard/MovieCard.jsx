import styles from "./MovieCard.module.css";
import cn from "classnames";

function MovieCard({ title, poster, rating, isFavorite }) {
  return (
    <div className={styles["moviecard"]}>
      <div className={styles["poster-wrapper"]}>
        <img src={poster} alt={title} />
        <div className={styles["rating"]}>
          <img src="/star.svg" alt="logo-star" />
          {rating}
        </div>
      </div>
      <h3 className={styles["title"]}>{title}</h3>
      <button
        className={cn(styles["favorite-button"], {
          [styles["active"]]: isFavorite,
        })}
        type="button"
      >
        <img src={isFavorite ? "/bookmark.svg" : "/like.svg"} alt="" />
        {isFavorite ? "В избранном" : "В избранное"}
      </button>
    </div>
  );
}

export default MovieCard;
