const express=require('express');
const app=express();
const fs=require('fs');

const mongoose=require('mongoose');


const PORT=8000;


// CONNEcTION

mongoose
.connect("mongodb://127.0.0.1:27017/youtube-app-1")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log("Mongo error",err))
// Schema

const userSchema= new mongoose.Schema({
    first_name:{
      type:String,
      required:true, // nescessary field
    },
    last_name:{
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true, // no same entry 
    },
    job_title:{
        type:String,
    },
    gender:{
        type:String
    }
},{timestamps:true})// this timestamp gives createdat and updatedat in mongodb data

// MODEL 

const User=mongoose.model('user',userSchema);


app.use(express.urlencoded({extended:false})) // plug in -> form data ko body mein daalne ka kaam


app.use((req,res,next)=>{
    fs.appendFile('log.txt',`${Date.now()} :${req.ip} :${req.method}: ${req.path}\n`,(err,data)=>{
  next();
})
    })
  

app.get("/users",async(req,res)=>{
    const alldbUsers=await User.find({})
    const html=`
    <ul>
    ${alldbUsers.map(user=>`<li>${user.first_name} -${user.email}</l1>`).join("")}
    </ul> `
    res.send(html);
})


//RESTFUL APIS

app.get('/api/users',async(req,res)=>{
    const alldbUsers=await User.find({});
    res.json(alldbUsers);
})

app.get('/api/users/:id',async(req,res)=>{
    const user=await User.findById(req.params.id);
    if(!user)return res.status(404).json({error:"user nt found"});
    // return res.json(user);
})

app.post('/api/users',async(req,res)=>{
    //TODO : create a user
    const body=req.body;
    if(!body||!body.first_name||!body.last_name||!body.email||!body.gender||!body.job_title)
        return res.status(400).json({msg:"all fields requred ..."});
    
    const result=await User.create({
      first_name:body.first_name,
      last_name:body.last_name,
      email:body.email,
      gender:body.gender,
      job_title:body.job_title,

    });
    console.log("result",result);
    return res.status(201).json({msg:"sucess"});
})



app.patch('/api/users/:id',async(req,res)=>{
    //TODO : edit usrr with id
    await User.findByIdAndUpdate(req.params.id,{last_name:"changes"});
    return res.json({status:"suessful upfdated"}); 
})

app.delete('/api/users/:id',async(req,res)=>{
    //TODO : delete usrr with id
    await User.findByIdAndDelete(req.params.id);
    return res.json({status:"successful deleted"}); 
})

app.listen(PORT,()=>{console.log(`Server statred at port${PORT}`)})

// this file is very much complexed so see lect19 for simpler versiom