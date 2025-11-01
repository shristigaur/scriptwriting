const PracticeSession = require('../models/PracticeSession')
const handwritingAnalyzer = require('../services/handwritingAnalyzer')
const User = require('../models/User')

exports.submitPractice = async (req, res) => {
  try {
    const userId = req.user && req.user.id
    if (!userId) return res.status(401).json({ msg: 'Unauthorized' })

    const { letter, caseMode = 'lower', svg } = req.body
    if (!letter) return res.status(400).json({ msg: 'Missing letter' })

    // Analyze strokes and compute scores
    const analysis = await handwritingAnalyzer.analyze(svg, { letter, caseMode })

    const session = new PracticeSession({
      user: userId,
      letter,
      caseMode,
      svg,
      pathsCount: analysis.pathsCount || 0,
      score: {
        coverage: analysis.coverage || 0,
        slant: analysis.slant || 0,
        size: analysis.size || 0,
        connection: analysis.connection || 0,
        total: analysis.total || 0
      }
    })

    await session.save()

    // Example: award a simple badge if score > 85 (this is placeholder logic)
    if (analysis.total >= 85) {
      // TODO: implement badge assignment logic
    }

    res.json({ ok: true, session })
  } catch (err) {
    console.error(err)
    res.status(500).send('Server error')
  }
}

exports.history = async (req, res) => {
  try {
    const userId = req.user && req.user.id
    if (!userId) return res.status(401).json({ msg: 'Unauthorized' })

    const sessions = await PracticeSession.find({ user: userId }).sort({ createdAt: -1 }).limit(200)
    res.json({ sessions })
  } catch (err) {
    console.error(err)
    res.status(500).send('Server error')
  }
}
