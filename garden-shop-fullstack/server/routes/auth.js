import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../database/db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();
const makeToken = user => jwt.sign({id:user.id}, process.env.JWT_SECRET || 'development_secret_change_me', {expiresIn:'7d'});
router.post('/register',(req,res)=>{
  const {name,email,password}=req.body;
  if(!name?.trim()||!email?.trim()||!password||password.length<6) return res.status(400).json({message:'Укажите имя, корректный email и пароль от 6 символов'});
  const normalized=email.trim().toLowerCase();
  if(db.prepare('SELECT id FROM users WHERE email=?').get(normalized)) return res.status(409).json({message:'Пользователь с таким email уже существует'});
  const result=db.prepare('INSERT INTO users (name,email,password) VALUES (?,?,?)').run(name.trim(),normalized,bcrypt.hashSync(password,10));
  const user={id:Number(result.lastInsertRowid),name:name.trim(),email:normalized,role:'user'};
  res.status(201).json({user,token:makeToken(user)});
});
router.post('/login',(req,res)=>{
  const {email,password}=req.body;
  const row=db.prepare('SELECT * FROM users WHERE email=?').get(String(email||'').trim().toLowerCase());
  if(!row||!bcrypt.compareSync(password||'',row.password)) return res.status(401).json({message:'Неверный email или пароль'});
  const user={id:row.id,name:row.name,email:row.email,role:row.role};
  res.json({user,token:makeToken(user)});
});
router.get('/me',authRequired,(req,res)=>res.json({user:req.user}));
export default router;
