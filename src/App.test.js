import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './components/App/App';
import { filterMovies, movies, readSaved, SAVED_KEY, toggleSaved } from './utils/movies';

beforeEach(() => localStorage.clear());

test('поиск игнорирует регистр и пробелы, фильтр включает ровно 40 минут', () => {
  expect(filterMovies(movies, '  ДИЗАЙНЕ ')[0].id).toBe(1);
  const short = filterMovies(movies, '', true);
  expect(short.every(movie => movie.minutes <= 40)).toBe(true);
  expect(short.some(movie => movie.minutes === 40)).toBe(true);
});

test('избранное переключается без изменения исходного массива', () => {
  const old = [1];
  expect(toggleSaved(old, 2)).toEqual([1, 2]);
  expect(toggleSaved(old, 1)).toEqual([]);
  expect(old).toEqual([1]);
});

test('битые данные хранилища не ломают каталог', () => {
  localStorage.setItem(SAVED_KEY, 'broken');
  expect(readSaved(localStorage)).toEqual([]);
  localStorage.setItem(SAVED_KEY, '[1,1,100,"2"]');
  expect(readSaved(localStorage)).toEqual([1]);
});

test('каталог, поиск, сохранение, навигация и удаление', () => {
  const result = render(<MemoryRouter initialEntries={['/movies']}><App /></MemoryRouter>);
  expect(screen.getAllByRole('listitem').filter(node => node.className === 'movies-card')).toHaveLength(6);
  fireEvent.click(screen.getByRole('button', { name: 'Ещё' }));
  expect(screen.getAllByRole('listitem').filter(node => node.className === 'movies-card')).toHaveLength(12);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'дизайне' } });
  fireEvent.click(screen.getByRole('button', { name: 'Поиск' }));
  expect(screen.getByText('Найдено: 1')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Сохранить: 33 слова о дизайне' }));
  expect(JSON.parse(localStorage.getItem(SAVED_KEY))).toEqual([1]);
  fireEvent.click(screen.getByRole('link', { name: 'Сохраненные фильмы' }));
  expect(screen.getByText('33 слова о дизайне')).toBeInTheDocument();
  result.unmount();
  render(<MemoryRouter initialEntries={['/saved-movies']}><App /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Удалить из сохранённых: 33 слова о дизайне' }));
  expect(screen.getByText(/Пока нет сохранённых фильмов/)).toBeInTheDocument();
});

test('неизвестный маршрут показывает 404', () => {
  render(<MemoryRouter initialEntries={['/unknown']}><App /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
});
