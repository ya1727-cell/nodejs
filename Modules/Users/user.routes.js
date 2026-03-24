import express from "express";
import { createUser, deleteUser, getAllUsers, updateUser ,register , login, verifyAccount} from "./user.controller.js";
import CheckEmail from "../../Middleware/CheckEmail.js";
import hashPassword from "../../Middleware/HashPassword.js";
import { validation } from "../../Middleware/Validation.js";

const userRoutes = express.Router();
userRoutes.get("/users", getAllUsers);
userRoutes.post("/users", createUser);
userRoutes.put("/users/:id", updateUser);
userRoutes.delete("/users/:id", deleteUser);
userRoutes.post("/register",validation, CheckEmail,hashPassword, register);
userRoutes.post("/login",CheckEmail, login);
userRoutes.get("/verify/:email",verifyAccount);

export default userRoutes;
