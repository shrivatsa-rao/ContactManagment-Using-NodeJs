const contact=require("../models/contactschema")

const mongoose = require("mongoose");


const getContact=async (req,res)=>{
    const cont=await contact.find({user_id:req.user.id})
    res.status(200).json(cont)
}


const createContact=async (req,res)=>{

    const {name,email,phone}=req.body
    if( !name|| !email || !phone )
    {
        res.status(400).json({message:"Enter all the fields"})
    }
    const con=await contact.create({
        name,
        email,
        phone,
        user_id:req.user.id
    })
    res.status(201).json(con)
}

const getContactbyId = async (req, res) => {
    const id=req.params.id
    if(!mongoose.Types.ObjectId.isValid(id))
    {
        res.status(400).json({"message":"Id not valid"})
    }
    const cont=await contact.findById(id)
    if(!cont)
    {
        return res.status(404).json({message:"contact Not Found"})
    }

    res.status(200).json(cont)
}
  




const updateContact=async (req,res)=>{

    const cont=await contact.findById(req.params.id)
    if(!cont){
        return res.status(404).json({message:"Not found"})
    }

    if(cont.user_id.toString()!==req.user.id){
        res.status(403).json({"message":"Not The Right Person to Access"})
    }

    const updated=await contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
    res.status(201).json(updated)
}



const deleteContact=async (req,res)=>{
   const  cont=await contact.findById(req.params.id)
    if(!cont){
        return res.status(404).json({message:"not found"})
    }


    if(cont.user_id.toString()!==req.user.id)
    {
       return res.status(403).json({"message":"Not the right person to access"})
    }

    await cont.deleteOne()
    res.status(201).json({message:"deleted"})
}



module.exports={getContact,createContact,updateContact,deleteContact,getContactbyId}