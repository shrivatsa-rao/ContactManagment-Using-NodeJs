const jwt=require("jsonwebtoken")
const validatetoken=async(req,res,next)=>{
    let token;
    let authheader=req.headers.Authorization || req.headers.authorization

    if(authheader && authheader.startsWith("Bearer")){
        token=authheader.split(" ")[1];
        jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,(err,decoded)=>{
            if(err){
               return  res.status(401).json({message:"401 unauthorized"})
            }
            req.user=decoded.user
            console.log(req.user)
            next();
           
        })


    }
    else{
       return res.status(401).json({ message: "401 Unauthorized: No token" });
    }
}


module.exports=validatetoken