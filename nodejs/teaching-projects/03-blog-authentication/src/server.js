// AUTHENTICATION LESSON: registration hashes passwords; login verifies them; protected routes verify JWTs.
// Arrays are temporary demo storage: restarting the process clears users, unlike a real database.
require("dotenv").config();
const express=require("express"),bcrypt=require("bcryptjs"),jwt=require("jsonwebtoken"),helmet=require("helmet");
const app=express();app.use(helmet());// Parse incoming JSON so handlers can safely read req.body.
// Add a payload limit in production to reduce oversized-body resource abuse.
app.use(express.json());
const users=[];let nextId=1;
function auth(req,res,next){try{const h=req.headers.authorization||"";const token=h.startsWith("Bearer ")?h.slice(7):null;if(!token)return res.status(401).json({error:"AUTHENTICATION_REQUIRED"});req.user=jwt.verify(token,process.env.JWT_SECRET);next();}catch(e){return res.status(401).json({error:"INVALID_OR_EXPIRED_TOKEN"});}}
app.post("/api/auth/register",async(req,res)=>{try{const email=String(req.body?.email||"").trim().toLowerCase(),password=req.body?.password;if(!email.includes("@")||typeof password!=="string"||password.length<8)return res.status(400).json({error:"VALID_EMAIL_AND_8_CHAR_PASSWORD_REQUIRED"});if(users.some(u=>u.email===email))return res.status(409).json({error:"EMAIL_ALREADY_EXISTS"});const passwordHash=await bcrypt.hash(password,12) /* Salted, deliberately slow password hash; never store plaintext passwords. */;const user={id:nextId++,email,passwordHash};users.push(user);res.status(201).json({data:{id:user.id,email:user.email}});}catch(e){res.status(500).json({error:"INTERNAL_ERROR"});}});
app.post("/api/auth/login",async(req,res)=>{const email=String(req.body?.email||"").trim().toLowerCase(),password=req.body?.password;const user=users.find(u=>u.email===email);if(!user||!await bcrypt.compare(String(password||""),user.passwordHash))return res.status(401).json({error:"INVALID_CREDENTIALS"});const token=jwt.sign(/* signed claims let the API verify identity/role on later requests */{sub:user.id,email:user.email},process.env.JWT_SECRET,{expiresIn:"1h"});res.json({data:{token,tokenType:"Bearer",expiresIn:"1h"}});});
app.get("/api/me",auth,(req,res)=>res.json({data:{userId:req.user.sub,email:req.user.email}}));
app.listen(Number(process.env.PORT)||3000,()=>console.log("Blog Auth API ready"));
