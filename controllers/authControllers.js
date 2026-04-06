const jwt=require('jsonwebtoken'); 
const bcrypt=require('bcrypt'); 
const {getDb}=require('../config/db'); 


const registerUser=async (req,res)=>{
    try{
        const db=getDb(); 
        const userDetails=req.body; 
        
        const fName = userDetails.fName?.trim();
        const lName = userDetails.lName?.trim();
        const userName = userDetails.username?.trim();
        const email = userDetails.email?.trim().toLowerCase();
        const password=userDetails.password; 

        if(!fName || !lName || !userName || !email || !password){
            console.log("req arrived"); 
            return res.status(400).send({err_msg:'Invalid user details'})
        }
        
        //checking if user already exists 
        const checkQuery=`select id from users where username=? or email=?`
        const [rows]=await db.execute(checkQuery,[userName,email]); 

        if(rows.length>0){
            return res.status(400).send({err_msg:"User or Email already exists"});
        }

        const hashedPassword=await bcrypt.hash(password,10)
        const insertQuery=`
            insert into users(
                first_name,last_name,username,email,password
            )
            values(
                ?,?,?,?,?
            )
        `;
        await db.execute(insertQuery,[fName,lName,userName,email,hashedPassword])
        
        return res.status(201).send({message:"User registered successfully"}); 

    }
    catch(err){
        return res.status(500).send({err_msg:'Internal server error'}); 
    }

}

const loginUser=async (req,res)=>{
    try{
        const db=getDb(); 
        const userDetails=req.body; 
        const userName=userDetails.username.trim(); 
        const password=userDetails.password; 


        if(!userName || !password){
            return res.status(400).send({err_msg:"Invalid username or password"}); 
        }

        //checking if user exists or not 
        const getUserQuery=`select id,password from users where username=?`;
        const [rows]=await db.execute(getUserQuery,[userName]); 

        if(rows.length>0){
            const isPasswordCorrect=await bcrypt.compare(password,rows[0].password); 
            if(isPasswordCorrect){
                const payload={userId:rows[0].id};
                const secretKey=process.env.SECRET_KEY;
                const jwtToken=jwt.sign(payload,secretKey); 

                return res.status(200).send({jwt_token:jwtToken}); 
            }
            else{
                return res.status(400).send({err_msg:"Invalid username or password"}); 
            }
        }
        else{
            return res.status(400).send({err_msg:"Invalid username or password"}); 
        }

    }
    catch(err){
        return res.status(500).send({err_msg:'Internal server error'}); 
    }
}

module.exports={registerUser,loginUser}

