const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())


app.get("/", (req,res)=>{
    res.send("API Running")
})

app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})
