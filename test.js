const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const {calculate,readValue}=require('node:vm').runInNewContext(html.split('<script id="math">')[1].split('</script>')[0]+';({calculate,readValue})')
for(const [w,r] of [[1,70],[4,198],[16,560],[0.5,41.6]]) assert.equal(+calculate(false,w).toFixed(1),r)
for(const v of [0,-1,NaN,Infinity,null,'4'])assert.equal(calculate(false,v),null)
for(const s of ['1,2','3e2','2..4','1mg',''])assert.ok(Number.isNaN(readValue(s)))
for(const [d,c,u,r] of [[2,0.1,'µg/kg/min',6],[0.12,0.1,'mg/kg/hr',6],[1,0,'mg/kg/hr',null],[0,1,'µg/kg/min',null],[1,1,'',null]]){const value=calculate(true,5,d,c,u);if(r===null)assert.equal(value,null);else assert.ok(Math.abs(value-r)<1e-12)}
console.log('20 checks passed')
