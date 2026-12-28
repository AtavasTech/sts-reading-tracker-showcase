"use strict";
const data = [
  {reader:"Reader 01",site:"Demo Site A",date:"2026-12-02",minutes:25},
  {reader:"Reader 01",site:"Demo Site A",date:"2026-12-05",minutes:35},
  {reader:"Reader 02",site:"Demo Site A",date:"2026-12-06",minutes:20},
  {reader:"Reader 03",site:"Demo Site B",date:"2026-12-07",minutes:45},
  {reader:"Reader 03",site:"Demo Site B",date:"2026-12-10",minutes:30},
  {reader:"Reader 01",site:"Demo Site B",date:"2026-12-11",minutes:15},
  {reader:"Reader 02",site:"Demo Site A",date:"2026-11-07",minutes:20}
];
const byId=id=>document.getElementById(id);
let current;
function render() {
  current = ShowcaseReport.report(data,byId("month").value,byId("site").value);
  for (const key of ["minutes","sessions","readers"]) byId(key).textContent=current[key];
  const body=byId("rows"); body.replaceChildren();
  for(const item of current.rows){
    const tr=document.createElement("tr");
    for(const key of ["reader","site","count","minutes"]){const td=document.createElement("td");td.textContent=item[key];tr.appendChild(td);}
    body.appendChild(tr);
  }
  byId("export").disabled=current.sessions===0;
  byId("status").textContent=current.sessions ? current.rows.length+" fictional reader/site records." : "No sample records match your filters.";
}
for(const id of ["month","site"]) byId(id).addEventListener("change",render);
byId("export").addEventListener("click",()=>{
  if(!current.sessions) return;
  const url=URL.createObjectURL(new Blob([ShowcaseReport.csv(current,byId("month").value)],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="fictional-reading-report.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
render();
