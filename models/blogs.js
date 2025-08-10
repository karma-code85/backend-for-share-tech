import mongoose from "mongoose";

const userBlog= new mongoose.Schema({
    title:{
        type:String,
        required:true,
        unique:true
    },
    content:{
    type:String,
        required:true
    },
    likes:{
        type:Number,
        default:0,

    },
    Comment:{
    type:String
    }
})

export default mongoose.model("Blogs", userBlog);
