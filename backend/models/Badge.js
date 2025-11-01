const mongoose = require('mongoose')

const BadgeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  criteria: { type: Object },
  icon: { type: String }
})

module.exports = mongoose.model('Badge', BadgeSchema)
