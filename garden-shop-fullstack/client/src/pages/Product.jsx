import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
export default function Product() {
  const {id}=useParams(); const [product,setProduct]=useState(null); const [error,setError]=useState('');
  const {add}=useCart();
  useEffect(()=>{api.get(`/products/${id}`).then(r=>setProduct(r.data)).catch(()=>setError('Товар не найден.'));},[id]);
  if(error)return <main className="wrap page"><p className="error">{error}</p><Link to="/catalog">Вернуться в каталог</Link></main>;
  if(!product)return <main className="wrap page">Загрузка товара...</main>;
  return <main className="wrap page product-detail"><div className="detail-art" style={{background:product.color}}>{product.emoji}</div><div><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p>{product.description}</p><h2>{product.price.toLocaleString('ru-RU')} ₽</h2><p className="stock">На складе: {product.stock}</p><button className="button" disabled={!product.stock} onClick={()=>add(product)}>Добавить в корзину</button></div></main>;
}
