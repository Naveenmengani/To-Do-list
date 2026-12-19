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

test('preserve tasks with duplicate IDs and let users edit each separately', () => {
  const saved = [
    {id: 1, text: 'Read', done: false},
    {id: 1, text: 'Write', done: false},
    {id: 2, text: 'Review', done: true}
  ];
  const items = Tasks.load(JSON.stringify(saved));
  assert.deepEqual(items.map(t => t.text), ['Read', 'Write', 'Review']);
  assert.equal(new Set(items.map(t => t.id)).size, 3);
  assert.equal(items[2].id, 2);
  const edited = Tasks.toggle(items, items[1].id);
  assert.deepEqual(edited.map(t => t.done), [false, true, true]);
  assert.deepEqual(Tasks.remove(edited, items[1].id), [saved[0], saved[2]]);
  assert.deepEqual(Tasks.load(JSON.stringify(edited)), edited);
});

test('avoid overflowing an ID when a saved entry has the maximum integer', () => {
  const task = {id: Number.MAX_SAFE_INTEGER, text: 'Study', done: false};
  const items = Tasks.add(Tasks.load(JSON.stringify([task])), 'Read');
  assert.ok(Number.isSafeInteger(items[1].id));
  assert.notEqual(items[0].id, items[1].id);
});
