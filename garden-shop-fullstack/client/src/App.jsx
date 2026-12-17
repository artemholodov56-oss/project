import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import Admin from './pages/Admin';
import About from './pages/About';

export default function App(){
  return <><Header/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/catalog" element={<Catalog/>}/><Route path="/products/:id" element={<Product/>}/>
    <Route path="/cart" element={<Cart/>}/><Route path="/auth" element={<Auth/>}/><Route path="/about" element={<About/>}/>
    <Route path="/checkout" element={<Checkout/>}/><Route path="/account" element={<ProtectedRoute><Account/></ProtectedRoute>}/>
    <Route path="/admin" element={<ProtectedRoute admin><Admin/></ProtectedRoute>}/>
    <Route path="*" element={<main className="wrap page"><h1>Страница не найдена</h1></main>}/>
  </Routes><Footer/></>;
}
