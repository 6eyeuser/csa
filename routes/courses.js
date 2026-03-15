const { Router } =require("express");

const courseRouter = Router();


courseRouter.post("/purchase",function(req,res){
       res.json({
        message : "mycourses endpoint"
       })
})
courseRouter.get("/preview",function(req,res){
       res.json({
        message : "mycourses endpoint"
       })
})
module.exports = {
    courseRouter: courseRouter
}

