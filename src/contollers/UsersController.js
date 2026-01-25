import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
    try{
        const users = await User.find()
        res.status(200).json(users);
    }catch (error){
        console.error("error in getAllUsers controller");
        res.status(500).json({ message: "internal server error" });
    }
};

export const getUserById =  async (req, res) =>{
    try{
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({message: "User not found"}) 
      res.status(200).json(user)
    }catch(error){
        console.error("error in getUserById controller");
    res.status(500).json({ message: "internal server error" });
    }
};

export const createUser =  async (req, res) =>{
    try{
        const { firstName, lastName, email,phone, userName, password } = req.body
        const user = new User({firstName, lastName, email, phone, userName, password});

        const createdUser = await user.save();
        res.status(201).json(createdUser)

    }catch(error){
        console.error("error in createUser controller");
    res.status(500).json({ message: "internal server error" });
    }
};

export const upadateUser = async (req, res) => {
    try{
        const { firstName, lastName, email,phone, userName, password } = req.body;
        const updatedUser = await User.findByIdAndUpdate(req.params.id, {firstName, lastName, email,phone, userName, password}, {
      new: true
    });
    if(!updatedUser) return res.status(404).json({message:"User not found"})
    res.status(200).json(updatedUser);

    }catch(error){
        console.error("error in updateUser controller");
    res.status(500).json({ message: "internal server error" });
    }
};

export const deleteUser = async (req, res) =>{
    try{
        const deletedUser = await User.findByIdAndDelete(req.params.id)
        if(!deletedUser) return res.status(404).json({message:"User not found"});
    res.status(200).json({message:"User deleted successfully"})
    }catch(error){
        console.error("error in deleteNote controller");
    res.status(500).json({ message: "internal server error" });
    }
};