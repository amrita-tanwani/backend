const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email: {
        type: String,
        require: true,
        uniqued: true
  },
  password: {
    type: String,
        required: true
}
})

const User = mongoose.model('users',userSchema)

module.exports = User