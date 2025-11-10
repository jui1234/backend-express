const mongoose=require("mongoose");
const contactSchema= new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    name:{
        type:String,
        required:[true,"Please Enter The name"]
    },
    salary:{
        type:String,
        required:[true,"Please Enter The Salary "]
    },
    email:{
        type:String,
        required:[true,"Please Enter The Email"]
    }

},{
    timestamps:true,
})
const Contact=mongoose.model("Contact",contactSchema)
module.exports=Contact;