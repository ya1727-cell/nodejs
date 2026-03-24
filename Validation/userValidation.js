import joi from "joi"
const userValidationSchema = joi.object({
    name: joi.string().min(3).max(10).required().messages({
        "string.min": "Name must be at least 3 characters long",
        "string.max": "Name must be at most 10 characters long",
        "any.required": "Name is required"
    }),
    email: joi.string().email().required().messages({
        "string.email": "Invalid email format",
        "any.required": "Email is required"
    }), 
    password: joi.string().required().pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9])[^\s]{8,16}$/).messages({
        "string.pattern.base": "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character",
        "any.required": "Password is required"
    })
})

export default userValidationSchema