import assert from 'node:assert/strict';
import {initial,act,evaluate,train,count,done} from '../src/components/g1/policy.mjs';
const sample=[0,4,3,4,1,4].reduce((s,a)=>act(s,a),initial());
assert.equal(sample.mask,7);
assert.equal(sample.score.toFixed(2),'4.88');
assert.equal(act(initial(),4).reward,-0.22);
assert.equal(act(act(initial(0),4),4).reward,-0.22);
const limit=Array(16).fill(4).reduce((s,a)=>act(s,a),initial());
assert.ok(done(limit));assert.equal(limit.steps,16);
for(const episodes of [100,1000,6000]){
  const rows=evaluate(train(episodes,42));
  assert.equal(rows.filter(r=>r.base.mask===7).length,6);
  assert.equal(rows.reduce((n,r)=>n+count(r.base),0),24);
  const solved=rows.filter(r=>r.s.mask===7);
  if(episodes===6000) assert.equal(solved.length,9);
  console.log(episodes,solved.length+'/9',solved.map(r=>r.s.steps));
}
