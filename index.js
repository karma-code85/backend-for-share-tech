import express from "express"
import mongoose from "mongoose"
import dotenv from 'dotenv'
import authRoutes from "./routes/auth.js"
import cors from 'cors'
import blogs from "./models/blogs.js"
import blogRoute from "./routes/blogRoute.js";


const app = express()

app.use(express.json());
app.use(cors())

mongoose.connect("mongodb://localhost:27017/blog1").then(()=> console.log("Connected to the mongoDB sucessfully"))
.catch(err=> console.error(err))


app.use("/api/auth",authRoutes)
app.use('/api/blog', blogRoute)

app.listen(3000, ()=> console.log(`The server is running on port`, 3000))