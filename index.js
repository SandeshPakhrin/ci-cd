
import express from 'express';

const app = express()

const PORT = 8080;

app.get("/",(req,res)=>{
    res.json({
        message:"Hello From the server"
    })
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})