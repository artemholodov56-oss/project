import { Router } from 'express';
import db from '../database/db.js';
import { authRequired, adminRequired } from '../middleware/auth.js';
const router=Router();
router.post('/',authRequired,(req,res)=>{
  const {items,phone,address,delivery='Курьер'}=req.body;
  if(!Array.isArray(items)||!items.length||!phone||!address)return res.status(400).json({message:'Заполните телефон, адрес и добавьте товары'});
  try {
    const create=db.transaction(()=>{
      let total=0; const normalized=[];
      for(const item of items){
        const product=db.prepare('SELECT * FROM products WHERE id=?').get(Number(item.productId));
        const quantity=Number(item.quantity);
        if(!product||!Number.isInteger(quantity)||quantity<1)throw new Error('Некорректный товар в заказе');
        if(product.stock<quantity)throw new Error(`Недостаточно товара «${product.name}» на складе`);
        total+=product.price*quantity; normalized.push({product,quantity});
      }
      const order=db.prepare('INSERT INTO orders (user_id,customer_name,phone,address,delivery,total) VALUES (?,?,?,?,?,?)')
        .run(req.user.id,req.user.name,phone,address,delivery,total);
      const insertItem=db.prepare('INSERT INTO order_items (order_id,product_id,product_name,price,quantity) VALUES (?,?,?,?,?)');
      const updateStock=db.prepare('UPDATE products SET stock=stock-? WHERE id=?');
      normalized.forEach(({product,quantity})=>{insertItem.run(order.lastInsertRowid,product.id,product.name,product.price,quantity);updateStock.run(quantity,product.id)});
      return Number(order.lastInsertRowid);
    });
    const id=create();res.status(201).json({message:'Заказ оформлен',orderId:id});
  } catch(error){res.status(400).json({message:error.message})}
});
router.get('/my',authRequired,(req,res)=>{
  const orders=db.prepare('SELECT * FROM orders WHERE user_id=? ORDER BY id DESC').all(req.user.id);
  const getItems=db.prepare('SELECT product_name,price,quantity FROM order_items WHERE order_id=?');
  res.json(orders.map(o=>({...o,items:getItems.all(o.id)})));
});
router.get('/',authRequired,adminRequired,(req,res)=>{
  const orders=db.prepare(`SELECT orders.*, users.email FROM orders JOIN users ON users.id=orders.user_id ORDER BY orders.id DESC`).all();
  res.json(orders);
});
router.patch('/:id/status',authRequired,adminRequired,(req,res)=>{
  const allowed=['Новый','В обработке','Отправлен','Завершён','Отменён'];
  if(!allowed.includes(req.body.status))return res.status(400).json({message:'Недопустимый статус'});
  const result=db.prepare('UPDATE orders SET status=? WHERE id=?').run(req.body.status,req.params.id);
  if(!result.changes)return res.status(404).json({message:'Заказ не найден'});
  res.json({message:'Статус заказа обновлён'});
});
export default router;
