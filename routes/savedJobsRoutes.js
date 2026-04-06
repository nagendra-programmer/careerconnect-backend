const express=require('express'); 

const authenticateToken=require('../middleware/authMiddleware');
const {getSavedJobs,deleteSavedJob, deleteAllSavedJobs}=require('../controllers/savedJobsControllers'); 

const router=express.Router(); 

router.get('/', authenticateToken, getSavedJobs)

router.delete('/:id',authenticateToken,deleteSavedJob)

router.delete('/',authenticateToken,deleteAllSavedJobs)

module.exports=router; 
