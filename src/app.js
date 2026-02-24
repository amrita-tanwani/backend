const express = require('express')
const dotenv = require("dotenv")
const userRouter = require(".//routes/user.route")
const authRouter = require("../src/routes/auth.route")
dotenv.config();
const app = express()
app.use(express.json())
app.use('/api/users', userRouter)
app.use('/api/users', authRouter)
module.exports = app