import express from "express"

const app=express()
app.get("/s",(req,res)=>{
    res.send("agro")
})
app.get("/ch",(req,res)=>{
    res.send("agroconnect")
})




app.listen(8000,()=>{
    console.log("server is running")
})