import express from 'express'
// import jwt from "jsonwebtoken"
// import bcrypt, { hash } from 'bcryptjs'
// import dotenv from 'dotenv'
import blogs from '../models/blogs.js'
import authMiddleware from '../middleware/authMiddle.js'

const blogRoute = express.Router();

blogRoute.post("/create", authMiddleware, async (req, res)=>{
   try{
    const blog= new blogs({
        ...req.body
    })
    await blog.save()
    res.status(201).json({message:'blog published successfully', blog})
   }catch{
    res.status(404).json("something want wrong")

   }
})
blogRoute.get("/blog", async(req, res)=>{
    try{
        const blog=await blogs.find()
        res.status(200).json(blog)
    }catch(err){
        res.status(500).json({mesagge:"blog not found", err})
    }
})
blogRoute.get("/get/:id", async(req, res)=>{
    try{
        const blog=await blogs.findById(req.params.id)
        if(!blog) return res.status(404).json({error:'blog is not found'})
        res.status(200).json(blog)
    }catch(err){
        res.status(500).json({message:'blog did not found', err})
    }
})
blogRoute.put("/update/:id", async( req, res)=>{
    try{
        const blog= await blogs.findByIdAndUpdate(req.params.id,req.body, {new:true} )
        if(!blog) return res.status(404).json({error:'blog is not found'})
        res.status(200).json(blog)
        // user update successfully
    }catch(err){
        res.status(500).json({message:"can not update the user", err})
    }
})
blogRoute.delete("/delete/:id", async(req, res)=>{
    try{
        const blog=await blogs.findByIdAndDelete(req.params.id)
        if(!blog) return res.status(404).json({error:'blog is not found'})
        res.json({message:'blog deleted'})
    }catch{
        res.status(500).json({message:"can not update the user", err})
    }
})
export default blogRoute