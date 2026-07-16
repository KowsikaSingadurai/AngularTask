const express=require('express');
const router=express.Router();
const User=require('../models/User');
const verifyToken = require('../middleware/authMiddleware');
const adminCheck = require('../middleware/adminMiddleware');

router.post('/admin/create-user',verifyToken,adminCheck,
    async(req,res)=>{
        try{
            const user=new User({
                name:req.body.name,
                email:req.body.email,
                password:req.body.password,
                role:req.body.role
            });
             await user.save();
            res.json({
                message:'user created'
            });

        }catch(err){
            res.status(500).json({
                message:err.message
            });
        }

        }
    
);
module.exports=router;