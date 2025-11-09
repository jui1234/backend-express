const asyncHandler=require("express-async-handler")
const User=require("../models/userModel")

const registerUSer=asyncHandler(async(req,res)=>{
    const {name,email,password}=req.body;
    if(!name,!email,!password){
        const error=new Error("All fileds are required")
        error.statusCode=400;
        return next(error)
    }
    const registerUser=await User.create({
        name,email,password
    })
    res.status(201).json({
        sucess:true,
        message:'User Register Sucessfully',
        registerUser
    })
})
const getUser=asyncHandler(async(req,res)=>{
    const userList=await User.find()
    res.status(200).json({sucess:true,
        message:'User List data Fetch Successfully',
        userList
    })
})

module.exports={registerUSer,getUser}

