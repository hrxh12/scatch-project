const express=require("express");
const router=express.Router();
const authController = require("../controllers/authController");
const isLoggedIn = require("../middlewares/isLoggedIn");
const productModel=require("../models/product-model");
const userModel = require("../models/user-model");
router.get("/", (req, res) => {
  let error =req.flash("error");
  res.render("index",{error,loggedin: false});
  });

router.get("/shop",isLoggedIn, async (req , res)=>{
  let products=await productModel.find();
  let success=req.flash("success");
  res.render("shop",{products,success});

});

router.get("/cart",isLoggedIn, async (req , res)=>{
  let user = await userModel
  .findOne({email: req.user.email})
  .populate("cart");
 const bill=(Number(user.cart[0].price)+20)-Number(user.cart[0].discount);
  // console.log(user.cart);
  res.render("cart",{user,bill});

}); 

router.get("/addtocart/:id",isLoggedIn, async (req , res)=>{
 let user= await userModel.findOne({email:req.user.email});
 user.cart.push(req.params.id);
 await user.save();
 req.flash("success","Added to cart");
 res.redirect("/shop");
}); 
router.get("/logout", isLoggedIn, authController.logout);
module.exports=router;