/* EP Quiz — visual, manually selected educational diagnostic pathways. */
(function(){
'use strict';
const U='unknown';
const brRef=[
 ['Current Algorithms for the Diagnosis of Wide QRS Complex Tachycardias（Brugada法）','https://pmc.ncbi.nlm.nih.gov/articles/PMC4040878/'],
 ['2019 ESC Guidelines for supraventricular tachycardia','https://academic.oup.com/eurheartj/article/41/5/655/5556821']
];
const vpRef=[
 ['Xiong & Zhu: ECG characteristics of idiopathic ventricular arrhythmias','https://pmc.ncbi.nlm.nih.gov/articles/PMC7679832/'],
 ['Electrocardiographic criteria for localizing outflow tract arrhythmias','https://pmc.ncbi.nlm.nih.gov/articles/PMC8076969/']
];
const shape={
 R:[[0,0],[.24,0],[.37,.13],[.51,1],[.69,.22],[.85,0],[1,0]],
 QS:[[0,0],[.23,0],[.4,-.2],[.57,-1],[.78,-.33],[.92,0],[1,0]],
 rS:[[0,0],[.2,0],[.33,.27],[.43,0],[.6,-1],[.82,-.3],[.94,0],[1,0]],
 RS:[[0,0],[.2,0],[.36,1],[.48,0],[.63,-.85],[.88,0],[1,0]],
 Rs:[[0,0],[.21,0],[.37,1],[.53,0],[.66,-.26],[.92,0],[1,0]],
 qR:[[0,0],[.2,0],[.3,-.24],[.43,0],[.59,1],[.82,.28],[.94,0],[1,0]],
 rsR:[[0,0],[.18,0],[.28,.4],[.4,-.3],[.6,1],[.78,.46],[.93,0],[1,0]],
 RR:[[0,0],[.19,0],[.36,1],[.46,.37],[.63,.65],[.84,.1],[1,0]],
 rslow:[[0,0],[.16,0],[.36,.31],[.49,0],[.7,-1],[.9,-.27],[1,0]],
 notch:[[0,0],[.18,0],[.32,-.38],[.42,-.31],[.59,-1],[.79,-.43],[1,0]],
 notchR:[[0,0],[.2,0],[.37,1],[.45,.66],[.53,.76],[.71,.32],[.94,0],[1,0]],
 qrslow:[[0,0],[.15,0],[.34,.10],[.52,.32],[.66,1],[.82,.33],[1,0]],
 eq:[[0,0],[.2,0],[.35,.75],[.49,0],[.65,-.75],[.9,0],[1,0]]
};
const wave=(lead,type,extra={})=>({lead,type,...extra});
const opt=(v,label,waves=[],desc='')=>({v,label,waves,desc});
const step=(id,title,hint,options,unknown=true)=>({kind:'step',id,title,hint,options,unknown});
const result=(title,lead,reasons,alternatives=[],warn=false)=>({kind:'result',title,lead,reasons,alternatives,warn});
const has=(a,k)=>Object.prototype.hasOwnProperty.call(a,k);
const unknown=(a,k)=>a[k]===U;
const isR=(a,k)=>a[k]==='R';
const isS=(a,k)=>a[k]==='S';
const vtr=(reason)=>result('VTを強く支持','BrugadaアルゴリズムでVT判定となる所見です。',[reason,'単独の所見でも偽陽性はあり得ます。12誘導と臨床背景を合わせて判断します。'],[],true);
const ind=(reason)=>result('判定保留：VTを除外できない','SVTとVTの確定鑑別には至りません。',[reason,'房室解離が確認できないことは、VTの否定にはなりません。基礎心電図・既往・追加所見を確認します。'],[],true);
const scope=()=>result('このアルゴリズムの適用外','Brugada法は規則正しい単形性wide QRS頻拍を対象とします。',['不規則頻拍・多形性頻拍・早期興奮・ペーシング・狭いQRSでは別の鑑別が必要です。','波形や頻拍の規則性が不明の場合、無理に分類しません。'],[],true);
function svt(a){
 if(!has(a,'scope'))return step('scope','規則正しい単形性wide QRS頻拍？','QRS幅 >120 msで、RRが規則正しくQRS形態がほぼ一定の頻拍を対象とします。早期興奮・ペーシングが疑われる場合は適用外を選択。',[
 opt('yes','規則正しい単形性wide QRS',[wave('II','R',{strip:'regular'})]),
 opt('no','適用外・不規則／多形性など',[wave('II','R',{strip:'irregular'})],'狭いQRS、早期興奮、ペーシングも含む')
 ]);
 if(a.scope!=='yes')return scope();
 if(!has(a,'rs'))return step('rs','V1〜V6にRS型が1つでもある？','R波の後にS波が続く誘導を全胸部誘導で探します。単相R、QS、qR、rsR′（終末R′あり）はここでいうRS型に含めません。',[
 opt('yes','RS型あり',[wave('V2','rS'),wave('V4','RS')],'1誘導でもあれば選択'),
 opt('no','全胸部誘導でRS型なし',[wave('V1','QS'),wave('V6','R'),wave('例','qR')],'V1〜V6すべてで欠如')
 ]);
 if(a.rs==='no')return vtr('Step 1：全胸部誘導でRS型が欠如しています。');
 if(!has(a,'interval'))return step('interval','最長のRS間隔は100 msを超える？','RS型のある誘導でR波開始からS波最深部までを測り、最長の値を選択します（25 mm/sで100 ms = 2.5 mm）。',[
 opt('yes','>100 ms',[wave('RS','RS',{measure:'long'})],'例：140 ms'),
 opt('no','≤100 ms',[wave('RS','RS',{measure:'short'})],'例：80 ms')
 ]);
 if(a.interval==='yes'&&a.rs==='yes')return vtr('Step 2：胸部誘導のRS間隔が100 msを超えています。');
 if(!has(a,'av'))return step('av','房室解離が確認できる？','RRとは独立して進むP波があるか確認します。捕捉・融合収縮もVTを支持します。P波が読めない場合は不明を選択。',[
 opt('yes','房室解離あり',[wave('II','R',{strip:'dissociation'})],'P波とQRSが独立'),
 opt('no','房室解離を認めない',[wave('II','R',{strip:'linked'})],'P波を評価可能。例：一定の1:1関係（VTでもあり得る）')
 ]);
 if(a.av==='yes')return vtr('Step 3：房室解離を認めます。心室と心房の興奮が独立しています。');
 if(!has(a,'bbb'))return step('bbb','V1のQRS形態はどちら？','終末成分を含め、RBBB様またはLBBB様のwide QRSかを判断します。',[
 opt('R','RBBB様',[wave('V1','rsR'),wave('V1','qR')],'右側胸部で主に陽性／終末陽性'),
 opt('L','LBBB様',[wave('V1','QS'),wave('V1','rS')],'右側胸部で主に陰性')
 ]);
 if(a.bbb===U)return ind('V1の脚ブロック様形態を分類できず、形態基準を適用できません。');
 if(!has(a,'v1'))return a.bbb==='R'?
 step('v1','V1/V2にVTを支持する形態がある？','RBBB様頻拍：V1またはV2で単相R、qR、左峰>右峰の二峰性R、RS型などを確認。',[
 opt('yes','VT型の形態あり',[wave('V1','R'),wave('V1','qR'),wave('V1','RR'),wave('V1','RS')],'いずれかに該当'),
 opt('no','該当なし',[wave('V1','rsR')],'典型的RBBBのrsR′など')
 ]):step('v1','V1/V2にVTを支持する形態がある？','LBBB様頻拍：初期r >30 ms、QRS開始からS最深部 >60 ms、S下降脚のノッチのいずれか。',[
 opt('yes','VT型の形態あり',[wave('V1','rslow'),wave('V1','notch')],'初期r延長・遅いS最深部・下降脚ノッチ'),
 opt('no','該当なし',[wave('V1','rS')],'典型的LBBBの急峻な初期成分')
 ]);
 if(!has(a,'v6'))return a.bbb==='R'?
 step('v6','V6にVTを支持する形態がある？','RBBB様頻拍：V6でR/S <1（rS）、QSまたはQRなどの形態を確認。',[
 opt('yes','R/S <1・QS／QR',[wave('V6','rS'),wave('V6','QS')]),
 opt('no','典型的なR優位',[wave('V6','Rs')],'上記基準に該当しない')
 ]):step('v6','V6にq波がある？','LBBB様頻拍：側壁誘導V6の初期q波またはQSがVTを支持する所見です。',[
 opt('yes','q波あり／QS',[wave('V6','qR'),wave('V6','QS')]),
 opt('no','q波なし',[wave('V6','R')])
 ]);
 if(a.v1==='yes'&&a.v6==='yes')return vtr('Step 4：V1/V2とV6の両方でVT形態基準を満たします。');
 if(['rs','interval','av','v1','v6'].some(k=>unknown(a,k)))return ind('一部の所見が不明で、陰性判定に必要な確認が不足しています。');
 if(a.interval==='yes')return ind('RS型の有無とRS間隔の所見に不整合があります。');
 if(a.v1==='yes'||a.v6==='yes')return ind('形態基準が片側のみ陽性です。Brugada法のStep 4は両方の陽性が必要ですが、VTを否定できません。');
 return result('SVT＋変行伝導を支持','Brugada法でVTを積極的に支持する基準を認めません。',['胸部誘導の少なくとも1誘導にRS型があります。','最長RS間隔は100 ms以下。','房室解離を確認せず、V1/V2・V6ともVT形態基準に該当しません。','この結果だけではVTを除外できません。特発性VT、脚枝リエントリーVTなどでは典型的所見にならないことがあります。'],[],true);
}
function polarity(id,lead){
 return step(id,lead+'のVPCはどちらが優位？','VPCのQRS全体を見て、主な振幅が陽性か陰性かを判断。ほぼ等電位・二相性で判断が難しい場合は不明。',[
 opt('R','R優位（陽性）',[wave(lead,'R'),wave(lead,'Rs')]),
 opt('S','S/QS優位（陰性）',[wave(lead,'rS'),wave(lead,'QS')])
 ]);
}
const early=t=>['V1','V2'].includes(t);
const late=t=>['V4','V5'].includes(t);
const axis=a=>isR(a,'ii')&&isR(a,'avf')?'inf':isS(a,'ii')&&isS(a,'avf')?'sup':'mixed';
const branchNote=a=>[
 a.bbb==='L'?'V1陰性（LBBB様）：右室側・中隔起源が多いですが、LVOTや大動脈基部も候補になります。':a.bbb==='R'?'V1陽性（RBBB様）：左室側起源を支持しますが、単独では確定できません。':'V1形態が不明です。',
 axis(a)==='inf'?'II・aVF陽性：下方軸で、上方・基部側の起源を考えます。':axis(a)==='sup'?'II・aVF陰性：上方軸で、下方・心尖側の起源を考えます。':'II・aVFが不一致または不明：軸の分類が限定的です。',
 isR(a,'i')?'I陽性：左向きの興奮方向を示唆。':isS(a,'i')?'I陰性：右向きの興奮方向を示唆。':'Iの極性は不明です。',
 a.trans&&a.trans!==U?'胸部誘導：'+(a.trans==='none'?'V6までR優位への移行なし':a.trans==='V5'?'V5〜V6で移行':a.trans+'で移行')+'。':'移行帯は判定できません。'
];
function vpc(a){
 if(!has(a,'bbb'))return step('bbb','V1のVPCはどちらの形態？','まずV1を見て、主なQRSの向きで分類します。',[
 opt('L','LBBB様',[wave('V1','QS'),wave('V1','rS')],'QS・rSなど、主に陰性'),
 opt('R','RBBB様',[wave('V1','R'),wave('V1','qR')],'R・qRなど、主に陽性')
 ]);
 if(!has(a,'ii'))return polarity('ii','II');
 if(!has(a,'i'))return polarity('i','I');
 if(!has(a,'avf'))return polarity('avf','aVF');
 if(!has(a,'trans'))return step('trans','胸部誘導の移行帯は？','V1からV6へ見て、最初にR/S ≥1となる胸部誘導を選択。陽性単相RもR優位として扱います。',[
 opt('V1','V1からR優位',[wave('V1','R'),wave('V2','Rs'),wave('V3','R')]),
 opt('V2','V2',[wave('V1','rS'),wave('V2','eq'),wave('V3','Rs')]),
 opt('V3','V3',[wave('V2','rS'),wave('V3','eq'),wave('V4','Rs')]),
 opt('V4','V4',[wave('V3','rS'),wave('V4','eq'),wave('V5','Rs')]),
 opt('V5','V5〜V6',[wave('V4','rS'),wave('V5','eq'),wave('V6','Rs')]),
 opt('none','移行なし',[wave('V4','rS'),wave('V5','rS'),wave('V6','QS')])
 ]);
 let ax=axis(a), b=branchNote(a);
 if(a.bbb===U||ax==='mixed')return result('起源候補の絞り込み困難','V1形態または前額面軸の分類が不十分です。',b,['流出路・弁輪・乳頭筋・心室中隔など。実際の12誘導や基礎心電図で再評価。'],true);
 if((a.bbb==='L'&&a.trans==='V1')||(a.bbb==='R'&&a.trans!==U&&a.trans!=='V1'))return result('形態と移行帯を再確認','V1の主方向と最初のR優位誘導が整合しない可能性があります。',b,['二相性・非典型波形では単純な分類が困難です。'],true);
 if(a.bbb==='L'&&ax==='inf'){
  if(a.trans==='V3'){
   if(!has(a,'ratio'))return step('ratio','V2 transition ratio は？','V3移行例で、V2のR/(R+|S|)をVPCと洞調律で求め、VPC値÷洞調律値を計算します。洞調律波形がない・比が算出できない場合は未計測。',[
    opt('LV','≥0.6',[wave('V2 PVC','eq'),wave('V2 SR','rS')],'LVOTを支持'),
    opt('RV','<0.6',[wave('V2 PVC','rS'),wave('V2 SR','Rs')],'RVOTを支持')
   ]);
   if(!has(a,'v2v3'))return step('v2v3','V2S/V3R index は？','VPCのV2 S波の絶対値÷V3 R波の振幅。胸部誘導の感度を揃えて計測します。',[
    opt('LV','≤1.5',[wave('V2','rS',{amp:.55}),wave('V3','eq',{amp:1})],'LVOTを支持'),
    opt('RV','>1.5',[wave('V2','rS',{amp:1.1}),wave('V3','eq',{amp:.65})],'RVOTを支持')
   ]);
  }
  const signs=[a.ratio,a.v2v3].filter(x=>x==='LV'||x==='RV');
  const clash=signs.includes('LV')&&signs.includes('RV');
  let lv=early(a.trans)||a.trans==='V3'&&signs.includes('LV')&&!clash;
  if(a.trans==='none')return result('流出路を含め起源の鑑別保留','下方軸・LBBB様ですが、全胸部誘導でR優位にならない波形は典型的RVOTと断定できません。',b,['右室流出路・右室自由壁など。誘導装着と実心電図の再確認が必要。'],true);
  let rv=late(a.trans)||a.trans==='V3'&&signs.includes('RV')&&!clash;
  if(lv){
    if(!has(a,'v1detail'))return step('v1detail','V1の細かなQRS形態は？','大動脈基部などの候補を考える補助所見です。',[
     opt('notch','QS＋下降脚ノッチ',[wave('V1','notch')],'RCC–LCC交連部を示唆することがある'),
     opt('r','初期rが比較的明瞭',[wave('V1','rS')],'左側流出路を示唆することがある'),
     opt('qs','平滑なQS',[wave('V1','QS')])
    ]);
    let lead=a.v1detail==='notch'?'大動脈弁基部（RCC–LCC交連部を含む）':isR(a,'i')?'LVOT／大動脈弁基部（RCCを含む）':'LVOT／大動脈弁基部（LCCを含む）';
    if(a.trans==='V3')b.push('V3移行例の補助指標がLVOTを支持。');
    if(a.v1detail==='notch')b.push('V1 QS下降脚ノッチはRCC–LCC交連部を示唆することがありますが、特異的ではありません。');
    if(a.v1detail==='r')b.push('V1の初期rは左側流出路の候補を考える補助所見です。');
    return result('LVOT系起源を支持',lead,b,['RVOT中隔側、近接する大動脈弁尖・LV summitなど。弁尖の細分類はECGのみでは困難。']);
  }
  if(rv){
    if(!has(a,'width'))return widthStep(150);
    if(!has(a,'notch'))return notchStep();
    if(a.trans==='V3')b.push('V3移行例の補助指標がRVOTを支持。');
    if(a.width==='wide'&&a.notch==='yes'){
      b.push('比較的幅広いQRSと下壁誘導のノッチはRVOT自由壁側を支持する補助所見です。');
      return result('RVOT起源を支持','RVOT自由壁側を候補に考えます。',b,['RVOT中隔側、近接する肺動脈弁周囲など。']);
    }
    if(a.width==='narrow'&&a.notch==='no'){
      b.push('比較的狭いQRSで下壁ノッチが乏しく、中隔側の傾向に合います。');
      return result('RVOT起源を支持','RVOT中隔側を候補に考えます。',b,['RVOT自由壁側、大動脈基部など。']);
    }
    return result('RVOT起源を支持','中隔側と自由壁側の細分類は保留。',b.concat('QRS幅・下壁ノッチのみでは細分類を確定できません。'),['LVOTや近接構造も候補。']);
  }
  if(clash)b.push('V3移行例の2つの補助指標が一致しません。');
  else b.push('早期・晩期移行またはV3移行の補助指標による絞り込みができません。');
  return result('流出路起源を支持','RVOTとLVOT／大動脈弁基部の鑑別を保留。',b,['大動脈弁尖、LV summitなどの近接構造。'],true);
 }
 if(a.bbb==='L'&&ax==='sup'){
  if(!has(a,'width'))return widthStep(150);
  if(!has(a,'notch'))return notchStep();
  if(early(a.trans)||a.trans==='V3')return result('右室中隔・三尖弁輪側を候補','三尖弁輪中隔側などを考えます。',b.concat('LBBB様・上方軸に比較的早い移行が組み合わさっています。'),['右室中隔、他の三尖弁輪部位。']);
  if(late(a.trans)||a.trans==='none'){
   const broad=a.width==='wide'&&a.notch==='yes';
   return result('右室自由壁・心尖側の起源を候補',broad?'三尖弁輪自由壁側、右室乳頭筋など。':'三尖弁輪自由壁側、moderator band、右室乳頭筋など。',b.concat(broad?'幅広いQRSとノッチは心筋起源を考える補助所見です。':'遅い移行は右室側の起源を支持しますが、分布が重複します。'),['moderator band・右室乳頭筋・三尖弁輪の鑑別には他の形態所見とマッピングが必要。']);
  }
  return result('右室側起源を候補','三尖弁輪・右室中隔・乳頭筋など。',b,['移行帯が不明なため細分類保留。'],true);
 }
 if(!has(a,'v6pol'))return polarity('v6pol','V6');
 if(!has(a,'width'))return widthStep(140);
 if(ax==='inf'){
  if(a.v6pol==='S'){
   return result('左室内の起源を候補',a.width==='narrow'?'左脚前枝関連起源など。':a.width==='wide'?'前外側乳頭筋など。':'前外側乳頭筋・左脚前枝関連など。',b.concat('RBBB様・下方軸で、V6陰性は乳頭筋仮説や左室内の起源を考える所見です。',a.width==='narrow'?'比較的狭いQRSはPurkinje関連を示唆します。':'QRS幅だけで乳頭筋と脚枝起源は鑑別できません。'),['前外側乳頭筋、左脚前枝、その他左室心筋。']);
  }
  if(a.v6pol==='R'){
   if(!has(a,'slur'))return step('slur','QRS初期に緩徐な立ち上がりがある？','pseudo-deltaなどの初期緩徐興奮は心外膜側などを考える補助所見。単独で起源を確定しない。',[
    opt('yes','初期緩徐／slurあり',[wave('V2','qrslow')]),
    opt('no','急峻な立ち上がり',[wave('V2','R')])
   ]);
   return result('左室基部側の起源を候補',a.slur==='yes'?'LV summit・大動脈僧帽弁連続部（AMC）・僧帽弁輪など。':'大動脈僧帽弁連続部（AMC）・前方／前外側僧帽弁輪など。',b.concat('V1から陽性、V6も陽性で下方軸：左室基部近傍を候補に考えます。',a.slur==='yes'?'初期緩徐成分は心外膜側を考える補助所見です。':'初期立ち上がりのみでは心外膜起源を除外できません。'),['LVOT、LV summit、乳頭筋起源など。']);
  }
  return result('左室側起源を候補','基部側・乳頭筋・脚枝関連を含め、V6が不明のため細分類保留。',b,[],true);
 }
 if(a.v6pol==='S')return result('左室内の起源を候補',a.width==='narrow'?'左脚後枝関連起源を候補に考えます。':a.width==='wide'?'後内側乳頭筋起源を候補に考えます。':'左脚後枝関連・後内側乳頭筋を候補に考えます。',b.concat('RBBB様・上方軸・V6陰性は左室下方の乳頭筋／脚枝系を考える所見です。',a.width==='narrow'?'比較的狭いQRSはPurkinje関連を示唆します。':a.width==='wide'?'幅広いQRSは心筋起源を考える補助所見です。':'QRS幅が不明のため、これらの細分類は保留です。'),['後内側乳頭筋、左脚後枝、左室下壁・中隔など。']);
 if(a.v6pol==='R')return result('左室下方・僧帽弁輪側を候補','後方／後中隔僧帽弁輪など。',b.concat('RBBB様・上方軸とV6陽性の組み合わせです。'),['後内側乳頭筋、下壁・中隔起源。']);
 return result('左室側起源を候補','上方軸を示す左室起源。V6不明のため詳細は保留。',b,['乳頭筋・脚枝・僧帽弁輪など。'],true);
}
function widthStep(ms){
 return step('width','VPCのQRS幅は？','全誘導での最早期QRS開始〜最終終了を計測します。'+ms+' msはこのツールでの補助的な目安で、単独の起源判定基準ではありません。',[
 opt('narrow','<'+ms+' ms',[wave('QRS','RS',{duration:ms-20})]),
 opt('wide','≥'+ms+' ms',[wave('QRS','RS',{duration:ms+30})])
 ]);
}
function notchStep(){
 return step('notch','下壁誘導に明瞭なノッチがある？','II・III・aVFのVPC形態を確認します。',[
 opt('yes','ノッチあり',[wave('II','notchR'),wave('aVF','notchR')]),
 opt('no','明瞭なノッチなし',[wave('II','R'),wave('aVF','R')])
 ]);
}
const ns='http://www.w3.org/2000/svg';
const E=(tag,cls='',txt='')=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt)x.textContent=txt;return x;};
const S=(tag,attrs={},txt='')=>{const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,String(v));if(txt)x.textContent=txt;return x;};
function svgWave(w){
 const strip=!!w.strip, timing=!!(w.measure||w.duration);
 const W=strip?300:190,H=strip?87:timing?94:67,base=strip?49:35,grid=6;
 const svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':w.lead+' 心電図模式波形',xmlns:ns});
 svg.append(S('rect',{width:W,height:H,fill:'#fff7f7'}));
 for(let x=0;x<=W;x+=grid)svg.append(S('line',{x1:x,y1:0,x2:x,y2:H,stroke:x%30===0?'#efb9ba':'#f8dfe0','stroke-width':x%30===0?.8:.5}));
 for(let y=0;y<=H;y+=grid)svg.append(S('line',{x1:0,y1:y,x2:W,y2:y,stroke:y%30===0?'#efb9ba':'#f8dfe0','stroke-width':y%30===0?.8:.5}));
 const line=(pts,col='#17323a',sw=1.8)=>svg.append(S('polyline',{points:pts.map(p=>p.map(x=>Math.round(x*100)/100).join(',')).join(' '),fill:'none',stroke:col,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'}));
 const txt=(x,y,t,color='#64737a',anchor='start',size=10)=>svg.append(S('text',{x,y,fill:color,'font-size':size,'font-family':'system-ui,sans-serif','font-weight':'600','text-anchor':anchor},t));
 const pulse=(type,x,width,amp=23)=>shape[type].map(([f,y])=>[x+width*f,base-y*amp]);
 function mark(x,y,t){txt(x,y,t,'#087f79','middle',9);}
 if(strip){
   let positions,types;
   if(w.strip==='irregular'){positions=[10,60,137,194,248];types=['R','QS','Rs','qR','rS'];}
   else {positions=[13,82,151,220];types=['R','R','R','R'];}
   let points=[[5,base]];
   positions.forEach((x,i)=>{points.push([x,base]);points.push(...pulse(types[i],x,33,22),[x+36,base],[x+42,base+4],[x+47,base]);});
   // P waves are incorporated in the baseline between QRS complexes, never superimposed over a QRS.
   if(w.strip==='dissociation'||w.strip==='linked'){
     const ps=w.strip==='linked'?[6,75,144,213,282]:[5,61,115,169,225,281];
     const drawPts=[];
     // Build a single combined sampled tracing, so overlapping atrial and ventricular activity is represented.
     const interp=(arr,x)=>{for(let i=1;i<arr.length;i++)if(x>=arr[i-1][0]&&x<=arr[i][0]){const [a,b]=arr[i-1],[c,d]=arr[i];return c===a?d:b+(d-b)*(x-a)/(c-a);}return base;};
     for(let x=3;x<W-2;x+=.8){
       let y=interp(points,x);
       for(const p of ps)if(Math.abs(x-p)<5)y-=5*Math.sin(Math.PI*(x-p+5)/10);
       drawPts.push([x,y]);
     }
     line(drawPts);
     ps.forEach(p=>{if(p>7&&p<W-7){svg.append(S('line',{x1:p,y1:72,x2:p,y2:80,stroke:'#087f79','stroke-width':1.4}));mark(p,69,'P');}});
   }else{points.push([W-3,base]);line(points);}
   txt(5,11,w.lead,'#42575e');return svg;
 }
 if(w.measure){
    // Explicit RS intervals, plotted at 6 px per 40 ms (small grid).
    // QRS onset = start of rising R, and the trough is the S nadir.
    const onset=57,ms=w.measure==='long'?140:80,nadir=onset+ms*grid/40;
    const points=[[0,base],[onset,base],[onset+(nadir-onset)*.43,base-23],[onset+(nadir-onset)*.68,base],[nadir,base+22],[nadir+10,base+2],[nadir+16,base],[W-2,base]];
    line(points);bracket(onset,nadir,77,ms+' ms');
 }else if(w.duration){
    const x=56,end=x+w.duration*grid/40;
    const pts=[[0,base],[x,base],[x+(end-x)*.3,base-22],[x+(end-x)*.5,base],[x+(end-x)*.68,base+20],[end,base],[W-1,base]];
    line(pts);bracket(x,end,77,w.duration+' ms');
 }else{
    const x=43,width=63;
    line([[0,base],...pulse(w.type,x,width,22*(w.amp??1)),[113,base],[122,base+4],[133,base],[W-1,base]]);
 }
 txt(5,11,w.lead,'#42575e');
 return svg;
 function bracket(x1,x2,y,t){
   for(const x of [x1,x2])svg.append(S('line',{x1:x,y1:base+24,x2:x,y2:y+2,stroke:'#087f79','stroke-width':1,'stroke-dasharray':'2 2'}));
   svg.append(S('line',{x1,y1:y,x2,y2:y,stroke:'#087f79','stroke-width':1.4}));
   svg.append(S('path',{d:'M '+(x1+4)+' '+(y-3)+' L '+x1+' '+y+' L '+(x1+4)+' '+(y+3)+' M '+(x2-4)+' '+(y-3)+' L '+x2+' '+y+' L '+(x2-4)+' '+(y+3),fill:'none',stroke:'#087f79','stroke-width':1.2}));
   txt((x1+x2)/2,y+12,t,'#087f79','middle',10);
 }
}
const $=id=>document.getElementById(id);
const root=$('ep-dx');
let mode=null,answers={},history=[];
const name=()=>mode==='svt'?'SVT vs VT':'VPC起源';
const resolve=(m,a)=>m==='svt'?svt(a):vpc(a);
function go(m){mode=m;answers={};history=[];render();}
function choice(o,fn,extra=''){
 const btn=E('button','dx-choice '+extra);btn.type='button';
 if(o.waves.length){const visuals=E('div','dx-wave');o.waves.forEach(w=>visuals.append(svgWave(w)));btn.append(visuals);}
 btn.append(E('strong','',o.label));if(o.desc)btn.append(E('small','',o.desc));
 btn.addEventListener('click',fn);return btn;
}
function button(label,fn,cls=''){const b=E('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;}
function note(txt){return E('div','dx-note',txt);}
function addRefs(){
 const refs=E('div','dx-ref');refs.append(E('h3','','参考文献'));
 for(const [title,href] of mode==='svt'?brRef:vpRef){const a=E('a','',title+' ↗');a.href=href;a.target='_blank';a.rel='noopener noreferrer';refs.append(a);}
 root.append(refs);
}
function trail(){
 if(!history.length)return;
 const box=E('details','dx-trail');box.append(E('summary','','選択した所見（'+history.length+'項目）'));
 history.forEach(h=>{const row=E('div','dx-trail-row');row.append(E('span','',h.title),E('b','',h.label));box.append(row);});
 root.append(box);
}
function pick(s,o){answers[s.id]=o.v;history.push({id:s.id,title:s.title,label:o.label});render(true);}
function back(){if(!history.length){go(null);return;}const last=history.pop();delete answers[last.id];render(true);}
function render(focus=false){
 root.replaceChildren();
 if(!mode){
  root.append(E('h2','','診断ツール'),E('p','dx-sub','実際の心電図を見ながら、該当する模式波形を選択してください。'));
  const home=E('div','dx-home');
  home.append(choice(opt('svt','SVT vs VT',[wave('II','R',{strip:'regular'})],'規則正しい単形性wide QRS頻拍の鑑別'),()=>go('svt')),choice(opt('vpc','VPC起源',[wave('V1','rS'),wave('II','R')],'12誘導の形態から起源候補を推定'),()=>go('vpc')));
  root.append(home,note('教育・判読補助用。模式波形の選択による手動判定で、実心電図の自動解析や診断確定ではありません。'));
  return;
 }
 const s=resolve(mode,answers);
 const top=E('div','dx-top');top.append(button('‹ ツール一覧',()=>go(null),'secondary'),E('span','dx-steps',name()+'｜'+(s.kind==='step'?'Step '+(history.length+1):'判定結果')),button('最初から',()=>go(mode),'secondary'));root.append(top);
 if(s.kind==='step'){
  const title=E('h2','',s.title);title.tabIndex=-1;root.append(title,E('p','dx-sub',s.hint));const grid=E('div','dx-options');
  s.options.forEach(o=>grid.append(choice(o,()=>pick(s,o),o.waves.length?'':'dx-text-choice')));
  root.append(grid);
  if(s.unknown)root.append(button('不明・未計測／判定困難',()=>pick(s,opt(U,'不明・未計測')),'dx-unknown'));
  const bottom=E('div','dx-bottom');bottom.append(button('‹ 前の手順',back,'secondary'),E('span','dx-steps','波形は模式図'));root.append(bottom);
  trail();
  if(focus){title.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'auto'});}
 }else{
  const title=E('h2','','判定結果');title.tabIndex=-1;root.append(title);
  const card=E('div','dx-result'+(s.warn?' warn':''));card.append(E('h3','',s.title),E('p','',s.lead));root.append(card);
  root.append(E('h3','','所見と判定根拠'));const list=E('ul','dx-rationale');s.reasons.forEach(x=>list.append(E('li','',x)));root.append(list);
  if(s.alternatives.length){root.append(E('h3','','その他の鑑別候補'));const ul=E('ul','dx-rationale');s.alternatives.forEach(x=>ul.append(E('li','',x)));root.append(ul);}
  trail();
  const actions=E('div','dx-bottom');actions.append(button('‹ 前の手順',back,'secondary'),button('新しく判定',()=>go(mode),'primary'));root.append(actions);
  addRefs();
  if(focus){title.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'auto'});}
 }
 root.append(note(mode==='svt'?'Brugada法を基にした教育用手順です。血行動態不安定例でこの手順のために緊急対応を遅らせないでください。原因不明のwide QRS頻拍はVTとして扱うのが原則です。':'12誘導の教科書的特徴を組み合わせた教育用の定性的推定です。実測・臨床背景、解剖学的個体差、基礎心電図を考慮し、確定には心内マッピング等が必要です。独自の組み合わせであり、診断精度は検証されていません。'));
}
function selectTab(dx){
 $('ep-quiz-panel').hidden=dx;$('ep-dx-panel').hidden=!dx;
 $('ep-quiz-tab').setAttribute('aria-pressed',String(!dx));$('ep-dx-tab').setAttribute('aria-pressed',String(dx));
}
if(root){
 $('ep-quiz-tab').addEventListener('click',()=>selectTab(false));
 $('ep-dx-tab').addEventListener('click',()=>selectTab(true));
 render();
}
window.EPDiagnosis={resolve,svgWave};
})();
