import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo';
import './Login.css';
export default function Login() {
  return <section className="register login"><Logo /><h1 className="login__title">Демо без входа</h1>
    <p>Сервер авторизации не подключён. Не вводите логины или пароли.</p>
    <Link className="login__login-link" to="/movies">Открыть каталог</Link>
  </section>;
}
