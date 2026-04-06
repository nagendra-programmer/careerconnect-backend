const {getDb}=require('../config/db');

const getSavedJobs=async (req,res)=>{
    try{
        const db=getDb(); 
        const userId=req.userId; 

        const savedJobsQuery=`
            select jobs.* from 
            jobs inner join saved_jobs on 
            jobs.id=saved_jobs.job_id 
            where saved_jobs.user_id=? 
        `;
        const [rows]=await db.execute(savedJobsQuery,[userId]); 

        return res.status(200).send({jobs:rows}); 

    }
    catch(err){
        return res.status(500).send({err_msg:"Internal Server Error"}); 
    }
}

const deleteSavedJob=async (req,res)=>{
    try{
        const db=getDb(); 
        const {id}=req.params; 
        const jobId=parseInt(id); 

        const userId=req.userId; 

        await db.execute(`
            delete from saved_jobs where job_id=? and user_id=?
            `,[jobId,userId]); 

        return res.status(200).send({msg:"Job deleted successfully"})


    }
    catch(err){
        return res.status(500).send({err_msg:"Internal Server Error"}); 
    }
}


const deleteAllSavedJobs=async (req,res)=>{
    try{
        const db=getDb(); 
        const userId=req.userId; 

        await db.execute(`delete from saved_jobs where user_id=?`,[userId]); 
        return res.status(200).send({msg:"Jobs cleared"})
    }
    catch(err){
        return res.status(500).send({err_msg:"Internal Server Error"})
    }
}

module.exports={getSavedJobs,deleteSavedJob,deleteAllSavedJobs}; 

