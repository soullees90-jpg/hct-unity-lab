import React,{useState,useEffect} from 'react';

// A schematic of one haul. The truck and shovel are offset when they share a cell.
const stages = [
  ['작업 지점으로 이동', '굴삭기가 토사 위에서 빈 트럭을 기다립니다.',1,0],
  ['같은 칸에서 만나기','빈 트럭이 굴삭기와 같은 좌표에 도착했습니다.',0,0],
  ['굴착하고 싣기','흙을 한 번 파면 칸이 0.25 낮아지고 트럭이 찹니다.',0,0],
  ['흙 운반하기','트럭이 한 칸씩 이동해 초록색 하차장으로 향합니다.',1,1],
  ['하차하고 복귀 준비','하차장에 도착하면 짐이 자동으로 내려집니다.',2,2],
];
function Excavator({dig}){
 return <g strokeLinejoin="round">
   <ellipse rx="62" ry="15" cy="2" fill="#182333" opacity=".24"/>
   {[-11,0].map(t=><g key={t} transform={'translate('+(-t)+' '+t+')'}>
     <path d="M-42 -12 H24Q42 -12 42 0Q41 12 26 12H-39Q-55 11 -55 0Q-55 -12 -42 -12" fill="#243149" stroke="#172033" strokeWidth="2"/>
     <rect x="-50" y="-7" width="86" height="14" rx="7" fill="#47546a"/>
     {[-41,-25,-9,7,24].map(x=><circle key={x} cx={x} r="5" fill="#172338" stroke="#64748b" strokeWidth="1.5"/>)}
   </g>)}
   <path d="M-53 -21L-42 -34H26L40 -22L31 -12H-49Z" fill="#172139"/>
   <path d="M-63 -42L-44 -53H23L38 -44L20 -33H-63" fill="#ffdf62"/>
   <path d="M-63 -42H15L23 -37V-18H-56L-63 -24Z" fill="#ffb412"/>
   <path d="M23 -37L38 -44V-28L23 -18" fill="#d67b0b"/>
   <path d="M-56 -37H-35V-28H-56Z" fill="#25334a"/>
   <path d="M-53 -34H-38M-53 -31H-38" stroke="#78859a"/>
   <path d="M-25 -29V-78H9L22 -34L14 -29" fill="#16253a"/>
   <path d="M-20 -73H3L10 -44H-20Z" fill="#98def5"/>
   <path d="M-20 -73H3L-20 -48Z" fill="#daf6ff"/>
   <path d="M9 -78L24 -83L35 -43L22 -34Z" fill="#263f56"/>
   <path d="M12 -73L22 -77L30 -49L21 -44Z" fill="#66b6d6"/>
   <path d="M-29 -78L-16 -86H26L11 -78Z" fill="#ffde56"/>
   <rect x="-29" y="-79" width="41" height="5" rx="1" fill="#ffb412"/>
   <rect x="-17" y="-93" width="8" height="7" rx="2" fill="#f07821"/>
   <g style={{transformOrigin:'29px -37px',transform:dig?'rotate(15deg)':'rotate(0deg)',transition:'transform .55s ease'}}>
    <path d="M26 -35L51 -106L98 -80" stroke="#a35b0c" strokeWidth="16" fill="none"/>
    <path d="M26 -38L51 -110L98 -81" stroke="#ffc320" strokeWidth="14" fill="none"/>
    <path d="M23 -54L42 -109L54 -117L98 -89" stroke="#ffdf69" strokeWidth="3" fill="none"/>
    <path d="M41 -41L55 -86M57 -112L95 -92" stroke="#29374a" strokeWidth="4"/>
    <path d="M93 -92L116 -31" stroke="#c37b11" strokeWidth="13"/>
    <path d="M92 -94L111 -34" stroke="#ffbc16" strokeWidth="11"/>
    <path d="M101 -84L123 -37" stroke="#253649" strokeWidth="4"/>
    <path d="M110 -43L128 -33L125 -15Q117 -7 84 -15L101 -23Z" fill="#1f2a40"/>
    <path d="M110 -43L121 -34L114 -21L98 -16L85 -15L100 -24Z" fill="#505e72"/>
    {[[29,-37],[52,-107],[96,-83],[113,-35]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="#344457" stroke="#ffe580" strokeWidth="1.3"/>)}
   </g>
 </g>
}
function Truck({full}){
 return <g strokeLinejoin="round">
  <ellipse rx="66" ry="15" cy="1" fill="#152846" opacity=".2"/>
  <path fill="#263348" d="M-65 -24H69V-7H-61Z"/>
  <path fill="#e5870d" d="M-68 -52L-49 -26H15L26 -52Z"/>
  <path fill="#ffc12c" d="M-70 -54H21L16 -30H-53Z"/>
  {[-52,-36,-20,-4,12].map(x=><path key={x} d={'M'+x+' -52l4 20'} stroke="#e5960d" strokeWidth="4"/>)}
  <path fill="#ffe177" d="M-72 -56L-60 -66H29L19 -55Z"/>
  <path fill="#785329" d="M-63 -56L-57 -62H19L13 -56Z"/>
  {full&&<path fill="#99532b" d="M-56 -56L-45 -66L-35 -68L-25 -76L-7 -72L6 -65L13 -56Z"/>}
  <path fill="#ffb31b" d="M19 -56H46L58 -29L67 -25V-13H15V-43Z"/>
  <path fill="#ffdb5c" d="M17 -57L29 -65H56L48 -57Z"/>
  <path fill="#283d54" d="M23 -52H44L50 -33H23Z"/>
  <path fill="#bbeeff" d="M26 -50H42L46 -36H26Z"/>
  <path fill="#2982bc" d="M48 -57L56 -65L67 -37L58 -29Z"/>
  <path fill="#a76914" d="M58 -29L67 -37L76 -34V-19L66 -12V-25Z"/>
  <path fill="#def6ff" d="M58 -24H67V-19H58Z"/>
  <path stroke="#37445a" strokeWidth="5" d="M-55 -19H70"/>
  {[-42,-14,39].map(x=><g key={x} transform={'translate('+x+' -8)'}><circle r="14" fill="#18243a"/><circle r="8" fill="#7b8ca0"/><circle r="4" fill="#273448"/></g>)}
 </g>
}
function Cone({x,y}){
 return <g transform={'translate('+x+' '+y+')'}><path d="M-12 0L0 -5L12 0L0 6Z" fill="#233454"/><path d="M-7 0L-1 -20H1L7 0Z" fill="#ff6523"/><path d="M-5 -5L-3 -10H3L5 -5Z" fill="#fff"/></g>
}
const cells=Array.from({length:25},(_,i)=>[i%5-2,2-Math.floor(i/5)]).sort(([x,z],[a,b])=>x-z-(a-b));
export default function SiteDemo(){
 const [step,set]=useState(0),[playing,play]=useState(false);
 const [title,description,x,z]=stages[step];
 useEffect(()=>{
  if(!playing)return;
  const timer=setTimeout(()=>{if(step===4)play(false);else set(step+1)},1850);
  return ()=>clearTimeout(timer);
 },[step,playing]);
 function go(n){play(false);set((n+5)%5)}
 const together=step===1||step===2;
 return <figure className="siteDemo">
 <svg viewBox="0 0 620 367" className="jobsite" role="img" aria-label={'굴삭기와 덤프트럭의 5×5 터파기 현장. '+description}>
 <defs>
  <pattern id="field" width="104" height="50" patternUnits="userSpaceOnUse"><path d="M0 0L104 50M0 50L104 0" stroke="#b2c8ec" strokeWidth=".85"/></pattern>
  <radialGradient id="fade"><stop offset=".3" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
  <mask id="lines"><ellipse cx="310" cy="190" rx="330" ry="182" fill="url(#fade)"/></mask>
 </defs>
 <rect width="620" height="367" mask="url(#lines)" fill="url(#field)"/>
 <path fill="#153968" opacity=".1" d="M22 210L310 68L603 210L310 352Z"/>
 {cells.map(([a,b])=>{
  const dirt=a<=0&&b<=0, cut=a===0&&b===0&&step>1, home=a===2&&b===2;
  const h=cut?22:31;
  return <g key={a+','+b} transform={'translate('+(310+(a+b)*52)+' '+(174+(a-b)*25+(31-h))+')'}>
  <path d={'M-52 0L0 25v'+h+'l-52 -25Z'} fill={dirt?'#b3693d':'#93a6bc'}/>
  <path d={'M52 0L0 25v'+h+'l52 -25Z'} fill={dirt?'#885034':home?'#169f73':'#657891'}/>
  <path d="M-51 0L0 -24.7L51 0L0 24.7Z" fill={cut?'#b96a38':dirt?(a%2===b%2?'#e8a26b':'#e19a62'):home?'#42cc94':(a+b)%2===0?'#d4e0ef':'#c8d6e8'} stroke={dirt?'#f9c79c':'#eef5ff'} strokeWidth="1.4"/>
  {dirt&&<path d="M-29 3l5 2m7 -10l6 -3m31 9l6 -3m-15 11l4 2M-3 -15l4 2" stroke="#a66138" opacity=".48" strokeWidth="2"/>}
  {home&&<path d="M-40 0L0 -19L40 0L0 19Z" stroke="#fff" strokeWidth="2" fill="none" strokeDasharray="7 4"/>}
  </g>
 })}
 <path d="M310 177L362 202L414 177L466 202L518 177" stroke="#2466ed" fill="none" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round"/>
 <Cone x={318} y={70}/><Cone x={348} y={83}/><Cone x={82} y={174}/><Cone x={365} y={256}/>
 <g transform="translate(518 102)">
  <rect x="-37" y="-19" width="74" height="29" rx="8" fill="#087957"/><text textAnchor="middle" y="1" fontSize="14" fill="#fff" fontWeight="700">하차장</text>
  <path d="M0 10V56" stroke="#087957" strokeWidth="1.7" strokeDasharray="3 3"/><circle r="4" cy="58" fill="#087957"/>
 </g>
 <g style={{transform:'translate('+(together?348:310+(x+z)*52)+'px,'+(together?194:174+(x-z)*25)+'px)',transition:'transform .75s ease-in-out'}}>
 <g transform="scale(.81)"><Truck full={step===2||step===3}/></g></g>
 <g transform={'translate(272 '+(step>1?178:169)+') scale(.93)'}><Excavator dig={step===2}/></g>
 <g transform="translate(145 260)">
 <path d="M5 0L23 -36" stroke="#9f552b" strokeWidth="1.7"/><circle cx="23" cy="-36" r="3.5" fill="#9f552b"/><rect x="-42" width="92" y="-2" height="29" rx="8" fill="#8f4e2c"/><text x="4" y="18" fill="white" fontSize="14" fontWeight="700" textAnchor="middle">굴착 구역</text></g>
 </svg>
 <figcaption className="playbar">
  <button className="play" aria-label={playing?'일시 정지':'과정 재생'} onClick={()=>{if(!playing&&step===4)set(0);play(!playing)}}><svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d={playing?'M4 3H8V17H4ZM12 3H16V17H12Z':'M5 2L18 10L5 18Z'}/></svg></button>
  <div className="demotext" aria-live="polite"><span>0{step+1} / 05</span> {title}</div>
  <button aria-label="이전 장면" onClick={()=>go(step-1)}>‹</button><button aria-label="다음 장면" onClick={()=>go(step+1)}>›</button>
 </figcaption>
 <div className="sceneText">{description}</div>
 </figure>
}
