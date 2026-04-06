const express=require('express'); 

const authenticateToken=require('../middleware/authMiddleware');
const {toggleSaveJob,getJobSavedStatus}=require('../controllers/saveJobControllers')

const router=express.Router(); 

router.post('/:id',authenticateToken,toggleSaveJob); 

router.get('/is-job-saved/:id', authenticateToken,getJobSavedStatus)

module.exports=router; 
