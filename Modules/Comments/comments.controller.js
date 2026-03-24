import { postModel } from "../Database/Models/post.model.js";
import commentModel from "../Database/Models/comment.model.js";

// Get all comments 
const getMyComments = async (req, res) => {
    const myComments = await commentModel.find({ user: req.decoded._id }).populate("post").populate("user");
    res.status(200).json({ message: "My comments", data: myComments });
};

// Create comment
const createComment = async (req, res) => {
    const newComment = {
        content: req.body.content,
        user: req.decoded._id,   
        post: req.body.post      
    };
    const comment = await commentModel.create(newComment);
    res.status(201).json({ message: "Comment created", data: comment });
};

// Update 
const updateComment = async (req, res) => {
    const updatedComment = await commentModel.findOneAndUpdate(
        { _id: req.params.id, user: req.decoded._id },
        { content: req.body.content },
        { new: true }
    );
    if (!updatedComment) {
        return res.status(404).json({ message: "Comment not found or not authorized" });
    }
    res.status(200).json({ message: "Comment updated", data: updatedComment });
};

// Delete 
const deleteComment = async (req, res) => {
    const deletedComment = await commentModel.findOneAndDelete({
        _id: req.params.id,
        user: req.decoded._id
    });
    if (!deletedComment) {
        return res.status(404).json({ message: "Comment not found or not authorized" });
    }
    res.status(200).json({ message: "Comment deleted" });
};

export { getMyComments, createComment, updateComment, deleteComment };