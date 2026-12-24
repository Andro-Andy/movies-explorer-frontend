import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo';
import './Register.css';
export default function Register() {
  return <section className="register login"><Logo /><h1 className="register__title">Демо без регистрации</h1>
    <p>Регистрация пока не подключена. Все функции каталога доступны без аккаунта.</p>
    <Link className="register__login-link" to="/movies">Открыть каталог</Link>
  </section>;
}
