const $=id=>document.getElementById(id);
const cats=['VPC・VT起源','VT vs SVT','SVT機序','EPS'];
const sources={
 origin:['Xiong & Zhu. Electrocardiographic characteristics of idiopathic ventricular arrhythmias based on anatomy (2020).','https://pmc.ncbi.nlm.nih.gov/articles/PMC7679832/'],
 ot:['Electrocardiographic Criteria for Differentiating Left from Right Idiopathic Outflow Tract Ventricular Arrhythmias (2021).','https://pmc.ncbi.nlm.nih.gov/articles/PMC8076969/'],
 svt:['2019 ESC Guidelines for the management of patients with supraventricular tachycardia.','https://academic.oup.com/eurheartj/article/41/5/655/5556821'],
 eps:['Nagashima et al. SVT quest: The adventure diagnosing narrow QRS tachycardia (2024).','https://pmc.ncbi.nlm.nih.gov/articles/PMC11317754/'],
 wct:['Differential Diagnosis of Wide QRS Tachycardias (2020).','https://pmc.ncbi.nlm.nih.gov/articles/PMC7675136/'],
 epi:['Epicardial ventricular arrhythmia ablation: EHRA/HRS/APHRS/LAHRS/CHRS clinical consensus statement.','https://pmc.ncbi.nlm.nih.gov/articles/PMC11956854/'],
 at:['Management of patients with atrial tachycardia: EHRA clinical consensus statement.','https://pmc.ncbi.nlm.nih.gov/articles/PMC12755234/'],
 af:['2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation.','https://pmc.ncbi.nlm.nih.gov/articles/PMC11095842/']
};
let hist={};
try{let h=JSON.parse(localStorage.getItem('epquiz-v1')||'{}');if(h&&typeof h==='object'&&!Array.isArray(h))hist=h}catch{}
let queue=[],pos=0,current=null,answered=false,sessionCorrect=0,zoom=1,mobileLayout=window.innerWidth<=560,speed=25,viewIndex=0;
cats.forEach((c,i)=>$('cat').add(new Option(c,i)));
function pool(){const value=$('cat').value;return questions.filter(q=>value==='all'||(value==='ecg'?q.c!==3:q.c===Number(value)))}
function save(){try{localStorage.setItem('epquiz-v1',JSON.stringify(hist));$('storeNotice').hidden=true}catch{$('storeNotice').hidden=false}}
function stats(){let p=pool(),attempt=0,ok=0,miss=0;p.forEach(q=>{const h=hist[q.id];if(h){attempt+=Number(h.n)||0;ok+=Number(h.ok)||0;miss+=h.last===false}});$('total').textContent=p.length;$('accuracy').textContent=attempt?Math.round(ok/attempt*100)+'%':'—';$('accuracyLabel').textContent=attempt?'累積 '+ok+'/'+attempt:'累積正答率';$('missed').textContent=miss}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
$('cat').onchange=stats;stats();
$('start').onclick=()=>{let mode=$('mode').value;queue=shuffle(pool().filter(q=>mode==='all'||mode==='new'&&!hist[q.id]||mode==='miss'&&hist[q.id]?.last===false));pos=0;sessionCorrect=0;$('quiz').hidden=false;show();$('quiz').scrollIntoView({block:'start',behavior:'smooth'})};
$('reset').onclick=()=>{if(confirm('選択カテゴリーの学習履歴を消去しますか？')){pool().forEach(q=>delete hist[q.id]);save();stats();$('quiz').hidden=true;current=null}};
function show(){
 current=queue[pos]||null;answered=false;zoom=1;viewIndex=0;speed=current?.diagram.type==='ep'?50:25;$('feedback').hidden=true;$('feedback').replaceChildren();$('opts').replaceChildren();$('wave').replaceChildren();$('next').hidden=true;
 if(!current){$('category').textContent='学習結果';$('progress').textContent='';$('progressFill').style.width='100%';$('stem').textContent=queue.length?'終了：'+sessionCorrect+' / '+queue.length+' 問正解':'対象の問題がありません';return}
 const q=current;$('category').textContent=cats[q.c];$('progress').textContent=(pos+1)+' / '+queue.length;$('progressFill').style.width=(pos/queue.length*100)+'%';$('stem').textContent=q.s;
 renderWave();
 shuffle(q.o).forEach((o,i)=>{let b=document.createElement('button'),letter=document.createElement('span'),value=document.createElement('span');letter.textContent='ABCD'[i];letter.className='letter';value.textContent=o;b.dataset.opt=o;b.append(letter,value);b.onclick=()=>answer(b,o);$('opts').append(b)});
}
function answer(b,o){
 if(answered||!current)return;answered=true;
 const q=current,correct=o===q.o[0],h=hist[q.id]||{n:0,ok:0};h.n=(Number(h.n)||0)+1;h.ok=(Number(h.ok)||0)+Number(correct);h.last=correct;hist[q.id]=h;sessionCorrect+=Number(correct);save();stats();
 for(const x of $('opts').children){x.disabled=true;if(x.dataset.opt===q.o[0])x.className='good';else if(x===b)x.className='bad'}
 const f=$('feedback');f.classList.toggle('incorrect',!correct);f.hidden=false;const title=document.createElement('h3');title.textContent=(correct?'✓ 正解：':'不正解 ・ 正解：')+q.o[0];f.append(title);const ref=document.createElement('div');ref.className='question-ref';ref.textContent='問題番号：Q'+q.id.slice(1).padStart(3,'0');f.append(ref);
 for(const [label,text] of [['波形の読み方',q.reading],['診断根拠・鑑別',q.e]]){let h=document.createElement('h4'),p=document.createElement('p');h.textContent=label;p.textContent=text;f.append(h,p)}
 let h4=document.createElement('h4'),a=document.createElement('a');h4.textContent='参考文献';a.href=sources[q.source][1];a.textContent=sources[q.source][0];a.target='_blank';a.rel='noopener noreferrer';f.append(h4,a);$('next').hidden=false;$('progressFill').style.width=((pos+1)/queue.length*100)+'%';f.scrollIntoView({block:'nearest',behavior:'smooth'});
}
$('next').onclick=()=>{pos++;show();$('quiz').scrollIntoView({block:'start',behavior:'smooth'})};
const SVGNS='http://www.w3.org/2000/svg';
function el(name,attrs={},text){let node=document.createElementNS(SVGNS,name);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);if(text!==undefined)node.textContent=text;return node}
function ecgSVG(w){
 const sx=speed*4,sy=40,ep=w.type==='ep',is12=w.type==='12'||w.type==='chest';
 let rows,cols,cellW,cellH,startX,firstLabel,order;
 if(is12){
  if(w.type==='chest'){order=mobileLayout?[['V1','V4'],['V2','V5'],['V3','V6']]:[['V1','V2','V3'],['V4','V5','V6']]}
  else order=mobileLayout?[['I','V1'],['II','V2'],['III','V3'],['aVR','V4'],['aVL','V5'],['aVF','V6']]:[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']];
  cols=order[0].length;rows=order.length;cellW=Math.ceil((sx*w.duration+20)/4)*4;cellH=128;startX=12;
 }else{
  order=w.rows.map(r=>[r]);cols=1;rows=order.length;startX=ep?100:96;cellW=Math.ceil((sx*w.duration+startX+20)/4)*4;cellH=ep?116:(w.brackets?.length?140:128);
 }
 const top=32,W=cols*cellW,H=rows*cellH+top+8;
 const svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':ep?'学習用心内電位図':'学習用心電図模式波形'});
 const defs=el('defs');const p1=el('pattern',{id:'smallGrid',width:4,height:4,patternUnits:'userSpaceOnUse'});p1.append(el('path',{d:'M0 4V0H4',fill:'none',stroke:'#efcece','stroke-width':'.45'}));const p2=el('pattern',{id:'largeGrid',width:20,height:20,patternUnits:'userSpaceOnUse'});p2.append(el('rect',{width:20,height:20,fill:'url(#smallGrid)'}),el('path',{d:'M0 20V0H20',fill:'none',stroke:'#da9999','stroke-width':'.72'}));defs.append(p1,p2);svg.append(defs,el('rect',{width:W,height:H,fill:'#fffafa'}),el('rect',{width:W,height:H,fill:'url(#largeGrid)'}));
 svg.append(el('rect',{x:0,y:0,width:W,height:top,fill:'#fffafa','fill-opacity':'.92'}),el('text',{x:10,y:20,fill:'#4f6070','font-size':11,'font-family':'system-ui'},(ep?'心内電位 ｜ ':'')+speed+' mm/s'+(ep?' ｜ 振幅は模式的':' ｜ 10 mm/mV')));
 if(!ep){let cx=W-67;svg.append(el('path',{d:'M'+cx+' 25 h5 v-20 h'+(speed===25?20:40)+' v20 h5',stroke:'#4f6070','stroke-width':1.15,fill:'none'}),el('text',{x:cx-3,y:12,'text-anchor':'end','font-size':9,fill:'#4f6070'},'0.5 mV'))}
 const plot=(r,col,lead)=>{
  let x=col*cellW+startX, y=top+r*cellH+65,name=is12?lead:lead.name,fn=is12?ecgTrace(lead,w.beats,w.ps,w.extra):lead.trace;
  svg.append(el('text',{x:col*cellW+8,y:top+r*cellH+15,'font-size':13,'font-weight':650,fill:'#243844','font-family':'system-ui'},name));
  // Reference baseline and trace. The SVG is always sampled at 2-ms intervals.
  svg.append(el('path',{d:'M'+x+' '+y+' h'+(sx*w.duration),stroke:'#b77e7e','stroke-opacity':'.22','stroke-width':'.6',fill:'none'}));
  let d='',dt=.002;for(let t=0;t<=w.duration+dt/2;t+=dt){let time=Math.min(t,w.duration),value=fn(time);d+=(d?'L':'M')+(x+time*sx).toFixed(2)+' '+(y-value*sy).toFixed(2)}
  svg.append(el('path',{d,fill:'none',stroke:'#19292f','stroke-width':1.5,'stroke-linecap':'round','stroke-linejoin':'round'}));
  if(is12&&w.pvcOnset!==undefined&&r===0&&col===0){svg.append(el('text',{x:x+w.pvcOnset*sx+6,y:top+r*cellH+17,fill:'#096f85','font-size':13,'text-anchor':'middle'},'▼'))}
  if(!is12){
   for(const m of w.markers||[]){if(m.row!==r)continue;const tx=x+m.t*sx,labY=top+r*cellH+17;svg.append(el('text',{x:tx,y:labY,'text-anchor':'middle','font-size':12,fill:'#086d82','font-weight':650},m.label),el('path',{d:'M'+tx+' '+(labY+3)+' v12 l-3 -5 m3 5 l3 -5',stroke:'#086d82','stroke-width':1.05,fill:'none'}))}
   for(const b of w.brackets||[]){if(b.row!==r)continue;const x1=x+b.from*sx,x2=x+b.to*sx,by=top+r*cellH+cellH-13;svg.append(el('path',{d:'M'+x1+' '+(by-6)+' v6 H'+x2+' v-6',stroke:'#0a7285','stroke-width':1.15,fill:'none'}),el('text',{x:(x1+x2)/2,y:by+10,'text-anchor':'middle','font-size':11,fill:'#0a7285','font-weight':600},b.label))}
  }
  if(is12&&col>0)svg.append(el('path',{d:'M'+col*cellW+' '+(top+r*cellH)+' v'+cellH,stroke:'#d69b9b','stroke-width':'.75',fill:'none'}));
 };
 order.forEach((row,r)=>row.forEach((lead,c)=>plot(r,c,lead)));
 return {svg,W};
}
function renderWave(){
 if(!current)return;const w=current.views?.[viewIndex]?.diagram||current.diagram;
 const root=$('wave');root.replaceChildren();
 const card=document.createElement('div');card.className='wave-card';
 if(current.views?.length>1){
  const tabs=document.createElement('div');tabs.className='wave-tabs';tabs.setAttribute('aria-label','波形表示切替');
  current.views.forEach((item,i)=>{const tab=document.createElement('button');tab.type='button';tab.textContent=item.label;tab.className=i===viewIndex?'active':'';tab.setAttribute('aria-pressed',String(i===viewIndex));tab.onclick=()=>{viewIndex=i;speed=25;renderWave()};tabs.append(tab)});card.append(tabs);
 }

 const tools=document.createElement('div');tools.className='wave-tools';
 let label=document.createElement('span');label.textContent=w.type==='12'?'12誘導心電図':w.type==='chest'?'胸部6誘導':w.type==='ep'?'心内電位図':'リズム・比較波形';tools.append(label);
 let buttons=document.createElement('div');buttons.className='tools';
 function tool(label,fn){let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b}
 if(w.type==='12'||w.type==='chest')buttons.append(tool(mobileLayout?'横並び':'縦並び',()=>{mobileLayout=!mobileLayout;renderWave()}));
 else buttons.append(tool(speed===25?'50 mm/s':'25 mm/s',()=>{speed=speed===25?50:25;renderWave()}));
 buttons.append(tool(zoom===1?'拡大':'縮小',()=>{zoom=zoom===1?1.65:1;renderWave()}));tools.append(buttons);
 let viewport=document.createElement('div');viewport.className='waveviewport';
 let {svg,W}=ecgSVG(w);
 // Preserve legible grid squares and allow horizontal scroll. Short strips can expand to fill a phone.
 svg.style.width=Math.round(Math.max(W,Math.min(root.clientWidth-10,460))*zoom)+'px';svg.style.maxWidth='none';
 viewport.append(svg);card.append(tools,viewport);let note=document.createElement('p');note.className='legend';
 note.textContent=w.type==='ep'?'学習用模式図・心内電位の振幅は非定量。小マスは'+(speed===50?'20':'40')+' ms。':'学習用模式波形・小マス '+(speed===50?'20':'40')+' ms、0.1 mV。画面上の物理寸法は端末によって異なります。';
 root.append(card,note);
}
