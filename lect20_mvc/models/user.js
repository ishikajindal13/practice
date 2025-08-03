const mongoose=require('mongoose');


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
},{timestamps:true})

const User=mongoose.model('user',userSchema);

module.exports=User;