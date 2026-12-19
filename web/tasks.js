'use strict';
const Tasks = {
  add(items,text) {
    text = text.trim();
    if (!text || text.length > 120) return items;
    const id = items.reduce((max,t) => Math.max(max,t.id),0)+1;
    return [...items,{id,text,done:false}];
  },
  toggle(items,id) { return items.map(t => t.id===id ? {...t,done:!t.done} : t); },
  remove(items,id) { return items.filter(t=>t.id!==id); },
  visible(items,filter) { return items.filter(t=>filter==='All' || t.done===(filter==='Done')); },
  load(raw) {
    try {
      const items = JSON.parse(raw);
      if (Array.isArray(items)) return items.filter(t=>t && Number.isSafeInteger(t.id) &&
        typeof t.text==='string' && typeof t.done==='boolean');
    } catch { /* A corrupted entry should not prevent the app from opening. */ }
    return [];
  }
};
if (typeof module!=='undefined') module.exports=Tasks;
