// import passport from "passport";
// import GoogleStrategy from "passport-google-oauth20";
// import GithubStrategy from "passport-github2";
// import User from "../models/User.js";

// passport.use(
//   new GoogleStrategy.Strategy(
//     {
//       clientID:process.env.GOOGLE_CLIENT_ID,
//       clientSecret:process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL:"/auth/google/callback"
//     },
//     async(accessToken,refreshToken,profile,done)=>{

//       let user = await User.findOne({googleId:profile.id});

//       if(!user){
//         user = await User.create({
//           googleId:profile.id,
//           email:profile.emails[0].value
//         });
//       }

//       done(null,user);
//     }
//   )
// );

// passport.use(
//   new GithubStrategy.Strategy(
//     {
//       clientID:process.env.GITHUB_CLIENT_ID,
//       clientSecret:process.env.GITHUB_CLIENT_SECRET,
//       callbackURL:"/auth/github/callback"
//     },
//     async(accessToken,refreshToken,profile,done)=>{

//       let user = await User.findOne({githubId:profile.id});

//       if(!user){
//         user = await User.create({
//           githubId:profile.id
//         });
//       }

//       done(null,user);
//     }
//   )
// );