import React from 'react';
import './header.css';
import { Link } from 'react-router-dom';
import dds from '../../assets/Group 78.png';

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <div className="header-left">
          <div className="logo">
            <Link to="/">D</Link>
          </div>

          <nav className="nav">
            <Link to="/product">О продукте</Link>
            <Link to="/catalog">Каталог</Link>
            <Link to="/blog">Акции</Link>
            <Link to="/help">Полезно</Link>
            <Link to="/authors">Авторы</Link>
          </nav>
        </div>

        <div className="header-right">
          <img className="ddss" src={dds} alt="" />
          <div className="ddc1">
            <span>Instagram</span><br />
            <span>Facebook</span>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
