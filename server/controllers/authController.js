import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signup = async (req,res) => {

  console.log("Signup API called");
  console.log("Request body:", req.body);

  const {email,password} = req.body;

  const userExists = await User.findOne({email});

  if(userExists){
    console.log("User already exists");
    return res.status(400).json({message:"User exists"});
  }

  const hashed = await bcrypt.hash(password,10);

  console.log("Password hashed");

  const user = await User.create({
    email,
    password:hashed
  });

  console.log("User created:", user.email);

  res.json(user);
};


export const login = async (req,res) => {

  console.log("Login API called");
  console.log("Request body:", req.body);

  const {email,password} = req.body;

  const user = await User.findOne({email});

  if(!user){
    console.log("User not found");
    return res.status(400).json({message:"User not found"});
  }

  const match = await bcrypt.compare(password,user.password);

  if(!match){
    console.log("Wrong password");
    return res.status(400).json({message:"Wrong password"});
  }

  const token = jwt.sign(
    {id:user._id},
    process.env.JWT_SECRET,
    {expiresIn:"1h"}
  );

  console.log("JWT token generated");

  res.json({token});
};