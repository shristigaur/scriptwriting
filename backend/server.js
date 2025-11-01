require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
const bodyParser = require('body-parser')

const app = express()

// Connect database
connectDB()

// Middleware
app.use(cors())
app.use(bodyParser.json({ limit: '5mb' }))
app.use(bodyParser.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/practice', require('./routes/practice'))

// Health
app.get('/', (req, res) => res.send({ ok: true, env: process.env.NODE_ENV || 'development' }))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
