const express=require("express")
const validatetoken=require("../middleware/ValidateToken")

const router=express.Router()

const {registeruser, currentuser, loginuser}=require("../controller/userController")

router.post("/register",registeruser)

router.post("/login",loginuser)

router.get("/current",validatetoken,currentuser)


module.exports=router;