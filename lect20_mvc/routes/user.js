const express=require('express');

const router=express.Router();
const {handlegetallusers,handlegetuserbyid,handleuserbyid,handledeleteuser,handlecreatenewuser}=require("../controllers/user");


//RESTFUL APIS

router.route('/')
.get(handlegetallusers)
.post(handlecreatenewuser);

router.route('/:id')
.get(handlegetuserbyid)
.patch(handleuserbyid)
.delete(handledeleteuser)


module.exports=router;