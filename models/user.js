import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    username: {type: String, required:true, minLength: 5},
    email: {type: String, required: true, },
    password:{type:String, required:true},
    age:Number,
    height:Number,
    role:{
        type:String,
        enum: ["admin", "user"], default: "user",
    }

})
 userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    try {
        const hashed = await bcrypt.hash(this.password, 10);
        this.password = hashed;
        next();
    } catch (err) {
        next(err);
    }
});
export default mongoose.model("User", userSchema)