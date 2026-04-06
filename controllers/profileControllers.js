const { getDb } = require('../config/db');

const getProfileDetails = async (req, res) => {
  try {
    const db = getDb();
    const userId = req.userId;

    const query = `
      SELECT id, first_name, last_name, username, email
      FROM users
      WHERE id = ?
    `;

    const [rows] = await db.execute(query, [userId]);

    if (rows.length === 0) {
      return res.status(404).send({ err_msg: "User not found" });
    }

    res.status(200).send({ profile: rows[0] });
   

  } catch (err) {
    console.log(err);
    res.status(500).send({ err_msg: "Internal server error" });
  }
};

module.exports = getProfileDetails; 
