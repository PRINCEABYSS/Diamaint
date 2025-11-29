import React from 'react'
import './section3.css'
import pto from '../../assets/1.png'
import pto1 from '../../assets/2.png'
import pto2 from '../../assets/3.png'
import ptoo from '../../assets/jar1.png'
import vvs from '../../assets/vec.png'

function Section3() {
  return (
    <section className="promo-section">

      <h2 className="promo-title">Акции</h2>
      <p className="promo-subtitle">
        Каждый месяц, мы отбираем специальную линейку продуктов, которая нравится вам и снижаем цены!
      </p>


      <div className="slider-buttons">
        <button className="slider-btn">‹</button>
        <button className="slider-btn">›</button>
      </div>


      <div className="top-card">
        <div className="left-bar"></div>

        <div className="top-card-content">
          <div className="top-card-number">01</div>

          <div className="top-card-text">
            <h3>Invisible symphony — ваша волшебная палочка для борьбы с несовершенствами</h3>
            <p>
              Сочетая энергию природы и возможности науки восстанавливает вашу кожу,
              помогает регенерации клеток, разглаживает рельеф, интенсивно увлажняет надолго.
            </p>
          </div>

          <img
            src={ptoo} alt="product" className="top-card-img" />
        </div>
      </div>


      <div className="discount-grid">
        
   
        <div className="discount-card">
          <div className="discount-header">СКИДКА 5%</div>
          <img src={pto} alt="" className="discount-img"/>
          <p className="discount-desc">Приобретая увлажняющий крем и маску, вы получаете скидку 5% на весь товар</p>

          <div className="price-row">
            <span className="old-price">5000 ₽</span>
            <span className="new-price">4750 ₽</span>
             <img className='vec' src={vvs} alt="" />
          </div>
        </div>

      
        <div className="discount-card">
          <div className="discount-header">СКИДКА 10%</div>
          <img src={pto1} alt="" className="discount-img"/>
          <p className="discount-desc">
            Приобретая увлажняющий мусс и гель для умывания, вы получаете скидку 10% на весь товар
          </p>

          <div className="price-row">
            <span className="old-price">4400 ₽</span>
            <span className="new-price">3960 ₽</span>
           <img className='vec' src={vvs} alt="" />
          </div>
        </div>

        <div className="discount-card">
          <div className="discount-header">СКИДКА 20%</div>
          <img src={pto2} alt="" className="discount-img"/>
          <p className="discount-desc">
            Приобретая весь набор Invisible symphony, вы получаете скидку 20% на весь товар
          </p>

          <div className="price-row">
            <span className="old-price">9400 ₽</span>
            <span className="new-price">7520 ₽</span>
            <img className='vec' src={vvs} alt="" />
          </div>
        </div>

      </div>

    </section>
  )
}

export default Section3
