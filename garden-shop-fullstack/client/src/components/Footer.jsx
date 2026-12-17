import { Link } from 'react-router-dom';
import { Sprout, Heart } from 'lucide-react';
export default function Footer() {
  return <footer className="footer"><div className="wrap footer-grid">
    <div><div className="brand footer-brand"><span className="brand-icon"><Sprout/></span><span>garden<span className="brand-light">shop</span><small>РАСТЁМ ВМЕСТЕ</small></span></div><p>Всё для сада, огорода и уютного загородного дома.</p></div>
    <div><b>Покупателям</b><Link to="/catalog">Каталог товаров</Link><Link to="/account">Личный кабинет</Link><Link to="/cart">Корзина</Link></div>
    <div><b>Контакты</b><span>8 (800) 555-35-35</span><span>hello@gardenshop.ru</span><span>Ежедневно, 9:00–20:00</span></div>
  </div><div className="footer-bottom">© 2026 Garden Shop. Учебный проект. <span>Создано с <Heart size={13}/> и заботой о природе</span></div></footer>;
}
