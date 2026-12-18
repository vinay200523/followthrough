const test=require("node:test"), assert=require("node:assert/strict"), f=require("./dist/core.js");
const sample=()=>f.create("Follow up on invoice","2026-12-21");
test("a completion claim never closes a follow-up",()=>{assert.equal(f.inspect(sample(),"Payment sent.").status,"review");});
test("an explicit confirmation is required to close",()=>{assert.throws(()=>f.decide(sample(),"confirm"));assert.equal(f.decide(f.inspect(sample(),"Payment sent."),"confirm").status,"closed");});
test("a denial or a future commitment keeps it open",()=>{for(const s of ["Payment was not sent.","Payment will be sent tomorrow.","Payment failed.","Thanks for the message."])assert.equal(f.inspect(sample(),s).status,"waiting");});
test("keeping a claim open preserves its source",()=>{const a=f.decide(f.inspect(sample(),"Payment sent."),"keep");assert.equal(a.status,"waiting");assert.equal(a.updates[0].text,"Payment sent.");});
test("a closed follow-up cannot be changed by a new pasted message",()=>{const a=f.decide(f.inspect(sample(),"Payment sent."),"confirm");assert.throws(()=>f.inspect(a,"Payment reversed."));});
test("due view includes today and overdue work, never closed work",()=>{
 const items=[f.create("Later","2026-12-25"),f.create("Today","2026-12-20"),f.create("Late","2026-12-19"),{...sample(),due:"2026-12-18",status:"closed"}];
 assert.deepEqual(f.select(items,"due","2026-12-20").map(x=>x.title),["Late","Today"]);
});
test("saved metadata excludes pasted text and resets pending review",()=>{
 const records=f.snapshot([f.inspect(sample(),"Payment sent for SAMPLE PRIVATE MESSAGE")]);
 assert.doesNotMatch(JSON.stringify(records),/PRIVATE MESSAGE/);
 assert.deepEqual(f.restore(records),[sample()]);
});
test("device storage preserves closed status and drops malformed records",()=>{
 const closed=f.decide(f.inspect(sample(),"Payment sent."),"confirm");
 const saved=f.snapshot([closed]);
 assert.equal(f.restore([...saved,{title:"invalid",due:"no"}]).length,1);
 assert.equal(f.restore(saved)[0].status,"closed");
});
