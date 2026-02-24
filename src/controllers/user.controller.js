const User = require('../models/user.model')

async function getUsers(req,res){
    const users = await User.find()
    res.status(200).json({
        message: "users fetched",
        users: users
    })
}


async function postUser(req, res) {
    try {
        const { name, email, password } = req.body;

        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
}

async function updateUser(req,res){
    try{
   const  {id} = req.params;
   const{name,email,password} = req.body;
   const updatedUser = await User.findByIdAndUpdate(
    id,
    {name,email,password});
    if(!updatedUser){
          return res.status(404).json({ message: "User not found" });
        }
      res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });
    }
    catch(error){
        console.error(error);
        res.status(500).json({error:error.message})

    }

}


async function deleteUser (req,res){
try{
    const {id} = req.params
    const deletedUser = User.findByIdAndDelete(
        id
    )
    if(!deletedUser){
        return res.json({message: "User not found" })
    }
    res.json({message: "user deleted successfully"})
}
    catch(error){
        console.error(error);
        res.status(500).json({error:error.message})

    }
}




module.exports = { getUsers, postUser, updateUser , deleteUser }

