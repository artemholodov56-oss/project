import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
export default function Catalog() {
  const [products,setProducts]=useState([]); const [category,setCategory]=useState('Все'); const [query,setQuery]=useState('');
  const [error,setError]=useState('');
  useEffect(()=>{api.get('/products').then(r=>setProducts(r.data)).catch(()=>setError('Не удалось загрузить товары. Проверьте, запущен ли сервер.'));},[]);
  const categories=['Все',...new Set(products.map(p=>p.category))];
  const filtered=products.filter(p=>(category==='Все'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));
  return <main className="wrap page"><span className="eyebrow">ВЫБИРАЙТЕ ЛУЧШЕЕ</span><h1>Каталог товаров</h1><div className="catalog-tools"><label className="search"><Search size={18}/><input placeholder="Поиск товаров..." value={query} onChange={e=>setQuery(e.target.value)}/></label><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></div>{error&&<p className="error">{error}</p>}<div className="products-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>{!error&&filtered.length===0&&<p className="muted">Товары не найдены.</p>}</main>;
}
