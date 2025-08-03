const express=require("express");
const router=express.Router();
const {handlegeneratenewurl,handleanalytics}=require("../controllers/url");


router.post("/",handlegeneratenewurl);

router.get("/analytics/:shortid",handleanalytics);
module.exports=router;