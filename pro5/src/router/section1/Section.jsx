import React from 'react';
import './section1.css';
import hhe from '../../assets/gul.png'
import pil from '../../assets/pill.png'


export default function Section() {
  return (
    
    <section className="section-hero">
      <div className="section-container">
        <div className="col left-col">
          <p className="left-small">
            Натуральная <br />
            косметика <br />
            спривкусом <br />
            Ирландии
          </p>
        </div>
        <div className="col center-col">
          <h1 className="brand">Diamaint</h1>

          <div className="center-body">
            <p className="lead-small">
              Diamant — «одуванчик» в переводе <br /> с ирландского
            </p>

            <p className="desc">
              Косметика, после которой вы уже никогда не будете прежней и обретёте
              новую жизнь. Наши продукты станут вашим верным спутником и помощником.
            </p>
                    
                    <p className='desc2'>
                        Используем всю силу природы, а так же новейшие
                         разработки индустрии вкупе традиционными ирландскими
                          рецептами для того, чтобы придать вашей коже здоровый и цветущий вид
                    </p>

            <button className="cta">выбрать продукт</button>   

          </div>
        </div>

        <div className="col right-col">
          <img className="hero-art" src={hhe} alt="decor" />
        </div>
      </div>

    


      <div className="leaf-bg"></div>

      <div className="content-wrapper">
        <div className="columns">

          <div className="col-left">
            <p>
              Ингредиенты контролируются по качеству и происхождению.
              Большинство из них имеют органический сертификат Ecocert и Soil
              Association. Соединение компонентов в каждой линейке подобрано
              с учетом особенностей типа кожи.
            </p>
          </div>

          <div className="col-center">
            <p>
              В основе — активные натуральные комплексы, витамины С, A, P, B, и E,
              масла, воски, минералы и натуральные солнцезащитные компоненты.
            </p>
          </div>


          <div className="col-right">
            <div className="vertical">
              ПОДБИРАЕМ <br />
              КОМПЛЕКС<br />
              СПЕЦИАЛЬНО<br />
              ДЛЯ ВАШЕГО<br />
              ТИПА КОЖИ
            </div>
          </div>

        </div>
   <div className="bottom-text">
            <h3>Diamaint — только <br /> натуральные <br /> ингридиенты</h3>
          </div>
        <div className="bottom-block">
       

          <div className="berries">
            <img className='berr' src={pil} alt="Berries" />
          </div>
        </div>


      </div>
    </section>

     
  );
}
