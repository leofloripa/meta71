(()=>{
const v=document.createElement('div');v.className='v';v.id='v-coach';v.hidden=true;
v.innerHTML='<section><h2>Revisão semanal</h2><div class="mut">O coach analisa seus últimos 7 dias e ajusta suas metas.</div><button id="cr" style="margin-top:10px">Fazer revisão da semana</button><div class="mut" id="cm" style="margin-top:8px"></div></section><section id="cv" hidden></section><section><h2>Pergunte ao coach</h2><div class="row"><input id="cq" placeholder="Ex.: sinto fome à noite"><button id="cs">Enviar</button></div><div id="ca" style="margin-top:8px"></div></section>';
document.querySelector('main').appendChild(v);
const nb=document.createElement('button');nb.dataset.v='coach';nb.textContent='Coach';
document.querySelector('nav').insertBefore(nb,document.querySelector('nav button[data-v=perfil]'));
nb.onclick=()=>{document.querySelectorAll('.v').forEach(x=>x.hidden=x.id!='v-coach');document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x==nb))};
const days=()=>{const o=[];for(let i=6;i>=0;i--){const x=new Date(T);x.setUTCDate(x.getUTCDate()-i);const k=x.toISOString().slice(0,10),fl=d.food[k]||[];o.push({dia:k,peso:d.w[k]??null,kcal:fl.reduce((a,b)=>a+b.k,0),proteina:fl.reduce((a,b)=>a+(b.p||0),0),copos_agua:d.water[k]||0,treino:cd ~/meta71d.tr[k]})}return o};
const ctx=()=>{const P=plan();return `Pessoa: ${d.sex=='m'?'homem':'mulher'}, ${d.age} anos, ${d.h} cm, ${cur()} kg, meta ${d.goal} kg. Metas atuais: ${P.kc} kcal e ${P.pr} g de proteína por dia. Últimos 7 dias: ${JSON.stringify(days())}.`};
function rc(){const c=d.coach,s=$('cv');if(!c){s.hidden=true;return}s.hidden=false;const li=a=>(a||[]).map(x=>'<li>'+esc(x)+'</li>').join('');
 s.innerHTML=`<h2>Revisão de ${esc(c.day)}</h2><p>${esc(c.resumo)}</p><b>O que foi bem</b><ul>${li(c.acertos)}</ul><b>Para melhorar</b><ul>${li(c.melhorar)}</ul><b>Foco da semana</b><ul>${li(c.foco)}</ul><p>Metas sugeridas: <b>${c.kcal} kcal</b> e <b>${c.proteina} g</b> de proteína.</p>${d.adj&&d.adj.at==c.day?'<div class="mut">Metas aplicadas.</div>':'<button id="ap">Aplicar novas metas</button>'}<p class="mut">${esc(c.mensagem)}</p>`;
 const ap=$('ap');if(ap)ap.onclick=()=>{d.adj={kc:c.kcal,pr:c.proteina,at:c.day};save()}}
$('cr').onclick=async()=>{if(!plan()){$('cm').textContent='Preencha o Perfil primeiro (sexo).';return}$('cm').textContent='Analisando sua semana…';
 try{const fl=d.sex=='m'?1500:1200,b=plan().kc,
  r=await ai(ctx()+` Você é um coach de emagrecimento. Ritmo desejado: cerca de ${(d.pace/1100).toFixed(1)} kg por semana. Analise adesão e tendência de peso e ajuste o plano com segurança: calorias nunca abaixo de ${fl}, mudança máxima de 150 kcal; proteína entre 1,6 e 2,2 g por kg do peso-meta; se houver sinal de risco ou perda muito rápida, recomende procurar um médico. Responda só JSON: {"resumo":"2 frases","acertos":["..."],"melhorar":["..."],"kcal":0,"proteina":0,"foco":["3 ações práticas"],"mensagem":"frase curta de incentivo"}`,900);
  r.day=T;r.kcal=Math.min(Math.max(Math.round(r.kcal),b-150,fl),b+150);r.proteina=Math.round(r.proteina);d.coach=r;$('cm').textContent='';save()}
 catch(x){$('cm').textContent='Erro: '+x.message}};
$('cs').onclick=async()=>{const q=$('cq').value.trim();if(!q)return;if(!plan()){$('ca').textContent='Preencha o Perfil primeiro (sexo).';return}$('ca').textContent='…';
 try{const r=await ai(ctx()+` Você é um coach de emagrecimento acolhedor e prático. Responda em até 5 frases, sem indicar remédios nem dietas extremas. Pergunta: ${q}. Responda só JSON: {"resposta":"..."}`,500);$('ca').textContent=r.resposta;$('cq').value=''}
 catch(x){$('ca').textContent='Erro: '+x.message}};
const bp=plan;plan=function(){const p=bp();if(p&&d.adj){p.kc=d.adj.kc;p.pr=d.adj.pr}return p};
const bd=pend;pend=function(){const o=bd();if((new Date(T)-new Date(d.t0))/864e5>=6&&(!d.coach||(new Date(T)-new Date(d.coach.day))/864e5>=7))o.push('Fazer a revisão semanal no Coach');return o};
const br=render;render=function(){br();rc()};
render();
})();
