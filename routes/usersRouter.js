const express =require('express');
const router=express.Router();
const {registerUser,loginUser,logout}=require("../controllers/authController")
const isloggedIn =require("../middlewares/isLoggedIn");
// module.exports=router.get("/",(req,res)=>{
//     res.send("hey it's working");
// })

router.post("/register",registerUser);
router.post("/login",loginUser)
router.get("/logout",logout)
module.exports=router; 