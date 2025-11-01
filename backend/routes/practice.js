const express = require('express')
const router = express.Router()
const { submitPractice, history } = require('../controllers/practiceController')
const auth = require('../middleware/auth')

// POST /api/practice/submit
router.post('/submit', auth, submitPractice)
// GET /api/practice/history
router.get('/history', auth, history)

module.exports = router
