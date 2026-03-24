import express from "express";
import { getAllPosts, getPostById, createPost, updatePost, deletePost } from "./post.controller.js";
import { verifyToken } from "../../Middleware/verifyToken.js";

const postRoutes = express.Router();
postRoutes.get("/posts", getAllPosts);
postRoutes.get("/posts/:id", getPostById);
postRoutes.use(verifyToken);
postRoutes.post("/posts", createPost);
postRoutes.put("/posts/:id", updatePost);
postRoutes.delete("/posts/:id", deletePost);

export default postRoutes;