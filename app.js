import express from "express";
 import { connection } from "./Database/DB_Connection.js";
import postRoutes from "./Modules/Posts/post.routes.js";
import userRoutes from "./Modules/Users/user.routes.js";
import commentRoutes from "./Modules/Comments/comments.routes.js";

const app = express();
app.use(express.json());
app.use(userRoutes);
app.use(postRoutes);
app.use(commentRoutes);
connection;

app.listen(3000,(err)=>{
    if(err){
        return err;
    }
    console.log("Server is running on port 3000");
});

