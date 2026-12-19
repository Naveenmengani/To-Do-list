const test=require('node:test');
const assert=require('node:assert/strict');
const Tasks=require('../web/tasks');
test('trim and reject empty entries',()=>{
  assert.deepEqual(Tasks.add([],'  '),[]);
  assert.equal(Tasks.add([],' SQL ')[0].text,'SQL');
});
test('toggle and filter identical labels independently',()=>{
  const list=Tasks.toggle(Tasks.add(Tasks.add([],'Read'),'Read'),2);
  assert.equal(Tasks.visible(list,'Done')[0].id,2);
  assert.equal(Tasks.visible(list,'Open')[0].id,1);
  assert.equal(Tasks.remove(list,1).length,1);
});
test('recover saved entries and reject corrupted data',()=>{
  const list=Tasks.add([],'Test');
  assert.deepEqual(Tasks.load(JSON.stringify(list)),list);
  assert.deepEqual(Tasks.load('['),[]);
});
