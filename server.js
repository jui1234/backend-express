const express=require('express');
const dotenv=require('dotenv');
const errorHandler = require('./middleware/errorHandler');
const { connectDb } = require('./config/dbconnected');

dotenv.config();

const app=express();

connectDb();

const port=process.env.PORT;
app.use(express.json());
app.use("/api/contacts",require('./routes/coutactRoute'))//it is use for middle
app.use("/api",require('./routes/userRoute'))//it is use for middle
app.use(errorHandler)

// app.get("/api/contacts",(req,res)=>{
//     res.status(200).json({message:"checking"});
// })

app.listen(port,()=>{
    console.log('Server is running on port',port)
});