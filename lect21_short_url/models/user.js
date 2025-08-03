const mongoose=require("mongoose");
// schema
const urlschema=new mongoose.Schema({
    shortid:{
        type:String,
        required:true,
        unique:true,
    },
    redirecturl:{
        type:String,
        required:true,

    },
    visithistory:[{ timestamp:{
        type:Number,
    }}],
    
},{timestamps:true
});
// model
const url=mongoose.model('url',urlschema);

module.exports=url;