import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Auth() {
  const [mode,setMode]=useState('login'); const [form,setForm]=useState({name:'',email:'',password:''}); const [error,setError]=useState('');
  const {login,register}=useAuth(); const navigate=useNavigate();
  const submit=async e=>{e.preventDefault();setError('');try{if(mode==='login')await login(form.email,form.password);else await register(form.name,form.email,form.password);navigate('/account')}catch(err){setError(err.response?.data?.message||'Не удалось выполнить запрос. Проверьте сервер.')}};
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><span className="eyebrow">GARDEN SHOP</span><h1>{mode==='login'?'Вход в аккаунт':'Регистрация'}</h1><div className="tabs"><button type="button" className={mode==='login'?'chosen':''} onClick={()=>setMode('login')}>Войти</button><button type="button" className={mode==='register'?'chosen':''} onClick={()=>setMode('register')}>Создать аккаунт</button></div>{mode==='register'&&<label>Имя<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>}<label>E-mail<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Пароль<input type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>{error&&<p className="error">{error}</p>}<button className="button full">{mode==='login'?'Войти':'Зарегистрироваться'}</button><p className="muted tiny">Учебный проект: данные аккаунта сохраняются на сервере.</p></form></main>;
}
