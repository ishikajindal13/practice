const shortid=require('shortid');
const url=require("../models/user")
async function handlegeneratenewurl(req,res){
    const body=req.body;
    if(!body.url)return res.status(400).json({err:"url is required"});
const shorturl=shortid();
await url.create({
    shortid:shorturl,
    redirecturl:body.url,
    visithistory:[],
});
// return res.json({id:shortid})
return res.render("home",{
    id:shorturl,
})
}
async function handleanalytics(req,res){
    const shortid=req.params.shortid;
    const result=await url.findOne({shortid});
    return res.send({totalcicks:result.visithistory.length,analytics:result.visithistory})
}

module.exports={
    handlegeneratenewurl,
    handleanalytics
}
// installl nanoid 