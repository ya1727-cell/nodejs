import { userModel } from "../Database/Models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendEmail from "../../Email/email.js";
import { handleError } from "../../Middleware/HandleError.js";
const getAllUsers = async(req, res) => {
    let users = await userModel.find();
    res.json({message: "list Users", data: users});
}
// create user
const createUser =  async(req,res) => {
    let addedUser = await userModel.insertMany(req.body);
    res.status(201).json({message: "created user"});
}

// update user
const updateUser = async (req,res) => {
    let updatedUser = await userModel.findByIdAndUpdate(req.params.id, req.body, {new: true});
    if(updatedUser == null){
        return res.status(404).json({message: "user not found"});
    }
    res.json({message: "updated user", data: updatedUser});
}

// delete user
const deleteUser = async  (req,res) => {
    const id = req.params.id
    let deletedUser = await userModel.findByIdAndDelete(id) ;
    if(deletedUser == null){
        return res.status(404).json({message: "user not found"});
    }
    res.json({message: "deleted User"});
}

// register
const register = handleError( async (req, res) => {
    const registeredUser = await userModel.insertMany(req.body)
    sendEmail(req.body.email)
    registeredUser[0].password = undefined
    res.status(201).json({message: "Registered User", data: registeredUser})
})

// login
const login =handleError( async(req, res) => {
        let checkPassword =await bcrypt.compareSync(req.body.password, req.user.password)
        if(!checkPassword){
            return res.status(422).json({message: "invalid Data"})
        }
        if(req.user.isConfirmed  == false){
            return res.status(400).json({message: "Account is not verified"})
        }
        let token = jwt.sign({_id: req.user._id, email:req.user.email, role: req.user.role}, "iti")
        res.status(200).json({message: "Login User", data: req.user, token: token})
    }
)

const verifyAccount =  (req, res) => {
    jwt.verify(req.params.email, "myEmail", async (err, decoaded) => {
        if(err){
            return res.status(400).json({message: "invalid token"})
        }
        await userModel.findOneAndUpdate({email: decoaded}, {isConfirmed: true})
        res.send("Account is verified")
    })

}

export {createUser, deleteUser,getAllUsers, updateUser , register, login, verifyAccount}
