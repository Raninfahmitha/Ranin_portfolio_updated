/* ===== Data ===== */
const EMAIL="raninrafa2004@gmail.com";
const LINKEDIN="https://www.linkedin.com/in/ranin-fahmitha-76388a2a4/";
const GITHUB="https://github.com/Raninfahmitha?tab=repositories";
const NAV=[["index.html","Home"],["about.html","About"],["projects.html","Projects"],["skills.html","Skills"],["certifications.html","Certifications"],["contact.html","Contact"]];
const SMALL=[["weather-app.mp4","Weather search app","Search any city for live weather. HTML, CSS, JavaScript and a public weather API."],["tic-tac-toe.mp4","Tic-Tac-Toe","Two-player game with win and draw detection and a restart button."],["stopwatch.mp4","Stopwatch","Start, stop and reset with a live hours, minutes and seconds counter."]];
const PROJECTS=[
{t:"Telecom Customer Churn Analytics & Prediction",cats:["python","ml"],
 what:"Preprocessed the data, engineered features, analysed churn drivers and trained Logistic Regression and Random Forest models.",
 out:"An interactive web app that flags high-risk customers by churn probability, shows feature importance and exports churn reports for retention decisions.",
 tags:["Python","Pandas","NumPy","Matplotlib","Predictive modelling"],url:"https://github.com/Raninfahmitha/Telecom_Customer_Churn_Analytics_Prediction"},
{t:"Recruitment Analytics Dashboard",cats:["powerbi","sql","python"],
 what:"Cleaned candidate data, ran EDA and built KPI and recruitment funnel analysis with Python, SQL and Power BI.",
 out:"An interactive Power BI dashboard on candidate selection, recruitment-source performance, application trends and in-demand skills.",
 tags:["Power BI (DAX)","SQL","Python","MySQL","KPI analysis"],url:"https://github.com/Raninfahmitha/Recruitment-Analytics"},
{t:"Weather Prediction & Analytics App",cats:["python","ml"],
 what:"Built during my AI internship at Rinex.AI: a model that learns from weather data to predict conditions.",
 out:"An AI-based weather app that predicts the weather and presents the results in an easy-to-read view.",
 tags:["Python","Pandas","NumPy","Matplotlib"]}
];
const FILTERS=[["all","All"],["python","Python"],["powerbi","Power BI"],["sql","SQL"],["ml","Machine learning"]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");

/* ===== Header and footer (shared on every page) ===== */
const page=location.pathname.split("/").pop()||"index.html";
$("#site-header").outerHTML=`<div id="bar"></div><nav class="nav" aria-label="Main"><div class="wrap">
<a class="brand" href="index.html">Ranin Fahmitha R</a>
<div class="links" id="links">${NAV.map(([h,n])=>`<a href="${h}"${h===page?' aria-current="page"':""}>${n}</a>`).join("")}</div>
<div class="btns"><button class="icon" id="theme" type="button" aria-label="Switch light or dark theme"></button>
<button class="icon" id="menu" type="button" aria-label="Open menu" aria-expanded="false">☰</button></div></div></nav>`;
$("#site-footer").outerHTML=`<footer><div class="wrap"><span>© 2026 Ranin Fahmitha R · Woodlands, Singapore</span>
<span><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${GITHUB}" target="_blank" rel="noopener">GitHub</a> · <a href="mailto:${EMAIL}">Email</a></span></div></footer>
<button class="icon" id="top" type="button" aria-label="Back to top">↑</button>`;

/* ===== Theme ===== */
const root=document.documentElement,tb=$("#theme");
const setTheme=t=>{root.dataset.theme=t;tb.textContent=t==="dark"?"☀":"☾";try{localStorage.theme2=t}catch(e){}};
setTheme(root.dataset.theme||"light");
tb.onclick=()=>setTheme(root.dataset.theme==="dark"?"light":"dark");

/* ===== Mobile menu, progress bar, back to top ===== */
$("#menu").onclick=e=>{const o=$("#links").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)};
addEventListener("scroll",()=>{
 const h=root.scrollHeight-innerHeight;$("#bar").style.width=(h>0?scrollY/h*100:0)+"%";
 $("#top").classList.toggle("show",scrollY>500)},{passive:true});
$("#top").onclick=()=>scrollTo({top:0});

/* ===== Count-up stats ===== */
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
$$("[data-n]").forEach(el=>{
 const to=+el.dataset.n,d=+(el.dataset.d||0),t0=performance.now();
 if(reduce){el.textContent=to.toFixed(d);return}
 (function f(t){const p=Math.min((t-t0)/1100,1);el.textContent=(to*(1-Math.pow(1-p,3))).toFixed(d);if(p<1)requestAnimationFrame(f)})(t0);
});

/* ===== Typing roles on the home page ===== */
const ty=$("#typed");
if(ty){const w=["Data Analyst","Dashboard builder","Python and SQL practitioner"];let i=0,c=0,del=false;
 if(reduce){ty.innerHTML=`<b>${w[0]}</b>`}else(function tick(){
  const s=w[i];c+=del?-1:1;ty.innerHTML=`<b>${s.slice(0,c)}</b><i></i>`;
  let ms=del?40:80;if(!del&&c===s.length){del=true;ms=1400}else if(del&&c===0){del=false;i=(i+1)%w.length;ms=300}
  setTimeout(tick,ms)})();}

/* ===== Project cards and filters ===== */
const card=p=>`<article class="proj"><h3>${esc(p.t)}</h3><div><h4>What I did</h4><p>${p.what}</p></div><div><h4>Output</h4><p>${p.out}</p></div>
<div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
${p.url?`<a class="btn sm" href="${p.url}" target="_blank" rel="noopener">View on GitHub</a>`:""}</article>`;

const pg=$("#projectGrid");
if(pg){const fb=$("#filters");
 fb.innerHTML=FILTERS.map(([k,n],i)=>`<button class="chip" type="button" data-k="${k}" aria-pressed="${i===0}">${n}</button>`).join("");
 const show=k=>{pg.innerHTML=PROJECTS.filter(p=>k==="all"||p.cats.includes(k)).map(card).join("")||"<p class='lead'>No projects in this group yet.</p>";
  $$(".chip",fb).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k))};
 fb.onclick=e=>{if(e.target.dataset.k)show(e.target.dataset.k)};show("all");}

/* ===== Skills search ===== */
const ss=$("#skillSearch");
if(ss)ss.oninput=()=>{const q=ss.value.trim().toLowerCase();
 $$(".sk>div").forEach(g=>{let any=false;$$(".tag",g).forEach(t=>{const m=!q||t.textContent.toLowerCase().includes(q);t.classList.toggle("hide",!m);any=any||m});g.classList.toggle("hide",!any)})};

/* ===== Certificate viewer ===== */
const dlg=$("#viewer");
if(dlg)$$(".cc button").forEach(b=>b.onclick=()=>{$("img",dlg).src=b.dataset.src;$("img",dlg).alt=b.dataset.alt;dlg.showModal()});
if(dlg)dlg.onclick=e=>{if(e.target===dlg||e.target.tagName==="BUTTON")dlg.close()};

/* ===== Contact form (opens the visitor's email app, no server needed) ===== */
const cf=$("#cform");
if(cf)cf.onsubmit=async e=>{e.preventDefault();const f=new FormData(cf),b=$("#csend"),st=$("#cstat");
 b.disabled=true;b.textContent="Sending...";st.textContent="";
 try{const r=await fetch("https://formsubmit.co/ajax/"+EMAIL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
  body:JSON.stringify({name:f.get("name"),email:f.get("email"),subject:f.get("subject"),message:f.get("message"),_subject:"Portfolio message: "+(f.get("subject")||f.get("name")),_replyto:f.get("email"),_template:"table",_captcha:"false",_honey:f.get("_honey")})});
  const j=await r.json();if(!r.ok||j.success==="false")throw 0;
  st.style.color="#1a9d6f";st.textContent="Message sent. I will reply to your email soon.";cf.reset()}
 catch(x){st.style.color="var(--coral)";st.innerHTML=`Could not send. Please <a href="mailto:${EMAIL}">email me directly</a>.`}
 b.disabled=false;b.textContent="Send message"};
$$("[data-copy]").forEach(b=>b.onclick=()=>{const o=b.textContent;
 navigator.clipboard.writeText(EMAIL).then(()=>{b.textContent="Copied";setTimeout(()=>b.textContent=o,1800)},()=>{b.textContent=EMAIL})});

/* ===== Case study tabs ===== */
$$(".cs-tabs").forEach(t=>{const k=t.dataset.p,b=[...t.children],p=$$('.cs-panel[data-p="'+k+'"]');
 b.forEach((x,i)=>x.onclick=()=>b.forEach((y,j)=>{y.setAttribute("aria-selected",i===j);p[j].classList.toggle("on",i===j)}))});

/* ===== Small project videos (add a line to SMALL for each extra video in assets/) ===== */
const vd=$(".vids");if(vd)vd.innerHTML=SMALL.map(([f,t,d])=>`<div><video controls preload="none" src="assets/${f}"></video><h3>${t}</h3><p>${d}</p></div>`).join("");

/* ===== Mobile action bar and scroll reveal ===== */
document.body.insertAdjacentHTML("beforeend",`<nav class="mbar" aria-label="Quick actions"><a href="assets/Ranin-Fahmitha-Resume.pdf" download>Resume</a><a href="mailto:${EMAIL}">Email</a><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></nav>`);
if(!reduce&&"IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
 $$(".sec,.cs,.fv article,.chartbox,.sim,.mt,.cta,.how div,.kp div").forEach(e=>{e.classList.add("rv");io.observe(e)})}
