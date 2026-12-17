import { createContext, useContext, useMemo, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const add = product => setItems(old => {
    const found = old.find(x => x.id === product.id);
    return found ? old.map(x => x.id === product.id ? {...x, quantity: x.quantity + 1} : x) : [...old, {...product, quantity: 1}];
  });
  const change = (id, quantity) => setItems(old => old.map(x => x.id === id ? {...x, quantity: Math.max(1, quantity)} : x));
  const remove = id => setItems(old => old.filter(x => x.id !== id));
  const clear = () => setItems([]);
  const total = useMemo(() => items.reduce((sum, x) => sum + x.price * x.quantity, 0), [items]);
  const count = items.reduce((sum, x) => sum + x.quantity, 0);
  return <CartContext.Provider value={{items, add, change, remove, clear, total, count}}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
