const express = require('express')
const router = express.Router()
const authenticateToken = require('../middleware/authMiddleware')

const {
  applyJob,
  getAppliedStatus,
  getAppliedJobs
} = require('../controllers/applyControllers')

// ✅ CLEAR ROUTES

router.post('/:id', authenticateToken, applyJob)
router.get('/status/:id', authenticateToken, getAppliedStatus)
router.get('/jobs', authenticateToken, getAppliedJobs)

module.exports = router

