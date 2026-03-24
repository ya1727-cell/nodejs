import { userModel } from "../..Database/Models/user.model.js";
const CheckEmail = async (req, res, next) => {
    let foundedUser = await userModel.findOne({email: req.body.email})
    if( req.url == "/register"){
        if(foundedUser){
            return res.status(400).json({message: "email already exists"});
        }
        next();
    }else{
        if(foundedUser){
            req.user = foundedUser
            next() 
        }else{
            return res.status(422).json({message: "invalid Data"});
        }
    } 
}

export default CheckEmail