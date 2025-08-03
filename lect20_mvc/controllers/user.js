const User=require("../models/user")

async function handlegetallusers(req,res){
    const alldbUsers=await User.find({});
    res.json(alldbUsers);
}

async function handlegetuserbyid(req,res){
    const user=await User.findById(req.params.id);
    if(!user)return res.status(404).json({error:"user nt found"});
    return res.json(user);
}

async function handleuserbyid(req,res){
    await User.findByIdAndUpdate(req.params.id,{last_name:"changes"});
    return res.json({status:"suessful upfdated"}); 

}
async function handledeleteuser(req,res){
    await User.findByIdAndDelete(req.params.id);
    return res.json({status:"successful deleted"});
}
async function handlecreatenewuser(req,res){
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
    return res.status(201).json({msg:"sucess",id:result._id});
}
module.exports={
    handlegetallusers,
    handlegetuserbyid,
    handleuserbyid,
    handledeleteuser,
    handlecreatenewuser
}