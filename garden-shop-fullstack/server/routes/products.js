import { Router } from 'express';
import db from '../database/db.js';
import { authRequired, adminRequired } from '../middleware/auth.js';
const router=Router();
router.get('/',(req,res)=>{
  const {category,search}=req.query;
  let sql='SELECT * FROM products WHERE 1=1'; const params=[];
  if(category){sql+=' AND category=?';params.push(category)}
  if(search){sql+=' AND name LIKE ?';params.push(`%${search}%`)}
  sql+=' ORDER BY id DESC';
  res.json(db.prepare(sql).all(...params));
});
router.get('/:id',(req,res)=>{
  const product=db.prepare('SELECT * FROM products WHERE id=?').get(req.params.id);
  if(!product)return res.status(404).json({message:'Товар не найден'});
  res.json(product);
});
router.post('/',authRequired,adminRequired,(req,res)=>{
  const {name,category,price,stock=0,description='',emoji='🌱',color='#e9efe4'}=req.body;
  if(!name||!category||!Number.isFinite(Number(price))||Number(price)<=0)return res.status(400).json({message:'Проверьте название, категорию и цену'});
  const result=db.prepare('INSERT INTO products (name,category,price,stock,description,emoji,color) VALUES (?,?,?,?,?,?,?)').run(name,category,Number(price),Math.max(0,Number(stock)||0),description,emoji,color);
  res.status(201).json(db.prepare('SELECT * FROM products WHERE id=?').get(result.lastInsertRowid));
});
router.delete('/:id',authRequired,adminRequired,(req,res)=>{
  const result=db.prepare('DELETE FROM products WHERE id=?').run(req.params.id);
  if(!result.changes)return res.status(404).json({message:'Товар не найден'});
  res.json({message:'Товар удалён'});
});
export default router;
