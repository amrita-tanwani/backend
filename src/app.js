const express = require('express')
const note = require("./models/models.note")

const app = express()
app.use(express.json())

app.post("/notes",async(req,res)=>{
    const data = req.body
    await note.create({title:data.title,description: data.description})
    res.status(201).json({
        message:"data added successfully"
    })


})
app.get("/notes",async(req,res)=>{
   const notes = await note.find()
   res.status(200).json({
    message:"notes fetched successfully",
    note: notes
   })
})
app.delete("/notes/:id",async(req,res)=>{
    const id =  req.params.id
    await note.findByIdAndDelete(id)
    res.status(204).json({
        message:"note delete successfully"
    })


})
app.patch("/notes/:id",async(req,res)=>{
    const data = req.body
    const id =  req.params.id
    await note.findByIdAndUpdate(id , {description:data.description})
    const updatedData = await note.findOne({_id:id})
    res.status(200).json({
        message:"note update successfully",
        note: updatedData


    })
})

module.exports=app

