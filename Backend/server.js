const express = require('express');
const mongoose =require('mongoose');
const cors =require('cors');
const User=require('./models/User');
const Job = require('./models/Job');
const app =express();
const jwt=require('jsonwebtoken');
const JWT_SECRET = "mysecretkey123";
const verifyToken = require('./middleware/authMiddleware');
const adminCheck = require('./middleware/adminMiddleware');
const jobRoutes = require('./routes/jobRoutes');
const adminRoutes = require('./routes/adminRoutes');
app.use(cors());
app.use(express.json());
app.use('/', jobRoutes);
app.use('/', adminRoutes);

mongoose.connect('mongodb://localhost:27017/jobportal')
.then(()=>{
    console.log('mongoDB Connected');
})
.catch((err)=>
{
    console.log(err);
});
 

app.get('/',(req,res)=>{
    res.send('server Running');
});


app.post('/register',async(req,res)=>
{
    try{
        const user=new User(req.body);
        await user.save();
        res.json({
           message: 'User Registered Successfully'
        });
    }
    catch(error)
    {
        res.status(500).json({
            message:error.message
        });
    }
});


app.post('/login',async(req,res)=>
{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email:email});
    if(!user)
   {
    return res.status(404).json({message:'User not fount'});
   } 

   if(user.password!==password)
   {
    return res .status(401).json({message:'invalid password'});
   }
   const token=jwt.sign(
    {
        id:user._id,role:user.role},
        JWT_SECRET,
        {expiresIn:'7d'}
    
   );
   res.json({
    message:'Login Successful',
    token:token,
    user:user
   });
}
catch(error){
    res.status(500).json({message:error.message});
}
});

app.listen(5000,()=>{
    console.log('server running on port 5000');
});
