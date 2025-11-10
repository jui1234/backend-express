const asyncHandler=require("express-async-handler")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")
const User=require("../models/userModel")

const registerUSer=asyncHandler(async(req,res,next)=>{
    const {username,email,password}=req.body;
    if(!username,!email,!password){
        const error=new Error("All fileds are required")
        error.statusCode=400;
        return next(error)
    }
    const userAvailable=await User.findOne({email});
    if(userAvailable){
        const error=new Error("User with this email already registered")
        error.statusCode=400;
        return next(error)
    }
    const hashedPassword=await bcrypt.hash(password,10)
    const registerUser=await User.create({
        username,email,password:hashedPassword
    })
    
    const {password:psw,...userData}=registerUser.toObject();
    if(registerUser){
        res.status(201).json({
            sucess:true,
            message:'User Register Sucessfully',
            userData
        })
    }
    else{
     res.status(400).json({
        sucess:false,
        message:'User data is not valid'
    })
    }
   
})

const loginUser=asyncHandler(async(req,res)=>{
     const {email,password}=req.body;
     if(!email || !password){
        res.status(400).json({
            sucess:false,
            message:"All fields are required"
        })
     }

     const userexists=await User.findOne({email});
     if(userexists && (await bcrypt.compare(password,userexists.password))){
        const accessToken =jwt.sign({
            user:{
                id:userexists._id,
                email:userexists.email,
            }
        },process.env.ACCESS_TOKEN_SECRET,{
            expiresIn:"15m"
        })
        res.status(200).json({
            sucess:true,
            message:"Login Sucessfully",
            user:{
                id:userexists._id,
                email:userexists.email,
                username:userexists.username,
                accessToken
            }
        })
     }
     else{
        res.status(401).json({
            sucess:false,
            message:"Email or Password is not valid"
        })
     }
})
const getUser=asyncHandler(async(req,res)=>{
    const userList=await User.find()
    res.status(200).json({sucess:true,
        message:'User List data Fetch Successfully',
        userList
    })
})

module.exports={registerUSer,getUser,loginUser}

