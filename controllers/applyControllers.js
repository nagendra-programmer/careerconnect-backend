const {getDb}=require('../config/db'); 

const applyJob = async (req,res)=>{
  try{
    const db = getDb();
    const userId = req.userId;
    const {id} = req.params;

    const [rows] = await db.execute(
      `select * from applied_jobs where user_id=? and job_id=?`,
      [userId,id]
    );

    if(rows.length > 0){
      return res.status(200).send({msg:"Already applied"});
    }

    await db.execute(
      `insert into applied_jobs(user_id,job_id) values(?,?)`,
      [userId,id]
    );

    res.status(200).send({msg:"Applied successfully"});
  }
  catch(err){
    res.status(500).send({err_msg:"Internal Server Error"});
  }
};

const getAppliedStatus = async (req,res)=>{
  try{
    const db = getDb();
    const userId = req.userId;
    const {id} = req.params;

    const [rows] = await db.execute(
      `select * from applied_jobs where user_id=? and job_id=?`,
      [userId,id]
    );

    res.send({applied: rows.length > 0});
  }
  catch{
    res.status(500).send({err_msg:"Internal Server Error"});
  }
};


const getAppliedJobs = async (req,res)=>{
  try{
    const db = getDb();
    const userId = req.userId;

    const [rows] = await db.execute(`
      select jobs.* from jobs
      inner join applied_jobs
      on jobs.id = applied_jobs.job_id
      where applied_jobs.user_id=?
    `,[userId]);

    res.send({jobs:rows});
  }
  catch{
    res.status(500).send({err_msg:"Internal Server Error"});
  }
};

module.exports={applyJob,getAppliedStatus,getAppliedJobs}