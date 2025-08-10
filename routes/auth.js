import express from 'express'
import jwt from "jsonwebtoken"
import bcrypt, { hash } from 'bcryptjs'
import dotenv from 'dotenv'
import User from "../models/user.js"
// import bcrypt from 'bcryptjs'

dotenv.config()

const authRoutes = express.Router();

authRoutes.post("/register", async (req, res)=>{
    try{
        const {username, email, password,age , height, role}= req.body
    if(!username || !email || !password ) return res.status(400).json('the username && password and email are required')

    const existinguser = await User.findOne({email})
    console.log(existinguser)
    if(existinguser) return res.status(400).json("the user is already exiting")
    if(role && !['admin', 'user'].includes(role)) return res.status(404).json('the option is not avilable ')
    // const hashed= await bcrypt.hash(password, 10)
    // console.log(hashed)
    const user= new User({username, email, password,age , height, role})
    await user.save()
    return res.status(201).json({mesaage: "The users is registeerd successfully", user})
    }catch(error){
        res.status(500).json({mesage: "Un expected error", error})
    }
})

authRoutes.post("/login", async( req ,res)=>{
    const {email, password} = req.body

    try{
        const user= await User.findOne({email})
        if(!user) return res.status(404).json({Message: "user is not found"})
        const isMatch= await bcrypt.compare(password, user.password)
        if(!isMatch) return res.status(404).json({message:"inccorect password"})

        const token = jwt.sign({id: user._id, username: user.username, role: user.role, age: user.age}, process.env.SECRET_KEY )

        return res.status(200).json({message:"the is succssfuly logedin", token})


    }catch(error){
        res.status(500).json({error: error.message})
    }
})
export default authRoutes