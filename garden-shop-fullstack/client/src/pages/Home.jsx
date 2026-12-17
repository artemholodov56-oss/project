import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Leaf, Headphones } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
export default function Home() {
  const [products,setProducts] = useState([]);
  useEffect(()=>{api.get('/products').then(r=>setProducts(r.data.slice(0,4))).catch(()=>{});},[]);
  return <><section className="hero"><div className="wrap hero-content"><div><span className="eyebrow">ВАШ САД НАЧИНАЕТСЯ ЗДЕСЬ</span><h1>Создаём красоту<br/>вместе с <em>природой</em></h1><p>Всё необходимое для сада, огорода и уютного загородного дома — в одном месте.</p><Link to="/catalog" className="button">Перейти в каталог <ArrowRight size={17}/></Link></div><div className="hero-plant">🪴<span>🌿</span></div></div></section>
    <section className="benefits wrap">{[[Truck,'Бережная доставка','Привезём в удобное время'],[ShieldCheck,'Гарантия качества','Только проверенные товары'],[Leaf,'Эко-подход','Заботимся о природе'],[Headphones,'Помощь экспертов','Подскажем и поможем']].map(([Icon,title,desc])=><div key={title}><Icon/><b>{title}</b><small>{desc}</small></div>)}</section>
    <section className="section wrap"><div className="section-head"><div><span className="eyebrow">НАШ АССОРТИМЕНТ</span><h2>Популярные товары</h2><p>Всё, что нужно для вашего зелёного уголка</p></div><Link to="/catalog" className="more-link">Весь каталог <ArrowRight size={15}/></Link></div><div className="products-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>{products.length===0&&<p className="muted">Загружаем каталог или сервер пока не запущен.</p>}</section></>;
}
