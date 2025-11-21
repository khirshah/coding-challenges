/**
 * 
 * @param {number[][]} recs
 * @returns {number}
 */
function zeros(dimensions) {
    var array = [];

    for (var i = 0; i < dimensions[0]; ++i) {
        array.push(dimensions.length == 1 ? 0 : zeros(dimensions.slice(1)));
    }

    return array;
}

function calculate(recs) {
  if (recs.length === 0) return 0
  
  const flatArray = recs.flat()
  const xValues = flatArray.filter((a,i) => i % 2 === 0)
  const yValues = flatArray.filter((a,i) => i % 2 === 1)
  
  const sizeX = Math.max(...xValues)
  const sizeY = Math.max(...yValues)
  const map = zeros([sizeX,sizeY])
  
  recs.forEach((rec) => {
    for(i=rec[0]; i < rec[2]; i++) {
      for(j=rec[1]; j < rec[3]; j++) {
        map[i][j] = 1
      }
    }
  })
  
  return map.flat().reduce((accumulator, currentValue) => 
    Number(accumulator) + Number(currentValue), 0)
}

console.log(calculate([ [ 0, 0, 1, 1 ], [ 1, 1, 2, 2 ] ]))