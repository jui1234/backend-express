const mongoose=require("mongoose");
const contactSchema= new mongoose.Schema({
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