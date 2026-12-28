/* ================= screen checks ================= */
const S=(...p)=>M(p.join(' '));
const a_=V('a'),b_=V('b'),c_=V('c');
const OABfig=(t,ask=true)=>{const O=[4,-3.2],A=[0,1.5],Bq=[9,1.5],P=lerp(A,Bq,t);return figPoly([['O',O],['A',A],['B',Bq]],{h:200,close:false,extra:[B=>B.seg(A,Bq,'#9aa7bd',2),
  vecsOn([[O,A,'OA',COL.vec,-18],[O,Bq,'OB',COL.vec2,18]]),...(ask?[askV(O,P,-14)]:[]),B=>labsAt(B,[['P',P,[0,-18],'#c92a2a']])]})};
const parF=(extra=[])=>figPoly([['A',PA],['B',PB],['C',PC],['D',PD]],{h:200,extra});
const TA=[2,5],TB=[0,0],TC=[8,1];
const triF=(extra=[])=>figPoly([['A',TA],['B',TB],['C',TC]],{h:210,extra});
const ZA=[0,0],ZB=[8,0],ZC=[6,3.5],ZD=[2,3.5];
const trapF=(extra=[])=>figPoly([['A',ZA],['B',ZB],['C',ZC],['D',ZD]],{h:190,extra});
const pt=(p,n,o,c)=>B=>labsAt(B,[[n,p,o,c]]);
const sg=(p,q)=>B=>B.seg(p,q,'#9aa7bd',2,'6 5');
const sgS=(p,q)=>B=>B.seg(p,q,COL.navy,2.2);
const pathOn=(steps,res)=>B=>{steps.forEach(([p,q,c,lb,off])=>{B.arrow(p,q,c,4.5);if(lb)B.midLabel(p,q,lb,{col:c,size:15,vec:lb.length===1},off||16)});
  if(res){B.arrow(res[0],res[1],COL.eq,5);if(res[2])B.midLabel(res[0],res[1],res[2],{col:COL.eq,size:15},res[3]||-16)}};
const baseP=vecsOn([[PA,PB,'a',COL.vec,18],[PA,PD,'b',COL.vec2,-18]]);
const baseT=vecsOn([[TA,TB,'a',COL.vec,18],[TA,TC,'b',COL.vec2,-18]]);
const baseZ=vecsOn([[ZA,ZB,'a',COL.vec,18],[ZA,ZD,'b',COL.vec2,-18]]);
const boxV=`<div class="mline">${EQS(V('AB')+' = '+a_,V('AD')+' = '+b_,V("AA'")+' = '+c_)}</div>`;

/* a pyramid / a triangular prism, drawn like boxFig; pts: {name:[[x,y,z],[dx,dy]]}, path: arrows, plane: names */
function solid6(kind,opt={}){
  const svg=el('svg',{viewBox:'0 0 460 280',style:'max-width:480px;width:100%;display:block;margin:auto;background:#fff'});
  const pr=(x,y,z)=>[60+x*46+y*24,250-z*44-y*15];
  const SOL={
    pyr:{P:{A:[0,0,0],B:[5,0,0],C:[5,3.4,0],D:[0,3.4,0],S:[2.4,1.7,4.6]},
      E:[['A','B'],['B','C'],['S','A'],['S','B'],['S','C']],H:[['A','D'],['D','C'],['S','D']],
      off:{A:[-14,12],B:[12,14],C:[17,6],D:[-17,-6],S:[0,-16]},vec:[['A','B','a',[0,22]],['A','D','b',[16,10]],['A','S','c',[-16,-4]]]},
    pri:{P:{A:[0,0,0],B:[5,0,0],C:[1.6,3.6,0],"A'":[0,0,3.6],"B'":[5,0,3.6],"C'":[1.6,3.6,3.6]},
      E:[['A','B'],["A'","B'"],["B'","C'"],["C'","A'"],['A',"A'"],['B',"B'"]],H:[['A','C'],['C','B'],['C',"C'"]],
      off:{A:[-14,12],B:[12,14],C:[16,8],"A'":[-17,-6],"B'":[14,-8],"C'":[-4,-16]},vec:[['A','B','a',[0,22]],['A','C','b',[16,4]],['A',"A'",'c',[-16,0]]]},
  }[kind];
  const P={};for(const n in SOL.P)P[n]=pr(...SOL.P[n]);const off={...SOL.off};
  const XP=opt.pts||{};for(const n in XP){P[n]=pr(...XP[n][0]);off[n]=XP[n][1]}
  if(opt.plane)el('polygon',{points:opt.plane.map(n=>P[n].join(',')).join(' '),fill:'rgba(22,147,90,.15)',stroke:'#16935a','stroke-width':1.5},svg);
  const ln=(p,q,dash,col,wd)=>el('line',{x1:P[p][0],y1:P[p][1],x2:P[q][0],y2:P[q][1],stroke:col||(dash?'#9aa7bd':'#172230'),'stroke-width':wd||(dash?1.5:2),'stroke-dasharray':dash?'6 5':''},svg);
  SOL.E.forEach(e=>ln(...e));SOL.H.forEach(e=>ln(...e,true));
  (opt.segs||[]).forEach(([p,q])=>ln(p,q,false,COL.navy,2.2));
  const ar=(p,q,col,lb,lo)=>{const [x1,y1]=P[p],[x2,y2]=P[q];const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;
    el('line',{x1,y1,x2:x2-ux*11,y2:y2-uy*11,stroke:col,'stroke-width':4.5,'stroke-linecap':'round'},svg);
    el('polygon',{points:`${x2},${y2} ${x2-ux*15-uy*7},${y2-uy*15+ux*7} ${x2-ux*15+uy*7},${y2-uy*15-ux*7}`,fill:col},svg);
    if(!lb)return;const tx=(x1+x2)/2+lo[0],ty=(y1+y2)/2+lo[1];
    const t=el('text',{x:tx,y:ty,'font-size':19,'font-weight':700,'text-anchor':'middle','dominant-baseline':'middle','font-family':'Rubik, Arial, sans-serif',fill:col,direction:'ltr',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},svg);t.textContent=lb;
    if(lb.length===1){const wd=11,yy=ty-13;el('line',{x1:tx-wd/2,y1:yy,x2:tx+wd/2-2,y2:yy,stroke:col,'stroke-width':1.9},svg);
      el('polygon',{points:`${tx+wd/2+3},${yy} ${tx+wd/2-4},${yy-3.6} ${tx+wd/2-4},${yy+3.6}`,fill:col},svg)}};
  const cols={a:COL.vec,b:COL.vec2,c:COL.dir};if(opt.vecs!==false)SOL.vec.forEach(([p,q,n,lo])=>ar(p,q,cols[n],n,lo));
  (opt.path||[]).forEach(([p,q,col,lb,lo])=>ar(p,q,col,lb,lo));
  for(const n in P){if(XP[n])el('circle',{cx:P[n][0],cy:P[n][1],r:4.5,fill:XP[n][2]||'#172230'},svg);
    const t=el('text',{x:P[n][0]+off[n][0],y:P[n][1]+off[n][1],'font-size':19,'font-weight':700,'text-anchor':'middle','dominant-baseline':'middle','font-family':'Rubik, Arial, sans-serif',fill:XP[n]&&XP[n][2]||'#172230',direction:'ltr',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},svg);t.textContent=n}
  return svg;
}
const tetraFig=()=>{const svg=el('svg',{viewBox:'0 0 460 300',style:'max-width:420px;width:100%;display:block;margin:auto;background:#fff'});
  const pr=([x,y,z])=>[170+y*55-x*32,205-z*52+x*21];const O=[0,0,0],A=[3,0,0],Bq=[0,3.6,0],C=[0,0,3];
  el('polygon',{points:[A,Bq,C].map(p=>pr(p).join(',')).join(' '),fill:'rgba(47,91,234,.12)',stroke:'#8fa3e8','stroke-width':2},svg);
  [[A,COL.vec],[Bq,COL.vec2],[C,COL.dir]].forEach(([p,c])=>{const [x1,y1]=pr(O),[x2,y2]=pr(p);const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;
    el('line',{x1,y1,x2:x2-ux*11,y2:y2-uy*11,stroke:c,'stroke-width':4,'stroke-linecap':'round'},svg);el('polygon',{points:`${x2},${y2} ${x2-ux*15-uy*7},${y2-uy*15+ux*7} ${x2-ux*15+uy*7},${y2-uy*15-ux*7}`,fill:c},svg)});
  [['O',O,[-14,12]],['A',A,[-10,16]],['B',Bq,[14,-12]],['C',C,[-14,-6]]].forEach(([n,p,o])=>{const [x,y]=pr(p);const t=el('text',{x:x+o[0],y:y+o[1],'font-size':19,'font-weight':700,'text-anchor':'middle','dominant-baseline':'middle','font-family':'Rubik, Arial, sans-serif',fill:'#172230',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},svg);t.textContent=n});
  return svg};

const CHECKS={
  0:{q:`איזה צירוף מתאר נקודה ${M('P')} על הישר ${M('AB')}?`,o:[S(V('OP'),'=','3'+V('OA'),'−','2'+V('OB')),S(V('OP'),'=','½'+V('OA'),'+',Q(1,3)+V('OB')),S(V('OP'),'=','2'+V('OA'),'+',V('OB')),S(V('OP'),'=',V('OA'),'−',V('OB'))],a:0,
    ok:`נכון! ${M('3 + (−2) = 1')}. גם מקדמים שליליים מתאימים, העיקר שהסכום הוא 1.`},
  1:{fig:()=>OABfig(1/4),q:`הנקודה ${M('P')} על הקטע ${M('AB')}, ומתקיים:<div class="mline">${RFR('AP','PB',1,3)}</div>מהו ${V('OP')}?`,
    o:[S('¾'+V('OA'),'+','¼'+V('OB')),S('¼'+V('OA'),'+','¾'+V('OB')),S(Q(1,3)+V('OA'),'+',Q(2,3)+V('OB')),S(Q(2,3)+V('OA'),'+',Q(1,3)+V('OB'))],a:0,
    ok:`נכון! ${M('P')} קרובה ל־ ${M('A')}, ולכן המקדם הגדול שייך ל־ ${V('OA')} (הצלבה).`},
  2:{fig:()=>parF([sg(PA,[7,2]),sg(PB,PD),pt([7,2],'E',[18,0]),pt(lerp(PA,[7,2],2/3),'K',[2,22],'#c92a2a')]),q:`בפתרון כתבנו:${ML(V('AK')+' = λ'+V('AB')+' + ½λ'+V('AD'))}ואז:${ML('λ + ½λ = 1')}למה סכום המקדמים הוא 1?`,
    o:[`כי ${M('K')} על הישר ${M('BD')}, ו־ ${V('AB')}, ${V('AD')} הם הווקטורים מ־ ${M('A')} אל ${M('B')} ואל ${M('D')}`,`כי ${M('K')} על הקטע ${M('AE')}`,`כי ${M('E')} אמצע ${M('BC')}`],a:0,
    ok:'נכון! זה המשפט, כש־ A בתפקיד של O.'},
  3:{fig:tetraFig,q:`נתון:${ML(V('OP')+' = ½'+V('OA')+' + ½'+V('OB')+' + ½'+V('OC'))}מה נכון?`,
    o:[`${M('P')} לא במישור ${M('ABC')}, והיא מעבר למישור (רחוקה יותר מ־ ${M('O')})`,`${M('P')} במישור ${M('ABC')}`,`${M('P')} לא במישור ${M('ABC')}, והיא בין ${M('O')} למישור`],a:0,
    ok:`נכון! סכום המקדמים ${M('1½')}, גדול מ־1.`},
  4:{q:`בדוגמה של התיבה, למה כתבנו את ${V('AG')} בעזרת ${V("AB'")}, ${V("AD'")}, ${V('AC')} לפני שהשתמשנו בסכום המקדמים?`,
    o:[`כי המשפט מדבר על הווקטורים אל הנקודות של המישור (${M("B', D', C")}), ולא על ${a_}, ${b_}, ${c_}`,`כי ${a_}, ${b_}, ${c_} תלויים לינארית`,`כי כך סכום המקדמים יוצא 1 תמיד`],a:0,
    ok:`נכון! ${a_}, ${b_}, ${c_} הם הווקטורים אל ${M('B')}, ${M('D')}, ${M("A'")}, והן אינן במישור ${M("B'D'C")}.`},
};

/* ================= practice (lesson 6) ================= */
// the line AB with numbered places on it, for matching coefficients to a place (no P in the figure)
const placesFig=()=>{const O=[4.6,0],A=[2.6,4.6],Bq=[6.4,3.8];const svg=el('svg',{viewBox:'0 0 460 240',style:'max-width:520px;width:100%;display:block;margin:auto'});
  const B=new Board(svg,{x0:0,x1:12.2,y0:-.8,y1:6,grid:false});B.seg(lerp(A,Bq,-.68),lerp(A,Bq,2.4),'#9aa7bd',2);
  vecsOn([[O,A,'OA',COL.vec,-20],[O,Bq,'OB',COL.vec2,20]])(B);labsAt(B,[['O',O,[0,18]],['A',A,[0,-19]],['B',Bq,[0,-19]]]);
  [[-.5,'1'],[.25,'2'],[.5,'3'],[2,'4']].forEach(([t,n])=>{const [x,y]=B.P(lerp(A,Bq,t));el('circle',{cx:x,cy:y,r:12,fill:'#FFE08A',stroke:COL.navy,'stroke-width':2},B.dl);B.text(x,y+1,n,{size:16,halo:false})});
  return svg};
const twoEyes=()=>{const A=[0,3],Bq=[8,4],P=lerp(A,Bq,2/5),O=[1,-.6],Mq=[7.4,-.2];return figPoly([['A',A],['B',Bq],['O',O],['M',Mq]],{h:220,close:false,extra:[B=>B.seg(A,Bq,'#9aa7bd',2),B=>{B.arrow(O,P,COL.eq,4);B.arrow(Mq,P,COL.eq,4,{dash:'9 6'});B.midLabel(Mq,P,'?',{col:COL.eq,size:19},16)},B=>labsAt(B,[['P',P,[0,-19],'#c92a2a']])]})};
const BASIC=[
  {t:'match',fig:placesFig,given:`על הישר ${M('AB')} מסומנים ארבעה מקומות. לפניכם כמה אפשרויות לווקטור ${V('OP')}.`,ask:`התאימו לכל אפשרות את המקום של הנקודה ${M('P')}.`,
    labels:['1','2','3','4','לא על הישר'],
    rows:[[S('½'+V('OA'),'+','½'+V('OB')),2],[S('−'+V('OA'),'+','2'+V('OB')),3],[S('¾'+V('OA'),'+','¼'+V('OB')),1],[S('½'+V('OA'),'+','¼'+V('OB')),4],[S(Q(3,2)+V('OA'),'−','½'+V('OB')),0]],
    hint:'קודם בודקים את סכום המקדמים. אם הוא 1, המקדם של '+V('OB')+' אומר כמה מתקדמים מ־ '+M('A')+' לכיוון '+M('B')+'.',
    exp:`<br>רק בצירוף אחד סכום המקדמים אינו 1:${ML('½ + ¼ = ¾')}לכן שם ${M('P')} לא על הישר ${M('AB')}.`},
  {t:'num',given:`הנקודה ${M('P')} על הישר ${M('AB')}, ומתקיים:${ML(V('OP')+' = 2t'+V('OA')+' + (t + ½)'+V('OB'))}`,ask:`מהו ${M('t')}? (אפשר לכתוב שבר.)`,a:1/6,exp:`<br>סכום המקדמים הוא 1:${ML('2t + t + ½ = 1')}${ML('3t = ½')}${ML('t = '+Q(1,6))}`},
  {t:'mc',fig:twoEyes,given:`הנקודות ${M('A')}, ${M('B')}, ${M('P')} על ישר אחד, ומתקיים:${ML(V('OP')+' = '+Q(3,5)+V('OA')+' + '+Q(2,5)+V('OB'))}מסתכלים על ${M('P')} מנקודה אחרת, ${M('M')}.`,ask:`מהו ${V('MP')}?`,
    opts:[S(Q(3,5)+V('MA'),'+',Q(2,5)+V('MB')),S(Q(2,5)+V('MA'),'+',Q(3,5)+V('MB')),S('½'+V('MA'),'+','½'+V('MB')),'אי אפשר לדעת בלי נתונים על '+M('M')],a:0,
    exp:`<br>המקום של ${M('P')} על הישר לא השתנה:${ML(V('AP')+' = '+Q(2,5)+V('AB'))}לכן גם המקדמים לא משתנים, מכל נקודה שמסתכלים.`},
  {t:'mc',fig:()=>triF([baseT]),given:`במשולש ${M('ABC')}:${ML(V('AB')+' = '+a_)}${ML(V('AC')+' = '+b_)}הנקודה ${M('P')} מקיימת:${ML(V('AP')+' = '+Q(1,3)+a_+' + '+Q(2,3)+b_)}`,ask:`איפה נמצאת הנקודה ${M('P')}?`,
    opts:[`<div>על הצלע ${M('BC')},</div><div>${RFR('BP','PC',2)}</div>`,`<div>על הצלע ${M('BC')},</div><div>${RFR('BP','PC',1,2)}</div>`,`בתוך המשולש ${M('ABC')}`,`מחוץ למשולש ${M('ABC')}`],a:0,
    exp:`<br>מסתכלים מ־ ${M('A')}. סכום המקדמים הוא 1, ולכן ${M('P')} על הישר ${M('BC')}:${ML(Q(1,3)+' + '+Q(2,3)+' = 1')}המקדם של ${b_} אומר כמה התקדמנו מ־ ${M('B')} אל ${M('C')}:${ML(V('BP')+' = '+Q(2,3)+V('BC'))}`},
  {t:'num',fig:tetraFig,given:`הנקודה ${M('P')} נמצאת במישור ${M('ABC')}, ומתקיים:${ML(V('OP')+' = '+Q(1,3)+V('OA')+' + '+Q(1,3)+V('OB')+' + t'+V('OC'))}`,ask:`מהו ${M('t')}? (אפשר לכתוב שבר.)`,a:1/3,
    exp:`<br>${ML(Q(1,3)+' + '+Q(1,3)+' + t = 1')}${ML('t = '+Q(1,3))}(זו נקודת מפגש התיכונים של המשולש ${M('ABC')}.)`},
  {t:'tf',fig:()=>boxFig({vecs:true,plane:['B','D',"A'"]}),given:`בתיבה ${M("ABCDA'B'C'D'")} נתון:${boxV}הנקודה ${M('P')} מקיימת:${ML(V('AP')+' = ½'+a_+' + ¼'+b_+' + ¼'+c_)}הטענה:<br>${M('P')} נמצאת במישור ${M("BDA'")} (הצבוע).`,ask:'',a:true,
    exp:`<br>${a_}, ${b_}, ${c_} הם הווקטורים מ־ ${M('A')} אל ${M('B')}, ${M('D')}, ${M("A'")}. סכום המקדמים:${ML('½ + ¼ + ¼ = 1')}`},
];

const E1=[4,4],K1=[3,3];
const D2=lerp(TB,TC,1/3),E2=lerp(TA,TC,.5),K2=lerp(TA,D2,3/4);
const E3=lerp(ZB,ZC,.5),F3=lerp(ZA,E3,4/5);
const PY={E:[[3.7,2.55,2.3],[18,-2]],G:[[3.7*2/3,2.55*2/3,2.3*2/3],[-4,18],'#c92a2a']};
const PR={D:[[3.3,1.8,3.6],[2,-16]],E:[[1.65,.9,1.8],[-16,-6],'#c92a2a']};
const BXE={E:[[1,.5,0],[18,6]],F:[[.5,1,0],[0,-14]],G:[[3/7,3/7,3/7],[16,-10],'#c92a2a']};
const ADV=[
  {fig:()=>parF([baseP,sgS(PA,E1),sgS(PB,PD),pt(E1,'E',[0,-18]),pt(K1,'K',[18,6],'#c92a2a')]),
    given:`במקבילית ${M('ABCD')}:${ML(V('AB')+' = '+a_)}${ML(V('AD')+' = '+b_)}הנקודה ${M('E')} על ${M('DC')}, ומתקיים:<div class="mline">${RFR('DE','EC',1,2)}</div>הקטעים ${M('AE')} ו־ ${M('BD')} נחתכים ב־ ${M('K')}, ונסמן:${ML(V('AK')+' = λ'+V('AE'))}`,parts:[
    {t:'mc',ask:`הביעו את ${V('AE')} בעזרת ${a_} ו־ ${b_}.`,opts:[S(b_,'+',Q(1,3)+a_),S(b_,'+',Q(2,3)+a_),S(b_,'+','½'+a_),S(a_,'+',Q(1,3)+b_)],a:0,
      exp:`${ML(V('AE')+' = '+V('AD')+' + '+V('DE'))}${ML(V('AE')+' = '+b_+' + '+Q(1,3)+a_)}`},
    {t:'num',ask:`מצאו את ${M('λ')}. (אפשר לכתוב שבר.)`,a:3/4,
      hint:`${ML(V('AK')+' = '+Q(1,3)+'λ'+a_+' + λ'+b_)}${M('K')} על הישר ${M('BD')}, ו־ ${a_}, ${b_} הם הווקטורים מ־ ${M('A')} אל ${M('B')} ואל ${M('D')}. מה סכום המקדמים?`,
      sol:[S(V('AK'),'=','λ'+V('AE')),S(V('AK'),'=',Q(1,3)+'λ'+a_,'+','λ'+b_),`${M('K')} על הישר ${M('BD')}, ולכן סכום המקדמים הוא 1:`,M(Q(1,3)+'λ + λ = 1'),M(Q(4,3)+'λ = 1'),M('λ = ¾')]},
    {t:'num',ask:`נתון:<div class="mline">${RFR('BK','KD','k')}</div>מצאו את ${M('k')}.`,a:3,
      hint:`${ML(V('AK')+' = ¼'+V('AB')+' + ¾'+V('AD'))}המקדם של ${V('AD')} אומר כמה הלכנו מ־ ${M('B')} אל ${M('D')}.`,
      sol:[S(V('AK'),'=','¾'+V('AE'),'=','¼'+V('AB'),'+','¾'+V('AD')),'המקדם של '+V('AD')+' אומר כמה הלכנו מ־ B אל D:',S(V('BK'),'=','¾'+V('BD')),'<div class="mline">'+RFR('BK','KD',3)+'</div>']}]},
  {fig:()=>triF([vecsOn([[TA,TB,'a',COL.vec,18]]),B=>{B.arrow(TA,TC,COL.vec2,4.2);B.midLabel(TA,E2,'b',{col:COL.vec2,size:18,vec:true},-18)},sgS(TA,D2),sgS(TB,E2),pt(D2,'D',[0,20]),pt(E2,'E',[16,-6]),pt(K2,'K',[-16,4],'#c92a2a')]),
    given:`במשולש ${M('ABC')}:${ML(V('AB')+' = '+a_)}${ML(V('AC')+' = '+b_)}הנקודה ${M('D')} על ${M('BC')}, ומתקיים:<div class="mline">${RFR('BD','DC',1,2)}</div>${M('E')} אמצע ${M('AC')}. הקטעים ${M('AD')} ו־ ${M('BE')} נחתכים ב־ ${M('K')}, ונסמן:${ML(V('AK')+' = λ'+V('AD'))}`,parts:[
    {t:'mc',ask:`הביעו את ${V('AD')} בעזרת ${a_} ו־ ${b_}.`,opts:[S(Q(2,3)+a_,'+',Q(1,3)+b_),S(Q(1,3)+a_,'+',Q(2,3)+b_),S('½'+a_,'+','½'+b_),S(a_,'+',Q(1,3)+b_)],a:0,
      exp:`${ML(V('AD')+' = '+V('AB')+' + '+Q(1,3)+V('BC'))}${ML(V('AD')+' = '+a_+' + '+Q(1,3)+'('+b_+' − '+a_+')')}${ML(V('AD')+' = '+Q(2,3)+a_+' + '+Q(1,3)+b_)}`},
    {t:'mc',ask:`הביעו את ${V('AK')} בעזרת ${V('AB')} ו־ ${V('AE')} (ו־ ${M('λ')}).`,opts:[S(Q(2,3)+'λ'+V('AB'),'+',Q(2,3)+'λ'+V('AE')),S(Q(2,3)+'λ'+V('AB'),'+',Q(1,3)+'λ'+V('AE')),S(Q(2,3)+'λ'+V('AB'),'+',Q(1,6)+'λ'+V('AE')),S(Q(1,3)+'λ'+V('AB'),'+',Q(2,3)+'λ'+V('AE'))],a:0,
      hint:`${M('E')} אמצע ${M('AC')}, ולכן:${ML(b_+' = 2'+V('AE'))}`,
      exp:`${ML(V('AK')+' = '+Q(2,3)+'λ'+a_+' + '+Q(1,3)+'λ'+b_)}${ML(b_+' = 2'+V('AE'))}${ML(V('AK')+' = '+Q(2,3)+'λ'+V('AB')+' + '+Q(2,3)+'λ'+V('AE'))}`},
    {t:'num',ask:`מצאו את ${M('λ')}. (אפשר לכתוב שבר.)`,a:3/4,
      hint:`${M('K')} על הישר ${M('BE')}. מה סכום המקדמים של ${V('AB')} ו־ ${V('AE')}?`,
      sol:[`${M('K')} על הישר ${M('BE')}, ולכן סכום המקדמים הוא 1:`,M(Q(2,3)+'λ + '+Q(2,3)+'λ = 1'),M(Q(4,3)+'λ = 1'),M('λ = ¾')]},
    {t:'num',ask:`נתון:<div class="mline">${RFR('AK','KD','k')}</div>מצאו את ${M('k')}.`,a:3,
      sol:[S(V('AK'),'=','¾'+V('AD')),'<div class="mline">'+RFR('AK','KD',3)+'</div>']}]},
  {fig:()=>trapF([baseZ,sgS(ZA,E3),sgS(ZB,ZD),pt(E3,'E',[18,0]),pt(F3,'F',[2,20],'#c92a2a')]),
    given:`בטרפז ${M('ABCD')} (${M('AB ∥ DC')}) נתון:${ML(V('AB')+' = '+a_)}${ML(V('AD')+' = '+b_)}${ML(V('DC')+' = ½'+V('AB'))}${M('E')} אמצע ${M('BC')}. האלכסון ${M('BD')} חותך את ${M('AE')} בנקודה ${M('F')}, ונסמן:${ML(V('AF')+' = t'+V('AE'))}`,parts:[
    {t:'mc',ask:`הביעו את ${V('AE')} בעזרת ${a_} ו־ ${b_}.`,opts:[S('¾'+a_,'+','½'+b_),S('½'+a_,'+','½'+b_),S('¾'+a_,'+',b_),S(a_,'+','½'+b_)],a:0,
      hint:`${S(V('AE'),'=',V('AB'),'+','½'+V('BC'))}<br>חסר לנו ${V('BC')}.`,
      exp:`${ML(V('BC')+' = '+V('BA')+' + '+V('AD')+' + '+V('DC')+' = −½'+a_+' + '+b_)}${ML(V('AE')+' = '+a_+' + ½(−½'+a_+' + '+b_+')')}${ML(V('AE')+' = ¾'+a_+' + ½'+b_)}`},
    {t:'num',ask:`מצאו את ${M('t')}. (אפשר לכתוב שבר.)`,a:4/5,
      hint:`${M('F')} על הישר ${M('BD')}, ו־ ${a_}, ${b_} הם הווקטורים מ־ ${M('A')} אל ${M('B')} ואל ${M('D')}.`,
      sol:[S(V('AF'),'=','¾t'+a_,'+','½t'+b_),`${M('F')} על הישר ${M('BD')}, ולכן סכום המקדמים הוא 1:`,M('¾t + ½t = 1'),M('1¼t = 1'),M('t = '+Q(4,5))]},
    {t:'num',ask:`נתון:<div class="mline">${RFR('AF','FE','k')}</div>מצאו את ${M('k')}.`,a:4,
      sol:[S(V('AF'),'=',Q(4,5)+V('AE')),'<div class="mline">'+RFR('AF','FE',4)+'</div>']}]},
  {fig:()=>{const s=boxFig({vecs:true,pts:BXE,plane:["A'",'E','F']});diag(s,[0,0,0],[1,1,1],{stroke:COL.navy,'stroke-width':2.2});return s},
    given:`בתיבה ${M("ABCDA'B'C'D'")} נתון:${boxV}${M('E')} אמצע ${M('BC')}, ו־ ${M('F')} אמצע ${M('DC')}. האלכסון ${M("AC'")} חותך את המישור ${M("A'EF")} (הצבוע) בנקודה ${M('G')}, ונסמן:${ML(V('AG')+' = t'+V("AC'"))}`,parts:[
    {t:'mc',ask:`הביעו את ${V('AE')} ואת ${V('AF')} בעזרת ${a_}, ${b_}, ${c_}.`,opts:[`<div>${S(V('AE'),'=',a_,'+','½'+b_)}</div><div>${S(V('AF'),'=','½'+a_,'+',b_)}</div>`,`<div>${S(V('AE'),'=','½'+a_,'+',b_)}</div><div>${S(V('AF'),'=',a_,'+','½'+b_)}</div>`,`<div>${S(V('AE'),'=',a_,'+','½'+c_)}</div><div>${S(V('AF'),'=',b_,'+','½'+c_)}</div>`],a:0,
      exp:`${ML(V('AE')+' = '+V('AB')+' + '+V('BE')+' = '+a_+' + ½'+b_)}${ML(V('AF')+' = '+V('AD')+' + '+V('DF')+' = '+b_+' + ½'+a_)}`},
    {t:'mc',ask:`רוצים לכתוב:${ML(V('AG')+' = x'+V('AE')+' + y'+V('AF')+' + z'+V("AA'"))}מהם ${M('x, y, z')} (בעזרת ${M('t')})?`,
      opts:[M('x = y = '+Q(2,3)+'t,  z = t'),M('x = y = z = t'),M('x = y = ½t,  z = t'),M('x = y = 2t,  z = t')],a:0,
      hint:`${ML(V('AG')+' = t'+a_+' + t'+b_+' + t'+c_)}חפשו ${M('x, y, z')} כך ש:${ML(V('AG')+' = x'+V('AE')+' + y'+V('AF')+' + z'+V("AA'"))}ומשווים מקדמים של ${a_}, ${b_}, ${c_}.`,
      sol:[S(V('AG'),'=','t'+V("AC'"),'=','t'+a_,'+','t'+b_,'+','t'+c_),'מחפשים:',S(V('AG'),'=','x'+V('AE'),'+','y'+V('AF'),'+','z'+V("AA'")),S(V('AG'),'=','(x + ½y)'+a_,'+','(½x + y)'+b_,'+','z'+c_),'לפי יחידות ההצגה נשווה מקדמים:',EQS('x + ½y = t','½x + y = t','z = t'),'ממשוואות 1 ו־2 (הן סימטריות):',M('x = y'),M('1½x = t'),M('x = y = '+Q(2,3)+'t')]},
    {t:'num',ask:`מצאו את ${M('t')}. (אפשר לכתוב שבר.)`,a:3/7,
      hint:`${M('G')} במישור ${M("A'EF")}. מה סכום המקדמים מהסעיף הקודם?`,
      sol:[`${M('G')} במישור ${M("A'EF")}, ולכן סכום המקדמים הוא 1:`,M(Q(2,3)+'t + '+Q(2,3)+'t + t = 1'),M(Q(7,3)+'t = 1'),M('t = '+Q(3,7))]},
    {t:'mc',ask:`באיזה יחס ${M('G')} מחלקת את האלכסון ${M("AC'")}?`,opts:[RFR('AG',"GC'",3,4),RFR('AG',"GC'",3,7),RFR('AG',"GC'",4,3),RFR('AG',"GC'",1,2)],a:0,
      exp:`${ML(V('AG')+' = '+Q(3,7)+V("AC'"))}ולכן ${M('G')} מחלקת את האלכסון ל־ 3 חלקים ול־ 4 חלקים.`}]},
  {fig:()=>solid6('pyr',{pts:PY,segs:[['A','E']],plane:['S','B','D']}),
    given:`בפירמידה ${M('SABCD')} הבסיס ${M('ABCD')} הוא מקבילית. נתון:<div class="mline">${EQS(V('AB')+' = '+a_,V('AD')+' = '+b_,V('AS')+' = '+c_)}</div>${M('E')} אמצע המקצוע ${M('SC')}. הקטע ${M('AE')} חותך את המישור ${M('SBD')} (הצבוע) בנקודה ${M('G')}, ונסמן:${ML(V('AG')+' = t'+V('AE'))}`,parts:[
    {t:'mc',ask:`הביעו את ${V('AE')} בעזרת ${a_}, ${b_}, ${c_}.`,opts:[S('½'+a_,'+','½'+b_,'+','½'+c_),S(a_,'+',b_,'+','½'+c_),S('½'+a_,'+','½'+b_,'+',c_),S('½'+a_,'+','½'+b_,'−','½'+c_)],a:0,
      hint:`${S(V('AE'),'=',V('AS'),'+','½'+V('SC'))}<br>חסר לנו ${V('SC')}.`,
      exp:`${ML(V('SC')+' = '+V('SA')+' + '+V('AB')+' + '+V('BC')+' = −'+c_+' + '+a_+' + '+b_)}${ML(V('AE')+' = '+c_+' + ½(−'+c_+' + '+a_+' + '+b_+')')}${ML(V('AE')+' = ½'+a_+' + ½'+b_+' + ½'+c_)}`},
    {t:'num',ask:`מצאו את ${M('t')}. (אפשר לכתוב שבר.)`,a:2/3,
      hint:`${a_}, ${b_}, ${c_} הם הווקטורים מ־ ${M('A')} אל ${M('B')}, ${M('D')}, ${M('S')}, שלוש הנקודות של המישור.`,
      sol:[S(V('AG'),'=','½t'+a_,'+','½t'+b_,'+','½t'+c_),`${a_}, ${b_}, ${c_} הם הווקטורים מ־ A אל B, D, S. ${M('G')} במישור ${M('SBD')}, ולכן סכום המקדמים הוא 1:`,M('½t + ½t + ½t = 1'),M('1½t = 1'),M('t = ⅔')]},
    {t:'num',ask:`נתון:<div class="mline">${RFR('AG','GE','k')}</div>מצאו את ${M('k')}.`,a:2,
      sol:[S(V('AG'),'=','⅔'+V('AE')),'<div class="mline">'+RFR('AG','GE',2)+'</div>']}]},
  {fig:()=>solid6('pri',{pts:PR,segs:[['A','D']],plane:["A'",'B','C']}),
    given:`במנסרה המשולשת ${M("ABCA'B'C'")} נתון:<div class="mline">${EQS(V('AB')+' = '+a_,V('AC')+' = '+b_,V("AA'")+' = '+c_)}</div>${M('D')} אמצע ${M("B'C'")}. הקטע ${M('AD')} חותך את המישור ${M("A'BC")} (הצבוע) בנקודה ${M('E')}, ונסמן:${ML(V('AE')+' = t'+V('AD'))}`,parts:[
    {t:'mc',ask:`הביעו את ${V('AD')} בעזרת ${a_}, ${b_}, ${c_}.`,opts:[S('½'+a_,'+','½'+b_,'+',c_),S(a_,'+',b_,'+',c_),S('½'+a_,'+','½'+b_,'+','½'+c_),S(a_,'+','½'+b_,'+',c_)],a:0,
      hint:`${S(V('AD'),'=',V("AA'"),'+',V("A'D"))}<br>${M('D')} אמצע ${M("B'C'")}, ולכן ${V("A'D")} הוא התיכון במשולש ${M("A'B'C'")}.`,
      exp:`${ML(V("A'D")+' = ½'+V("A'B'")+' + ½'+V("A'C'")+' = ½'+a_+' + ½'+b_)}${ML(V('AD')+' = ½'+a_+' + ½'+b_+' + '+c_)}`},
    {t:'num',ask:`מצאו את ${M('t')}. (אפשר לכתוב שבר.)`,a:1/2,
      hint:`${a_}, ${b_}, ${c_} הם הווקטורים מ־ ${M('A')} אל ${M('B')}, ${M('C')}, ${M("A'")}.`,
      sol:[S(V('AE'),'=','½t'+a_,'+','½t'+b_,'+','t'+c_),`${M('E')} במישור ${M("A'BC")}, ולכן סכום המקדמים הוא 1:`,M('½t + ½t + t = 1'),M('2t = 1'),M('t = ½')]},
    {t:'mc',ask:`מה אפשר לומר על הנקודה ${M('E')}?`,opts:[`${M('E')} אמצע הקטע ${M('AD')}`,`${M('E')} מחלקת את ${M('AD')} כך ש־ ${RFR('AE','ED',2)}`,`${M('E')} מחלקת את ${M('AD')} כך ש־ ${RFR('AE','ED',1,2)}`],a:0,
      exp:`${ML(V('AE')+' = ½'+V('AD'))}`}]},
];
