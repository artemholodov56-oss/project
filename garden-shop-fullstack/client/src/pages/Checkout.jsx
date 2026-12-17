import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
export default function Checkout() {
  const {items,total,clear}=useCart(); const {user}=useAuth(); const navigate=useNavigate();
  const [form,setForm]=useState({phone:'',address:'',delivery:'Курьер'}); const [error,setError]=useState('');
  const submit=async e=>{e.preventDefault();try{await api.post('/orders',{items:items.map(x=>({productId:x.id,quantity:x.quantity})),...form});clear();navigate('/account',{state:{success:true}})}catch(err){setError(err.response?.data?.message||'Не удалось оформить заказ')}};
  if(!items.length)return <main className="wrap page"><h1>Корзина пуста</h1><button className="button" onClick={()=>navigate('/catalog')}>В каталог</button></main>;
  if(!user)return <main className="wrap page"><h1>Для оформления заказа войдите в аккаунт</h1><button className="button" onClick={()=>navigate('/auth')}>Войти</button></main>;
  return <main className="wrap page"><h1>Оформление заказа</h1><form className="checkout-form" onSubmit={submit}><label>Телефон<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Адрес доставки<textarea required value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></label><label>Способ доставки<select value={form.delivery} onChange={e=>setForm({...form,delivery:e.target.value})}><option>Курьер</option><option>Самовывоз</option></select></label><h2>К оплате: {total.toLocaleString('ru-RU')} ₽</h2>{error&&<p className="error">{error}</p>}<button className="button">Подтвердить заказ</button><p className="muted tiny">Демонстрационный заказ. Реальная оплата не производится.</p></form></main>;
}
