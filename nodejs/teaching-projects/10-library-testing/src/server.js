// TESTABLE APP: exporting app without always listening lets Supertest exercise HTTP behaviour.
// Keeping startup behind require.main === module prevents tests from opening a real port.
const express=require("express");const app=express();// Parse incoming JSON so handlers can safely read req.body.
// Add a payload limit in production to reduce oversized-body resource abuse.
app.use(express.json());const books=[];let nextId=1;
app.get("/api/health",(q,s)=>s.json({status:"ok"}));
app.get("/api/books",(q,s)=>s.json({data:books}));
app.post("/api/books",(q,s)=>{const {title,author}=q.body||{};if(typeof title!=="string"||!title.trim()||typeof author!=="string"||!author.trim())return s.status(400).json({error:"TITLE_AND_AUTHOR_REQUIRED"});const book={id:nextId++,title:title.trim(),author:author.trim()};books.push(book);s.status(201).json({data:book});});
app.use((q,s)=>s.status(404).json({error:"ROUTE_NOT_FOUND"}));
if(require.main===module){app.listen(Number(process.env.PORT)||3000,()=>console.log("Testing example API ready"));}
module.exports=app;
