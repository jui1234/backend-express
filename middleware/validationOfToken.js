const jwt=require("jsonwebtoken");
const asyncHandler=require("express-async-handler");
const validationToken=asyncHandler(async(req,res,next)=>{
    let token;
    const authheader=req.headers.Authorization || req.headers.authorization;
    if(authheader && authheader.startsWith("Bearer")){
        token=authheader.split(" ")[1];
        jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,(err,decoded)=>{
            if(err){
                res.status(401).json({
                    sucess:false,
                    message:"User is not authorized"
                })
            }
            req.user=decoded.user;
            next();
        }
    )
    }
    if(!token){
        res.status(401).json({
            sucess:false,
            message:"User is not authorized, no token found"
        })
    }
})

module.exports=validationToken