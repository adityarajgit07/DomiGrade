const subjects = [
  {id:"focp",name:"FOCP",theory:3,internal:1,hasEndsem:true,limits:[20,20,10,50,25]},
  {id:"maths",name:"Mathematics",theory:3,internal:1,hasEndsem:true,limits:[20,20,10,50,25]},
  {id:"chem",name:"Chemistry",theory:3,internal:1,hasEndsem:true,limits:[20,20,10,50,25]},
  {id:"mech",name:"Basic Mechanical",theory:3,internal:1,hasEndsem:true,limits:[20,20,10,50,25]},
  {id:"cshv",name:"CSHV",theory:1,internal:1,hasEndsem:false,limits:[20,20,10,25]},
  {id:"iks",name:"IKS",theory:1,internal:1,hasEndsem:false,limits:[20,20,10,25]},
  {id:"dtil",name:"DTIL",theory:1,internal:1,hasEndsem:false,limits:[20,20,10,25]}
];
const labels=["CIE 1","CIE 2","CIE 3","Endsem","Internal"];
let grades=[{name:"O",min:90,gp:10},{name:"A+",min:80,gp:9},{name:"A",min:70,gp:8},{name:"B+",min:60,gp:7},{name:"B",min:50,gp:6},{name:"C",min:40,gp:5},{name:"F",min:0,gp:0}];
let saved=[];
const $=s=>document.querySelector(s);
const num=v=>v===""?null:Number(v);
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function renderSubjects(){
  $("#subjects").innerHTML=subjects.map(s=>`<article class="subject-card" data-subject="${s.id}"><div class="subject-top"><span class="subject-name">${s.name}</span><span class="credit-tag">${s.theory} + ${s.internal} credits</span></div><div class="fields">${labels.map((label,i)=>{if(label==="Endsem"&&!s.hasEndsem)return "";const max=s.limits[i>2&&!s.hasEndsem?i-1:i];return `<div class="field"><label>${label}<span class="max">/ ${max}</span></label><input type="number" min="0" max="${max}" step="1" inputmode="numeric" data-index="${i}" placeholder="0–${max}" aria-label="${s.name} ${label}"></div>`}).join("")}</div><div class="subject-total"><span>Subject total</span><strong class="sub-total">— / ${s.hasEndsem?125:75}</strong></div><div class="subject-metrics"><div class="metric-chip"><span>SUBJECT PERCENTAGE</span><strong class="sub-percent">0.00%</strong></div><div class="metric-chip pending"><span>GRADE POINT</span><strong class="sub-gp">Enter all marks</strong></div></div></article>`).join("");
  $("#subjects").querySelectorAll("input").forEach(i=>{
    i.addEventListener("input",()=>{validateInput(i);update()});
    i.addEventListener("wheel",e=>e.preventDefault(),{passive:false});
  });
}
function validateInput(input){
 const card=input.closest(".subject-card"),s=subjects.find(x=>x.id===card.dataset.subject),idx=Number(input.dataset.index),max=s.limits[idx>2&&!s.hasEndsem?idx-1:idx];
 let v=input.value,valid=v===""||(Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=max);
 input.classList.toggle("invalid",!valid);
 if(!valid){input.setCustomValidity(`Enter a whole number from 0 to ${max}.`)}else input.setCustomValidity("");
}
function getSubject(s){
 const card=document.querySelector(`[data-subject="${s.id}"]`),values=[];
 for(let i=0;i<5;i++){if(i===3&&!s.hasEndsem){values.push(null);continue}const inp=card.querySelector(`[data-index="${i}"]`);values.push(inp&&inp.value!==""?Number(inp.value):null)}
 const active=values.filter(v=>v!==null),complete=active.length===(s.hasEndsem?5:4),valid=active.every(Number.isInteger);
 return {values,total:active.reduce((a,b)=>a+b,0),complete,valid,entered:active.length};
}
function gradeForPercent(p){return grades.find(g=>p>=g.min)||grades[grades.length-1]}
function update(){
 let total=0,possible=0,entered=0,complete=0,creditCount=0,weighted=0,rows=[];
 const mode=document.querySelector('input[name="mode"]:checked').value;
 subjects.forEach(s=>{
   const d=getSubject(s),max=s.hasEndsem?125:75,card=document.querySelector(`[data-subject="${s.id}"]`);
   total+=d.total;possible+=max;entered+=d.entered;
   const pct=d.total/max*100;
   card.querySelector(".sub-percent").textContent=`${pct.toFixed(2)}%`;
   let subjectGp=null;
   if(d.complete&&d.valid){
     complete++;
     const theoryMax=s.hasEndsem?100:50;
     const theoryMarks=d.values.slice(0,4).filter(v=>v!==null).reduce((a,b)=>a+b,0);
     const internalMarks=d.values[4];
     const theoryPct=theoryMarks/theoryMax*100,internalPct=internalMarks/25*100;
     let gp,credits=s.theory+s.internal;
     if(mode==="separate"){
       const tg=gradeForPercent(theoryPct).gp,ig=gradeForPercent(internalPct).gp;
       weighted+=s.theory*tg+s.internal*ig;creditCount+=credits;
       gp=(s.theory*tg+s.internal*ig)/credits;
     } else {
       gp=gradeForPercent(pct).gp;weighted+=credits*gp;creditCount+=credits;
     }
     subjectGp=gp;rows.push({name:s.name,total:d.total,max,pct:pct.toFixed(2),gp:gp.toFixed(2),credits});
   }
   const gpEl=card.querySelector(".sub-gp"),metric=gpEl.closest(".metric-chip");
   gpEl.textContent=subjectGp===null?"Complete marks first":subjectGp.toFixed(2);
   metric.classList.toggle("pending",subjectGp===null);
   cardTotal(s,d,max);
 });
 const sgpa=creditCount?weighted/creditCount:null;
 $("#sgpaValue").innerHTML=sgpa===null?'—<small>/ 10</small>':`${sgpa.toFixed(2)}<small>/ 10</small>`;
 $("#sgpaNote").textContent=complete===7?"All subjects complete":`${complete} of 7 subjects complete`;
 $("#marksValue").innerHTML=`${total}<small> / ${possible}</small>`;
 $("#creditsValue").innerHTML=`${creditCount}<small> / 22</small>`;
 $("#completedCount").textContent=`${complete} / 7`;
 $("#resultTable").innerHTML=rows.length?`<table><thead><tr><th>SUBJECT</th><th>MARKS</th><th>PERCENTAGE</th><th>CREDITS</th><th>GRADE POINT</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.name}</td><td>${r.total} / ${r.max}</td><td>${r.pct}%</td><td>${r.credits}</td><td><span class="grade-chip">${r.gp}</span></td></tr>`).join("")}</tbody></table>`:'<div class="empty-state">Enter all required marks for a subject to see its grade point. Percentage updates while you enter marks.</div>';
 window.currentResult={sgpa,total,possible,creditCount,complete,rows,mode};
}
function cardTotal(s,d,max){const el=document.querySelector(`[data-subject="${s.id}"] .sub-total`);el.textContent=`${d.total} / ${max}`;el.style.color=d.valid?"":"#c34d77"}
function renderGrades(){$("#gradeFields").innerHTML=grades.filter(g=>g.name!=="F").map(g=>`<label>${g.name} · ${g.gp} GP<input type="number" min="0" max="100" step="1" data-grade="${g.name}" value="${g.min}"></label>`).join("")}
function saveGradeScale(){const vals=[...$("#gradeFields").querySelectorAll("input")].map(i=>({name:i.dataset.grade,min:Number(i.value),gp:grades.find(g=>g.name===i.dataset.grade).gp}));if(vals.some(x=>!Number.isInteger(x.min)||x.min<0||x.min>100)||new Set(vals.map(x=>x.min)).size!==vals.length){toast("Use unique whole-number boundaries from 0 to 100.");return}vals.sort((a,b)=>b.min-a.min);grades=[...vals,{name:"F",min:0,gp:0}];update();toast("Grading scale updated.")} 
function saveSemester(){const r=window.currentResult;if(!r||r.complete!==7){toast("Complete all 7 subjects before saving.");return}const name=$("#semesterName").value.trim()||`Semester ${saved.length+1}`;saved.push({name,sgpa:r.sgpa,credits:r.creditCount,mode:r.mode});localStorage.setItem("domiGradeSemesters",JSON.stringify(saved));renderSaved();toast(`${name} saved in this browser.`)}
function renderSaved(){const box=$("#savedSemesters");box.innerHTML=saved.length?saved.map((s,i)=>`<span class="saved-item">${s.name}: <b>${s.sgpa.toFixed(2)}</b><button data-remove="${i}" aria-label="Remove ${s.name}">×</button></span>`).join(""):"";box.querySelectorAll("button").forEach(b=>b.onclick=()=>{saved.splice(Number(b.dataset.remove),1);localStorage.setItem("domiGradeSemesters",JSON.stringify(saved));renderSaved();$("#cgpaResult").classList.add("hidden")})}
function calculateCgpa(){if(!saved.length){toast("Save at least one completed semester first.");return}const credits=saved.reduce((a,s)=>a+s.credits,0),sum=saved.reduce((a,s)=>a+s.sgpa*s.credits,0),cgpa=sum/credits;$("#cgpaResult").innerHTML=`CGPA: <strong>${cgpa.toFixed(2)} / 10</strong> <span>· ${saved.length} saved semester(s)</span>`;$("#cgpaResult").classList.remove("hidden")}
$("#gradeSettingsBtn").onclick=()=>$("#gradeEditor").classList.toggle("hidden");
$("#saveGrades").onclick=saveGradeScale;
document.querySelectorAll('input[name="mode"]').forEach(r=>r.onchange=()=>{document.querySelectorAll(".mode-option").forEach(x=>x.classList.remove("selected"));r.closest(".mode-option").classList.add("selected");update()});
$("#saveSemester").onclick=saveSemester;$("#calculateCgpa").onclick=calculateCgpa;
$("#resetBtn").onclick=()=>{if(confirm("Clear all marks entered for this semester?")){$("#subjects").querySelectorAll("input").forEach(i=>{i.value="";i.classList.remove("invalid")});update();toast("Current marks cleared.")}};
try{saved=JSON.parse(localStorage.getItem("domiGradeSemesters")||"[]")}catch{saved=[]}
renderSubjects();renderGrades();renderSaved();update();
