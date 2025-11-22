/**
 * 
 * @param {number[][]} recs
 * @returns {number}
 */

function calculate(recs) {
  if (recs.length === 0) return 0
  const vectorMap = []

  recs.forEach(r => {
    for (i = r[1]; i < r[3]; i++) {
      if (vectorMap[i] === undefined){
        vectorMap[i] = []
      }
      vectorMap[i].push([r[0], r[2]])
    }
  })

  vectorMap.forEach(row => row.sort((a,b)=> a[0] - b[0]))

  console.log(vectorMap)

  console.log("-------------------------------------------")

  const deduplicatedVectorMap = []
  
  for (const [index, row] of vectorMap.entries()) {
    if (!row || row.length === 0) continue

    const mergedIntervals = []
    let currentInterval = row[0]

    for (let i = 1; i < row.length; i++) {
      let nextInterval = row[i]

      if(currentInterval[1] >= nextInterval[0]) {
        currentInterval[1] = Math.max(currentInterval[1], nextInterval[1])
      } else {
        mergedIntervals.push(currentInterval)
        currentInterval = nextInterval
      }
    }
    
    mergedIntervals.push(currentInterval)
    deduplicatedVectorMap[index] = mergedIntervals
  }

  console.log(deduplicatedVectorMap)

  let area = 0

  deduplicatedVectorMap.forEach((row) => {
    row.forEach(interval => {
      area += interval[1] - interval[0]
    })
  })

  return area
}


console.log(calculate([
  [ 3, 3, 6, 5 ],
  [ 4, 4, 6, 6 ],
  [ 4, 3, 7, 5 ],
  [ 4, 2, 8, 5 ],
  [ 4, 3, 8, 6 ],
  [ 9, 0, 11, 4 ],
  [ 9, 1, 10, 6 ],
  [ 9, 0, 12, 2 ],
  [ 10, 1, 13, 5 ],
  [ 12, 4, 15, 6 ],
  [ 14, 1, 16, 5 ],
  [ 12, 1, 17, 2 ]
]))