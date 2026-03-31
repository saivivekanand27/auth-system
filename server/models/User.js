import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: String,
  password: String,

  googleId: String,
  githubId: String
});

export default mongoose.model("User", userSchema);