const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const registerUser = asyncHandler(async(req, res)=>{
    const{username, email, password} = req.body;
    if(!username|| !email|| !password){
        res.status(400);
        throw new Error("All Fields are required");
    } 

    const userAvailable = await User.findOne({email});
    if(userAvailable){
        res.status(400);
        throw new Error("User already available");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed password: ", hashedPassword);
    const user = await User.create({
        username, 
        email,
        password:hashedPassword,
    })
    console.log(req.body);
    console.log("user created successfully")

    if(user){
       res.status(200).json({_id:user._id, email:user.email})
    }else{
    res.status(400);
    throw new Error("User data not valid")
    }
})

const loginUser = asyncHandler(async(req, res)=>{
    console.log("login route hit!")
          const{email, password} = req.body;
          if(!email || !password){
            res.status(400);
            throw new Error("All Fields are required")
          }

          const user = await User.findOne({email});
          if(!user){
            res.status(401);
            throw new Error("User not available");
          }

          const isMatch = await bcrypt.compare(password, user.password);
          if(!isMatch){
            res.status(401);
            throw new Error("Invalid Credentials");
          }
          console.log("Secret", process.env.SECRET_KEY);
            const token = jwt.sign({User_id: user._id,
                User_email: user.email,
                User_name: user.username},
                process.env.SECRET_KEY,
                {expiresIn:"15m"}
            )
          
    res.status(200).json({token});
});

const currentUser = asyncHandler(async(req,res)=>{
    res.status(200).json(req.user);
});

module.exports = {registerUser, loginUser, currentUser};