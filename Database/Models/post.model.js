import mongoose from "mongoose";
const PostSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        minLength: 3,
        maxLength: 20
    },
    content:{
        type:String,
        required: true,
        minLength: 3,
        maxLength: 20
    },
    createdBy:{
        type:mongoose.Types.ObjectId,
        ref: "User"
    }
});

export const postModel = mongoose.model("Post",PostSchema);