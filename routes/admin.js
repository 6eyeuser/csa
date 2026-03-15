const { Router } = require("express");
const {adminModel} = require("../db");
const adminRouter = Router();


adminRouter.post("/signup",function(req,res){
       
       const { email,password,firstName,lastName} = req.body;

               adminModel.create({
              email: email,
              password:password,
              firstName: firstName,
              lastName: lastName 
       })


       res.json({
        message : "signup endpoint"
       })
})
adminRouter.post("/signin",function(req,res){
       res.json({
        message : "signin endpoint"
       })
})
adminRouter.post("/course",function(req,res){
       res.json({
        message : "courses endpoint"
       })
})

adminRouter.put("/course",function(req,res){
       res.json({
        message : "courses endpoint"
       })
})
adminRouter.get("/course",function(req,res){
       res.json({
        message : "courses endpoint"
       })
})

module.exports = {
    adminRouter: adminRouter
}