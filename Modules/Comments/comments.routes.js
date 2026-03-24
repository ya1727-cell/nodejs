import express from "express";
import { verifyToken } from "../../Middleware/verifyToken.js";
import { createComment, updateComment, deleteComment, getMyComments } from "./comments.controller.js";

const commentRoutes = express.Router();

commentRoutes.use(verifyToken);
commentRoutes.get("/comments", getMyComments);  
commentRoutes.post("/comments", createComment); 
commentRoutes.put("/comments/:id", updateComment); 
commentRoutes.delete("/comments/:id", deleteComment); 

export default commentRoutes;