const express=require('express'); 
const getProfileDetails=require('../controllers/profileControllers'); 
const authenticateToken=require('../middleware/authMiddleware');

const router=express.Router(); 

router.get('/',authenticateToken,getProfileDetails); 

module.exports=router; 
