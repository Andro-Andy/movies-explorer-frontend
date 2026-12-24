import MoviesCard from '../MoviesCard/MoviesCard';
import './MoviesCardList.css';
export default function MoviesCardList({ movies, savedIds, onToggle }) {
  return (
    <ul className="movies-cardlist">
      {movies.map(movie => <MoviesCard key={movie.id} movie={movie} saved={savedIds.includes(movie.id)} onToggle={onToggle} />)}
    </ul>
  );
}
