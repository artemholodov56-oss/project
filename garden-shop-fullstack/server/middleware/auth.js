import jwt from 'jsonwebtoken';
import db from '../database/db.js';

export function authRequired(req,res,next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({message:'Необходима авторизация'});
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'development_secret_change_me');
    const user = db.prepare('SELECT id,name,email,role FROM users WHERE id=?').get(payload.id);
    if (!user) return res.status(401).json({message:'Пользователь не найден'});
    req.user = user; next();
  } catch { return res.status(401).json({message:'Недействительный токен'}); }
}
export function adminRequired(req,res,next) {
  if (req.user?.role !== 'admin') return res.status(403).json({message:'Доступ только для администратора'});
  next();
}
