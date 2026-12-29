// Original synthesized educational ECG/EGM, no patient recordings.
// All time points in seconds, voltages in mV; displayed at a common SVG scale.
const L=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const scaleX=100,scaleY=40; // 4 SVG units per 1-mm paper square
const seq=(first,rr,n)=>Array.from({length:n},(_,i)=>first+i*rr);
const gauss=(t,c,w,a)=>a*Math.exp(-0.5*((t-c)/w)**2);
const interp=(a,t)=>{if(t<a[0][0]||t>a[a.length-1][0])return 0;for(let i=1;i<a.length;i++){if(t<=a[i][0]){const [x0,y0]=a[i-1],[x1,y1]=a[i];let f=(t-x0)/(x1-x0);return y0+(y1-y0)*(0.7*f+0.3*(1-Math.cos(Math.PI*f))/2)}}return 0};
const shape={
 R:[[0,0],[.12,.18],[.4,1],[.57,.85],[.82,.34],[1,0]],
 notch:[[0,0],[.13,.18],[.34,.9],[.46,.66],[.67,1],[.86,.45],[1,0]],
 QS:[[0,0],[.13,-.18],[.38,-1],[.55,-.9],[.8,-.35],[1,0]],
 qR:[[0,0],[.14,-.13],[.28,-.07],[.52,1],[.72,.65],[1,0]],
 rSR:[[0,0],[.12,.28],[.33,-.5],[.65,1],[.83,.50],[1,0]],
 narrow:[[0,0],[.14,-.10],[.38,1],[.56,-.22],[.76,-.08],[1,0]],
 delta:[[0,0],[.25,.21],[.48,.5],[.68,1],[.82,.55],[1,0]],
 rs:[[0,0],[.16,.28],[.38,0],[.65,-1],[.83,-.5],[1,0]],
 slowRS:[[0,0],[.26,.62],[.43,0],[.75,-1],[.89,-.53],[1,0]],
};
const bip=(r,s)=>[[0,0],[.15,r*.25],[.31,r],[.48,0],[.72,-s],[.89,-s*.45],[1,0]];
const mult=(p,a)=>p.map(([x,y])=>[x,y*a]);
function limbProjection(deg,amp){
 const i=Math.cos(deg*Math.PI/180)*amp,ii=Math.cos((deg-60)*Math.PI/180)*amp;
 return [i,ii,ii-i,-(i+ii)/2,i-ii/2,ii-i/2];
}
// A mean QRS vector can be perpendicular to aVR, but instantaneous vectors
// change direction during depolarization. Add a transverse, biphasic component
// in fascicular VT, preserving Einthoven's law and dominant frontal axis.
const transverse=[[0,0],[.15,-.62],[.28,-1],[.5,0],[.69,.95],[.84,.58],[1,0]];
function axis(deg,amp,form='R',rotation=0){
 const main=limbProjection(deg,amp);
 if(!rotation)return main.map(a=>mult(shape[form],a));
 const cross=limbProjection(deg+90,rotation);
 const t=[...new Set([...shape[form],...transverse].map(p=>p[0]))].sort((a,b)=>a-b);
 return main.map((a,i)=>t.map(x=>[x,a*interp(shape[form],x)+cross[i]*interp(transverse,x)]));
}
const normal={duration:.088,forms:[...axis(55,.89,'narrow'),bip(.16,.85),bip(.32,.91),bip(.62,.78),bip(.95,.50),bip(1.08,.28),bip(.91,.18)]};
const profile=(deg,amp,duration,pre,form='R',rotation=0)=>({duration,forms:[...axis(deg,amp,form,rotation),...pre]});
const rvot=profile(80,1.28,.136,[mult(shape.QS,1.12),bip(.15,1.15),bip(.48,.87),bip(.83,.58),bip(1.1,.2),mult(shape.R,.95)]);
const free=profile(83,1.08,.155,[mult(shape.QS,1.05),bip(.13,1.03),bip(.23,.94),bip(.46,.85),bip(.92,.55),bip(1.03,.22)],'notch');
const cusp=profile(78,1.35,.144,[mult(shape.QS,.91),mult(shape.R,.93),mult(shape.R,1.2),mult(shape.R,1.32),mult(shape.R,1.16),mult(shape.R,.92)]);
const lpf=profile(-55,1,.114,[mult(shape.rSR,.95),mult(shape.qR,1.1),mult(shape.qR,1.14),bip(.8,.45),bip(.65,.65),bip(.4,.9)],'R',.23);
const laf=profile(120,1.1,.116,[mult(shape.rSR,.9),mult(shape.qR,.97),mult(shape.qR,1.1),bip(.9,.38),bip(.61,.65),bip(.37,.95)],'R',.27);
const ppm=profile(-70,1.1,.164,[mult(shape.qR,1.23),mult(shape.R,1.17),mult(shape.R,1.05),bip(.93,.15),bip(.75,.35),bip(.52,.73)],'notch');
const ratioSR={...normal,forms:normal.forms.map((f,i)=>i===7?bip(.5,.5):f)};
const ratioPVC=profile(78,1.2,.14,[bip(.13,.92),bip(.4,.6),bip(1,.51),bip(1.15,.32),mult(shape.R,1.1),mult(shape.R,.9)]);
const ratioPVC2=profile(78,1.2,.14,[bip(.13,.92),bip(.3,.8),bip(1,.55),bip(1.15,.32),mult(shape.R,1.1),mult(shape.R,.9)]);
const VT=profile(-105,1.25,.168,[mult(shape.QS,1.10),mult(shape.QS,1.14),bip(.15,1.1),bip(.3,.8),bip(.6,.72),bip(.8,.65)]);
const fusion={duration:.126,forms:VT.forms.map((f,i)=>Array.from({length:41},(_,j)=>[j/40,.56*interp(f,j/40)+.44*interp(normal.forms[i],j/40)]))};
const rbbb=profile(70,1,.142,[mult(shape.rSR,1.05),mult(shape.rSR,.9),bip(.85,.52),bip(.88,.47),bip(.9,.4),bip(.85,.45)],'narrow');
const conc=profile(80,1.2,.165,[1,1.18,1.3,1.35,1.18,.94].map(a=>mult(shape.R,a)));
const rsVT=profile(75,1.2,.16,[mult(shape.QS,.8),mult(shape.slowRS,1.1),bip(.65,.85),bip(.95,.45),mult(shape.R,1.1),mult(shape.R,1)]);
const preex=profile(45,1.2,.14,[mult(shape.QS,.7),bip(.22,.86),mult(shape.delta,1),mult(shape.delta,1.2),mult(shape.delta,1.05),mult(shape.delta,.95)],'delta');
const preexMax=profile(45,1.25,.18,[mult(shape.QS,1),bip(.2,.93),mult(shape.delta,1.08),mult(shape.delta,1.25),mult(shape.delta,1.1),mult(shape.delta,.95)],'delta');
const preex2=profile(100,1.15,.166,[mult(shape.QS,1.07),bip(.24,1.06),mult(shape.delta,.9),mult(shape.delta,1.14),mult(shape.delta,1.1),mult(shape.delta,.95)],'delta');
const pa=[.11,.18,.09,-.145,.02,.135,-.10,.075,.07,.065,.055,.04];
const pRetro=[-.035,-.15,-.12,.1,.03,-.135,.16,.08,.055,.035,.02,.01];
function ecgTrace(lead,beats,ps=[],extra={}){
 const i=L.indexOf(lead);
 return t=>{
  let y=0;
  for(const b of beats){
   const dt=t-b.t, d=b.p.duration, form=b.p.forms[i];
   y+=interp(form,dt/d);
   const dominant=form.reduce((z,p)=>Math.abs(p[1])>Math.abs(z)?p[1]:z,0);
   // Repolarization follows QRS; ventricular/aberrant beats show secondary discordance.
   const ta=(b.p===normal||b.p===ratioSR||b.p===rbbb||b.p.normalConduction?Math.sign(dominant):-Math.sign(dominant))*.19*Math.min(Math.abs(dominant),1.45);
   y+=gauss(t,b.t+d+(b.tShort?.075:.13),b.tShort?.033:.058,ta);
  }
  for(const p of ps){
   if(p.vector){let u=(t-p.t)/(p.width||.08);if(u>=0&&u<=1)y+=p.vector[i]*Math.sin(Math.PI*u);}
   else y+=gauss(t,p.t,p.w||.022,(p.retro?pRetro[i]:pa[i])*(p.a||1));
  }
  if(extra.af)y+=.025*Math.sin(t*42+i*.1)+.023*Math.sin(t*67+i*.4)+.017*Math.sin(t*29);
  if(extra.flutter){const phase=((t-(extra.flutterOffset||0))%.2+.2)%.2/.2;const f=[.02,-.16,-.18,.07,.10,-.17,.15,.11,.065,-.025,-.09,-.10];y+=f[i]*(extra.flutterSign||1)*(1-2*phase)}
  return y+.008*Math.sin(t*2.7);
 };
}
const beat=(t,p,tShort=false)=>({t,p,tShort});
const pWave=(t,retro=false,a=1)=>({t,retro,a});
const beatSeq=(first,rr,n,p)=>seq(first,rr,n).map(t=>beat(t,p,rr<.5));
const make12=(beats,ps=[],duration=1.48,extra={})=>({type:'12',beats,ps,duration,extra});
const srPVC=(p,sr=normal)=>({...make12([beat(.34,sr),beat(.99,p)],[pWave(.19)]),pvcOnset:.99});
const vt12=p=>make12(beatSeq(.18,.36,4,p));
const segment=(name,lead,beats,ps=[],extra={})=>({name,trace:ecgTrace(lead,beats,ps,extra)});
const leadsStrip=(leads,beats,ps=[],extra={})=>leads.map(l=>segment(l,l,beats,ps,extra));
const strip=(duration,rows,markers=[],brackets=[])=>({type:'strip',duration,rows,markers,brackets});
const pSeq=(first,rr,n,retro=false,a=1)=>seq(first,rr,n).map(t=>pWave(t,retro,a));
function egmRow(label,events,amp=1){
 return {name:label,egm:true,trace:t=>events.reduce((v,e)=>{
 const evt=typeof e==='number'?{t:e}:e;
 const a=(evt.a||amp);if(evt.stim){return v+a*interp([[0,0],[.25,1],[.55,-.55],[1,0]],(t-evt.t)/.015)}
 return v+a*interp([[0,0],[.19,-.21],[.38,1],[.55,-.75],[.72,.31],[1,0]],(t-evt.t)/(evt.width||.046));
 },0)};
}
const marker=(t,label='↓',row=0)=>({t,label,row});
const bracket=(from,to,label,row=0)=>({from,to,label,row});
const ep=(duration,rows,markers=[],brackets=[])=>({...strip(duration,rows,markers,brackets),type:'ep'});
const diagrams={
 q1:srPVC(rvot),
 q2:srPVC(free),
 q3:srPVC(cusp),
 q4:vt12(lpf),
 q5:vt12(laf),
 q6:srPVC(ppm),
 q7:strip(1.24,[segment('V2 洞調律','V2',[beat(.38,ratioSR)],[pWave(.23)]),segment('V2 VPC','V2',[beat(.38,ratioPVC)]),segment('V3 VPC','V3',[beat(.38,ratioPVC)])]),
 q8:strip(1.24,[segment('V2 VPC','V2',[beat(.38,ratioPVC2)]),segment('V3 VPC','V3',[beat(.38,ratioPVC2)])]),
 q9:strip(3.8,leadsStrip(['II','V1'],beatSeq(.27,1/3,11,VT),pSeq(.11,60/85,6,false,1.65))),
 q10:strip(3.45,leadsStrip(['II','V1'],[...beatSeq(.24,.39,5,VT),beat(2.12,normal,true),...beatSeq(2.51,.39,3,VT)],pSeq(.57,.70,5,false,1.4)),[marker(2.13)]),
 q11:strip(3.45,leadsStrip(['II','V1'],[...beatSeq(.22,.39,5,VT),beat(2.17,fusion,true),...beatSeq(2.56,.39,3,VT)],pSeq(.62,.70,5,false,1.4)),[marker(2.18)]),
 q12:{...vt12(conc),type:'chest'},
 q13:strip(1.4,[segment('V2','V2',[beat(.38,rsVT),beat(.80,rsVT)])],[ ],[bracket(.38,.50,'RS interval')]),
 q14:strip(4.05,leadsStrip(['II','V1'],[beat(.27,normal),beat(.80,normal),beat(1.85,normal),beat(2.17,rbbb),beat(2.82,normal),beat(3.30,normal),beat(3.88,normal)],[],{af:true}),[marker(2.19)]),
 q15:strip(3.4,leadsStrip(['II','V1'],[.16,.45,.70,1.04,1.28,1.50,1.87,2.11,2.32,2.64,2.88,3.17].map((t,i)=>beat(t,[preexMax,preex2,preex][i%3],true)),[],{af:true})),
 q16:strip(2.35,[...leadsStrip(['II','V1'],beatSeq(.25,.85,3,normal),pSeq(.10,.85,3)).map(v=>({...v,name:v.name+' 洞調律'})),...leadsStrip(['II','V1'],beatSeq(.22,.36,6,normal),pSeq(.30,.36,6,true,1.05)).map(v=>({...v,name:v.name+' 頻拍時'}))]),
 q17:strip(3.1,leadsStrip(['II','V1'],beatSeq(.23,.50,6,normal),pSeq(.57,.50,6,true,1.35))),
 q18:strip(3.1,leadsStrip(['II','V1'],beatSeq(.23,.36,8,normal),pSeq(.38,.36,8,true,1.25))),
 q19:strip(2.4,[...leadsStrip(['II','V1'],beatSeq(.30,.85,3,preex),pSeq(.18,.85,3)).map(v=>({...v,name:v.name+' 洞調律'})),...leadsStrip(['II','V1'],beatSeq(.20,.40,6,preexMax),pSeq(.43,.40,6,true)).map(v=>({...v,name:v.name+' 頻拍時'}))]),
 q20:strip(3.2,leadsStrip(['II','V1'],beatSeq(.25,.4,8,normal),[],{flutter:true,flutterOffset:.05})),
 q21:ep(2.8,[egmRow('HRA (A)',[.12,.52,.92,1.32,1.64,2.04,2.44]),egmRow('His (H)',[.30,.70,1.10,1.50,1.82,2.22,2.62],.75),egmRow('RV (V)',[.35,.75,1.15,{t:1.525,stim:true,a:1.3},{t:1.54,a:.8},1.87,2.27,2.67])],[marker(1.525,'PVC',2)]),
 q22:ep(2.85,[egmRow('HRA (A)',[.20,.55,.90,1.25,1.65,2.05,2.45]),egmRow('His (H)',[.10,.45,.80,1.15,1.85,2.25,2.65],.7),egmRow('RV (V)',[...seq(.05,.35,4).flatMap(t=>[{t,stim:true},{t:t+.02}]),1.89,2.29,2.69])],[marker(1.10,'最終刺激',2)]),
 q23:ep(2.8,[egmRow('HRA (A)',[.18,.50,.82,1.14,1.46,1.94,2.30,2.66]),egmRow('RV (V)',[...seq(.05,.32,5).flatMap(t=>[{t,stim:true},{t:t+.025}]),1.81,2.17,2.53])],[marker(1.33,'最終刺激',1)],[bracket(1.33,1.81,'PPI',1),bracket(1.81,2.17,'TCL',1)]),
 q24:ep(2.8,[egmRow('HRA (A)',[.30,.70,1.10,1.525,1.895,2.265,2.59]),egmRow('RV (V)',[.20,.60,1.00,...[1.37,1.74,2.11].flatMap(t=>[{t,stim:true,a:1.3},{t:t+.02}]),2.49])],[],[bracket(.60,.70,'VA',1),bracket(2.11,2.265,'SA',1)])
};
// Default to twelve simultaneous surface leads where localization/mechanism
// is the objective. Retain longer strips and focused measurement as optional views.
const views={};
function withViews(id,primary,others=[]){
 diagrams[id]=primary;
 views[id]=[{label:'12誘導',diagram:primary},...others];
}
withViews('q7',srPVC(ratioPVC,ratioSR),[{label:'V2・V3計測',diagram:diagrams.q7}]);
withViews('q8',srPVC(ratioPVC2),[{label:'V2・V3計測',diagram:diagrams.q8}]);
withViews('q12',vt12(conc));
withViews('q13',vt12(rsVT),[{label:'V2計測',diagram:diagrams.q13}]);
const afBeats=[.16,.45,.70,1.04,1.28,1.50,1.87,2.11,2.32,2.64,2.88,3.17].map((t,i)=>beat(t,[preexMax,preex2,preex][i%3],true));
withViews('q15',make12(afBeats,[],1.62,{af:true}),[{label:'長時間モニター',diagram:diagrams.q15}]);
function compare(id,tachy,sinus){
 const original=diagrams[id];
 diagrams[id]=tachy;
 views[id]=[{label:'頻拍時 12誘導',diagram:tachy},{label:'洞調律時 12誘導',diagram:sinus},{label:'II・V1 比較',diagram:original}];
}
compare('q16',make12(beatSeq(.22,.36,6,normal),pSeq(.30,.36,6,true,1.05)),make12(beatSeq(.25,.85,3,normal),pSeq(.10,.85,3)));
withViews('q17',make12(beatSeq(.23,.50,6,normal),pSeq(.57,.50,6,true,1.35),1.72),[{label:'長時間モニター',diagram:diagrams.q17}]);
withViews('q18',make12(beatSeq(.23,.36,8,normal),pSeq(.38,.36,8,true,1.25)),[{label:'長時間モニター',diagram:diagrams.q18}]);
compare('q19',make12(beatSeq(.20,.40,6,preexMax),pSeq(.43,.40,6,true)),make12(beatSeq(.30,.85,3,preex),pSeq(.18,.85,3),1.72));
withViews('q20',make12(beatSeq(.25,.4,8,normal),[],1.58,{flutter:true,flutterOffset:.05}),[{label:'長時間モニター',diagram:diagrams.q20}]);
// The old items retain IDs and core learning objectives; clues are moved to the figure / explanation.
const visualText={
 q1:['矢印で示す心室期外収縮（VPC）の最も典型的な起源は？','LBBB様（V1 QS）、II・III・aVF陽性、V3はS優位、V4からR優位。'],
 q2:['VPCの最も疑わしい起源は？','V1 QS、下方軸、V5移行、幅広いQRS（モデル155 ms）、下壁誘導のR波にnotch。'],
 q3:['VPCの起源としてRVOTよりも優先して考える部位は？','I・II・III・aVF陽性、aVR・aVL陰性、V1 QSからV2で急にR優位となる。'],
 q4:['特発性心室頻拍の起源として最も典型的な部位は？','V1 R優位、I陽性・下壁誘導陰性（左上方軸）。QRSは約114 ms。'],
 q5:['特発性心室頻拍で疑う刺激伝導系起源は？','V1 R優位、I陰性・下壁誘導陽性（右下方軸）。QRSは約116 ms。平均電気軸がaVRの誘導軸にほぼ直交しても、QRS中の瞬間ベクトルの変化により小さな二相性波形となり得る。'],
 q6:['VPCの心筋起源として最も疑う部位は？','V1 R優位、上方軸、QRS幅約164 ms。脚枝起源より幅広い波形。'],
 q7:['V3移行の流出路VPC。図からV2 transition ratioを求め、支持される起源を選べ。','洞調律 V2: R 5 mm、S 5 mm。VPC V2: R 4 mm、S 6 mm。比 = (4/10)/(5/10) = 0.80。'],
 q8:['流出路VPC。V2S/V3R比を図から求め、支持される起源を選べ。','V2 S深度8 mm、V3 R高10 mm。8/10＝0.80。'],
 q9:['頻拍時の心電図。最も考えられる診断は？','RR約333 ms（180 bpm）、P-P約706 ms（85 bpm）。P波はQRSと独立して出現する。'],
 q10:['Wide QRS頻拍中、矢印で示すQRSの所見名は？','頻拍中に単発の狭いQRSが出現。直前の心房興奮が心室を捕捉したことを示す。'],
 q11:['Wide QRS頻拍中、矢印で示すQRSの所見名は？','矢印のQRSは他のwide QRSと洞調律QRSの中間形態。'],
 q12:['この頻拍でBrugada algorithmの第1段階に該当する所見は？','V1〜V6がすべて単相性R波で、Rの後にSが続く誘導がない。'],
 q13:['Brugada algorithmでVTを支持するRS intervalの閾値は？（V2計測表示あり）','図の横軸は小マス40 ms。R開始からS最深点まで約120 msで、100 msを超える。'],
 q14:['不規則なリズム中、矢印のQRS幅が変化した機序として最も典型的なのは？','矢印の直前に長いRR（約1050 ms）と短いRR（約320 ms）が続き、RBBB様形態を呈する。'],
 q15:['この不規則な頻拍で重要な鑑別は？','RRが不規則で、QRS幅・形態が拍ごとに変化する。最短RRは約210 ms。'],
 q16:['洞調律時と頻拍時を比較した。最も典型的な機序は？','頻拍時にはV1のQRS終末付近に小さな陽性波、IIには小さな陰性波を認める（pseudo r′／pseudo S）。'],
 q17:['持続性の規則的頻拍。選択肢の中で最も考えられる機序は？','RP約340 ms、PR約160 msのlong RP頻拍で、IIのP波は陰性。PJRTを疑う所見だが、ATや非通常型AVNRTとの鑑別にはEPSが必要。'],
 q18:['EPSで房室副伝導路が頻拍回路に関与すると確認された。心電図から最も考えられる頻拍は？','頻拍中はnarrow QRSで、QRS後に逆行性P波を認める。正常刺激伝導系を順行していることを支持する。'],
 q19:['洞調律時と頻拍時。EPSで副伝導路を介する房室リエントリーと確認された。最も考えられる頻拍は？','洞調律時にデルタ波があり、頻拍時はより幅広い早期興奮QRSとなる。副伝導路の順行性伝導を支持する。心電図だけではVTや他の早期興奮頻拍を除外できない。'],
 q20:['この規則的な頻拍の最も典型的な診断は？','IIに周期約200 msの鋸歯状波（心房300 bpm）。RRは約400 ms（心室150 bpm）で2:1伝導。'],
 q21:['頻拍中の心内電位。His電位直後にPVCを与えた。最も支持される伝導経路は？','A-A間隔が400 msから320 msに短縮し、次の心房興奮が前進。His不応期であることが確認されている前提で、副伝導路を示唆する。'],
 q22:['心室overdrive pacingを終了した直後の心内電位。最も支持される頻拍は？','最終刺激直後のA（1.25 s）の次にA（1.65 s）が現れ、その後にV（1.89 s）。真のA-A-V responseを示す模式図。'],
 q23:['心室overdrive pacing後の2つの計測区間。PPI−TCLは何を比較する指標か？','最終刺激から同じ記録部位の復帰VまでがPPI、復帰後の安定した頻拍周期がTCL。図では480−360＝120 ms。'],
 q24:['右室心尖部からの心室entrainmentで、図のSA−VAはどの機序を支持するか？','図ではSA 155 ms、VA 100 ms、差55 ms。短いSA−VAはAVNRTよりもAVRTを支持（適用条件下の目安85 ms以下）。']
};
for(const q of questions){
 const [s,reading]=visualText[q.id];
 q.s=s;q.reading=reading;q.diagram=diagrams[q.id];q.views=views[q.id]||null;
 if(q.id==='q24')q.o=['Orthodromic AVRT','AVNRT','AT','洞性頻拍'];
 if(q.id==='q21')q.s='頻拍中の心内電位。His不応期にPVCを与えた。支持される伝導経路は？';
 q.source=q.c===0?(+q.id.slice(1)>=7?'ot':'origin'):q.c===3?'eps':'svt';
}
