const jwt=require('jsonwebtoken');
const JWT_SECRET = "mysecretkey123";
const verifyToken=(req,res,next)=>
{
try{
    const authHeader=req.headers?.authorization;
    if(!authHeader)
    {
        return res.status(401).json({message:"no token provided"});
    }
    const token =authHeader.split(" ")[1];
       if (!token) {
      return res.status(401).json({ message: "Invalid token format" });
    }
    const decoded=jwt.verify(token,JWT_SECRET);
        req.user=decoded;
        next(); 
}
    catch(err)
    {
        return res.status(401).json({message:"Invalid token"});
    }
};

module.exports=verifyToken;