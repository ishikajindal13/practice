const mongoose=require("mongoose");


async function mongoDBconnect(url){
return mongoose.connect(url);
}

module.exports={
    mongoDBconnect,
}