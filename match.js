(()=>{const box=document.getElementById('mt');if(!box)return;
const mine=['Python','SQL','MySQL','MongoDB','Excel','Power BI','Tableau','Pandas','NumPy','Matplotlib','Statistics','Data Visualization','Agile','Communication'];
const sel=new Set(mine);const ch=document.getElementById('mc'),ex=document.getElementById('me'),eo=document.getElementById('mo'),out=document.getElementById('mr');
ch.innerHTML=SKILLS.map(s=>`<button type="button" class="chip" data-s="${s}" aria-pressed="${sel.has(s)}">${s}</button>`).join('');
function run(){const y=+ex.value;eo.textContent=y;
const r=JOBS.filter(j=>j.st==='Open').map(j=>{const tot=j.m.length*2+j.p.length;let got=0;const miss=[];
j.m.forEach(s=>sel.has(s)?got+=2:miss.push(s));j.p.forEach(s=>sel.has(s)&&(got+=1));
const sm=got/tot*100,ef=Math.min(y/Math.max(j.min,.5),1)*100,sc=(.65*sm+.2*ef)/.85;
const v=sc>=70&&!miss.length?'Recommended':sc>=50?'Review':'Weak fit';return{j,sc,miss,v}}).sort((a,b)=>b.sc-a.sc).slice(0,5);
out.innerHTML=r.map(x=>`<li><div><b>${x.j.t}</b><small>${x.j.loc} · min ${x.j.min} yr</small></div><div class="bar"><i style="width:${x.sc}%"></i></div><span class="vd ${x.v=="Recommended"?"R":x.v=="Weak fit"?"W":""}">${Math.round(x.sc)} · ${x.v}</span>${x.miss.length?`<small class="ms">Missing required: ${x.miss.join(', ')}</small>`:''}</li>`).join('')}
ch.onclick=e=>{const s=e.target.dataset.s;if(!s)return;sel.has(s)?sel.delete(s):sel.add(s);e.target.setAttribute('aria-pressed',sel.has(s));run()};ex.oninput=run;run()})();
