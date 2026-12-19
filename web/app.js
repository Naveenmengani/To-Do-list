'use strict';
const find=selector=>document.querySelector(selector);
const key='study-queue.v1';
let items=[], filter='All';
function warn(){find('#notice').textContent='Storage unavailable. Changes will last only for this tab.';}
try {items=Tasks.load(localStorage.getItem(key));} catch {warn();}
function change(next) {
  items=next;
  try {localStorage.setItem(key,JSON.stringify(items));} catch {warn();}
  render();
}
function render(){
  const list=find('ul'), done=items.filter(t=>t.done).length;
  find('#progress').textContent=done+' of '+items.length+' done';
  find('progress').max=items.length||1;
  find('progress').value=done;
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===filter)));
  list.replaceChildren();
  for(const task of Tasks.visible(items,filter)){
    const row=document.createElement('li'), label=document.createElement('label');
    const check=document.createElement('input'), text=document.createElement('span');
    check.type='checkbox';
    check.checked=task.done;
    check.onchange=()=>change(Tasks.toggle(items,task.id));
    text.textContent=task.text;
    label.append(check,text);
    const remove=document.createElement('button');
    remove.textContent='Remove';
    remove.setAttribute('aria-label','Remove '+task.text);
    remove.onclick=()=>change(Tasks.remove(items,task.id));
    row.append(label,remove);
    list.append(row);
  }
  find('#empty').textContent=list.children.length?'':items.length?'No tasks in this view.':'Add your first study task above.';
}
find('form').onsubmit=e=>{
  e.preventDefault();
  const input=find('#task');
  if (!input.value.trim()) return;
  filter='All';
  change(Tasks.add(items,input.value));
  input.value='';
  input.focus();
};
document.querySelectorAll('nav button').forEach(button=>button.onclick=()=>{filter=button.textContent;render();});
render();
