// EP Quiz v1.3 — original, schematic teaching cases Q025–Q150.
// Each entry is a separately numbered question. No patient traces are used.
{
const startCount=questions.length;
function Q(c,stem,opts,reading,explanation,diagram,source=c===0?'origin':c===1?'wct':'svt',alternates=[]){
 const id='q'+(questions.length+1), q={id,c,s:stem,o:opts,reading,e:explanation,diagram,source};
 if(alternates.length)q.views=[{label:diagram.type==='12'?'12誘導':'基本波形',diagram},...alternates];
 questions.push(q);return q;
}
const R=a=>mult(shape.R,a), N=a=>mult(shape.QS,a), QR=a=>mult(shape.qR,a), RSR=a=>mult(shape.rSR,a), B=bip;
const NS=a=>mult([[0,0],[.16,-.25],[.34,-.68],[.45,-.55],[.64,-1],[.84,-.52],[1,0]],a);
const NR=a=>mult(shape.notch,a);
const SR=a=>mult([[0,0],[.12,.045],[.25,.13],[.4,.35],[.65,1],[.83,.58],[1,0]],a);
const SQ=a=>mult([[0,0],[.13,-.06],[.27,-.16],[.41,-.38],[.65,-1],[.84,-.52],[1,0]],a);
const P=(angle,amp,d,pre,form='R',rot=.13)=>profile(angle,amp,d,pre,form,rot);
const pvc=(p,sr=normal)=>srPVC(p,sr);
const runVT=(p,rr=.36)=>make12(beatSeq(.18,rr,6,p),[],1.55);
const compareViews=(a,b,la='波形A 12誘導',lb='波形B 12誘導')=>[{label:la,diagram:a},{label:lb,diagram:b}];
function pair(c,stem,opts,reading,e,a,b,source=c===0?'origin':'wct',la='波形A 12誘導',lb='波形B 12誘導'){
 let q=Q(c,stem,opts,reading,e,a,source);q.views=compareViews(a,b,la,lb);return q;
}
const site={
 sept:P(83,1.38,.130,[N(1.05),B(.22,1.03),B(.85,.70),B(1.15,.38),R(1.12),R(.96)]),
 free:P(90,1.0,.166,[N(1.15),B(.12,1.05),B(.22,.95),B(.40,.82),B(.95,.52),R(.95)],'notch'),
 rcc:P(52,1.28,.136,[N(.85),B(.65,.88),B(1.04,.63),R(1.2),R(1.17),R(.93)]),
 lcc:P(100,1.30,.148,[B(.63,.95),B(1.12,.65),R(1.3),R(1.32),R(1.1),R(.94)]),
 junc:P(75,1.27,.145,[NS(1.05),B(.36,.97),B(.98,.62),R(1.2),R(1.10),R(.96)]),
 amc:P(83,1.19,.144,[QR(1.0),QR(1.18),R(1.25),R(1.28),R(1.10),R(.95)]),
 summ:P(106,1.25,.180,[SR(.85),SR(1.04),SR(1.3),SR(1.32),SR(1.16),SR(.9)],'R',.10),
 maAL:P(115,1.20,.166,[QR(1.1),R(1.2),R(1.28),NR(1.2),NR(.95),NR(.8)],'notch'),
 maPost:P(-60,1.18,.158,[QR(1.10),R(1.22),R(1.18),NR(1.07),R(.87),R(.7)],'notch'),
 papAL:P(133,1.17,.164,[QR(1.3),QR(1.2),R(1.0),B(.84,.44),B(.65,.64),B(.40,.91)],'R',.16),
 papPM:P(-64,1.17,.176,[QR(1.29),R(1.20),R(1.07),B(.91,.38),B(.7,.58),B(.40,.87)],'notch'),
 lpf2:P(-45,1.06,.124,[RSR(.95),QR(1.14),B(1.05,.42),B(.82,.58),B(.66,.74),B(.4,.93)],'R',.24),
 laf2:P(124,1.1,.122,[RSR(.96),QR(1.17),B(1,.4),B(.86,.54),B(.63,.71),B(.41,.93)],'R',.23),
 taSept:P(-48,1.0,.143,[N(.94),B(.45,.80),B(1.0,.64),R(1.04),R(.9),R(.8)]),
 taFree:P(-53,1.12,.168,[N(1.03),B(.19,1.0),B(.3,.98),B(.63,.87),B(.91,.55),R(.86)],'notch'),
 mod:P(-57,1.13,.142,[N(1.06),B(.15,.95),B(.24,.94),B(.40,.86),B(.5,.68),B(.86,.52)]),
 rvPap:P(-68,1.13,.174,[NS(1.16),NS(1.12),B(.18,1.0),B(.4,.95),B(.6,.85),B(.86,.62)],'notch'),
 his:P(25,.80,.116,[N(.69),B(.53,.66),B(.94,.50),R(1.04),R(.95),R(.80)]),
 rvSep2:P(76,1.38,.128,[B(.14,1.0),B(.31,.94),B(.73,.67),R(1.15),R(1.13),R(.95)]),
};
function loc(p,stem,opts,reading,e,asVT=false){return Q(0,stem,opts,reading,e,asVT?runVT(p):pvc(p))}
const baseLoc='矢印のVPCについて、選択肢の中で最も典型的な起源は？';
// Q025–Q042: representative anatomical patterns; sites with overlapping ECGs are not posed as definitive.
loc(site.sept,baseLoc,['RVOT中隔側','左室後乳頭筋','左脚後枝','僧帽弁輪後壁'],'V1はQS、II・III・aVFで高いR波。V3からR優位。QRS約130 ms。','流出路型かつQRSが比較的狭く、自由壁より早い移行帯が中隔側を支持する。LVOTとの重複はあり、最終局在はマッピングで決まる。');
loc(site.free,baseLoc,['RVOT自由壁側','RVOT中隔側','大動脈左冠尖','左脚後枝'],'下方軸、V1 QS、V5移行、下壁R波にnotch、QRS約166 ms。','自由壁起源では心筋内の伝播距離が長くなり、QRS延長や下壁誘導のnotchが出やすい。中隔型より移行帯が遅い傾向。');
loc(site.rcc,'冠尖周辺からのVPCを想定した場合、最も支持される起源は？',['RCC（右冠尖）','LCC（左冠尖）','左室後乳頭筋','右室心尖部'],'V1 QS、V3移行、下方軸でIのR波が明瞭。','RCCはLCCより右前方に位置し、Iが陽性でV1のRが小さい例が多い。冠尖接合部など隣接部位と重なる。');
loc(site.lcc,'大動脈冠尖起源のVPCとして、どちらをより支持するか？',['LCC（左冠尖）','RCC（右冠尖）','右室自由壁','三尖弁輪後壁'],'V1に明瞭なr波、V2からR優位。下方軸でIは陰性寄り。','LCCはRCCに比べて左後方に位置し、V1のR成分・早い移行が手掛かりとなる。単独の所見で確定しない。');
loc(site.junc,'流出路型VPC。V1の波形に注目した場合の候補は？',['RCC–LCC接合部','左脚前枝','僧帽弁輪後壁','右室乳頭筋'],'V1のQS下降脚にnotch、下方軸、V3移行。','右・左冠尖接合部付近ではV1のQSにnotchを伴うことがある。流出路中隔側との形態重複に注意。');
loc(site.amc,'V1の形態と早い移行を踏まえ、最も典型的な流出路関連起源は？',['Aorto-mitral continuity（AMC）','RVOT自由壁','左脚後枝','Moderator band'],'V1がqR型でV2以降も陽性優位、下方軸。','AMCは左室基部の後方に位置し、V1でqRと非常に早い移行を示すことがある。左冠尖・僧帽弁輪近傍とも重なる。');
loc(site.summ,'初期立ち上がりと移行帯を踏まえ、疑うべき領域は？',['LV summit／心外膜側','RVOT自由壁側','左脚後枝','三尖弁輪後中隔'],'下方軸、V1からR優位、初期立ち上がりが緩徐。','左室上部心外膜側は下方軸を呈し、心筋から伝導系に達するまでの遅れで初期QRSが緩徐となる場合がある。心内膜側・冠尖も鑑別し、心外膜起源を断定しない。');
loc(site.maAL,'弁輪起源として最も合う領域は？',['僧帽弁輪前外側','僧帽弁輪後壁','三尖弁輪後中隔','RVOT自由壁'],'RBBB様、下方軸、V1からR優位。QRS後半にnotch。','左室基部の前外側では右方・下方への興奮となりやすい。後壁なら上方軸となる傾向。V1陽性や胸部誘導の陽性優位も僧帽弁輪を支持。');
loc(site.maPost,'左室基部の弁輪起源として最も典型的な部位は？',['僧帽弁輪後壁','僧帽弁輪前外側','RVOT自由壁','右室乳頭筋'],'V1 R優位、胸部誘導で広く陽性。下壁誘導は陰性。','後方の弁輪から上方へ伝播するため上方軸。乳頭筋・心外膜側起源と重なるが、胸部誘導の広い陽性優位が基部を支持する。');
loc(site.papAL,'乳頭筋起源の候補として最も支持されるのは？',['左室前外側乳頭筋','左室後内側乳頭筋','右室乳頭筋','RVOT中隔'],'RBBB様、I・aVL陰性、下壁誘導陽性、V6 rS、幅広いQRS。','前外側乳頭筋では右下方軸、後内側乳頭筋では上方軸が典型的。左脚前枝との区別は幅・形態とマッピングを要する。');
loc(site.papPM,'乳頭筋／脚枝起源の鑑別で、最も疑う心筋起源は？',['左室後内側乳頭筋','左室前外側乳頭筋','RVOT自由壁','三尖弁輪前壁'],'RBBB様、上方軸、QRS約176 ms、後半にnotch。','後内側乳頭筋は上方軸のRBBB型となりやすい。脚枝VTより伝導が緩徐で幅広い波形を呈し得るが、両者のQRS幅には重複がある。');
loc(site.lpf2,'特発性VT。脚枝起源として最も典型的なのは？',['左脚後枝','左脚前枝','RVOT中隔','右室乳頭筋'],'V1 rsR′様、V6 rS、I陽性・下壁陰性、QRS約124 ms。','左脚後枝VTでは左上方軸とRBBB様が特徴的。Purkinje系利用によりQRSが比較的狭い。',true);
loc(site.laf2,'特発性VT。脚枝起源として最も典型的なのは？',['左脚前枝','左脚後枝','RVOT自由壁','右室心尖部'],'V1 rsR′様、I陰性・下壁陽性、QRS約122 ms。aVRは小さな二相性QRS。','左脚前枝VTは通常右軸偏位を伴う。左脚後枝型では左上方軸となる。',true);
loc(site.taSept,'三尖弁輪起源を想定すると、どの部位をより支持するか？',['三尖弁輪中隔側','三尖弁輪自由壁側','僧帽弁輪前外側','LCC'],'LBBB様、上方寄りの軸、V1 QS、V3でR優位。','三尖弁輪の中隔側は自由壁側より早く胸部移行しやすい。軸は弁輪周囲の位置によって変化する。');
loc(site.taFree,'三尖弁輪起源を想定すると、どちらの局在を支持するか？',['三尖弁輪自由壁側','三尖弁輪中隔側','僧帽弁輪前外側','RCC'],'V1 QS、上方軸、V5移行、幅広いQRSと四肢誘導のnotch。','三尖弁輪自由壁側は中隔側よりQRS幅が広く、遅い移行を呈する傾向。RV乳頭筋なども鑑別に入る。');
loc(site.mod,'右室起源を想定した場合、これらの候補の中で特に疑う領域は？',['Moderator band','RVOT中隔','LV summit','左脚前枝'],'LBBB様、左上方軸、V6でようやくR優位。QRSは約142 ms。','Moderator band起源はLBBB様・上方軸・遅い胸部移行が特徴的。右室乳頭筋や心尖部と重複するため、この波形のみで確定はできない。');
loc(site.rvPap,'乳頭筋起源として、どちらの心室をより支持するか？',['右室乳頭筋','左室前外側乳頭筋','左室後内側乳頭筋','左脚後枝'],'LBBB様、上方軸、胸部誘導の遅い移行とnotch、約174 ms。','右室乳頭筋ではV1陰性のLBBB様が多く、左室乳頭筋とは脚ブロック型で比較できる。Moderator bandとの鑑別には解剖学的マッピングが必要。');
loc(site.his,'流出路・中隔起源の候補として特に留意する部位は？',['His近傍（傍His中隔）','RVOT自由壁','左室後乳頭筋','Moderator band'],'比較的狭いLBBB様QRS、I・aVL陽性で下方軸の偏りは小さく、V3移行。','伝導系近傍ではQRSが比較的狭く、早めの移行を呈することがある。冠尖・RVOT中隔などとの重なりが大きく局在は要注意。');
// Q043–Q056: direct waveform comparison and morphology reading.
pair(0,'波形A・Bを比較し、自由壁側RVOTをより支持するのは？',['B','A','両者とも左脚後枝型','両者とも上方軸'],'AはV3移行・比較的狭いQRS、BはV5移行・下壁R波にnotch。','同じ下方軸の流出路VPCでも、自由壁側は中隔側より遅い移行やQRS延長を呈する傾向。',pvc(site.rvSep2),pvc(site.free));
pair(0,'A・Bのうち、大動脈冠尖側（LVOT）をより支持するのは？',['A','B','いずれも後乳頭筋型','移行帯は無関係'],'AはV2移行、BはV5移行。いずれも下壁陽性。','LVOTはRVOTより後方に位置するため、胸部誘導の移行が早い例が多い。電極位置にも依存する。',pvc(site.lcc),pvc(site.free),'ot');
pair(0,'左室乳頭筋起源を想定した場合、AとBの組み合わせは？',['A 後内側・B 前外側','A 前外側・B 後内側','両者とも右室乳頭筋','両者ともRVOT'],'Aは上方軸、Bは右下方軸。両者ともV1陽性。','左室乳頭筋の前外側・後内側は興奮方向の違いから電気軸が局在の有力な手掛かりになる。',pvc(site.papPM),pvc(site.papAL));
pair(0,'比較的狭いRBBB様VT。A・Bの脚枝起源の組み合わせは？',['A 左脚前枝・B 左脚後枝','A 左脚後枝・B 左脚前枝','A RVOT・B AMC','A・Bとも左脚後枝'],'AはI陰性で下方軸、BはI陽性で上方軸。','同じRBBB様でも電気軸で左脚枝VTの亜型を推定できる。',runVT(site.laf2,.40),runVT(site.lpf2,.38));
pair(0,'QRS幅と形態の比較。左脚後枝VTをより支持する波形は？',['B','A','両者ともRVOT','上方軸では鑑別不能'],'Aは約176 msでnotch、Bは約124 msで比較的狭い。','後乳頭筋VPCと後枝型VTは軸・V1形態が重なる。比較的狭いQRSはPurkinje系起源を支持するが絶対的ではない。',runVT(site.papPM,.43),runVT(site.lpf2,.43));
pair(0,'僧帽弁輪起源を想定。A・Bの局在の組み合わせは？',['A 前外側・B 後壁','A 後壁・B 前外側','A 中隔側TA・B RVOT','両者とも後壁'],'Aは下壁陽性、Bは下壁陰性。両者とも胸部誘導R優位。','左室基部の弁輪起源では軸により周方向の位置を絞り込む。',pvc(site.maAL),pvc(site.maPost));
pair(0,'三尖弁輪起源を想定した場合、A・Bで中隔側を支持するのは？',['B','A','両者とも前乳頭筋','両者とも左脚前枝'],'Aは遅い移行と広いQRS、BはV3移行で比較的狭い。','中隔側TAは自由壁より早い移行を示す傾向。近接するHis束への配慮が必要。',pvc(site.taFree),pvc(site.taSept));
pair(0,'右室起源の2波形。流出路型を支持するのは？',['A','B','両者とも僧帽弁輪','両者とも下方軸'],'AはII・III・aVF陽性。Bは同誘導で陰性。','心基部のRVOTからは下向きに興奮しやすい。右室下部・Moderator bandなどでは上方向に興奮しやすい。',pvc(site.rvSep2),pvc(site.mod));
loc(site.rcc,'このVPCの前額面QRS軸はどれか？',['下方軸（I・II・aVF陽性）','左上方軸','右上方軸','極端な軸偏位'],'I・II・aVFはいずれもR優位。','下壁誘導の陽性は下方向への伝播を表し、流出路など心基部起源を考える一歩になる。Iで左右の方向も見る。');
loc(site.mod,'このVPCの脚ブロック型と軸の組み合わせは？',['LBBB様＋左上方軸','LBBB様＋下方軸','RBBB様＋下方軸','RBBB様＋左上方軸'],'V1 QS、I陽性、II・III・aVF陰性。','LBBB様で左上方軸なら、単純な流出路型とは異なる右室下部寄りの候補を考える。');
loc(site.junc,'この流出路型VPCのV1で着目すべき特徴は？',['QS下降脚のnotch','完全な単相性R波','qR型','明瞭なrsR′型'],'V1は初期から陰性で、その下降脚の途中に切れ込みがある。','V1のQSとnotchは冠尖接合部付近のVPCで報告されるが、局在を単独で確定する所見ではない。');
loc(site.amc,'V1の形態を最も適切に表しているのは？',['qR','QS','rS','rsR′'],'初期小陰性波に続いて大きなR波。','非常に早いR優位とqRは、流出路型の中では後方のAMC周辺などを支持する。');
loc(site.papAL,'このVPCの電気軸を区別するため、特に参照する組み合わせは？',['I陰性かつII・III・aVF陽性','I陽性かつaVF陰性','II・III・aVFすべて陰性','V2とV3のみで前額面軸を決める'],'Iは陰性、下壁誘導は陽性優位。','前額面軸は四肢誘導で評価する。右下方軸とRBBB様を組み合わせると左室前外側乳頭筋や左脚前枝が候補になる。');
loc(site.free,'このVPCでR波が初めてS波を上回る胸部誘導は？',['V5','V2','V3','V4'],'V1〜V4では陰性成分が優位、V5から陽性成分が優位。','R/S比の逆転を確認する。遅い移行は典型的RVOT自由壁型を支持する。');
// Q057–Q076: actual amplitude/interval calculation and comparative localization.
function ratioCase(srR,srS,pr,ps,vr,vs,opts,ask,why){
 const sr={...normal,normalConduction:true,forms:normal.forms.map((f,i)=>i===7?B(srR,srS):f)};
 const p=P(80,1.18,.144,[B(.14,.96),B(pr,ps),B(vr,vs),R(1.15),R(1.13),R(.94)]);
 const val=(pr/(pr+ps))/(srR/(srR+srS));
 const detail=strip(1.22,[segment('V2 洞調律','V2',[beat(.38,sr)],[pWave(.23)]),segment('V2 VPC','V2',[beat(.38,p)]),segment('V3 VPC','V3',[beat(.38,p)])]);
 Q(0,ask,opts,'V2 洞調律 R '+srR*10+' mm・S '+srS*10+' mm、VPC R '+pr*10+' mm・S '+ps*10+' mm。V2 transition ratio = '+val.toFixed(2)+'。','V2移行比は (VPC時 R/(R+S)) ÷ (洞調律時 R/(R+S))。V3移行例で0.6以上はLVOTを支持、未満はRVOTを支持する。'+why,pvc(p,sr),'ot',[{label:'V2・V3計測',diagram:detail}]);
}
ratioCase(.4,.6,.2,.8,.95,.65,['0.50','0.20','0.80','2.00'],'V3移行のVPC。V2 transition ratioの値は？','今回の0.50はRVOTを支持する。');
ratioCase(.3,.7,.3,.7,1,.55,['1.00','0.30','0.60','0.70'],'V2 transition ratioを計測すると？','今回の1.00はLVOTを支持する。');
ratioCase(.5,.5,.15,.85,.8,.65,['RVOT','LVOT','左脚後枝','右室心尖部'],'V3移行の流出路型VPC。V2 transition ratioから支持する起源は？','0.30でRVOT側が候補。');
ratioCase(.5,.5,.45,.55,1,.5,['LVOT','RVOT','左室後乳頭筋','三尖弁輪後壁'],'V3移行の流出路型VPC。V2 transition ratioから支持する起源は？','0.90でLVOT側を支持する。');
ratioCase(.4,.6,.24,.76,.95,.65,['0.60','0.24','0.40','1.67'],'流出路型VPC。V2 transition ratioを求めよ。','閾値付近のため一指標だけで起源確定はできない。');
function ssCase(s,r,pr,vs,opts,stem,why){
 const p=P(80,1.2,.148,[N(.9),B(pr,s),B(r,vs),R(1.17),R(1.12),R(.94)]);
 Q(0,stem,opts,'V2 S '+(s*10).toFixed(1)+' mm、V3 R '+(r*10).toFixed(1)+' mm。V2S/V3R = '+(s/r).toFixed(2)+'。','V2S/V3Rは振幅の絶対値で計算。1.5以下はLVOT、1.5超はRVOTを支持する傾向。'+why,pvc(p),'ot',[{label:'V2・V3計測',diagram:strip(1.25,[segment('V2 VPC','V2',[beat(.38,p)]),segment('V3 VPC','V3',[beat(.38,p)])])}]);
}
ssCase(1.2,.6,.18,.8,['2.00','0.50','1.20','0.60'],'このVPCのV2S/V3R比を求めよ。','今回はRVOTを支持する。');
ssCase(.6,1.2,.28,.52,['0.50','2.00','1.50','1.80'],'このVPCのV2S/V3R比を求めよ。','今回はLVOTを支持する。');
ssCase(1.4,.7,.15,.87,['RVOT','LVOT','左脚前枝','僧帽弁輪前外側'],'V2S/V3R比から最も支持される流出路起源は？','比は2.00。RVOTを支持する。');
ssCase(.9,1.0,.34,.62,['LVOT','RVOT','Moderator band','三尖弁輪自由壁'],'V2S/V3R比から最も支持される流出路起源は？','比は0.90。LVOTを支持する。');
ssCase(.9,.6,.23,.72,['1.50','0.67','0.90','0.60'],'V2S/V3R比を計測すると？','閾値付近では他の特徴も合わせて判断する。');
const srV4={...normal,normalConduction:true,forms:[...normal.forms.slice(0,6),B(.14,.90),B(.27,.88),B(.55,.83),B(.95,.53),R(1.08),R(.90)]};
const srV3={...normal,normalConduction:true,forms:[...normal.forms.slice(0,6),B(.19,.85),B(.32,.84),B(.90,.46),R(1.04),R(1.10),R(.95)]};
const srV2={...normal,normalConduction:true,forms:[...normal.forms.slice(0,6),B(.27,.8),B(.85,.45),R(1.0),R(1.12),R(1.08),R(.9)]};
Q(0,'洞調律とVPCを比較。移行帯の違いはどの起源を支持する？',['LVOT','RVOT自由壁','右室心尖部','右室乳頭筋'],'洞調律はV4移行、VPCはV2移行。','VPCが洞調律より早い移行を示すことは左側流出路を支持する。胸郭・電極位置の影響を考慮。',pvc(site.lcc,srV4),'ot');
Q(0,'洞調律との比較から、こちらのVPCの起源はどちらをより支持する？',['RVOT','LVOT','左脚後枝','僧帽弁輪後壁'],'洞調律はV3移行、VPCはV5移行。','VPCの移行が洞調律より遅いことはRVOT側の手掛かり。単一の判定法には限界がある。',pvc(site.free,srV3),'ot');
Q(0,'洞調律・VPCそれぞれの最初のR優位誘導は？',['洞調律 V2／VPC V3','洞調律 V3／VPC V2','洞調律 V4／VPC V5','いずれもV1'],'洞調律はV2、VPCはV3からRがSを上回る。','まず同じ患者の洞調律とVPCの移行帯をそれぞれ評価する。VPCが遅い場合はRVOT側に傾く。',pvc(site.sept,srV2),'ot');
Q(0,'洞調律とVPCの移行帯が同じ場合、次の評価として合理的なのは？',['V2 transition ratioなど振幅の定量比較','移行帯だけでRVOTと断定','移行帯だけでLVOTと断定','I誘導だけで冠尖を確定'],'洞調律・VPCともV3でR優位。','移行が同程度なら他の指標を併用する。移行帯が同じこと自体は正確な局在を決定しない。',pvc(site.sept,srV3),'ot');
const peakShape=(amp,at=.65)=>mult([[0,0],[.12,.055],[.27,.15],[.42,.38],[at,1],[.88,.45],[1,0]],amp);
function mdiCase(d,frac,opts,stem){
 const p=P(90,1.15,d,[peakShape(.80,frac),peakShape(1.0,frac),peakShape(1.1,frac),peakShape(1.2,frac),peakShape(1.12,frac),peakShape(.95,frac)]);
 const onset=.35,peak=onset+d*frac,end=onset+d;
 Q(0,stem,opts,'QRS幅 '+Math.round(d*1000)+' ms、胸部誘導で最も早い最大偏位まで '+Math.round(d*frac*1000)+' ms。MDI = '+frac.toFixed(2)+'。','Maximum deflection indexは最大偏位までの最短時間をQRS幅で除す。0.55以上は心外膜側起源の一つの手掛かり。ただしLVOT心内膜・心筋内起源でも高値になり得て、確定はできない。',pvc(p),'epi',[{label:'時間計測',diagram:strip(1.15,[segment('V3 最大偏位','V3',[beat(onset,p)]),segment('V3 QRS幅','V3',[beat(onset,p)])],[],[bracket(onset,peak,'最大偏位まで',0),bracket(onset,end,'QRS幅',1)])}]);
}
mdiCase(.180,.65,['0.65','0.35','0.18','1.54'],'胸部誘導の最大偏位までの時間を用いるMDIは？');
mdiCase(.160,.625,['0.63（約）','0.38（約）','1.60','0.10'],'この流出路型VPCのMDIを近似すると？');
mdiCase(.200,.60,['心外膜側／心筋内起源も鑑別','右室流出路自由壁に確定','左脚後枝に確定','正常刺激伝導系に限定'],'この緩徐な初期立ち上がりのVPCでMDIを踏まえると、どの候補を考慮する？');
Q(0,'波形の初期部分を観察し、心外膜側起源を支持する所見は？',['初期の緩徐な立ち上がり（pseudo-delta）','極めて急峻な初期興奮','狭いQRSのみ','下壁誘導の陰性のみ'],'下方軸と早い移行を示す幅広のVPCで、QRS初期にslurが見られる。','心外膜側からの心筋内伝播は初期興奮が緩徐になり得る。pseudo-deltaを認めても心外膜起源の断定はできない。',pvc(site.summ),'epi');
Q(0,'この脚枝型VTのQRS幅に最も近い値は？',['120 ms','60 ms','200 ms','320 ms'],'QRS開始から終末まで約124 ms。','脚枝VTはHis–Purkinje系を利用するため通常の心筋起源VTより比較的狭いことがある。小マス40 ms、約3マス。',runVT(site.lpf2,.42),'origin',[{label:'V3計測',diagram:strip(1.25,[segment('V3','V3',[beat(.35,site.lpf2)])],[],[bracket(.35,.474,'QRS幅')])}]);
Q(0,'この自由壁型VPCのQRS幅に最も近い値は？',['160 ms','80 ms','120 ms','240 ms'],'約166 ms（約4小マス）。','幅広いQRSと下壁のnotch、遅い移行が自由壁側を支持する。QRS幅のみでの確定は避ける。',pvc(site.free),'origin',[{label:'II計測',diagram:strip(1.25,[segment('II','II',[beat(.35,site.free)])],[],[bracket(.35,.516,'QRS幅')])}]);
if(questions.length!==76)throw Error('origin count '+questions.length);
// WCT helpers: typical conduction-related BBB and ventricular morphology.
const rb=P(45,1.0,.142,[RSR(1),RSR(.95),B(.85,.52),B(.95,.45),B(1.03,.42),B(.97,.40)],'narrow',.14);
const lb=P(10,1.0,.148,[N(1.16),N(1.23),B(.18,.94),B(.85,.40),NR(1.13),NR(1.0)],'notch',.11);
const extreme=P(-125,1.25,.172,[QR(1.1),R(1.14),B(.87,.51),B(.52,.80),B(.3,.92),N(.82)]);
const negConc=P(-115,1.13,.174,[N(1.05),N(1.12),N(1.17),N(1.13),N(.91),N(.83)]);
const leftVT=P(-45,1.1,.174,[R(1.3),R(1.17),B(.96,.42),B(.81,.55),B(.58,.87),B(.34,1.06)],'R',.14);
const doubleR=a=>mult([[0,0],[.18,.85],[.33,1],[.50,.48],[.71,.73],[.86,.42],[1,0]],a);
const rabbit=P(-65,1.05,.164,[doubleR(1.15),R(1.07),B(.82,.39),B(.7,.62),B(.51,.77),B(.29,.96)]);
const atypL=P(-125,1.09,.182,[NS(1.17),NS(1.1),B(.19,.92),B(.5,.70),N(.92),N(.95)]);
const delayedV1=P(65,1.14,.172,[mult([[0,0],[.18,.32],[.3,.37],[.34,0],[.65,-1],[.84,-.46],[1,0]],1.1),B(.3,.96),B(.6,.85),B(.91,.62),QR(1.02),QR(.96)]);
shape.initialQ=[[0,0],[.13,-.33],[.22,-.45],[.34,0],[.59,.95],[.80,.49],[1,0]];
const wideQvr=P(-130,1.12,.180,[QR(1.1),QR(1.2),B(.97,.47),B(.61,.77),B(.46,.89),N(.84)],'initialQ',0);
shape.earlyNotch=[[0,0],[.10,.22],[.22,.55],[.32,.43],[.58,1],[.79,.60],[1,0]];
const notchVR=P(65,1.18,.176,[N(.94),B(.32,.90),B(.65,.74),R(1.14),QR(1.05),QR(.93)],'earlyNotch',0);
shape.slowPeak=[[0,0],[.12,.11],[.28,.32],[.47,.61],[.63,1],[.82,.42],[1,0]];
const rwptVT=P(65,1.2,.168,[N(1.12),B(.30,.97),B(.48,.84),B(.8,.56),QR(1.10),QR(.95)],'slowPeak',0);
const rwptSVT=P(56,1.13,.136,[RSR(1),RSR(.9),B(.87,.5),B(.95,.42),B(1,.45),B(.96,.40)],'narrow',0);
shape.fastPeak=[[0,0],[.08,.28],[.22,1],[.38,.61],[.51,.15],[.75,.08],[1,0]];
const fastRWPT=P(60,1.16,.140,[RSR(.96),RSR(.89),B(.87,.53),B(.97,.45),B(1.06,.42),B(.95,.37)],'fastPeak',0);
shape.slowStart=[[0,0],[.235,.14],[.43,.33],[.68,1],[.765,.72],[1,0]];
const vrSlow=P(-130,1.26,.170,[QR(1.10),R(1.15),B(.82,.63),B(.63,.76),B(.44,.84),N(.81)],'slowStart',0);
const Psin=[...limbProjection(60,.15),-.075,.075,.08,.07,.06,.045];
const Pret=[...limbProjection(-85,.17),.17,.10,.055,.035,.02,.01];
const Pleft=[...limbProjection(132,.19),.18,.12,.05,.03,.02,.01];
const Plow=[...limbProjection(-90,.18),.12,.07,.03,.00,-.02,-.04];
const Pright=[...limbProjection(65,.18),-.13,-.04,.06,.10,.09,.07];
const pw=(t,vector=Psin,width=.08)=>({t,vector,width});
const pseq=(first,rr,n,v=Psin,width=.08)=>seq(first,rr,n).map(t=>pw(t,v,width));
const tach=(p=normal,rr=.35,rp=null,v=Pret,duration=1.55,first=.20)=>{
 const time=seq(first,rr,Math.ceil(duration/rr)+1);
 return make12(time.map(t=>beat(t,p,true)),rp===null?[]:time.map(t=>pw(t+rp,v,.062)),duration);
};
const sinus12=(p=normal,rr=.82,duration=1.62,first=.3,pr=.16)=>make12(beatSeq(first,rr,4,p),pseq(first-pr,rr,4),duration);
const full=(p,rr=.35)=>tach(p,rr);
const focused=(lead,p,from=.35,to=.35+p.duration,label='QRS幅')=>strip(1.18,[segment(lead,lead,[beat(.35,p)])],[],[bracket(from,to,label)]);
const W=(stem,opts,read,e,w,alts=[])=>Q(1,stem,opts,read,e,w,'wct',alts);
const monitor=(dur,beats,ps=[],extra={},mark=[],leads=['II','V1'])=>strip(dur,leadsStrip(leads,beats,ps,extra),mark);
const long12=(beats,ps=[],extra={},dur=1.6)=>make12(beats,ps,dur,extra);
const both=(a,b)=>({a,b});
// Q077–Q092: specific morphology and validated algorithm clues.
W('規則的wide QRS頻拍。この胸部誘導所見は？',['陰性concordance','陽性concordance','Capture beat','Ashman現象'],'V1〜V6のQRSがすべて陰性（QS）。','陰性concordanceはVTを強く支持する。陽性concordanceと区別し、他の鑑別所見も確認する。',full(negConc,.38));
W('規則的wide QRS頻拍。この胸部誘導所見は？',['陽性concordance','陰性concordance','房室解離','Fusion beat'],'V1〜V6がすべてR優位でRS波がない。','陽性concordanceはVTを支持するが、副伝導路を介する早期興奮性頻拍でも生じ得る。',full(conc,.34));
W('Wide QRS頻拍、RBBB様。V1・V6の形態から何を支持するか？',['VT','典型的RBBB変行伝導','洞性頻拍（狭いQRS）','心房粗動の2:1伝導と確定'],'V1で単相性R、V6でrS（R/S比が1未満）。','この形態は通常のRBBB変行伝導よりVTを支持する。RBBB様というだけでSVTとは限らない。',full(leftVT,.36));
W('Wide QRS頻拍のV1で、VT側を支持する所見は？',['二峰性Rで前半の峰が後半より高い','典型的rsR′で後半R′が高い','狭いqRs','洞調律に一致する波形'],'V1に前半の峰が高い二峰性R（rabbit-earの非典型形態）。','RBBB型頻拍で最初のR峰が終末峰より高い場合はVTを支持する所見。V6 rSも一致する。',full(rabbit,.40));
W('LBBB様のwide QRS頻拍。V6での所見からVT側を支持するのは？',['QS波','幅広い単相性R波のみ','R優位の通常LBBB形態','心房波の存在のみ'],'V6がQS。V1は陰性で下降脚にnotch。','LBBB様頻拍でもV6の初期QまたはQSは通常のLBBB変行伝導として非典型で、VTを支持する。',full(atypL,.34));
W('LBBB様wide QRS頻拍のV1。R開始からS最深点までの時間に最も近い値は？',['110 ms','40 ms','60 ms','200 ms'],'V1のR開始からS最深点まで約112 ms。','V1/V2の遅いS最深点（60 ms超）などはLBBB様頻拍でVTを支持する。Brugada第2段階では胸部RS間隔100 ms超も該当。',full(delayedV1,.41),[{label:'V1計測',diagram:focused('V1',delayedV1,.35,.462,'RS interval')}]);
W('このwide QRS頻拍でaVRの最初の偏位に着目した場合、どの所見がVTを支持する？',['初期R波','初期の小rなしのQSだけ','下壁誘導のR波のみ','心室レートが150なら必ずSVT'],'aVRのQRS初期が明瞭に陽性。Iと下壁誘導は陰性寄り。','Vereckei aVRアルゴリズムの初期RはVTを支持する判定項目。早期興奮性頻拍などには限界がある。',full(extreme,.32));
W('Vereckei aVRアルゴリズムで、このaVRの初期q波の幅に最も近い値は？',['60 ms','20 ms','35 ms','120 ms'],'aVRでは初期陰性波が約61 ms続き、その後Rへ移行。','初期rまたはqの幅が40 msを超えるとVTを支持する。初期の局所心筋興奮が遅いことを反映する。',full(wideQvr,.38),[{label:'aVR計測',diagram:focused('aVR',wideQvr,.35,.411,'初期q')}]);
W('aVRを使う鑑別で、図の所見のうちVTを支持するのは？',['陰性優位QRSの下降脚notch','初期から終末まで全く変化なし','孤立した心房P波のみ','aVRの陰性成分が存在するだけ'],'aVRの陰性優位QRS下降脚にnotch。','Vereckei aVR法では主として陰性のQRSの初期下降脚notchもVTを支持する項目。',full(notchVR,.37));
W('II誘導のR-wave peak timeに最も近い値は？',['106 ms','25 ms','40 ms','168 ms'],'IIのQRS開始からR頂点まで約106 ms。','II誘導のR-wave peak timeが50 ms以上はVTを支持する。総QRS幅とは異なる指標。',full(rwptVT,.37),[{label:'II計測',diagram:focused('II',rwptVT,.35,.456,'RWPT')}]);
W('このwide QRS頻拍でII誘導のR-wave peak timeはどの範囲か？',['50 ms未満','50〜90 ms','100〜130 ms','150 ms以上'],'IIのR頂点はQRS開始から約31 ms。','初期興奮が速いことは正常伝導系を介するSVTと整合する。50 ms未満でもVTを完全には否定できない。',full(fastRWPT,.40),[{label:'II計測',diagram:focused('II',fastRWPT,.35,.381,'RWPT')}]);
W('aVRの初期40 msと終末40 msを比較する場合、この波形の傾向は？',['初期の電位変化が終末より小さい','初期の電位変化が終末より大きい','両者とも必ず0','QRS幅だけを比較する'],'初期40 msは緩徐に増高、終末40 msでは急に基線へ戻る。','aVRのVi/Vt（初期・終末各40 msの絶対電位変化）の比が1以下ならVT側を支持。ただし他の条件も併せて判断する。',full(vrSlow,.36),[{label:'aVR詳細',diagram:strip(1.22,[segment('aVR 初期','aVR',[beat(.35,vrSlow)]),segment('aVR 終末','aVR',[beat(.35,vrSlow)])],[],[bracket(.35,.39,'初期40 ms',0),bracket(.48,.52,'終末40 ms',1)])}]);
W('このwide QRS頻拍の前額面軸は？',['極端な軸偏位（I・aVFとも陰性）','正常軸','右下方軸','純粋な下方軸'],'I・II・aVFは陰性優位でaVR陽性。','I・aVFとも陰性の北西軸はwide QRS頻拍でVTを支持する場合がある。電子的ペーシングや早期興奮も鑑別する。',full(extreme,.39));
W('このwide QRS頻拍のV1・V6は通常のどの形態との整合性が高いか？',['RBBB変行伝導','LBBB変行伝導','陰性concordance','単相性RとV6 QSのVT型'],'V1 rsR′様で終末R′が高く、V6はR優位で終末S。','典型的脚ブロック形態はSVT変行伝導を支持し得る。波形だけでVT除外はできず、洞調律との比較・房室関係を確認。',tach(rb,.34,.11));
W('このwide QRS頻拍のV1・V6形態に最も合うのは？',['通常のLBBB様','通常のRBBB様','陰性concordance','脚枝起源RBBB様'],'V1 QS、V6は幅広いRで初期Qがない。','通常LBBBに整合する形態はSVT変行伝導の手掛かりとなるが、VTでも類似することがある。',tach(lb,.38,.13));
pair(1,'RBBB様の2頻拍。VTをより強く支持する方は？',['B','A','両方とも必ずSVT','どちらも狭いQRS'],'AはV1 rsR′・V6 R優位、BはV1単相性R・V6 rS。','正常刺激伝導系のRBBB形態から逸脱するBの方がVTを支持する。',tach(rb,.37,.12),full(leftVT,.37));
// Q093–Q102: rhythm dynamics, monitor exceptions.
let ts=seq(.22,.34,13), pts=pseq(.07,.76,7,Psin,.09);
W('モニターのwide QRS頻拍で、最も診断的な所見は？',['心房と心室の独立した周期（房室解離）','1:1の固定RP','規則的なF波','心室より速い心房レート'],'心室RR約340 ms、P-P約760 msで、陽性P波とQRSの関係が一定しない。','心室レートが心房より速い房室解離はVTを強く支持する。PがQRSやTに重なることがある。',monitor(4.4,ts.map(t=>beat(t,VT,true)),pts));
let cv=seq(.21,.38,11).map((t,i)=>beat(t,i===5?normal:VT,true));
W('規則的wide QRS頻拍。矢印の拍の名称は？',['Capture beat','Fusion beat','Ashman現象','デルタ波'],'矢印部で洞調律と同様の狭いQRSが1拍混在。','洞性興奮が心室に伝わって完全に捕捉した所見。周囲のVT波形と明らかに異なる。',monitor(4.2,cv,pseq(.57,.70,6,Psin,.08),{},[marker(2.11)]));
let fv=seq(.18,.39,11).map((t,i)=>beat(t,i===4?fusion:VT,true));
W('規則的wide QRS頻拍。矢印の形態が示す所見は？',['Fusion beat','完全Capture beat','機能的RBBB','AF'],'矢印の1拍は周囲のwide QRSと狭い洞性波形の中間。','洞性伝導とVTによる心室興奮が融合した拍。完全captureでは洞性のQRS形態に一致する。',monitor(4.3,fv,pseq(.12,.74,6),{},[marker(1.74)]));
let asht=[.25,.78,1.38,2.43,2.73,3.38,4.0,4.46];
W('不規則な頻拍で一過性に幅広い拍が出現した。最も典型的な説明は？',['Ashman現象','持続性単形性VT','Capture beat','房室解離'],'矢印のwide QRSは長いRR 1050 msの直後の短いRR 300 msで出現し、V1ではRBBB様。','長い周期により脚不応期が延長した直後の早い興奮が変行伝導する。AFで典型的だが心室期外収縮との鑑別は必要。',monitor(4.8,asht.map((t,i)=>beat(t,i===4?rb:normal)),[],{af:true},[marker(2.73)]));
let aft=[.20,.64,.91,1.48,1.81,2.28,2.56,3.06,3.40,3.87,4.17];
let afb=aft.map(t=>beat(t,rb,true));
W('不規則なwide QRS頻拍。最も典型的な診断は？',['AF＋RBBB変行伝導','単形性VT','典型的AVNRT','規則的なAFL 2:1'],'RRが不規則で明瞭なP波がなく、各拍の形態はほぼ同じRBBB様。','AFで固定脚ブロックあるいは変行伝導があるとwide QRSとなる。各拍の形態がほぼ同じことも手掛かり。',long12(afb,[],{af:true}),[{label:'長時間モニター',diagram:monitor(4.5,afb,[],{af:true})}]);
let preT=[.16,.41,.62,.91,1.15,1.53,1.75,2.07,2.30,2.58,2.80,3.10,3.52];
let preB=preT.map((t,i)=>beat(t,[preexMax,preex,preex2,preexMax,normal,preex2,preexMax][i%7],true));
W('不規則なwide QRS頻拍。心電図から重要な鑑別は？',['Pre-excited AF','AF＋固定性RBBB','規則的AVNRT','規則的単形性VT'],'RRは著明に不規則（最短約210 ms）、早期興奮の程度も変化し一部細い拍が混在。','副伝導路と房室結節による伝導の割合が変わるとQRS形態が拍ごとに変化する。多形性VTとの鑑別にも注意。',long12(preB,[],{af:true}),[{label:'長時間モニター',diagram:monitor(3.8,preB,[],{af:true})}]);
let flb=beatSeq(.24,.40,11,lb);
W('Wide QRSの規則的な頻拍で150 bpm前後。最も典型的な診断は？',['AFL 2:1伝導＋LBBB','単形性VT','AF＋LBBB','洞性徐脈'],'下壁誘導に200 ms周期のF波、QRS周期400 ms。各QRSはLBBB様。','2:1伝導のAFLに脚ブロックを伴うことがある。wide QRSだけに注目せず心房活動の周期と比率を確認する。',long12(flb,[],{flutter:true,flutterOffset:.05}),[{label:'長時間モニター',diagram:monitor(4.3,flb,[],{flutter:true,flutterOffset:.05})}]);
pair(1,'洞調律時と頻拍時の12誘導を比較。最も支持するのは？',['SVT＋既存RBBB','VTと確定','Pre-excited AF','多形性VT'],'洞調律時も頻拍時もV1 rsR′とV6終末Sの同じ形態。頻拍時は規則的。','洞調律と頻拍のQRS形態が一致する場合は既存の脚ブロックを伴うSVTを支持する。ただし例外的に同様のVTもある。',tach(rb,.36,.12),sinus12(rb),'wct','頻拍時 12誘導','洞調律時 12誘導');
pair(1,'洞調律と頻拍のQRS形態の比較で、VTをより疑う理由は？',['洞調律と異なる反対側の脚ブロック様形態','QRS幅が同一だからSVT確定','洞性Pが洞調律にあるためVT除外','頻拍レートだけで診断できる'],'洞調律はRBBB様、頻拍はLBBB様でV6がQS。','既存脚ブロックとは対側の脚ブロック様頻拍や、通常の伝導経路で説明しにくい形態はVT側を支持する。',full(atypL,.36),sinus12(rb),'wct','頻拍時 12誘導','洞調律時 12誘導');
let changeT=[.20,1.00,1.80,2.60,2.96,3.32,3.68,4.04,4.40];
let changeB=changeT.map((t,i)=>beat(t,i<4?normal:rb,i>=4));
let changeP=changeT.map((t,i)=>pw(t-(i<4?.16:.14),Psin,.07));
W('頻拍の開始に伴いQRSが幅広くなった。図が最も示唆するのは？',['頻度依存性脚ブロックによるSVT','房室解離を伴うVT','多形性VT','Capture beat'],'P波が各QRSに先行し、レート上昇直後に同じRBBB様QRSへ変化。','頻拍依存性の変行伝導と整合する。心房起源の連続性とQRS形態を確認し、単独所見でVTを完全除外しない。',monitor(4.8,changeB,changeP));
// Q103–Q114: algorithm applications, polymorphic rhythms and timing.
W('このwide QRS頻拍でBrugada第1段階を進めるには？',['胸部誘導RSが存在するため次段階へ','胸部誘導RSがないためVTを支持','V1だけ陰性なのでVT確定','QRSが広ければSVT確定'],'V2・V3などにRに続くSがある。','全胸部誘導にRSがない場合が第1段階陽性。RSが一つでもあれば最長RS間隔など第2段階へ進む。',full(rb,.38));
W('Brugada第2段階。V2のRS intervalはどの範囲に入る？',['100 ms超','40 ms未満','40〜60 ms','ちょうど80 ms'],'V2のR開始からS最深点まで約120 ms。','R開始からS最深点まで100 msを超える胸部誘導があればVTを支持する。R波頂点から測らない。',full(rsVT,.42),[{label:'V2計測',diagram:focused('V2',rsVT,.35,.47,'RS interval')}]);
W('このwide QRS頻拍、V6のR/S振幅比はどちらか？',['1未満','1を超える','RもSもない','必ず1.0'],'V6は小さなRに続く深いSで、R/Sは約0.32。','RBBB型wide QRS頻拍でV6のR/S比1未満はVTを支持する。典型的なRBBBではV6にR優位と終末Sを認める。',full(leftVT,.41));
W('QRS開始からV1のS最深点までの時間を計測。通常のLBBB形態との鑑別で注目する所見は？',['60 msを超える遅いS最深点','20 ms未満のS最深点','RRの半分に等しいS最深点','P-P間隔のみ'],'V1のS最深点はQRS開始から約112 ms。','LBBB様VTの形態基準には遅い初期興奮やV1/V2のS波notchが含まれる。複数の所見を組み合わせる。',full(delayedV1,.34),[{label:'V1時間計測',diagram:focused('V1',delayedV1,.35,.462,'開始〜S最深点')}]);
W('Wide QRS頻拍のV1に初期r波がある。図のr波幅に最も近いのは？',['約58 ms','約15 ms','約30 ms','約150 ms'],'V1初期rはQRS開始から基線を横切るまで約58 ms。','LBBB様頻拍でV1/V2の幅広い初期r（30 ms超）はVTを支持する形態所見。',full(delayedV1,.39),[{label:'V1初期r',diagram:focused('V1',delayedV1,.35,.408,'初期r')}]);
const polyT=seq(.2,.25,19),polyB=polyT.map((t,i)=>{const ph=i*.47,ang=70+i*27,a=.72+.40*Math.abs(Math.sin(ph));const pre=[0,.12,.24,.40,.55,.70].map((off,k)=>mult(shape.R,a*(1.08-.04*k)*Math.cos(ph+off)));return beat(t,P(ang,a,.158,pre,'R',.13),true)});
W('モニターで、QRSの極性・振幅が周期的に変化する速い心室頻拍。最も適切な形態分類は？',['多形性VT','単形性VT','典型的AVNRT','単なるRBBB変行伝導'],'幅広い心室波が連続し、振幅・軸が連続的に変化する。','多形性VTは頻拍中にQRS形態が変わる。Torsades de pointes（TdP）と呼ぶにはQT延長などの背景も評価する。',monitor(4.9,polyB,[],{},[],['II','V1','V5']));
const slowBase=[beat(.22,normal),beat(1.22,normal),beat(2.22,normal)];
const longQT=(lead)=>t=>{const i=L.indexOf(lead);let v=.004*Math.sin(t*3);for(const b of slowBase){v+=interp(normal.forms[i],(t-b.t)/normal.duration);const u=(t-(b.t-.16))/.08;if(u>=0&&u<=1)v+=Psin[i]*Math.sin(Math.PI*u);v+=gauss(t,b.t+.435,.095,i===1?.36:i===6?-.19:.22)}return v};
const qtStrip=strip(3.2,[{name:'II',trace:longQT('II')},{name:'V1',trace:longQT('V1')}],[],[bracket(1.22,1.87,'QT概略')]);
let td= W('発作前にQT延長を認めた。発作時の多形性wide QRS頻拍として最も疑うのは？',['Torsades de pointes','単形性VT','AVNRT','通常の固定性RBBB'],'発作前に延長した再分極、発作中は軸が基線周囲を変化する多形性心室頻拍。','QT延長を背景に生じる多形性VTがTdP。QT延長を伴わない多形性VTとは区別する。',monitor(4.9,polyB,[],{},[],['II','V1','V5']),[{label:'発作前QT',diagram:qtStrip}]);
W('この速いwide QRS頻拍の心室レートに最も近い値は？',['180 bpm','100 bpm','120 bpm','240 bpm'],'RRは約333 ms（1500÷約8.3小マス）。','規則的リズムでは60÷RR秒で心室レートを求める。レートだけでVTかSVTかを決めない。',full(leftVT,1/3));
W('このwide QRS頻拍のQRS幅はどれに近い？',['170 ms','80 ms','120 ms','260 ms'],'この合成モデルのQRSは約172 ms。','QRS幅が広いことはVTの候補を増やすが、変行伝導や早期興奮でも同様の幅になる。',full(extreme,.43),[{label:'幅計測',diagram:focused('V1',extreme,.35,.522,'QRS幅')}]);
pair(1,'AとBを比較。副伝導路を順行する頻拍の可能性を評価するとき、洞調律で特に重要な所見は？',['Aのデルタ波と短いPR','Bのレートが速いことだけ','Aの正常な狭いQRS','洞調律では鑑別情報がない'],'Aは洞調律で短いPRと緩徐なQRS立ち上がり、Bはwide QRS頻拍。','洞調律で早期興奮があれば、頻拍時のwide QRSが副伝導路経由である可能性を考える。早期興奮のみで頻拍機序は確定しない。',sinus12(preex,.85,1.65,.3,.10),tach(preexMax,.36,.22),'wct','洞調律 12誘導 A','頻拍時 12誘導 B');
W('Wide QRS頻拍で規則的な1:1の逆行性P波が見える。どの判断が適切か？',['1:1 VA伝導のVTは否定できない','1:1なら必ずAVRT','1:1なら必ずAVNRT','PがあればVTは除外'],'各wide QRSの後に一定のRPで逆行性P波が見える。','VTでも逆行性房室伝導を伴い1:1となることがある。房室解離がないことはVT除外にはならない。',tach(leftVT,.46,.30,Pret,1.7));
W('Wide QRS頻拍で心電図鑑別が容易でない。最も妥当な解釈は？',['VTとSVT変行伝導の両方を鑑別に残す','通常の脚ブロック様だけでVTを否定','陽性P波だけでAVNRTと確定','心室レートのみで分類確定'],'規則的な幅広いLBBB様QRS。房室関係が明瞭でない。','体表心電図の判定法には限界がある。臨床背景・洞調律波形・房室関係を含めて判断し、未確定wide QRS頻拍を安易にSVT扱いしない。',full(lb,.34));
if(questions.length!==114)throw Error('wide count '+questions.length);
// Q115–Q150: surface ECG only. When multiple mechanisms overlap,
// the stem asks for the supported interpretation rather than certainty.
const S=(stem,opts,read,e,w,alts=[],source='svt')=>Q(2,stem,opts,read,e,w,source,alts);
const retroStrong=[...limbProjection(-85,.26),.23,.12,.07,.035,.02,.01];
const ectLeft=[...limbProjection(138,.23),.22,.14,.07,.03,.02,.01];
const ectLow=[...limbProjection(-100,.24),.17,.10,.06,.03,-.02,-.03];
const ectHigh=[...limbProjection(70,.24),-.17,-.09,.04,.10,.08,.06];
const shortT=(rr=.35,rp=.057)=>tach(normal,rr,rp,retroStrong,1.62);
const atrial=(first=.23,rr=.42,n=8,v=ectLow,pr=.14,dur=1.62,p=normal)=>{
 const ap=pseq(first-pr,rr,n,v);
 return make12(beatSeq(first,rr,n,p),ap,dur);
};
const toMonitor=(w,dur,leads=['II','V1'])=>monitor(dur,w.beats,w.ps,w.extra||{},[],leads);
const comparison=(stem,opts,read,e,a,b,la='頻拍時 12誘導',lb='洞調律時 12誘導',source='svt')=>pair(2,stem,opts,read,e,a,b,source,la,lb);
S('突然起こる規則的narrow QRS頻拍。最も典型的な機序は？',['Typical AVNRT','AF','AFLの可変伝導','洞性頻拍'],'V1のQRS終末付近に小さな陽性波、II・III・aVFで終末の小陰性波。RRは規則的。','ほぼ同時の心房・心室興奮で逆行性PがQRS終末に重なるpseudo r′/pseudo Sが通常型AVNRTを支持する。',shortT(.32,.059));
comparison('洞調律と頻拍のV1・下壁誘導を比較。頻拍時に新たに出現する所見は？',['Pseudo r′／pseudo S','デルタ波','Fusion beat','陰性concordance'],'頻拍時にV1の終末陽性成分、下壁誘導の終末陰性成分が生じる。','洞調律との比較でpseudo r′/Sを見分けると通常型AVNRTの手掛かりとなる。',shortT(.37,.060),sinus12(normal,.83));
const orthoA=tach(normal,.40,.12,retroStrong,1.75);
S('このnarrow QRS頻拍のRP分類は？',['Short RP頻拍','Long RP頻拍','房室解離','心房細動'],'RR約400 ms、P波はQRS開始から約120 ms後で、次のQRSより前。RPはRRの半分より短い。','Short RP頻拍の主な鑑別は通常型AVNRT、orthodromic AVRT、一部のAT。RPだけで機序を確定しない。',orthoA,[{label:'RP計測',diagram:strip(1.35,[segment('II','II',orthoA.beats,orthoA.ps),segment('V1','V1',orthoA.beats,orthoA.ps)],[],[bracket(.20,.32,'RP')])}]);
const longA=tach(normal,.52,.32,retroStrong,1.82);
S('この規則的narrow QRS頻拍のRP分類は？',['Long RP頻拍','Short RP頻拍','心房細動','房室解離'],'RR約520 ms、RP約320 ms、残りのPR約200 ms。','RPがPR以上であればLong RP型。AT、非通常型AVNRT、遅伝導性副伝導路AVRT（PJRT）などを鑑別する。',longA,[{label:'RP計測',diagram:strip(1.62,[segment('II','II',longA.beats,longA.ps),segment('V1','V1',longA.beats,longA.ps)],[],[bracket(.20,.52,'RP')])}]);
S('規則的narrow QRS頻拍。QRS後に明瞭な逆行性P波を認める。この選択肢で最も疑う機序は？',['Orthodromic AVRT','AF','多形性VT','洞性頻拍'],'1:1の固定RP（約130 ms）でQRS幅は狭い。下壁の逆行性P波が区別できる。','心室から心房への逆行経路を用いるAVRTを考える。通常型AVNRTやATも体表ECGで重なり得るため、あくまで候補。',tach(normal,.39,.13,retroStrong,1.7));
comparison('発作時のnarrow QRS頻拍と洞調律時を比較。最も考えやすい機序は？',['早期興奮を有する患者のorthodromic AVRT','Antidromic AVRT','AF＋固定LBBB','多形性VT'],'洞調律にはデルタ波・短PRがあるが、頻拍時はnarrow QRSとQRS後の逆行性P。','順行が房室結節・His–Purkinje系、逆行が副伝導路となるorthodromic AVRTを支持する。WPWが存在しても他のSVTは起こり得る。',tach(normal,.34,.115,retroStrong),sinus12(preex,.82,1.65,.30,.10));
comparison('洞調律時と発作時の比較。副伝導路関連の頻拍として特に考える機序は？',['Antidromic AVRT','Orthodromic AVRT','通常型AVNRTのみ','心房細動（不規則）'],'洞調律に早期興奮、規則的な頻拍時にさらに幅広いQRS。','副伝導路を順行するantidromic AVRTが鑑別に入る。ただしVTや副伝導路がbystanderとなるSVTも体表ECGだけでは除外できない。',tach(preexMax,.40,.235,retroStrong,1.68),sinus12(preex,.92,1.8,.28,.10));
S('発作性の規則的long RP頻拍。下壁誘導の陰性Pを認める。適切な鑑別は？',['非通常型AVNRT、PJRT、AT','通常型AVNRTのみ','VFのみ','固定性LBBBのみ'],'RP約320 ms、RR約480 ms、下壁誘導に逆行性様の陰性P。','非通常型（fast–slow/slow–slow）AVNRTやPJRT（遅伝導性の逆行副伝導路）、焦点性ATはlong RPの鑑別。体表ECGだけでは機序を特定できない。',tach(normal,.48,.32,retroStrong,1.74));
S('持続傾向のあるlong RP頻拍。下壁誘導に陰性P。この所見と整合する代表的な副伝導路性頻拍は？',['PJRT','Antidromic AVRT','典型的slow–fast AVNRT','心室細動'],'narrow QRS、RP約340 ms、RR約520 ms。下壁P波陰性。','PJRTは遅い逆行性副伝導路を用いるorthodromic AVRTであり持続しやすい。非通常型AVNRTやATとの鑑別には追加評価が必要。',tach(normal,.52,.34,retroStrong,1.80));
S('通常型AVNRTをより支持する体表心電図上のRPはどれか？',['90 ms未満の非常に短いRP','RPがRRを超える','RPが400 ms以上で常にAVNRT','RP測定なしでAVNRT確定'],'V1・下壁誘導の逆行性P様波形はQRS終末付近、RPは約60 ms。','表面心電図で可視のP波がある場合、90 ms未満の非常に短いRPは通常型AVNRTを支持するが、AVRTやATでも例外がある。',shortT(.35,.06),[{label:'V1計測',diagram:strip(1.22,[segment('V1','V1',shortT(.35,.06).beats,shortT(.35,.06).ps)],[],[bracket(.20,.26,'RP')])}]);
S('この洞調律12誘導で認める副伝導路を示唆する所見は？',['短いPRとデルタ波','完全房室ブロック','Pseudo r′','AFのf波'],'P波直後にQRS初期のslur、PRは約100 ms、QRS幅は約140 ms。','顕性副伝導路による心室早期興奮では、短いPR・デルタ波・QRS幅の延長を認める。症候性かどうかは別途評価する。',sinus12(preex,.78,1.65,.28,.10));
comparison('洞調律時にデルタ波がないが、発作時は規則的short RP頻拍。どの判断が妥当か？',['潜在性副伝導路によるAVRTは否定できない','デルタ波がないのでAVRTは否定','デルタ波がないので必ずAT','狭いQRSなので常に洞性頻拍'],'洞調律では短PR・デルタ波なし、頻拍時はQRS後に逆行性P。','逆行方向のみ伝導する潜在性副伝導路は洞調律で早期興奮を示さない。体表ECGで通常型AVNRTとの鑑別に限界がある。',tach(normal,.41,.135,retroStrong),sinus12(normal,.90));
// Q127–Q134: AT and atrial activity independent of ventricular conduction.
comparison('発作時に各QRSに先行するP波を認める。洞調律時とP波極性が異なる。最も疑うのは？',['焦点性心房頻拍（AT）','洞性頻拍','AF','多形性VT'],'発作中のP波はI・aVL陰性寄り、V1陽性で洞調律とは異なる。PはQRS前。','異所性心房興奮を示すP波形態と一定の心房周期がATを支持する。long RP型ではAVRT・AVNRTも鑑別。',atrial(.26,.47,7,ectLeft,.15,1.8),sinus12(normal,.82),'頻拍時 12誘導','洞調律 12誘導','at');
comparison('頻拍時のP波が下壁誘導で陰性に変化した。洞性頻拍との鑑別として整合する診断は？',['下方心房由来のAT','通常の洞性頻拍','心室細動','心房細動'],'洞調律では下壁陽性P、発作中は下壁陰性Pが各QRSに先行。','Pの向きが洞調律と異なることがATを支持する。下方の心房起源では上方向の心房興奮が起こり下壁で陰性となりやすい。',atrial(.30,.50,7,ectLow,.17,1.7),sinus12(normal,.88),'頻拍時 12誘導','洞調律 12誘導','at');
const atA=pseq(.08,.26,16,ectLeft,.07),atB=seq(.21,.52,8).map(t=>beat(t,normal,true));
S('P波が規則的に連続するが、隔拍でのみQRSへ伝導する頻拍。診断として最も支持されるのは？',['AT 2:1房室伝導','通常型AVRT','AF','典型的AVNRT 1:1'],'P-P約260 ms、RR約520 ms。P波間に基線が見え、2:1伝導。','心房レートが心室レートより速い規則的な異所性心房活動はAT（またはAFL）を示唆する。離散したP波と等電位線は焦点性ATを支持するが絶対的ではない。',long12(atB,atA,{},1.8),[{label:'長時間モニター',diagram:monitor(4.0,atB,atA)}],'at');
let wenA=pseq(.12,.28,16,ectLow,.075),wenB=[];
for(let i=0;i<16;i++){if(i%4!==3)wenB.push(beat(.12+i*.28+[.11,.16,.21][i%4],normal,true))}
S('心房頻拍中、まとまったQRS群と脱落を認める。どの房室伝導パターンか？',['Wenckebach型伝導','完全1:1伝導','心房停止','心室細動'],'一定のP-P周期のもとでPRが約110→160→210 msと延長し、4拍目のPがQRSを伴わない。','ATが持続したままAV結節の伝導が周期的に延長・脱落する現象。心房の周期と心室の周期を別々に評価する。',monitor(4.5,wenB,wenA),[],'at');
const warmA=[.12,.80,1.35,1.82,2.24,2.62,2.98,3.34,3.70,4.06].map(t=>pw(t,ectLeft,.07)),warmB=warmA.map(p=>beat(p.t+.14,normal,true));
S('異所性P波を伴う頻拍が開始するモニター。どの機序を支持する経過か？',['自動能亢進型ATのwarm-up','突然発症の典型的リエントリーのみ','AFのf波','固定性脚ブロック'],'P-P間隔が徐々に短くなり、心室レートも追随して増加する。','自動能性ATではwarm-up/cool-downが手掛かりとなる。すべてのATに認められるわけではなく、機序確定には追加情報が必要。',monitor(4.6,warmB,warmA),[],'at');
const blockTimes=seq(.1,.32,14),blockP=blockTimes.map(t=>pw(t,ectLeft,.075)),blockB=blockTimes.filter((_,i)=>i<5||i>8).map(t=>beat(t+.13,normal,true));
S('一過性房室伝導抑制の前後。心房活動の持続から最も支持される頻拍は？',['AT','房室結節を必須とするAVRT','Typical AVNRTと確定','心房細動'],'QRSが一時的に消失している間も同じP-P周期の異所性P波が継続。','心室や房室伝導を必要としない心房頻拍が示唆される。心房活動の持続はAVRTとの鑑別に役立つ。AVNRTでは例外的に心室伝導が脱落しても持続する。',monitor(4.6,blockB,blockP),[],'at');
S('焦点性ATと仮定すると、このP波形態はどちらの心房起源をより支持する？',['左房側','右室側','左室側','左脚後枝'],'V1のPは陽性、I・aVLのPは陰性寄り、PがQRS前に見える。','焦点性ATではV1陽性・I/aVL陰性の組み合わせは左房側を支持する傾向。正確な部位はP波のみでは確定できない。',atrial(.28,.51,7,ectLeft,.18,1.75),[],'at');
S('焦点性ATでP波が下壁誘導に陽性となる場合、どの興奮方向を示唆する？',['心房上方から下方への伝播','心房下方から上方への伝播','心室から心尖部へ伝播と確定','心房興奮がない'],'II・III・aVFに明瞭な陽性P波、V1では陰性成分。','下壁P陽性は頭側から尾側への心房興奮を示す。右房・左房のどちらかはこの所見だけで確定できない。',atrial(.28,.55,6,ectHigh,.17,1.76),[],'at');
// Q135–Q141: flutter conduction and morphology.
function afl(atr=.2,ratio=2,sign=1,dur=1.65,p=normal){
 // flutter frequency model uses native 200-ms cycle. For this set atr=.20 s.
 const bs=beatSeq(.26,atr*ratio,18,p);
 return make12(bs,[],dur,{flutter:true,flutterOffset:.06,flutterSign:sign});
}
function flutterQ(ratio,stem,opts,read,e,sign=1){
 const a=afl(.2,ratio,sign,ratio>=4?2.08:1.72);
 S(stem,opts,read,e,a,[{label:'長時間モニター',diagram:toMonitor(a,4.5)}],'at');
}
flutterQ(2,'規則的narrow QRS頻拍。房室伝導比は？',['2:1','1:1','3:1','4:1'],'F-F約200 ms、RR約400 ms。','心房粗動の心房レートは約300 bpm、心室は約150 bpm。心房波2回につきQRS1回で2:1伝導。');
flutterQ(3,'心房粗動の波形。房室伝導比は？',['3:1','2:1','4:1','1:1'],'F-F約200 ms、RR約600 ms。','心房約300 bpm、心室約100 bpm。レートが150でないからAFLを否定するのではなくF-F/RR比を確認。');
flutterQ(4,'この規則的なリズムの特徴は？',['AFL 4:1伝導','AF','AVNRT','洞性頻拍'],'F-F約200 ms、RR約800 msで4:1。','心房粗動で房室伝導比が増すと心室レートは正常範囲付近にもなる。下壁誘導の連続したF波を確認する。');
flutterQ(2,'下壁誘導陰性・V1陽性の粗動波。最も典型的な回旋方向は？',['通常型反時計回り（CTI依存性AFL）','通常型時計回り','心室頻拍','心房細動'],'II・III・aVFのF波は陰性優位、V1は陽性優位。','三尖弁輪周囲を反時計回りに旋回する通常型CTI依存性AFLで典型的。ただしアブレーション歴や瘢痕で形態は変わり得る。');
flutterQ(2,'下壁誘導陽性寄りでV1陰性寄りの粗動波。通常型CTI依存性粗動の候補は？',['時計回り（reverse typical）','反時計回りに確定','AFに確定','通常型AVNRT'],'下壁のF波の向きが反時計回り典型例と逆、V1も陰性寄り。','時計回りCTI依存性粗動を示唆し得る。体表極性だけで回路を確定せず、非通常型AFLとの重複を考える。',-1);
const vfTimes=[.26,.66,1.26,1.66,2.46,2.86,3.46,3.86,4.66],vfBeats=vfTimes.map(t=>beat(t,normal,true));
S('RRの不規則性があるが、基線に規則的な心房活動を認める。最も疑う診断は？',['AFL 可変房室伝導','AF','Typical AVNRT','多形性VT'],'F-Fは約200 msのまま、RRは400・600・800 msなど変化。','心房周期が規則的でRRがその整数倍になる場合、AFL＋可変伝導が考えやすい。AFでは同一のF波周期が明瞭に持続しない。',long12(vfBeats,[],{flutter:true,flutterOffset:.06},1.9),[{label:'長時間モニター',diagram:monitor(4.8,vfBeats,[],{flutter:true,flutterOffset:.06})}],'at');
let flBlockTimes=[.27,.67,1.07,1.47,2.67,3.27,3.67,4.07],flBlock=flBlockTimes.map(t=>beat(t,normal,true));
S('頻拍中に一過性に房室伝導が途絶えた。長いRR間から診断できる心房波は？',['連続した規則的F波（AFL）','AFの不規則なf波','洞性P波停止','心室性融合波'],'QRSの長い休止中にも約200 ms周期の鋸歯状波が連続している。','房室伝導が抑制されると心房活動が明瞭になり、AFLと他の規則的SVTを鑑別しやすい。',monitor(4.5,flBlock,[],{flutter:true,flutterOffset:.06}),[],'at');
// Q142–Q150: irregular narrow rhythms, junctional and sinus differentiators.
const aN=[.18,.61,.94,1.47,1.79,2.36,2.64,3.16,3.51,4.04,4.32,4.84],aNB=aN.map(t=>beat(t,normal,true));
S('この不規則なnarrow QRS頻拍で最も典型的な診断は？',['心房細動（AF）','心房粗動 2:1','通常型AVNRT','洞性頻拍'],'RRが不規則で、一定のP波や規則的なF波は明瞭でない。','AFでは無秩序な心房活動によりRRが不規則になる。P波の有無と基線の心房活動に着目する。',long12(aNB,[],{af:true},1.84),[{label:'長時間モニター',diagram:monitor(5.1,aNB,[],{af:true})}],'af');
let af2t=[.24,.59,.88,1.41,1.66,2.18,2.47,2.96,3.45,3.72,4.13],af2b=af2t.map(t=>beat(t,normal,true));
comparison('AとBの不規則な心室応答を比較。どちらがAFL可変伝導を支持するか？',['B','A','両者とも必ずAF','どちらも通常型AVNRT'],'Aは心房基線が不規則、Bには規則的なF-F周期が明瞭。','RRの不規則性だけではAFとAFL可変伝導を区別できない。規則的な心房波が継続するかを判断する。',monitor(4.5,af2b,[],{af:true}),monitor(4.8,vfBeats,[],{flutter:true,flutterOffset:.06}),'モニター A','モニター B','af');
const matT=[.10,.53,.99,1.38,1.86,2.23,2.72,3.14,3.53,4.02,4.43],matVectors=[Psin,ectLeft,ectLow,Psin,ectHigh,ectLeft,ectLow,Psin,ectLeft,ectLow,Psin];
const matP=matT.map((t,i)=>pw(t,matVectors[i],.084)),matB=matT.map((t,i)=>beat(t+[.14,.19,.12,.17,.14][i%5],normal,true));
S('不規則なnarrow QRS頻拍で複数の異なるP波を認める。診断は？',['Multifocal atrial tachycardia（MAT）','AF','固定2:1 AFL','通常型AVNRT'],'同一誘導で3種類以上のP波形、P-PとPRの変動、P波間に等電位線。レートは100 bpm超。','MATでは異なる心房起源による3種類以上のP波形態がみられ、明瞭な離散P波と等電位線を認める点がAFと異なる。',long12(matB,matP,{},1.95),[{label:'長時間モニター',diagram:monitor(4.8,matB,matP)}],'af');
let ppacT=[.10,.90,1.70,2.18,2.98,3.78,4.22,5.02],ppacP=ppacT.map((t,i)=>pw(t,i===3||i===6?ectLeft:Psin,.076)),ppacB=ppacT.map(t=>beat(t+.15,normal));
S('不規則なモニター心電図。基本調律と矢印の早期拍の機序は？',['洞調律＋PAC','AF','MAT持続','AFL可変伝導'],'背景のP-Pは概ね規則的。矢印の拍は予定より早く出現した異なる形態のPに続く狭いQRS。','PACは予定より早い異所性P波に続いてQRSが出る。AF・MATでは心房活動の不規則性が持続する。',monitor(5.4,ppacB,ppacP,{},[marker(2.33),marker(4.37)]),[],'af');
const sFast=atrial(.25,.49,8,Psin,.16,1.8),sSlow=sinus12(normal,.89);
comparison('安静時と発熱時の頻拍を比較。P波形態が同じで発熱時にレートが増加。最も考えるのは？',['洞性頻拍','焦点性ATと確定','Typical AVNRT','AF'],'いずれもPはI・II・aVF陽性、各PにQRSが続く。頻拍時もP形態が保たれる。','生理的な誘因と洞性P波がある状況は洞性頻拍を支持。洞結節近傍ATは形態が類似するため経過も考慮。',sFast,sSlow,'発熱時 12誘導','安静時 12誘導');
const jtB=beatSeq(.22,.44,10,normal),jtP=pseq(.06,.83,6,Psin,.085);
S('narrow QRSの規則的頻拍。心房と心室の周期に注目すると、最も疑う候補は？',['接合部頻拍','心房粗動1:1','Orthodromic AVRT（必ず1:1）','洞性頻拍'],'心室約136 bpm、心房約72 bpm。狭いQRSが心房から独立して出現。','接合部の自動能が洞結節を上回る場合、狭いQRSと房室解離を呈する。狭いQRSのVTなどもあり得るため、背景・波形・追加所見を考慮。',long12(jtB,jtP,{},1.9),[{label:'長時間モニター',diagram:monitor(4.4,jtB,jtP)}]);
const jRetro=seq(.25,.58,8),jrb=jRetro.map(t=>beat(t,normal)),jrp=jRetro.map(t=>pw(t+.075,retroStrong,.068));
S('狭い規則的QRSの直後に下壁陰性のP波がある。この所見が示すのは？',['逆行性心房興奮','正常洞性の順行性心房興奮','AFのf波','デルタ波'],'QRSの直後にII・III・aVF陰性のP波、V1陽性のP波。','接合部または心室側から心房へ逆行する興奮を示唆する。頻拍の機序は逆行性P単独では決定できない。',long12(jrb,jrp,{},1.85));
let tStart=[.22,1.04,1.86,2.68,3.04,3.40,3.76,4.12,4.48];
let startB=tStart.map((t,i)=>beat(t,normal,i>=3)),startP=[...tStart.slice(0,3).map(t=>pw(t-.15,Psin)),...tStart.slice(3).map(t=>pw(t+.060,retroStrong,.06))];
S('モニターで狭いQRS頻拍が突然始まった。経過は何を支持する？',['発作性リエントリー性SVT','緩徐な洞性頻拍の増加','AFの不規則な心房活動','心室細動'],'正常RRから急に一定の短いRR（約360 ms）へ変化し、QRS終末に逆行性様P波が見える。','突然の開始・停止はリエントリー性頻拍を支持。通常型AVNRTやAVRTなどを候補とするが、ATでも急に始まる場合がある。',monitor(4.85,startB,startP));
let coolT=[.16,.49,.83,1.20,1.62,2.10,2.68,3.36,4.16],coolP=coolT.map(t=>pw(t-.14,ectLeft,.075)),coolB=coolT.map(t=>beat(t,normal,true));
S('頻拍停止前に心房周期が徐々に延長した。この経過は何を支持する？',['自動能性ATのcool-down','典型的リエントリーの突然停止と確定','心室細動','AFによる無秩序なP-P'],'P波形は一定の異所性パターンで、P-PとRRが徐々に延長する。','自動能による心房頻拍は徐々に減速して停止することがある。単独では機序を完全に確定できない。',monitor(4.6,coolB,coolP),[],'at');
if(questions.length!==150)throw Error('total count '+questions.length);
}
