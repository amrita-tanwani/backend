const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require("../models/user.model")


async function registerUser(req,res){
    if (!req.body.name || !req.body.email || !req.body.password){
        res.json({
            error: true,
            message: 'required fields are missing'
        })
    }
    const passwordHash = await bcrypt.hash(req.body.password, 10)
    const user = User({
        name: req.body.name,
        email: req.body.email,
        password: passwordHash
    })
    await user.save()
    res.status(201).json({
        message: "user registered",
        user: user
    })
}
async function loginUser(req,res){
    const user = await User.findOne({email:req.body.email});
    if(!user){
         res.json({ message: "user not found, please register" })
    }
    const isPasswordMatched = await bcrypt.compare(req.body.password, User.password)
    if (isPasswordMatched){
        const token = jwt.sign({id : User._id}, process.env.JWT_Secret)
        res.cookie('token',token )
         res.status(200).json({ message: 'logged in successfull' });
    }
    res.json({ message: 'invalid credentials' })
    }

async function testCookie(req,res){
    const token = req.cookies['token'];
    if (token===null){
        res.status(401).json({ message: 'token not found' })
    };
    try{
        jwt.verify(token,process.env.JWT_Secret) 
        res.json({ message: 'token is valid' })
    } catch (e) {
        res.json({ message: 'invalid token' })
    }
    }

    
    



module.exports = {registerUser, loginUser, testCookie}

