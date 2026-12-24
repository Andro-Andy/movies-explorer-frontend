import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Main from '../Main/Main';
import Movies from '../Movies/Movies';
import SavedMovies from '../SavedMovies/SavedMovies';
import Profile from '../Profile/Profile';
import Login from '../Login/Login';
import Register from '../Register/Register';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import PageNotFound from '../PageNotFound/PageNotFound';
import { readSaved, SAVED_KEY, toggleSaved } from '../../utils/movies';
import './App.css';

function App() {
  const [savedIds, setSavedIds] = useState(() => readSaved(window.localStorage));
  const [storageError, setStorageError] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [savedIds]);

  const onToggle = id => setSavedIds(ids => toggleSaved(ids, id));
  const showHeader = ['/', '/movies', '/saved-movies', '/profile'].includes(pathname);
  const showFooter = ['/', '/movies', '/saved-movies'].includes(pathname);

  return (
    <div className="page">
      {showHeader && <Header isLogged />}
      <main>
        {storageError && <p className="demo-notice" role="status">Избранное доступно только до закрытия страницы: браузер не сохраняет данные.</p>}
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/movies" element={<Movies savedIds={savedIds} onToggle={onToggle} />} />
          <Route path="/saved-movies" element={<SavedMovies savedIds={savedIds} onToggle={onToggle} />} />
          <Route path="/profile" element={<Profile onReset={() => setSavedIds([])} />} />
          <Route path="/signin" element={<Login />} />
          <Route path="/signup" element={<Register />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      {showFooter && <Footer />}
    </div>
  );
}

export default App;
