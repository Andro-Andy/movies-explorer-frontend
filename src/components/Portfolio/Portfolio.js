import './Portfolio.css';

function Portfolio() {
  return (
    <section className="portfolio section">
      <h3 className="portfolio__title">Портфолио</h3>
      <nav className="portfolio__navigation">
        <ul className="portfolio__list-items">
          <li className="portfolio__list-item">
            <a className="portfolio__item link" href="https://github.com/Andro-Andy/how-to-learn" target="_blank" rel="noreferrer" >
              Статичный сайт
              <span aria-hidden="true" className="portfolio__btn-arrow" />
            </a>
          </li>
          <li className="portfolio__list-item">
            <a className="portfolio__item link" href="https://github.com/Andro-Andy/russian-travel" target="_blank" rel="noreferrer">
              Адаптивный сайт
              <span aria-hidden="true" className="portfolio__btn-arrow" />
            </a>
          </li>
          <li className="portfolio__list-item">
            <a className="portfolio__item link" href="https://github.com/Andro-Andy/mesto" target="_blank" rel="noreferrer">
              Одностраничное приложение
              <span aria-hidden="true" className="portfolio__btn-arrow" />
            </a>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default Portfolio;
