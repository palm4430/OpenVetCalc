const assert = require('node:assert/strict')
const rer = require('./rer')
for (const [kg, expected] of [[1,70],[4,198],[16,560],[0.5,41.6]]) {
  assert.equal(Number(rer(kg).toFixed(1)),expected)
}
for (const input of [0,-1,NaN,Infinity,'4',null]) assert.equal(rer(input),null)
console.log('10 checks passed')
