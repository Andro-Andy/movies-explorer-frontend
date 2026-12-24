import './AboutMe.css';
function AboutMe() {
  return (
    <section className="about-me section">
      <h2 className="section__title">Об авторе</h2>
      <div className="about-me__info">
        <div className="about-me__profile">
          <p className="about-me__name">Andro</p>
          <p className="about-me__profession">Frontend-разработчик</p>
          <p className="about-me__description">React, JavaScript, TypeScript, Next.js. Проект начат в рамках обучения веб-разработке и доработан для демонстрации.</p>
          <a className="about-me__github link" href="https://github.com/Andro-Andy" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  );
}
export default AboutMe;
