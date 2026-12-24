import React, { useState } from 'react';
import SearchForm from '../SearchForm/SearchForm';
import MoviesCardList from '../MoviesCardList/MoviesCardList';
import More from '../More/More';
import { filterMovies, movies } from '../../utils/movies';
import './Movies.css';

const PAGE_SIZE = 6;
export default function Movies({ savedIds, onToggle, savedOnly = false }) {
  const [query, setQuery] = useState('');
  const [shortOnly, setShortOnly] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = filterMovies(savedOnly ? movies.filter(movie => savedIds.includes(movie.id)) : movies, query, shortOnly);
  return (
    <section className={savedOnly ? 'saved-movies' : 'movies-content'}>
      <h1 className="catalog-title">{savedOnly ? 'Сохранённые фильмы' : 'Каталог фильмов'}</h1>
      <p className="demo-notice">Учебное демо: локальный каталог с тестовыми данными, без регистрации и внешнего API.</p>
      <SearchForm query={query} shortOnly={shortOnly} onSearch={value => { setQuery(value); setLimit(PAGE_SIZE); }}
        onShortChange={value => { setShortOnly(value); setLimit(PAGE_SIZE); }} />
      <p className="catalog-count" role="status">{`Найдено: ${filtered.length}`}</p>
      {filtered.length ? <MoviesCardList movies={filtered.slice(0, limit)} savedIds={savedIds} onToggle={onToggle} /> :
        <p className="catalog-empty">{savedOnly && !savedIds.length ? 'Пока нет сохранённых фильмов. Добавьте их из каталога.' : 'Ничего не найдено. Измените запрос или фильтр.'}</p>}
      {filtered.length > limit && <More onClick={() => setLimit(value => value + PAGE_SIZE)} />}
    </section>
  );
}
