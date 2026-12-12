const pages = ["overview","research","projects","office","agents","tasks","workflow","comms","workspace","testing","files","analytics","settings"];
const pageNames = {overview:"Overview",research:"Research studio",projects:"Projects",office:"Virtual office",agents:"AI agents",tasks:"Task manager",workflow:"Workflow builder",comms:"Agent communication",workspace:"Code workspace",testing:"Testing center",files:"Files & docs",analytics:"Analytics",settings:"Settings"};
const agents = [
 {name:"Manager Agent",role:"Orchestration & planning",icon:"✦",tone:"purple",status:"Coordinating",desc:"Turns product briefs into milestones, dependencies and clear task assignments."},
 {name:"Architect Agent",role:"System architecture",icon:"◈",tone:"blue",status:"Online",desc:"Designs the technical structure, data model and integration boundaries."},
 {name:"UI / UX Agent",role:"Product design",icon:"✧",tone:"cyan",status:"Designing",desc:"Creates user journeys, component systems and accessible interface specifications."},
 {name:"Frontend Agent",role:"Frontend engineering",icon:"⌘",tone:"blue",status:"Coding",desc:"Builds responsive interfaces and connects them to application APIs."},
 {name:"Backend Agent",role:"Backend engineering",icon:"⌘",tone:"purple",status:"Coding",desc:"Implements services, data access, validation and API contracts."},
 {name:"QA Agent",role:"Testing & quality",icon:"✓",tone:"green",status:"Testing",desc:"Checks expected behavior, edge cases and regression risks."},
 {name:"Debugging Agent",role:"Issue investigation",icon:"⌁",tone:"orange",status:"Online",desc:"Triages failures, identifies likely causes and proposes focused fixes."},
 {name:"Documentation Agent",role:"Knowledge & handoff",icon:"▤",tone:"pink",status:"Writing",desc:"Maintains setup guides, API notes, decisions and release documentation."}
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
 ["M","Manager Agent","I translated the Nova Commerce brief into milestones and assigned the design and architecture workstreams.","Planning · Just now","purple-bg"],
 ["A","Architect Agent","Proposed a modular service boundary and shared the API contract with Backend Agent.","Architecture · 5 min ago","blue-bg"],
 ["U","UI / UX Agent","Shared the first dashboard layout and component tokens with Frontend Agent.","Design handoff · 9 min ago","blue-bg"],
 ["F","Frontend Agent","Acknowledged the design handoff. Navigation shell is in progress.","Development · 12 min ago","green-bg"],
 ["Q","QA Agent","Prepared a smoke-test checklist. Waiting for the first build artifact.","Quality · 18 min ago","orange-bg"],
 ["D","Documentation Agent","Captured setup assumptions and open questions in the project notes.","Documentation · 26 min ago","pink-bg"]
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
 {name:"Lead Researcher",status:"Searching independently"},
 {name:"Evidence Analyst",status:"Checking claims and counterpoints"},
 {name:"Synthesis Researcher",status:"Preparing final synthesis"}
];
function setResearchAgents(statuses){
 const root=$("researchAgents");
 root.innerHTML=researchAgentDefaults.map((agent,i)=>'<article class="research-agent"><span class="agent-icon '+["purple","blue","green"][i]+'">'+["R1","R2","R3"][i]+'</span><div><b>'+agent.name+'</b><small>'+agent.status+'</small></div><span class="agent-state">'+(statuses&&statuses[i]||"Standby")+'</span></article>').join("");
 const labels=["officeLeadStatus","officeEvidenceStatus","officeSynthesisStatus"];
 labels.forEach((id,i)=>$(id).textContent=(statuses&&statuses[i])||"Waiting");
}
let latestResearchText="";
$("researchForm").addEventListener("submit",async event=>{
 event.preventDefault();
 const question=$("researchQuestion").value.trim();
 if(!question)return;
 const button=$("startResearchBtn");
 button.disabled=true;button.textContent="Researching…";
 $("researchLoading").hidden=false;$("researchResults").hidden=true;
 setResearchAgents(["Searching…","Reviewing…","Waiting for findings"]);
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
  comms.unshift(["R","Lead Researcher","Completed independent web research for: "+question.slice(0,150),"Research · Just now","purple-bg"]);
  comms.unshift(["E","Evidence Analyst","Reviewed source-backed findings and noted uncertainty and conflicting evidence.","Evidence review · Just now","blue-bg"]);
  comms.unshift(["S","Synthesis Researcher","Prepared the final report and conclusion.","Synthesis · Just now","green-bg"]);
  renderComms();
  toast("Research report is ready.");
 }catch(error){
  setResearchAgents(["Error","Not started","Not started"]);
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
setResearchAgents();

renderAgents();renderTasks();renderProjects();renderComms();makeSnow();
