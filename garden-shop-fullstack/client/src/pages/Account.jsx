import { useEffect,useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
export default function Account() {
  const {user}=useAuth(); const [orders,setOrders]=useState([]); const location=useLocation();
  useEffect(()=>{api.get('/orders/my').then(r=>setOrders(r.data)).catch(()=>{});},[]);
  return <main className="wrap page"><span className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</span><h1>Здравствуйте, {user?.name}!</h1>{location.state?.success&&<p className="success">Заказ успешно оформлен.</p>}<h2>История заказов</h2>{orders.length===0?<p className="muted">У вас пока нет заказов.</p>:<div className="table-scroll"><table><thead><tr><th>Заказ</th><th>Дата</th><th>Сумма</th><th>Статус</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td>#{o.id}</td><td>{new Date(o.created_at).toLocaleDateString('ru-RU')}</td><td>{o.total.toLocaleString('ru-RU')} ₽</td><td>{o.status}</td></tr>)}</tbody></table></div>}</main>;
}
