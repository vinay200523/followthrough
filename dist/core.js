(function(root){
"use strict";
function create(title, due) {
  title=String(title).trim();
  if(!title || !/^\d{4}-\d{2}-\d{2}$/.test(due)) throw new Error("Enter a follow-up and a date.");
  return {title,due,status:"waiting",updates:[]};
}
function classify(text){
  const x=text.toLowerCase();
  if(/\b(not|never|pending|failed|rejected|reversed|refunded|cancelled|canceled|didn.t|haven.t|hasn.t|not yet|will|tomorrow)\b/.test(x)) return "unclear";
  if(/\b(payment|transfer|refund|invoice|document|file)\b/.test(x) &&
    /\b(sent|paid|completed|delivered|submitted)\b/.test(x)) return "claimed";
  return "unclear";
}
function inspect(item, text){
  if(item.status==="closed") throw new Error("This follow-up is already closed.");
  text=String(text).trim();
  if(!text) throw new Error("Paste a sample update first.");
  const signal=classify(text);
  return {...item,status:signal==="claimed"?"review":"waiting",updates:[...item.updates,{text,signal}]};
}
function decide(item, decision){
  if(item.status!=="review") throw new Error("There is no completion claim to review.");
  if(decision!=="confirm" && decision!=="keep") throw new Error("Choose a decision.");
  return {...item,status:decision==="confirm"?"closed":"waiting",lastDecision:decision};
}
function dueState(item,today){
  if(item.status==="closed") return "closed";
  return item.due<today?"overdue":item.due===today?"today":"upcoming";
}
function select(items,filter,today){
  return items.filter(item=>{
    const due=dueState(item,today);
    if(filter==="all") return true;
    if(filter==="due") return due==="today"||due==="overdue";
    return item.status===filter;
  }).sort((a,b)=>(a.status==="closed")-(b.status==="closed")||a.due.localeCompare(b.due));
}
function snapshot(items){
  return items.map(({title,due,status})=>({title,due,status:status==="closed"?"closed":"waiting"}));
}
function restore(records){
  if(!Array.isArray(records))return [];
  return records.slice(0,100).flatMap(r=>{
    if(!r||typeof r.title!=="string"||typeof r.due!=="string")return [];
    try{return [{...create(r.title.slice(0,160),r.due),status:r.status==="closed"?"closed":"waiting"}];}
    catch{return [];}
  });
}
const api={create,classify,inspect,decide,dueState,select,snapshot,restore};
if(typeof module!=="undefined" && module.exports) module.exports=api;
else root.FollowThrough=api;
})(globalThis);
