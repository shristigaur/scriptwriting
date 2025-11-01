const mongoose = require('mongoose')

const ScoreSchema = new mongoose.Schema({
  coverage: { type: Number, default: 0 },
  slant: { type: Number, default: 0 },
  size: { type: Number, default: 0 },
  connection: { type: Number, default: 0 },
  total: { type: Number, default: 0 }
}, { _id: false })

const PracticeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  letter: { type: String, required: true },
  caseMode: { type: String, enum: ['lower','upper'], default: 'lower' },
  svg: { type: String },
  pathsCount: { type: Number, default: 0 },
  score: { type: ScoreSchema, default: () => ({}) },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('PracticeSession', PracticeSchema)
