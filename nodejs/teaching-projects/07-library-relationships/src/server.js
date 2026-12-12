// RELATIONAL DATA LESSON: members, books and loans demonstrate foreign keys and JOINs.
// Foreign-key enforcement must be enabled for each SQLite connection.
require("dotenv").config();const express=require("express"),sqlite3=require("sqlite3").verbose();const app=express();// Parse incoming JSON so handlers can safely read req.body.
// Add a payload limit in production to reduce oversized-body resource abuse.
app.use(express.json());// Open a local SQLite database; unlike arrays, rows persist after a process restart.
const db=new sqlite3.Database("./library-relations.db");
const run=(s,p=[])=>new Promise((r,j)=>db.run(s,p,function(e){e?j(e):r({id:this.lastID,changes:this.changes})})),all=(s,p=[])=>new Promise((r,j)=>db.all(s,p,(e,x)=>e?j(e):r(x)));
const wrap=f=>(q,s,n)=>Promise.resolve(f(q,s,n)).catch(n);
async function init(){await run("PRAGMA foreign_keys=ON");await run("CREATE TABLE IF NOT EXISTS members(id INTEGER PRIMARY KEY,name TEXT NOT NULL)");await run("CREATE TABLE IF NOT EXISTS books(id INTEGER PRIMARY KEY,title TEXT NOT NULL)");await run("CREATE TABLE IF NOT EXISTS loans(id INTEGER PRIMARY KEY,member_id INTEGER NOT NULL REFERENCES members(id),book_id INTEGER NOT NULL REFERENCES books(id),borrowed_at TEXT DEFAULT CURRENT_TIMESTAMP,returned_at TEXT)");}
app.post("/api/members",wrap(async(q,s)=>{if(!q.body?.name)return s.status(400).json({error:"NAME_REQUIRED"});const x=await run("INSERT INTO members(name) VALUES(?)" /* Use ? placeholders for user values; never concatenate input into SQL. */,[q.body.name]);s.status(201).json({data:{id:x.id,name:q.body.name}});}));
app.post("/api/books",wrap(async(q,s)=>{if(!q.body?.title)return s.status(400).json({error:"TITLE_REQUIRED"});const x=await run("INSERT INTO books(title) VALUES(?)" /* Use ? placeholders for user values; never concatenate input into SQL. */,[q.body.title]);s.status(201).json({data:{id:x.id,title:q.body.title}});}));
app.post("/api/loans",wrap(async(q,s)=>{const {memberId,bookId}=q.body||{};if(!Number.isInteger(memberId)||!Number.isInteger(bookId))return s.status(400).json({error:"MEMBER_ID_AND_BOOK_ID_REQUIRED"});const x=await run("INSERT INTO loans(member_id,book_id) VALUES(?,?)" /* Use ? placeholders for user values; never concatenate input into SQL. */,[memberId,bookId]);s.status(201).json({data:{id:x.id,memberId,bookId}});}));
app.get("/api/loans",wrap(async(q,s)=>s.json({data:await all("SELECT l.id,m.name AS member,b.title AS book,l.borrowed_at,l.returned_at FROM loans l JOIN members m ON m.id=l.member_id JOIN books b ON b.id=l.book_id ORDER BY l.id DESC")})));
app.use((e,q,s,n)=>{console.error(e);s.status(400).json({error:"RELATIONSHIP_OR_DATABASE_ERROR"});});
init().then(()=>app.listen(Number(process.env.PORT)||3000,()=>console.log("Library relationships API ready"))).catch(console.error);
