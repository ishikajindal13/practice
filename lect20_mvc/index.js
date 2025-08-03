const express=require('express');
const app=express();
const fs=require('fs');

const {mongoDBconnect}=require("./connection")
const {logreqres}=require("./middlewares/index");
const userRouter=require("./routes/user")
const PORT=8000;
//connection
mongoDBconnect("mongodb://127.0.0.1:27017/youtube-app-1").then(()=>console.log("mongodb successfully connected")).catch(()=>console.log("err in mongodb"));

//middlewares
app.use(express.urlencoded({extended:false})) // plug in -> form data ko body mein daalne ka kaam


app.use(logreqres("log.txt"));
  
//routes
app.use("/api/users",userRouter);


app.listen(PORT,()=>{console.log(`Server statred at port${PORT}`)})
