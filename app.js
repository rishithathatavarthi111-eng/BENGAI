const pages = ["overview","research","projects","office","agents","tasks","workflow","comms","workspace","testing","files","analytics","settings"];
const pageNames = {overview:"Overview",research:"Research studio",projects:"Projects",office:"Research office",agents:"Research team",tasks:"Task manager",workflow:"Workflow builder",comms:"Team discussions",workspace:"Code workspace",testing:"Testing center",files:"Files & docs",analytics:"Analytics",settings:"Settings"};
const agents = [
 {name:"Lead Researcher",role:"Research direction & discovery",icon:"✦",tone:"purple",status:"Ready",desc:"Frames the research question, searches trusted sources and maps the current state of knowledge."},
 {name:"Evidence Analyst",role:"Evidence quality & verification",icon:"◈",tone:"blue",status:"Ready",desc:"Checks source quality, compares claims and identifies limitations or conflicting evidence."},
 {name:"Synthesis Researcher",role:"Cross-perspective synthesis",icon:"✧",tone:"cyan",status:"Ready",desc:"Combines independent findings into a balanced explanation and clear conclusion."}
];
let tasks = [
 {title:"Define product requirements",desc:"Clarify target users and first release scope.",owner:"Manager Agent",state:"done"},
 {title:"Create design tokens",desc:"Set colors, typography and spacing rules.",owner:"UI / UX Agent",state:"done"},
 {title:"Build navigation shell",desc:"Responsive layout and route structure.",owner:"Frontend Agent",state:"progress"},
 {title:"Design database schema",desc:"Model users, projects and tasks.",owner:"Architect Agent",state:"progress"},
 {title:"Implement project API",desc:"Create validated project endpoints.",owner:"Backend Agent",state:"todo"},
 {title:"Write onboarding tests",desc:"Cover first-time workspace flow.",owner:"QA Agent",state:"todo"},
 {title:"Review accessibility",desc:"Keyboard and contrast checks.",owner:"QA Agent",state:"todo"}
];
const comms = [
 ["R","Lead Researcher","Ready to investigate a new research question and locate primary sources.","Discovery · Ready","purple-bg"],
 ["E","Evidence Analyst","Will review source quality, conflicting claims and research limitations.","Evidence review · Ready","blue-bg"],
 ["S","Synthesis Researcher","Will connect findings and prepare a balanced conclusion.","Synthesis · Ready","green-bg"],
 ["L","Literature Scout","Ready to locate relevant papers and institutional reports.","Literature search · Ready","blue-bg"],
 ["C","Counterpoint Reviewer","Will look for alternative explanations and unanswered questions.","Critical review · Ready","orange-bg"],
 ["F","Fact Checker","Ready to cross-check key claims against independent sources.","Verification · Ready","pink-bg"]
];
const $ = (id)=>document.getElementById(id);
function makeSnow(){const layer=$("snowfall");if(!layer||layer.childElementCount)return;for(let i=0;i<64;i++){const flake=document.createElement("i");flake.className="snowflake";flake.style.setProperty("--x",Math.random()*100+"%");flake.style.setProperty("--size",(2+Math.random()*4)+"px");flake.style.setProperty("--opacity",(0.25+Math.random()*0.65).toFixed(2));flake.style.setProperty("--duration",(9+Math.random()*15)+"s");flake.style.setProperty("--delay",(-Math.random()*22)+"s");layer.appendChild(flake)}}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function navigate(page){if(!pages.includes(page))return;document.querySelectorAll(".page").forEach(p=>p.classList.remove("active-page"));$("page-"+page).classList.add("active-page");document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("crumbCurrent").textContent=pageNames[page];$("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
function renderAgents(){$("agentGrid").innerHTML=agents.map((a,i)=>`<article class="agent-card"><div class="agent-state">${a.status}</div><div class="agent-card-top"><div class="agent-icon ${a.tone}">${a.icon}</div><div><h3>${a.name}</h3><div class="role">${a.role}</div></div></div><p>${a.desc}</p><button data-agent="${i}">View agent details →</button></article>`).join("");document.querySelectorAll("[data-agent]").forEach(b=>b.addEventListener("click",()=>{const a=agents[Number(b.dataset.agent)];toast(a.name+" · "+a.desc)}))}
function renderTasks(){const states=[["todo","To do"],["progress","In progress"],["done","Completed"]];$("taskBoard").innerHTML=states.map(([key,label])=>`<div class="task-column"><h3>${label}<span>${tasks.filter(t=>t.state===key).length}</span></h3>${tasks.filter(t=>t.state===key).map(t=>`<article class="task-card"><b>${t.title}</b><p>${t.desc}</p><small>◉ ${t.owner}</small></article>`).join("")||'<p class="muted">No tasks here yet.</p>'}</div>`).join("");$("taskCount").textContent=tasks.length}
function renderProjects(){const data=[["Nova Commerce","Full-stack e-commerce platform","building",72,"2 min ago","N","violet"],["FinTrack Mobile","Personal finance application","review",91,"1 hour ago","F","blue"],["Campus Connect","Student community platform","complete",100,"Yesterday","C","green"]];$("projectCards").innerHTML=data.map(p=>`<article class="project-card"><div class="project-name"><span class="project-symbol ${p[6]}">${p[5]}</span><span><h3>${p[0]}</h3><small class="muted">${p[1]}</small></span></div><p>Coordinated delivery with specialist agents across design, engineering and quality.</p><span class="status-pill ${p[2]}">● ${p[2]==="complete"?"Completed":p[2]==="review"?"In review":"In progress"}</span><div class="progress-track"><i style="width:${p[3]}%"></i></div><div class="card-meta"><span>${p[3]}% complete</span><span>${p[4]}</span></div></article>`).join("")}
function renderComms(){$("commsFeed").innerHTML=comms.map(c=>`<div class="comms-entry"><div class="activity-avatar ${c[4]}">${c[0]}</div><div><b>${c[1]}</b><p>${c[2]}</p><small>${c[3]}</small></div></div>`).join("")}
function openModal(title="Create a project",desc="Tell your AI team what you want to build."){$("modalTitle").textContent=title;$("modalDescription").textContent=desc;$("modalBackdrop").classList.add("show");$("projectName").focus()}
function closeModal(){$("modalBackdrop").classList.remove("show")}
$("newProjectBtn").addEventListener("click",()=>openModal());$("newProjectBtn2").addEventListener("click",()=>openModal());$("modalClose").addEventListener("click",closeModal);$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal()});
$("projectForm").addEventListener("submit",async e=>{e.preventDefault();const name=$("projectName").value.trim();const brief=$("projectBrief").value.trim();if(!name||!brief){toast("Add a project name and a short description first.");return}const submit=$("projectForm").querySelector('button[type="submit"]');submit.disabled=true;submit.textContent="Manager agent is planning…";try{const response=await fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,brief})});const data=await response.json();if(!response.ok)throw new Error(data.error||"The AI planner could not complete this request.");let plan=data.plan;if(typeof plan==="string"){try{plan=JSON.parse(plan)}catch{plan={summary:plan,tasks:[]}}}const planned=Array.isArray(plan.tasks)?plan.tasks:[];planned.forEach(t=>tasks.push({title:String(t.title||"New task").slice(0,120),desc:String(t.description||"AI-generated task").slice(0,240),owner:String(t.agent||"Manager Agent").slice(0,60),state:"todo"}));comms.unshift(["M","Manager Agent",String(plan.summary||"Created a project plan for "+name).slice(0,500),"AI planning · Just now","purple-bg"]);if(planned.length)comms.unshift(["A","Agent Team",planned.length+" tasks have been prepared and are ready for review. No code has been executed.","Task handoff · Just now","blue-bg"]);renderComms();renderTasks();closeModal();$("projectForm").reset();toast("AI project plan created. Review the tasks in Task Manager.");navigate("tasks")}catch(err){toast(err.message)}finally{submit.disabled=false;submit.innerHTML='Create project <span>→</span>'}});
$("addTaskBtn").addEventListener("click",()=>{const title=prompt("What task should be added?");if(title&&title.trim()){tasks.push({title:title.trim(),desc:"New task added to the workspace.",owner:"Manager Agent",state:"todo"});renderTasks();toast("Task added to the To do column.")}});
$("createAgentBtn").addEventListener("click",()=>toast("Agent creation UI is ready for a connected agent orchestration backend."));
$("runWorkflowBtn").addEventListener("click",()=>{toast("Demo workflow started: requirement → planning → design & architecture → build → QA.");const btn=$("runWorkflowBtn");btn.textContent="✓ Demo workflow complete";setTimeout(()=>btn.textContent="▶ Run demo workflow",2600)});
$("runTestsBtn").addEventListener("click",()=>{toast("Sample checks completed: 3 passed, 1 needs review.");$("testResults").insertAdjacentHTML("afterbegin",'<div class="test-row"><span class="test-pass">✓</span><span><b>Workspace smoke test</b><small>Sample run · 0.31s · Just now</small></span><span class="status-pill complete">Passed</span></div>')});
$("copyCodeBtn").addEventListener("click",()=>{const code=document.querySelector(".code-panel code").innerText;navigator.clipboard?.writeText(code).then(()=>toast("Example copied to clipboard.")).catch(()=>toast("Select and copy the code preview."))});
$("uploadInfoBtn").addEventListener("click",()=>toast("File storage will be available when a backend is connected."));

const researchAgentDefaults=[
 {name:"Dr. Rhea Morgan",role:"Lead Researcher",task:"Defines the scope, background and key research questions.",face:"👩🏻‍🔬"},
 {name:"Noah Bennett",role:"Evidence Analyst",task:"Reviews the strength of claims, limitations and counterarguments.",face:"👨🏻‍💻"},
 {name:"Amara Chen",role:"Data Analyst",task:"Examines relevant quantitative patterns and measurements without inventing statistics.",face:"👩🏽‍💼"}
];
function setResearchAgents(statuses){
 const root=$("researchAgents");
 const activity=$("researchActivity");
 const roomIds=["roomLeadState","roomLiteratureState","roomEvidenceState"];
 root.innerHTML=researchAgentDefaults.map((agent,i)=>{
  const state=(statuses&&statuses[i])||"Ready";
  return '<article class="research-agent"><span class="agent-icon portrait-token">'+agent.face+'</span><div><b>'+agent.name+' <em>· '+agent.role+'</em></b><small>'+agent.task+'</small></div><span class="agent-state">'+state+'</span></article>';
 }).join("");
 activity.innerHTML=researchAgentDefaults.map((agent,i)=>{
  const state=(statuses&&statuses[i])||"Ready";
  const detail=state==="Ready"?"Waiting for the next research brief.":state==="Completed"?"Finished this stage of the coordinated research request.":state==="Error"?"This stage could not complete because the research request returned an error.":agent.task;
  return '<div class="research-activity-row"><span class="activity-face">'+agent.face+'</span><div><b>'+agent.name+' <em>· '+agent.role+'</em></b><p>'+detail+'</p></div><small class="'+(state==="Completed"?"done":state==="Error"?"error":"working")+'">'+state.toUpperCase()+'</small></div>';
 }).join("");
 roomIds.forEach((id,i)=>{const node=$(id);if(node){const state=(statuses&&statuses[i])||"READY";node.textContent="● "+state.toUpperCase();node.classList.toggle("busy",state!=="Ready"&&state!=="Completed"&&state!=="Error");}});
}
let latestResearchText="";
$("researchForm").addEventListener("submit",async event=>{
 event.preventDefault();
 const question=$("researchQuestion").value.trim();
 if(!question)return;
 const button=$("startResearchBtn");
 button.disabled=true;button.textContent="Researching…";
 $("researchLoading").hidden=false;$("researchResults").hidden=true;
 setResearchAgents(["Working on research brief…","Mapping literature…","Waiting for evidence review…"]);
 try{
  const response=await fetch("/api/research",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question})});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"Research could not be completed.");
  setResearchAgents(["Completed","Completed","Completed"]);
  $("researchReportTitle").textContent="Research: "+question.slice(0,90);
  $("researchSummary").textContent=data.summary||"The research team completed its review.";
  $("researchFindings").replaceChildren();
  (data.agents||[]).forEach(agent=>{
   const card=document.createElement("article");card.className="finding-card";
   const title=document.createElement("h3");title.textContent=agent.name;
   const body=document.createElement("p");body.textContent=agent.findings||"No separate findings were returned.";
   card.append(title,body);$("researchFindings").append(card);
  });
  $("researchConclusion").textContent=data.conclusion||"No conclusion was returned.";
  const sourceList=$("researchSources");sourceList.replaceChildren();
  (data.sources||[]).forEach(source=>{
   if(!source.url||!/^https?:\/\//i.test(source.url))return;
   const li=document.createElement("li"),a=document.createElement("a");
   a.href=source.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=source.title||source.url;
   li.append(a);sourceList.append(li);
  });
  latestResearchText=[data.summary||"",...(data.agents||[]).map(a=>a.name+"\n"+a.findings), "CONCLUSION\n"+(data.conclusion||""), "SOURCES\n"+(data.sources||[]).map(s=>s.title+" — "+s.url).join("\n")].join("\n\n");
  $("researchResults").hidden=false;
  comms.unshift(["R","Lead Researcher","Completed a specialist research review for: "+question.slice(0,150),"Research · Just now","purple-bg"]);
  comms.unshift(["E","Evidence Analyst","Reviewed the analysis for assumptions, uncertainty and conflicting perspectives.","Evidence review · Just now","blue-bg"]);
  comms.unshift(["S","Synthesis Researcher","Prepared the final report and conclusion.","Synthesis · Just now","green-bg"]);
  renderComms();
  toast("Research report is ready.");
 }catch(error){
  setResearchAgents(["Error","Ready","Ready"]);
  toast(error.message);
 }finally{
  $("researchLoading").hidden=true;button.disabled=false;button.innerHTML='Start research <span>→</span>';
 }
});
$("copyResearchBtn").addEventListener("click",async()=>{
 if(!latestResearchText)return;
 try{await navigator.clipboard.writeText(latestResearchText);toast("Research report copied.");}
 catch{toast("Clipboard access was unavailable.");}
});
setResearchAgents(["Ready","Ready","Ready"]);

renderAgents();renderTasks();renderProjects();renderComms();makeSnow();
