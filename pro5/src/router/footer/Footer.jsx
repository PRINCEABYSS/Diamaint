import React from 'react'
import './footer.css'


const BG = '/mnt/data/e7cd3b12-019a-44c5-b1c7-9a1a01b34fbe.png'


export default function Footer(){
return(
<section className="footer">
<div className="footer__overlay">
<div className="footer__card">
<h1 className="f-title">Контакты</h1>


<p className="f-phone">+7 495 550 50 50</p>
<p className="f-address">Москва, Пресненский Вал 21</p>


<div className="f-socials">
<span className="icon fb"></span>
<span className="icon ig"></span>
</div>
</div>
</div>
</section>
)
}