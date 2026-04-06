const {getDb}=require('../config/db'); 



const toggleSaveJob= async (req,res)=>{
    try{
        const db=getDb(); 
        
        const userId=req.userId; 
        const {id}=req.params; 
        const jobId=id; 

        const [rows]=await db.execute(`
            select * from saved_jobs 
            where
            user_id=? and job_id=?
            `,[userId,jobId]); 

        if(rows.length>0){
            await db.execute(`
                delete from saved_jobs 
                where user_id=? and job_id=? 
                `,[userId,jobId]); 
            return res.status(200).send({msg:"Job unsaved successfully"})
        }

        await db.execute(`
            insert into saved_jobs(user_id,job_id)
            values(?,?)
            `,[userId,jobId]); 
        return res.status(200).send({msg:"Job saved successfully"})
        
    }
    catch(err){
        res.status(500).send({err_msg:"Internal Server Error"}) ; 
    }
}

const getJobSavedStatus=async (req,res)=>{
    try{
        const db=getDb(); 
        const userId=req.userId; 
        const {id}=req.params; 
        const jobId=parseInt(id); 
       

        const isJobSavedQuery=`select job_id from saved_jobs where user_id=? and job_id=?`; 

        const [rows]=await db.execute(isJobSavedQuery,[userId,jobId]); 

        if(rows.length>0){
            return res.status(200).send({job_status:true}); 
        }
        else{
            return res.status(200).send({job_status:false})
        }
    }
    catch(err){
        return res.status(500).send({err_msg:"Internal Server Error"}); 
    }
}


module.exports={toggleSaveJob,getJobSavedStatus}; 
