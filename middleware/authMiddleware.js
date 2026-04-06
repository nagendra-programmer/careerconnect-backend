const jwt=require('jsonwebtoken'); 

const authenticateToken=(req,res,next)=>{

    const authHeader = req.headers['authorization'];
 

    if(!authHeader){
        return res.status(401).send({err_msg:"Invalid JWT token"}); 
    }

    const token=authHeader.split(' ')[1]; 

    jwt.verify(token, process.env.SECRET_KEY,(err,payload)=>{

        if(err){
            return res.status(401).send({err_msg:'Invalid JWT token'}); 
        }
        req.userId=payload.userId; 
        next(); 

    })
    
}
module.exports=authenticateToken; 




