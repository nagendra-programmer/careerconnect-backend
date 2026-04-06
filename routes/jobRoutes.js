const express=require('express'); 
const {getJobs,getJobDetails}=require('../controllers/jobControllers')
const authenticateToken=require('../middleware/authMiddleware');

const router=express.Router(); 

router.get('/', authenticateToken, getJobs);

router.get('/:id', authenticateToken, getJobDetails); 

module.exports=router; 
