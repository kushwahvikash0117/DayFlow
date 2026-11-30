import 'dotenv/config';
import express from 'express';import cors from 'cors';import morgan from 'morgan';
import connectDB from './config/db.js';import authRoutes from './routes/auth.js';import taskRoutes from './routes/tasks.js';import recurrenceRoutes from './routes/recurrences.js';
const app=express();app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));app.use(morgan('dev'));
app.get('/api/health',(req,res)=>res.json({ok:true,service:'DayFlow API'}));app.use('/api/auth',authRoutes);app.use('/api/tasks',taskRoutes);app.use('/api/recurrences',recurrenceRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Something went wrong.'});});
const port=process.env.PORT||5000;connectDB().then(()=>app.listen(port,()=>console.log(`DayFlow API running on ${port}`))).catch(e=>{console.error(e);process.exit(1);});
