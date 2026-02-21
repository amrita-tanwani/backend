const mongoose = require('mongoose')
async function connectDB(){
    await mongoose.connect("mongodb+srv://amrita:amrita123@cluster0.egj1qy4.mongodb.net/notes")
}
module.exports = connectDB