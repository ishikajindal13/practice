const express=require('express');
const app=express();
const urlroute=require("./routes/url.js");
const {mongoDBconnect}=require("./connection");
const url=require("./models/user");
const staticrouter=require("./routes/staticRouter.js") // all frontend things are named as static 
// const { findByIdAndUpdate } = require('./models/user.js');

const path=require('path');


mongoDBconnect("mongodb://127.0.0.1:27017/short-url").then(()=>console.log("mongodb successfully connected")).catch(()=>console.log("err in mongodb"));
app.set('view engine','ejs'); // 
app.set('views',path.resolve('./views'))

app.use(express.json());
app.use(express.urlencoded({extended:false})); // form ka dat ais supported
// // this is adding frontend wla aprt
// app.get("/test",async(req,res)=>{
//     const allurls=await url.find({});
//     return res.render('home',{
//         urls:allurls,
//     });
// })

// this is adding frontend wla aprt
// app.get("/test",async(req,res)=>{
//     const allurls=await url.find({});
//     return res.end(`
//         <html>
//         <head></head>
//         <body>
//         <ol>
//         ${allurls.map(url=>`<li>${url.shortid} - ${url.redirecturl} - ${url.visithistory.length} </li>`).join(' ')};
//         </ol>
//         </body>
//         </html>
//         `)
// })
app.use('/url',urlroute);
app.use("/",staticrouter);
app.get("/url/:shortid",async(req,res)=>{
const shortid=req.params.shortid;
const entry=await url.findOneAndUpdate({
    shortid,
},{$push:{
    visithistory:{timestamp:Date.now()},
}})
res.redirect(entry.redirecturl);
})

app.delete("/url/:shortid",async(req,res)=>{
    const shortid=req.params.shortid;
   await url.findOneAndDelete(shortid);
   return res.json({status:"successful deleted"});
})
app.get("/analytics/:shortid",urlroute);
const PORT=8001;
app.listen(PORT,()=>console.log("server started"));