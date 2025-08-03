const express=require('express');
const app=express();
const users=require("./MOCK_DATA.json")


app.get("/users",(req,res)=>{
    const html=`
    <ul>
    ${users.map(user=>`<li>${user.first_name} </l1>`).join("")}
    </ul> `
    res.send(html);
})


//RESTFUL APIS

app.get('/api/users',(req,res)=>{
    res.json(users);
})

app.get('/api/users/:id',(req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);
    return res.json(user);
})

app.post('/api/users',(req,res)=>{
    //TODO : create a user
    return res.json({status:"pending"}); 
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