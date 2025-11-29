import React from "react";
import "./section5.css";

function Section5() {
  return (
    <section className="section5">

      <h2 className="section5-title">Полезно узнать</h2>

      <div className="cards-layout">

 
        <div className="info-card big-center">
          <div className="line"></div>
          <span className="card-label">СОВЕТ</span>
          <h3 className="card-title">Что добавить к зимнему уходу</h3>
          <p className="card-text">
            Зимой кожа лица особенно остро нуждается в уходе. Холод и ветер, сухость воздуха отопляемых помещений…
          </p>
          <div className="read-more">— ЧИТАТЬ</div>
        </div>

    
        <div className="info-card small-left">
          <div className="line"></div>
          <span className="card-label">СОВЕТ</span>
          <h3 className="card-title">Как выбрать крем</h3>
          <p className="card-text">
            7 критериев правильного выбора. Под воздействием окружающей среды кожа теряет питательные вещества…
          </p>
          <div className="read-more">— ЧИТАТЬ</div>

          
        </div>

     
        <div className="info-card small center">
          <div className="line"></div>
          <span className="card-label">СОВЕТ</span>
          <h3 className="card-title">Как узнать свой тип кожи</h3>
          <p className="card-text">
            У одних кожа жирная, у других сухая и тонкая, считается, что в современных условиях…
          </p>
          <div className="read-more">— ЧИТАТЬ</div>
        </div>

  
        <div className="info-card small right">
          <div className="line"></div>
          <span className="card-label">СОВЕТ</span>
          <h3 className="card-title">Как правильно наносить крем</h3>
          <p className="card-text">
            Любой тип кожи нельзя сильно натирать при очищении или тонизировании, все движения…
          </p>
          <div className="read-more">— ЧИТАТЬ</div>
        </div>

      </div>
    </section>
  );
}

export default Section5;
