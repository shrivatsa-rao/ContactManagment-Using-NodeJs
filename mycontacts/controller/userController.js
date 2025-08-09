const userschema = require("../models/userschema")


const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const registeruser=async(req,res)=>{
    const {username,email,password}=req.body;
    if(!username || !email || !password)
    {
        res.status(400).json({message:"Enter all the fields"})
        return;

    }

    const userexists=await userschema.findOne({email})
    if(userexists)
    {
        return res.status(400).json({message:"user already exists"})
    }

    const hashedpassword=await bcrypt.hash(password,10)


    const user=await userschema.create({
        username,
        email,
        password:hashedpassword
    })


    if(user)
    {
      res.status(200).json({_id:user.id,email:user.email})
    }
    else
    {
       res.status(400).json({message:"user not valid"})
    }

}




const loginuser=async(req,res)=>{

   const {email,password}=req.body
   if(!email || !password)
   {
    return res.status(400).json({message:"Email and password is required"})
   }

   const user=await userschema.findOne({email})

   if(!user)
   {
    return res.status(404).json({message:"user not found"})
   }

   const ismatch=await bcrypt.compare(password,user.password)

   if(!ismatch)
   {
    return res.status(401).json({message:"Invalid Token"})
   }


   const accesstoken=jwt.sign({

    user:{
        username:user.username,
        email:user.email,
        id:user._id
    },
   },
   process.env.ACCESS_TOKEN_SECRET,
   {
    expiresIn:"2m"
   }
)

return res.status(200).json({ accesstoken });
}



const currentuser=async(req,res)=>{
    res.json({message:"current"})
}

module.exports={registeruser,currentuser,loginuser}