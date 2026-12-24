import words from '../images/list/words_pic.png';
import kino from '../images/list/kinoalmanakh_pic.png';
import benksy from '../images/list/benksy_pic.png';
import baskiya from '../images/list/baskiya_pic.png';
import run from '../images/list/run-freedom_pic.png';
import books from '../images/list/books_pic.png';
import thinking from '../images/list/when-thinking.png';
import gimme from '../images/list/gimme-danger_pic.png';
import djenis from '../images/list/djenis.png';
import jump from '../images/list/before-jump_pic.png';
import jay from '../images/list/jay-kharvy_pic.png';
import waves from '../images/list/povolnam_pic.png';

// Test catalog: titles and runtimes illustrate interface behavior, not an external film database.
export const movies = [
  ['33 слова о дизайне', 42, words], ['Киноальманах', 37, kino],
  ['В погоне за Бэнкси', 85, benksy], ['Баския', 106, baskiya],
  ['Бег — это свобода', 24, run], ['Книги', 18, books],
  ['Когда я думаю', 33, thinking], ['Gimme Danger', 108, gimme],
  ['Дженис', 96, djenis], ['Перед прыжком', 29, jump],
  ['Джей Харви', 55, jay], ['По волнам', 40, waves],
].map(([title, minutes, imageUrl], index) => ({ id: index + 1, title, minutes, imageUrl }));

export const SHORT_MAX_MINUTES = 40;
export function filterMovies(items, query = '', shortOnly = false) {
  const keyword = query.trim().toLocaleLowerCase('ru');
  return items.filter(movie =>
    movie.title.toLocaleLowerCase('ru').includes(keyword) &&
    (!shortOnly || movie.minutes <= SHORT_MAX_MINUTES)
  );
}

export function toggleSaved(ids, id) {
  return ids.includes(id) ? ids.filter(saved => saved !== id) : [...ids, id];
}

export const SAVED_KEY = 'movies-explorer:saved:v1';
export function readSaved(storage) {
  try {
    const value = JSON.parse(storage.getItem(SAVED_KEY) || '[]');
    return Array.isArray(value) ? [...new Set(value.filter(id => Number.isInteger(id) && movies.some(movie => movie.id === id)))] : [];
  } catch {
    return [];
  }
}
