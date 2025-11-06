const express=require('express');
const dotenv=require('dotenv');
dotenv.config();

const app=express();

const port=process.env.PORT;
app.use(express.json());
app.use("/api/contacts",require('./routes/coutactRoute'))//it is use for middle

// app.get("/api/contacts",(req,res)=>{
//     res.status(200).json({message:"checking"});
// })

app.listen(port,()=>{
    console.log('Server is running on port',port)
});