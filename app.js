const pages = ["overview","projects","office","agents","tasks","workflow","comms","workspace","testing","files","analytics","settings"];
const pageNames = {overview:"Overview",projects:"Projects",office:"Virtual office",agents:"AI agents",tasks:"Task manager",workflow:"Workflow builder",comms:"Agent communication",workspace:"Code workspace",testing:"Testing center",files:"Files & docs",analytics:"Analytics",settings:"Settings"};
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
$("projectForm").addEventListener("submit",e=>{e.preventDefault();const name=$("projectName").value.trim();if(!name)return;const brief=$("projectBrief").value.trim();comms.unshift(["M","Manager Agent","Received a new brief for "+name+". "+(brief?"Brief captured and ready for task planning.":"Waiting for a detailed project brief."),"New project · Just now","purple-bg"]);renderComms();closeModal();$("projectForm").reset();toast("Project brief added to your workspace. Connect an agent backend to start execution.");navigate("projects")});
$("addTaskBtn").addEventListener("click",()=>{const title=prompt("What task should be added?");if(title&&title.trim()){tasks.push({title:title.trim(),desc:"New task added to the workspace.",owner:"Manager Agent",state:"todo"});renderTasks();toast("Task added to the To do column.")}});
$("createAgentBtn").addEventListener("click",()=>toast("Agent creation UI is ready for a connected agent orchestration backend."));
$("runWorkflowBtn").addEventListener("click",()=>{toast("Demo workflow started: requirement → planning → design & architecture → build → QA.");const btn=$("runWorkflowBtn");btn.textContent="✓ Demo workflow complete";setTimeout(()=>btn.textContent="▶ Run demo workflow",2600)});
$("runTestsBtn").addEventListener("click",()=>{toast("Sample checks completed: 3 passed, 1 needs review.");$("testResults").insertAdjacentHTML("afterbegin",'<div class="test-row"><span class="test-pass">✓</span><span><b>Workspace smoke test</b><small>Sample run · 0.31s · Just now</small></span><span class="status-pill complete">Passed</span></div>')});
$("copyCodeBtn").addEventListener("click",()=>{const code=document.querySelector(".code-panel code").innerText;navigator.clipboard?.writeText(code).then(()=>toast("Example copied to clipboard.")).catch(()=>toast("Select and copy the code preview."))});
$("uploadInfoBtn").addEventListener("click",()=>toast("File storage will be available when a backend is connected."));
renderAgents();renderTasks();renderProjects();renderComms();
