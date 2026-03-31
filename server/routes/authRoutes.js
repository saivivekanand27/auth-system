import express from "express";
import passport from "passport";
import {signup,login} from "../controllers/authController.js";
import {verifyToken} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup",signup);
router.post("/login",login);

router.get("/dashboard",verifyToken,(req,res)=>{
  res.json({message:"Protected route"});
});

router.get(
  "/google",
  passport.authenticate("google",{scope:["profile","email"]})
);

router.get(
  "/google/callback",
  passport.authenticate("google",{session:false}),
  (req,res)=>{
    res.redirect("http://localhost:5173/dashboard");
  }
);

router.get(
  "/github",
  passport.authenticate("github",{scope:["user:email"]})
);

router.get(
  "/github/callback",
  passport.authenticate("github",{session:false}),
  (req,res)=>{
    res.redirect("http://localhost:5173/dashboard");
  }
);

export default router;