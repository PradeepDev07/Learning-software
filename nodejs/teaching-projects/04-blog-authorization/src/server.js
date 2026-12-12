// AUTHORIZATION LESSON: authentication identifies the caller; role and ownership checks decide access.
// In-memory users/posts keep focus on policy; persist them in a database in real applications.
require("dotenv").config();
const express=require("express"),bcrypt=require("bcryptjs"),jwt=require("jsonwebtoken");
const app=express();// Parse incoming JSON so handlers can safely read req.body.
// Add a payload limit in production to reduce oversized-body resource abuse.
app.use(express.json());const users=[];const posts=[];let uid=1,pid=1;
(async()=>{users.push({id:uid++,email:"admin@example.com",role:"admin",hash:await bcrypt.hash("AdminPass123!",10) /* Salted, deliberately slow password hash; never store plaintext passwords. */},{id:uid++,email:"author@example.com",role:"author",hash:await bcrypt.hash("AuthorPass123!",10) /* Salted, deliberately slow password hash; never store plaintext passwords. */});})();
app.post("/api/login",async(req,res)=>{const u=users.find(x=>x.email===String(req.body?.email||"").toLowerCase());if(!u||!await bcrypt.compare(String(req.body?.password||""),u.hash))return res.status(401).json({error:"INVALID_CREDENTIALS"});res.json({data:{token:jwt.sign(/* signed claims let the API verify identity/role on later requests */{sub:u.id,role:u.role},process.env.JWT_SECRET,{expiresIn:"1h"})}});});
function authenticate(req,res,next){try{const token=(req.headers.authorization||"").replace(/^Bearer /,"");if(!token||token===req.headers.authorization)throw Error();req.user=jwt.verify(token,process.env.JWT_SECRET);next();}catch{return res.status(401).json({error:"UNAUTHENTICATED"});}}
const allowRoles=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({error:"FORBIDDEN"});
app.post("/api/posts",authenticate,allowRoles("admin","author"),(req,res)=>{const title=String(req.body?.title||"").trim();if(!title)return res.status(400).json({error:"TITLE_REQUIRED"});const p={id:pid++,title,authorId:req.user.sub};posts.push(p);res.status(201).json({data:p});});
app.delete("/api/posts/:id",authenticate,(req,res)=>{const p=posts.find(x=>x.id===Number(req.params.id));if(!p)return res.status(404).json({error:"POST_NOT_FOUND"});if(req.user.role!=="admin"&&p.authorId!==req.user.sub)return res.status(403).json({error:"FORBIDDEN"});posts.splice(posts.indexOf(p),1);res.status(204).end();});
app.listen(Number(process.env.PORT)||3000,()=>console.log("Authorization API ready"));
