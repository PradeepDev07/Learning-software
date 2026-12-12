// SQLITE LESSON: demonstrates persistent storage and async database access in one small API.
// The compact style is intentional for the exercise; later projects can split this into layers.
require("dotenv").config();
const express=require("express"), sqlite3=require("sqlite3").verbose(), helmet=require("helmet"), morgan=require("morgan");
const app=express(); app.use(helmet()); // Parse incoming JSON so handlers can safely read req.body.
// Add a payload limit in production to reduce oversized-body resource abuse.
app.use(express.json()); app.use(morgan("dev"));
// Open a local SQLite database; unlike arrays, rows persist after a process restart.
const db=new sqlite3.Database("./library.db");
const run=(sql,p=[])=>new Promise((ok,no)=>db.run(sql,p,function(e){e?no(e):ok({id:this.lastID,changes:this.changes})}));
const all=(sql,p=[])=>new Promise((ok,no)=>db.all(sql,p,(e,r)=>e?no(e):ok(r)));
const get=(sql,p=[])=>new Promise((ok,no)=>db.get(sql,p,(e,r)=>e?no(e):ok(r)));
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
async function init(){await run("PRAGMA foreign_keys = ON");await run("CREATE TABLE IF NOT EXISTS books (id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,author TEXT NOT NULL,isbn TEXT NOT NULL UNIQUE,created_at TEXT DEFAULT CURRENT_TIMESTAMP)");}
app.get("/api/books",wrap(async(req,res)=>res.json({data:await all("SELECT * FROM books ORDER BY id DESC")})));
app.get("/api/books/:id",wrap(async(req,res)=>{const row=await get("SELECT * FROM books WHERE id = ?",[Number(req.params.id)]);if(!row)return res.status(404).json({error:"BOOK_NOT_FOUND"});res.json({data:row});}));
app.post("/api/books",wrap(async(req,res)=>{const {title,author,isbn}=req.body||{};if(![title,author,isbn].every(x=>typeof x==="string"&&x.trim()))return res.status(400).json({error:"TITLE_AUTHOR_ISBN_REQUIRED"});const result=await run("INSERT INTO books(title,author,isbn) VALUES(?,?,?)" /* Use ? placeholders for user values; never concatenate input into SQL. */,[title.trim(),author.trim(),isbn.trim()]);res.status(201).json({data:await get("SELECT * FROM books WHERE id=?",[result.id])});}));
app.use((err,req,res,next)=>{console.error(err);res.status(err.code==="SQLITE_CONSTRAINT"||String(err.message).includes("UNIQUE")?409:500).json({error:"REQUEST_FAILED"});});
const server=app.listen(Number(process.env.PORT)||3000,async()=>{try{await init();console.log("Library API ready");}catch(e){console.error(e);server.close();}});
