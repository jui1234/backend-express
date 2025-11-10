const asyncHandler=require("express-async-handler")
const Contacts=require("../models/contactModel")
const getContact=asyncHandler(async(req,res)=>{
    const contactList=await Contacts.find({user_id:req.user.id});
    res.status(200).json(contactList)
})

const createContact=asyncHandler(async(req,res,next)=>{
    const {name,salary,email}=req.body;
    if(!name || !salary ||!email){ 
       const error =new Error('please fill the all the filed');
       error.statusCode=400;
       return next(error)
    }
    const contactCreate=await Contacts.create({
        name,salary,email,user_id:req.user.id
    })
    res.status(201).json({
        sucess:true,
        message:'Contact Created Successfully',
        contactCreate
    })
})

const getContactById=asyncHandler(async(req,res,next)=>{
    const contactGet=await Contacts.findById(req.params.id)
    if(!contactGet){
        const error=new Error("id not found")
        error.statusCode=404;
        return next(error)
    }
    res.status(200).json(contactGet)
})

const updateContact=asyncHandler(async(req,res,next)=>{
    const contactGet=await Contacts.findById(req.params.id)
    if(!contactGet){
        const error=new Error("ID Not Found")
        error.statusCode=404;
        return next(error)
    }
    if(contactGet.user_id.toString()!==req.user.id){
        res.status(403).json({
            sucess:false,
            message:"User don't have permission to update other user's contact"
        })
    }
    const contactUpdate=await Contacts.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.status(200).json({
        sucess:true,
        message:"Contact Updated Sucessfully",
        contactUpdate
    })
})

const deleteContact=asyncHandler(async(req,res,next)=>{
    const contactGet=await Contacts.findById(req.params.id)
    if(!contactGet){
        const error=new Error("ID Not Found")
        next(error)
    }

    if(contactGet.user_id.toString()!==req.user.id){
        res.status(403).json({
            sucess:false,
            message:"User don't have permission to delete other user's contact"
        })
    }

    const ContactDelete=await Contacts.findByIdAndDelete(
        req.params.id
    )
    res.status(200).json({
        sucess:true,
        message:'Contact Deleted Sucessfully',
        ContactDelete
    })
})

module.exports={getContact,createContact,getContactById,updateContact,deleteContact}