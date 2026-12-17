import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Sprout, ShoppingBag, UserRound, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const {count} = useCart();
  const {user, logout} = useAuth();
  const navigate = useNavigate();
  return <header className="site-header">
    <div className="topline">🌿 Всё для вашего сада — с заботой о природе</div>
    <div className="header-inner wrap">
      <Link to="/" className="brand"><span className="brand-icon"><Sprout/></span><span>garden<span className="brand-light">shop</span><small>РАСТЁМ ВМЕСТЕ</small></span></Link>
      <nav className="main-nav">
        <NavLink to="/">Главная</NavLink><NavLink to="/catalog">Каталог</NavLink><NavLink to="/about">О магазине</NavLink>
      </nav>
      <div className="header-actions">
        <Link to="/cart" className="header-link"><ShoppingBag size={19}/> Корзина <b className="cart-count">{count}</b></Link>
        {user ? <><Link to={user.role === 'admin' ? '/admin' : '/account'} className="header-link"><UserRound size={18}/>{user.name}</Link><button className="header-link plain" onClick={()=>{logout();navigate('/')}}><LogOut size={17}/></button></> : <Link to="/auth" className="header-link"><UserRound size={18}/> Войти</Link>}
      </div>
    </div>
  </header>;
}
