const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({
    title: {type: String,require:true},
    description: String,

})
const note = mongoose.model("note",noteSchema)

module.exports = note