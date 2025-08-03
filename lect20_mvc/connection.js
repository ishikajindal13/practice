// CONNEcTION
const mongoose=require('mongoose');

async function mongoDBconnect(url){
return mongoose.connect(url)
// .then(()=>console.log("MongoDB Connected"))
// .catch(err=>console.log("Mongo error",err));
}

module.exports={
    mongoDBconnect,
}