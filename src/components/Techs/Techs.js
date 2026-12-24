import React from 'react';
import './Techs.css';

function Techs() {
  return (
    <section className="techs section ">
      <h3 className="section__title">Технологии</h3>
      <div className="techs__description">
        <h4 className="techs__subtitle">Стек проекта</h4>
        <p className="techs__text">
          Технологии, используемые в этой версии приложения.
        </p>
      </div>
      <div className="techs__technologies">
        <div className="techs__item">HTML</div>
        <div className="techs__item">CSS</div>
        <div className="techs__item">JS</div>
        <div className="techs__item">React</div>
        <div className="techs__item">Git</div>
        <div className="techs__item">React Router</div>
        <div className="techs__item">localStorage</div>
      </div>
    </section>
  );
}

export default Techs;
