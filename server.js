require('dotenv').config() 

const express=require('express'); 
const cors=require('cors'); 
const {initDb}=require('./config/db'); 
const authRoutes=require('./routes/authRoutes'); 
const jobRoutes=require('./routes/jobRoutes'); 
const profileRoutes=require('./routes/profileRoutes'); 
const saveJobRoutes=require('./routes/saveJobRoutes'); 
const savedJobsRoutes=require('./routes/savedJobsRoutes'); 
const applyRoutes=require('./routes/applyRoutes'); 

const app=express();

app.use(cors()); 
app.use(express.json()); 

app.use('/auth',authRoutes);

app.use('/jobs',jobRoutes); 
app.use('/profile',profileRoutes); 

app.use('/save-job',saveJobRoutes); 
app.use('/saved-jobs',savedJobsRoutes); 

app.use('/apply', applyRoutes); 

const startServer=async ()=>{
    await initDb(); 
    app.listen(process.env.PORT,()=>{
        console.log(`server running on port ${process.env.PORT}`); 
    })
}
startServer(); 


