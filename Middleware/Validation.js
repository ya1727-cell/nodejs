import userValidationSchema from "../Validation/userValidation.js"
export const validation = (req, res, next) => {
    const userValidation = userValidationSchema.validate(req.body);
    if(userValidation.error){
        return res.status(422).json({message: userValidation.error.details[0].message});
    }
    next();
}