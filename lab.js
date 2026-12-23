(()=>{
const P={v:'#8A4DFF',c:'#F26B4A',t:'#FFB454',a:'#E8833A',s:'#4C7DFF'};
Chart.defaults.font.family='Figtree,system-ui,sans-serif';Chart.defaults.font.size=14;
const cs=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();const D=DATA;let ch,cur;
const mk=(type,l,ds,o={})=>{if(ch)ch.destroy();Chart.defaults.color=cs('--mute');ch=new Chart(document.getElementById('cv'),{type,data:{labels:l,datasets:ds},options:Object.assign({responsive:true,maintainAspectRatio:true,aspectRatio:matchMedia('(max-width:600px)').matches?1.15:2.1,plugins:{legend:{display:ds.length>1}},scales:{y:{beginAtZero:true,grid:{color:cs('--line')}},x:{grid:{display:false}}}},o)})};
const ds=(label,data,color,extra={})=>Object.assign({label,data,backgroundColor:color,borderColor:color,borderRadius:8},extra);
const H={
funnel:['HireLens funnel',()=>mk('bar',['Applied','Under Review','Shortlisted','Interview','Selected'],[ds('Applications that reached stage',[500,396,238,153,99],[P.s,P.v,P.c,P.a,P.t])],{indexAxis:'y',aspectRatio:matchMedia('(max-width:600px)').matches?1.2:2.6}),'Only 99 of 500 applications end in a hire. The largest drop is between Under Review and Shortlisted: 396 to 238.'],
trend:['Monthly trend',()=>mk('line',D.month.l,[ds('Applications',D.month.apps,P.v,{tension:.35,fill:true,backgroundColor:'rgba(91,61,245,.12)',pointRadius:4}),ds('Selected',D.month.sel,P.t,{tension:.35,pointRadius:4})]),'October 2025 was the busiest month with 57 applications. August 2025 was the quietest with 28.'],
role:['Role performance',()=>mk('bar',D.role.l,[ds('Shortlist rate %',D.role.sl,P.v),ds('Selection rate %',D.role.se,P.c)]),'Business Analyst has the highest shortlist rate (59.0%), but Data Analyst converts best to selection (20.7%). HR Analyst gets the most applications (96) and selects only 9.4%.'],
source:['Source effectiveness',()=>mk('bar',D.source.l,[ds('Selection rate %',D.source.se,[P.t,P.s,P.v,P.a,P.c,'#9AA4D6'])]),'Naukri converts best (20.3% selected). LinkedIn brings the most applicants (113) but converts the least (13.3%).'],
skills:['Skills demand',()=>mk('bar',D.skills.l,[ds('Candidates with skill',D.skills.n,[P.v,P.c,P.t,P.a,P.s,P.v,P.c,P.t])]),'Statistics, Excel and Python are the most common skills, held by 236 to 253 of 500 candidates.'],
cc:['Churn by contract',()=>mk('bar',D.churn_contract.l,[ds('Churn rate %',D.churn_contract.v,[P.c,P.a,P.t])]),'Month-to-month customers churn at 42.7% versus 2.8% on two-year contracts. Contract type is the clearest lever for retention.'],
ct:['Churn by tenure',()=>mk('line',D.churn_tenure.l.map(x=>x+' months'),[ds('Churn rate %',D.churn_tenure.v,P.c,{tension:.35,fill:true,backgroundColor:'rgba(255,90,120,.12)',pointRadius:5})]),'Customers in their first six months churn at 52.9%. After four years it falls to 9.5%. Early-life retention offers matter most.'],
cn:['Churn by internet service',()=>mk('bar',D.churn_net.l,[ds('Churn rate %',D.churn_net.v,[P.a,P.c,P.t])]),'Fiber optic customers churn at 41.9% versus 19.0% on DSL, which points to a service or price problem worth investigating.']};
const G={h:['funnel','trend','role','source','skills'],c:['cc','ct','cn']};let grp='h';
const pills=document.getElementById('lp'),sub=document.getElementById('ls');
function show(k){cur=k;const [,f,i]=H[k];f();document.getElementById('ins').textContent=i;sub.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k==k));document.getElementById('syn').style.display=grp=='h'?'block':'none'}
function setG(g){grp=g;pills.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.g==g));sub.innerHTML=G[g].map(k=>`<button role="tab" data-k="${k}">${H[k][0]}</button>`).join('');sub.querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.k));show(G[g][0])}
pills.querySelectorAll('button').forEach(b=>b.onclick=()=>setG(b.dataset.g));setG('h');
/* churn simulator */
const L=D.lr,$=i=>document.getElementById(i);
function sim(){const x=[+$('s_t').value,+$('s_m').value,+$('s_c').value,+$('s_i').value,+$('s_s').checked,+$('s_p').checked];
$('o_t').textContent=x[0];$('o_m').textContent=x[1];
let z=L.b;x.forEach((v,i)=>z+=L.w[i]*(v-L.mu[i])/L.sd[i]);const p=1/(1+Math.exp(-z));
$('pc').textContent=(p*100).toFixed(1)+'%';$('arc').style.strokeDashoffset=251-251*p;
const col=p>.5?'#ff5a78':p>.3?'#ffb020':'#00c2b3';$('arc').style.stroke=col;
$('vd').textContent=p>.5?'High churn risk':p>.3?'Medium churn risk':'Low churn risk';
const a=[];if(p>.5)a.push('Offer a targeted retention discount');if(p>.3&&p<=.5)a.push('Offer a loyalty reward programme');if(x[2]==0)a.push('Promote a long-term contract plan');if(x[0]<6)a.push('Give welcome loyalty rewards');if(x[1]>80)a.push('Offer bundle pricing to lower the bill');if(x[4])a.push('Provide senior-friendly support');if(p<.15)a.push('Loyal customer: offer referral benefits');
$('adv').innerHTML=(a.length?a:['Keep monitoring this customer']).map(t=>'<li>'+t+'</li>').join('')}
document.querySelectorAll('.sim input,.sim select').forEach(e=>e.oninput=sim);sim();

new MutationObserver(()=>show(cur)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();