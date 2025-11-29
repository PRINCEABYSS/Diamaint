import React from "react";
import "./section2.css";
import ja from '../../assets/jar3.png'
import ja1 from '../../assets/jar1.png'
import ja2 from '../../assets/jar4.png'

const Section2 = () => {
  return (
    <section className="products-section">
      <h2 className="title">Выбери свой продукт</h2>
      <div className="cards-wrapper">
        <div className="card">
          <img
            src={ja} alt="product" className="product-img" />

          <p className="skin-type">ДЛЯ НОРМАЛЬНОЙ КОЖИ</p>
          <p className="product-name">Увлажняющий <br /> мусс</p>

          <div className="price-row">
            <span className="price">2 750 ₽</span>
            <span className="cart">🛒</span>
          </div>
        </div>


        <div className="card highlighted-card">
          <div className="sale-badge">%</div>

          <img src={ja1} alt="product" className="product-img" />

          <p className="skin-type">ДЛЯ НОРМАЛЬНОЙ КОЖИ</p>
          <p className="product-name">Увлажняющая <br /> маска</p>

          <div className="price-row">
            <span className="old-price">3 750 ₽</span>
            <span className="price">3500 ₽</span>
            <span className="cart">🛒</span>
          </div>
        </div>

   
        <div className="card">
          <img
            src={ja2}
            alt="product"
            className="product-img"
          />

          <p className="skin-type">ДЛЯ НОРМАЛЬНОЙ КОЖИ</p>
          <p className="product-name">
            Гель <br />
            для умывания
          </p>

          <div className="price-row">
            <span className="price">1 650 ₽</span>
            <span className="cart">🛒</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Section2;
