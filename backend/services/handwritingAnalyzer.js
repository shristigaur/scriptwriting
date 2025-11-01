// handwritingAnalyzer.js
// Lightweight analyzer that parses SVG path data and returns simple metrics.

function parsePathNumbers(d) {
  // crude extractor for numbers in path data
  const nums = d.match(/-?\d*\.?\d+/g)
  if (!nums) return []
  return nums.map(n => parseFloat(n))
}

function bboxFromNumbers(nums) {
  if (!nums.length) return null
  let xs = [], ys = []
  for (let i = 0; i < nums.length - 1; i += 2) {
    xs.push(nums[i]); ys.push(nums[i+1])
  }
  if (!xs.length) return null
  const minX = Math.min(...xs), maxX = Math.max(...xs)
  const minY = Math.min(...ys), maxY = Math.max(...ys)
  return { minX, maxX, minY, maxY, width: maxX - minX, height: maxY - minY }
}

exports.analyze = async function analyze(svgString = '', opts = {}) {
  // Very small heuristic-based analyzer. For production you should replace
  // this with a robust vector-matching algorithm.

  if (!svgString) {
    return { coverage: 0, slant: 0, size: 0, connection: 0, total: 0, pathsCount: 0 }
  }

  // extract path d attributes
  const pathMatches = [...svgString.matchAll(/<path[^>]*d=["']([^"']+)["'][^>]*>/g)]
  const paths = pathMatches.map(m => m[1])

  let totalPoints = 0
  let bboxes = []
  for (const d of paths) {
    const nums = parsePathNumbers(d)
    totalPoints += Math.max(0, Math.floor(nums.length / 2))
    const bbox = bboxFromNumbers(nums)
    if (bbox) bboxes.push(bbox)
  }

  // coverage: based on number of points relative to a modest target
  const coverage = Math.min(100, Math.round((totalPoints / 200) * 100))

  // size: based on average bbox area (normalized)
  let sizeScore = 50
  if (bboxes.length) {
    const avgW = bboxes.reduce((s,b)=>s+b.width,0)/bboxes.length
    const avgH = bboxes.reduce((s,b)=>s+b.height,0)/bboxes.length
    const area = avgW * avgH
    // normalize area roughly (tunable)
    sizeScore = Math.max(10, Math.min(100, Math.round((area / (200*200)) * 100)))
  }

  // slant: estimate average dx/dy slope (very rough)
  let slantScore = 50
  if (paths.length) {
    let slopes = []
    for (const d of paths) {
      const nums = parsePathNumbers(d)
      for (let i = 0; i < nums.length - 3; i += 2) {
        const dx = nums[i+2] - nums[i]
        const dy = nums[i+3] - nums[i+1]
        if (Math.abs(dx) > 0.001) slopes.push(dy/dx)
      }
    }
    if (slopes.length) {
      const avg = slopes.reduce((a,b)=>a+b,0)/slopes.length
      // prefer moderate slant; convert to score
      const absAvg = Math.min(2, Math.abs(avg))
      slantScore = Math.max(10, Math.round((1 - (absAvg/2)) * 100))
    }
  }

  // connection: penalize many small separate paths
  const connectionScore = Math.max(0, Math.round(100 - (paths.length - 1) * 8))

  // total: weighted sum
  const total = Math.round((coverage * 0.45) + (sizeScore * 0.2) + (slantScore * 0.2) + (connectionScore * 0.15))

  return {
    coverage,
    slant: slantScore,
    size: sizeScore,
    connection: connectionScore,
    total,
    pathsCount: paths.length
  }
}
