import React from 'react'
import './section6.css'
import as1 from '../../assets/asdf1.png'
import as2 from '../../assets/asdf2.jpg'
import as3 from '../../assets/asdf3.jpg'
import as5 from '../../assets/asdf5.jpg'



export default function Section6() {
return (
<section className="section6">
<div className="section6__inner">
<div className="section6__left">
<h1 className="section6__title">Авторы и
<br />идеологи
</h1>


<div className="section6__author">
<h3 className="author__name">Маша Шестякова</h3>
<p className="author__desc">
Маша — главный идеолог, создатель проекта и по совместительству
главный добытчик рецептов. Машиной фишкой является бабушка-ирландка,
бывшая модель с бесконечным запасом проверенных на себе народных рецептов.
</p>


<blockquote className="author__quote">
Мне нравится адаптировать культуру моих предков к современности. Я
чувствую, что создаю нить между разными эпохами. И то, что мой продукт
делает девушек красивыми и уверенными в себе, помогает мне чувствовать себя счастливой!
</blockquote>


<div className="thumbs">
<img src={as1} alt="thumb1" className="thumb" />
<img src={as2} alt="thumb2" className="thumb" />
<img src={as3} alt="thumb3" className="thumb" />
</div>
</div>
</div>


<aside className="section6__right">
<div className="photo-frame">
<img src={as5} alt="authors" className="photo" />
</div>
</aside>
</div>
</section>
)
}