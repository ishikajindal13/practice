const express=require('express');
const app=express();
const fs=require('fs');
const users=require("./MOCK_DATA.json");

app.use(express.urlencoded({extended:false})) // plug in -> form data ko body mein daalne ka kaam
// app.use((req,res,next)=>{
//     console.log("hello from middleware 1");
//     next();
// })
// app.use((req,res,next)=>{
//     console.log("hello from middleware 2");
//     res.end("hey end hogya");
// })

// app.use((req,res,next)=>{
//     console.log("hello from middleware 1");
//     req.userName="piyushhh";
//     next();
// })
// app.use((req,res,next)=>{
//     console.log("hello from middleware 2",req.userName);
//     next();
// })
app.use((req,res,next)=>{
    fs.appendFile('log.txt',`${Date.now()} :${req.ip} :${req.method}: ${req.path}\n`,(err,data)=>{
  next();
})
    })
  

app.get("/users",(req,res)=>{
    const html=`
    <ul>
    ${users.map(user=>`<li>${user.first_name} </l1>`).join("")}
    </ul> `
    res.send(html);
})


//RESTFUL APIS

app.get('/api/users',(req,res)=>{
    // console.log(req.userName);
    console.log(req.headers); // reading req haeders coming from postman
    res.setHeader("x-myName","ishika"); // assigning res hedaers // always add x if we make custom headers
    res.json(users);
})

app.get('/api/users/:id',(req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);
    if(!user)return res.status(404).json({error:"user nt found"});
    // return res.json(user);
})

app.post('/api/users',(req,res)=>{
    //TODO : create a user
    const body=req.body;
    if(!body||!body.first_name||!body.last_name||!body.email||!body.gender||!body.job_title)
        return res.status(400).json({msg:"all fields requred ..."});
    // console.log("Body",body);
    users.push({...body,id:users.length+1});
    fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
    return res.status(201).json({status:"success",id:users.length}); 
    })
})

app.patch('/api/users/:id',(req,res)=>{
    //TODO : edit usrr with id
    return res.json({status:"pending"}); 
})

app.delete('/api/users/:id',(req,res)=>{
    //TODO : delete usrr with id
    return res.json({status:"pending"}); 
})
const PORT=8000;
app.listen(PORT,()=>{console.log(`Server statred at port${PORT}`)})