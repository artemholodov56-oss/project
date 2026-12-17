import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
export default function ProductCard({product}) {
  const {add} = useCart();
  return <article className="product-card">
    <div className="product-art" style={{background:product.color || '#e9efe4'}}><span>{product.emoji || '🌱'}</span>{product.tag && <i>{product.tag}</i>}</div>
    <div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><div className="rating"><Star size={14} fill="#e6ad4e" stroke="#e6ad4e"/> {product.rating || '5.0'} <span>({product.reviews || 0})</span></div>
      <div className="product-buy"><b>{new Intl.NumberFormat('ru-RU').format(product.price)} ₽</b><button onClick={()=>add(product)} aria-label="Добавить в корзину"><ShoppingCart size={17}/></button></div>
      <p className="stock">В наличии: {product.stock} шт.</p>
    </div>
  </article>;
}
