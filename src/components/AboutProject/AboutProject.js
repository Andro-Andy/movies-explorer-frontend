import './AboutProject.css';
export default function AboutProject() {
  return <section className="section about-project">
    <h2 className="about-project__title section__title">О проекте</h2>
    <div className="about-project__description">
      <div className="about-project__block"><h3 className="about-project__subtitle">Задача</h3><p className="about-project__text">Создать адаптивный каталог фильмов, в котором можно найти интересные фильмы и собрать свой список.</p></div>
      <div className="about-project__block"><h3 className="about-project__subtitle">Решение</h3><p className="about-project__text">React, маршрутизация, компоненты каталога, фильтрация и локальное хранилище. Демо не требует серверной части.</p></div>
    </div>
  </section>;
}
