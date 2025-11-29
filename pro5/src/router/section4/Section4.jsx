import React from "react";
import "./section4.css";
import jjg from '../../assets/for.png'
import Section5 from "../section5/Section5";

function Section4() {
  return (
    <section className="section4">
        
      <h1 className="bg-title">Diamaint</h1>

      <div className="section4-content">

        <div className="section4-image-wrapper">
          <img
            src={jjg}  alt="model" className="section4-image" />
        </div>
        <div className="section4-text">
          <p className="small-label">ПРОТЕСТИРОВАЛИ И<br />ДОВОЛЬНЫ РЕЗУЛЬТАТОМ</p>
          <h2 className="big-number">6800</h2>
          <h3 className="big-subtitle">ЖЕНЩИН</h3>
          <p className="description">
            96% женщин заметили положительный результат уже после недели использования линейки средств.
            Кожа стала более ухоженной, увлажненной и напитанной. <br /><br />
            Исчезли или значительно уменьшились воспаления.
            А приятный аромат и легкая текстура стали отличным дополнением к утренне-вечерним ритуалам ухода.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Section4;
