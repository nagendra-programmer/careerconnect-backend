const { getDb } = require('../config/db');

const getJobs = async (req, res) => {
    try {
        const db = getDb();

        const { employment_type, minimum_package = 0, search = '' } = req.query;
        
        let query = `
            SELECT 
                id,
                title,
                company_logo_url,
                location,
                employment_type,
                (package_per_annum/100000) AS package_per_annum,
                rating,
                job_description
            FROM jobs
            WHERE 1=1
        `;

        let values = [];

        // employment type filter
        if (employment_type) {
            const typesArray = employment_type.split(',');
            const placeholders = typesArray.map(() => '?').join(',');
            query += ` AND employment_type IN (${placeholders})`;
            values.push(...typesArray);
        }

        // salary filter
        if (minimum_package) {
            query += ` AND package_per_annum >= ?`;
            values.push(parseInt(minimum_package));
        }

        // search filter
        if (search) {
            query += ` AND title LIKE ?`;
            values.push(`%${search}%`);
        }

        const [rows] = await db.execute(query, values);

        res.status(200).send({ jobs: rows });

    } catch (err) {
        res.status(500).send({ err_msg: 'Internal server error' });
    }
};


const getJobDetails=async (req,res)=>{
     try {
    const db = getDb();
    const { id } = req.params;

    // 🔹 1. Get job details
    const jobQuery = `
      SELECT * FROM jobs
      WHERE id = ?
    `;
    const [job] = await db.execute(jobQuery, [id]);

    if (job.length === 0) {
      return res.status(404).json({ error: "Job not found" });
    }

    const jobDetails = job[0];

    // 🔹 2. Parse JSON fields
    const formattedJob = {
      ...jobDetails,
      skills: JSON.parse(jobDetails.skills || "[]"),
      life_at_company: JSON.parse(jobDetails.life_at_company || "{}"),
    };

    // 🔹 3. Get similar jobs (same title, exclude current)
    const similarQuery = `
      SELECT id, title, rating, company_logo_url, location, employment_type, job_description
      FROM jobs
      WHERE title = ? AND id != ?
      LIMIT 3
    `;

    const [similarJobs] = await db.execute(similarQuery, [
      jobDetails.title,
      id,
    ]);

    // 🔹 4. Response
    res.json({
      job_details: formattedJob,
      similar_jobs: similarJobs,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = { getJobs,getJobDetails };

 
