import { Link } from 'react-router-dom';
import './Profile.css';
export default function Profile({ onReset }) {
  return (
    <section className="profile demo-profile">
      <h1 className="profile__welcome">Демо-профиль</h1>
      <p>Каталог открыт без регистрации, список сохранённых фильмов хранится только в этом браузере. Настоящие аккаунты и пароли не используются.</p>
      <Link className="link" to="/saved-movies">Мои сохранённые фильмы</Link>
      <button className="profile__logout-button" type="button" onClick={onReset}>Очистить список сохранённых</button>
    </section>
  );
}
