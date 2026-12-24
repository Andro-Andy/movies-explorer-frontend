import classnames from 'classnames';
import './MoviesCard.css';
export default function MoviesCard({ movie, saved, onToggle }) {
  return (
    <li className="movies-card">
      <div className="movies-card__info">
        <h2 className="movies-card__title" title={movie.title}>{movie.title}</h2>
        <p className="movies-card__duration">{Math.floor(movie.minutes / 60)}ч {movie.minutes % 60}м</p>
      </div>
      <img src={movie.imageUrl} alt={movie.title} className="movies-card__image" loading="lazy" />
      <button type="button" className={classnames('movies-card__save', { 'movies-card__save-active': saved })}
        aria-pressed={saved} aria-label={`${saved ? 'Удалить из сохранённых' : 'Сохранить'}: ${movie.title}`}
        onClick={() => onToggle(movie.id)}>{saved ? 'Сохранено' : 'Сохранить'}</button>
    </li>
  );
}
