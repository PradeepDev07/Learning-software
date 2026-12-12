// VALIDATION LESSON: Zod defines the input contract and returns normalized, trusted data.
// Strict schemas reject unknown fields so clients cannot silently smuggle extra properties.
require("dotenv").config();const express=require("express"),{z}=require("zod");const app=express();// Parse incoming JSON so handlers can safely read req.body.
// Add a payload limit in production to reduce oversized-body resource abuse.
app.use(express.json());const students=[];let id=1;
const schema=z.object({name:z.string().trim().min(2).max(80),email:z.string().trim().email().transform(v=>v.toLowerCase()),age:z.number().int().min(16).max(100),course:z.enum(["CS","IT","ECE"])}).strict();
function validate(schema){return(req,res,next)=>{const result=schema.safeParse(req.body);if(!result.success)return res.status(400).json({error:"VALIDATION_FAILED",details:result.error.issues.map(x=>({field:x.path.join("."),message:x.message}))});req.validatedBody=result.data;next();};}
app.post("/api/students",validate(schema),(req,res)=>{if(students.some(x=>x.email===req.validatedBody.email))return res.status(409).json({error:"EMAIL_EXISTS"});const student={id:id++,...req.validatedBody};students.push(student);res.status(201).json({data:student});});
app.get("/api/students",(req,res)=>res.json({data:students}));
app.listen(Number(process.env.PORT)||3000,()=>console.log("Validation API ready"));
