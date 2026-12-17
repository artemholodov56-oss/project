import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import './database/db.js';

const app=express();
app.use(cors({origin:'http://localhost:5173'}));
app.use(express.json());
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'Garden Shop API'}));
app.use('/api/auth',authRoutes);
app.use('/api/products',productRoutes);
app.use('/api/orders',orderRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Внутренняя ошибка сервера'})});
const PORT=process.env.PORT||5000;
app.listen(PORT,()=>console.log(`Garden Shop API запущен: http://localhost:${PORT}`));
