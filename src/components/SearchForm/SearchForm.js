import React, { useEffect, useState } from 'react';
import FilterCheckbox from '../FilterCheckbox/FilterCheckbox';
import './SearchForm.css';
export default function SearchForm({ query, shortOnly, onSearch, onShortChange }) {
  const [draft, setDraft] = useState(query);
  useEffect(() => setDraft(query), [query]);
  return (
    <form className="search-form" role="search" onSubmit={event => { event.preventDefault(); onSearch(draft); }}>
      <div className="serch-form__border">
        <input className="search-form__input" type="search" aria-label="Название фильма" placeholder="Фильм"
          value={draft} onChange={event => setDraft(event.target.value)} />
        <button className="search-form__button" type="submit">Поиск</button>
      </div>
      <FilterCheckbox checked={shortOnly} onChange={onShortChange} />
    </form>
  );
}
