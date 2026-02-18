const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true, "user name is alredy exsist"],
        required:[true,"User name is required"]
    },
    email:{
        type:String,
        unique:[true, "email already exists"],
        required:[true, "email is required"]

    },
    password:{
        type:String,
        required:[true, "password is required"]
    },
    bio: String,
    profileImage:{
        type:String,
        default:"https://ik.imagekit.io/csakare/user.jpg"

    }
})

const userModle = mongoose.model("users", userSchema)

module.exports = userModle;