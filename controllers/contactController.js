const asyncHandler=require("express-async-handler")
const Contacts=require("../models/contactModel")
const getContact=asyncHandler(async(req,res)=>{
    const contactList=await Contacts.find();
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
        name,salary,email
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