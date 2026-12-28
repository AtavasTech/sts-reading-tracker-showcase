const test=require("node:test");
const assert=require("node:assert/strict");
const {report,csv,csvCell}=require("./report.js");
const data=[
 {reader:"A",site:"X",date:"2026-12-01",minutes:20},
 {reader:"A",site:"X",date:"2026-12-02",minutes:30},
 {reader:"A",site:"Y",date:"2026-12-03",minutes:10},
 {reader:"B",site:"Y",date:"2027-01-01",minutes:15}
];
test("month selection and aggregation",()=>{const r=report(data,"2026-12");assert.equal(r.minutes,60);assert.equal(r.sessions,3);assert.equal(r.readers,1);assert.equal(r.rows.length,2);assert.equal(r.rows[0].minutes,50);});
test("site selection",()=>assert.equal(report(data,"2026-12","Y").minutes,10));
test("next month excluded",()=>assert.equal(report(data,"2027-01").minutes,15));
test("empty state",()=>assert.deepEqual(report(data,"2026-11"),{sessions:0,minutes:0,readers:0,rows:[]}));
test("invalid month",()=>assert.throws(()=>report(data,"2026-13")));
test("invalid minutes",()=>assert.throws(()=>report([{...data[0],minutes:-1}],"2026-12")));
test("formula and quote handling",()=>{assert.equal(csvCell(" =2+2"),"\"' =2+2\"");assert.equal(csvCell('A,"B"'),'"A,""B"""');assert.match(csv(report(data,"2026-12"),"2026-12"),/"Fictional reader"/);});
