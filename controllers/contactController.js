const getContact=((req,res)=>{
    res.status(200).json({message:'get listing api works'})
})

const createContact=((req,res)=>{
    console.log("req.body",req.body);
    res.status(201).json({message:"create api works"})
})

const getContactById=((req,res)=>{
    res.status(200).json({message:`get api workd for id :${req.params.id}`})
})

const updateContact=((req,res)=>{
    res.status(200).json({message:`update api for id :${req.params.id}`})
})

const deleteContact=((req,res)=>{
    res.status(200).json({message:`delete api for id :${req.params.id}`})
})

module.exports={getContact,createContact,getContactById,updateContact,deleteContact}