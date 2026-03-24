import { postModel } from "../Database/Models/post.model.js";

// Get all posts
const getAllPosts = async (req, res) => {
    let posts = await postModel.find().populate("createdBy");
    res.status(200).json({
        message: "List of posts",
        data: posts
    });
};

// Get Post by id
const getPostById = async(req,res)=>{
    let id = req.params.id;
    let post = await postModel.findById(id);
    res.status(200).json({message:"post found", data:post})
};

// create new post
const createPost = async(req,res)=>{
    req.body.createdBy = req.decoded._id;
    let post = await postModel.insertMany(req.body);
    res.status(201).json({
        message:"Post created successfully",
        data:post
    });
}
// Update post
const updatePost = async(req,res)=>{
    let id = req.params.id;
    let updatedPost = await postModel.findByIdAndUpdate(id, req.body, {new:true});
    if(updatedPost == null){
        return res.status(404).json({message: "post not found"})
    }
    res.status(200).json({
        message:"Post updated successfully",
        data:updatedPost
    })
};

// Delete post
const deletePost = async(req,res)=>{
    let deletedPost = await postModel.findOneAndDelete({
        _id: req.params.id,
        createdBy: req.decoded._id 
    });
    if(!deletedPost){
        return res.status(404).json({message: "post not found or not authorized"});
    }
    res.status(200).json({message:"Post deleted successfully"});
}

export {getAllPosts, getPostById, createPost, updatePost, deletePost};