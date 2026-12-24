import { Link } from 'react-router-dom';
import LandingLogo from '../../images/icon/landing-logo.svg';
import './Promo.css';

function Promo() {
  return (
    <>
      <section className="section promo">
        <div className="promo__description">
          <h1 className="promo__title">
            Movies Explorer — каталог фильмов.
          </h1>
          <h2 className="promo__learn-more">
            Учебное React-приложение с поиском, фильтрами и собственным списком избранного.
          </h2>
          <Link className="promo__learn-btn" to="/movies">Открыть каталог</Link>
        </div>
        <img
          className="promo__logo"
          src={LandingLogo}
          alt="Изображение планеты Земля"
        />
      </section>
    </>
  );
}

export default Promo;
