'use strict';

function nextId(used) {
  let id = 1;
  while (used.has(id)) id++;
  return id;
}

const Tasks = {
  add(items, text) {
    text = text.trim();
    if (!text || text.length > 120) return items;
    const id = nextId(new Set(items.map(task => task.id)));
    return [...items, {id, text, done: false}];
  },

  toggle(items, id) {
    return items.map(t => t.id === id ? {...t, done: !t.done} : t);
  },

  remove(items, id) {
    return items.filter(t => t.id !== id);
  },

  visible(items, filter) {
    return items.filter(t => filter === 'All' || t.done === (filter === 'Done'));
  },

  load(raw) {
    let saved;
    try {
      saved = JSON.parse(raw);
    } catch {
      return [];
    }
    if (!Array.isArray(saved)) return [];
    const tasks = saved.filter(t => t && Number.isSafeInteger(t.id) &&
      typeof t.text === 'string' && typeof t.done === 'boolean');

    // Reserve all original IDs so a repaired entry never takes a later task's ID.
    const reserved = new Set(tasks.map(t => t.id));
    const seen = new Set();
    let spare = 1;
    return tasks.map(({id, text, done}) => {
      if (seen.has(id)) {
        while (reserved.has(spare)) spare++;
        id = spare++;
      }
      seen.add(id);
      return {id, text, done};
    });
  }
};

if (typeof module !== 'undefined') module.exports = Tasks;
