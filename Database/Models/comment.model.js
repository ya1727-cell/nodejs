import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 100
    },
    user: {
        type: mongoose.Types.ObjectId,
        ref: "User",  
        required: true
    },
    post: {
        type: mongoose.Types.ObjectId,
        ref: "Post",
        required: true
    }
}, { 
    timestamps: true ,
    versionKey: false
});

export default mongoose.model("Comment", commentSchema); 