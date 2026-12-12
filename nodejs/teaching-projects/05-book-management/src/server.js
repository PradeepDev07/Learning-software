// CRUD LESSON: demonstrates REST resource operations, pagination and parameterized SQLite queries.
// The ? placeholders keep client-supplied values separate from SQL syntax (SQL injection defence).
require("dotenv").config();const express=require("express"),sqlite3=require("sqlite3").verbose();const app=express();// Parse incoming JSON so handlers can safely read req.body.
// Add a payload limit in production to reduce oversized-body resource abuse.
app.use(express.json());// Open a local SQLite database; unlike arrays, rows persist after a process restart.
const db=new sqlite3.Database("./books.db");
const run=(s,p=[])=>new Promise((r,j)=>db.run(s,p,function(e){e?j(e):r({id:this.lastID,changes:this.changes})})),all=(s,p=[])=>new Promise((r,j)=>db.all(s,p,(e,x)=>e?j(e):r(x))),get=(s,p=[])=>new Promise((r,j)=>db.get(s,p,(e,x)=>e?j(e):r(x)));
const wrap=f=>(q,s,n)=>Promise.resolve(f(q,s,n)).catch(n);
async function init(){await run("CREATE TABLE IF NOT EXISTS books(id INTEGER PRIMARY KEY,title TEXT NOT NULL,author TEXT NOT NULL,isbn TEXT NOT NULL UNIQUE)");}
app.get("/api/books",wrap(async(q,s)=>{const page=Math.max(1,Number(q.query.page)||1),limit=Math.min(50,Math.max(1,Number(q.query.limit)||10));s.json({data:await all("SELECT * FROM books ORDER BY id LIMIT ? OFFSET ?",[limit,(page-1)*limit]),page,limit});}));
app.get("/api/books/:id",wrap(async(q,s)=>{const b=await get("SELECT * FROM books WHERE id=?",[Number(q.params.id)]);if(!b)return s.status(404).json({error:"BOOK_NOT_FOUND"});s.json({data:b});}));
app.post("/api/books",wrap(async(q,s)=>{const {title,author,isbn}=q.body||{};if(![title,author,isbn].every(v=>typeof v==="string"&&v.trim()))return s.status(400).json({error:"INVALID_BOOK"});const x=await run("INSERT INTO books(title,author,isbn) VALUES(?,?,?)" /* Use ? placeholders for user values; never concatenate input into SQL. */,[title.trim(),author.trim(),isbn.trim()]);s.status(201).json({data:await get("SELECT * FROM books WHERE id=?",[x.id])});}));
app.put("/api/books/:id",wrap(async(q,s)=>{const {title,author,isbn}=q.body||{};if(![title,author,isbn].every(v=>typeof v==="string"&&v.trim()))return s.status(400).json({error:"INVALID_BOOK"});const x=await run("UPDATE books SET title=?,author=?,isbn=? WHERE id=?",[title.trim(),author.trim(),isbn.trim(),Number(q.params.id)]);if(!x.changes)return s.status(404).json({error:"BOOK_NOT_FOUND"});s.json({data:await get("SELECT * FROM books WHERE id=?",[Number(q.params.id)])});}));
app.delete("/api/books/:id",wrap(async(q,s)=>{const x=await run("DELETE FROM books WHERE id=?",[Number(q.params.id)]);if(!x.changes)return s.status(404).json({error:"BOOK_NOT_FOUND"});s.status(204).end();}));
app.use((e,q,s,n)=>{console.error(e);s.status(String(e.message).includes("UNIQUE")?409:500).json({error:"REQUEST_FAILED"});});
init().then(()=>app.listen(Number(process.env.PORT)||3000,()=>console.log("Books CRUD API ready"))).catch(console.error);
