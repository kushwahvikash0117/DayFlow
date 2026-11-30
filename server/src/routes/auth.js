import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import protect from '../middleware/auth.js';
const router = Router();
const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
router.post('/register', async (req,res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) return res.status(400).json({message:'Name, email and a password of at least 8 characters are required.'});
    if (await User.findOne({email})) return res.status(409).json({message:'An account with this email already exists.'});
    const user = await User.create({name,email,password:await bcrypt.hash(password,12)});
    res.status(201).json({token:tokenFor(user._id), user:{id:user._id,name:user.name,email:user.email,workdayStart:user.workdayStart,workdayEnd:user.workdayEnd}});
  } catch(e) { res.status(500).json({message:e.message}); }
});
router.post('/login', async (req,res) => {
  try {
    const user = await User.findOne({email:req.body.email});
    if (!user || !(await bcrypt.compare(req.body.password || '',user.password))) return res.status(401).json({message:'Email or password is incorrect.'});
    res.json({token:tokenFor(user._id),user:{id:user._id,name:user.name,email:user.email,workdayStart:user.workdayStart,workdayEnd:user.workdayEnd}});
  } catch(e) { res.status(500).json({message:e.message}); }
});
router.get('/me',protect,(req,res)=>res.json({user:req.user}));
router.patch('/me',protect,async(req,res)=>{ const user=await User.findByIdAndUpdate(req.user._id,{$set:{workdayStart:req.body.workdayStart,workdayEnd:req.body.workdayEnd,dailyAvailableMinutes:req.body.dailyAvailableMinutes}},{new:true}).select('-password'); res.json({user}); });
export default router;
