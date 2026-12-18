import React from 'react';
function Limb({side}){
 return <g transform={'scale('+side+' 1)'} strokeLinejoin="round">
  <g transform="rotate(-5 28 198)">
   <circle cx="26" cy="194" r="18" fill="#19283d"/>
   <path d="M13 196Q21 187 41 190L45 223 38 250 16 252 10 233Z" fill="url(#shell)" stroke="#93a2b4"/>
   <path d="M18 206L20 230 34 244M40 205L40 221" stroke="#8395a9" fill="none"/>
   <rect x="15" y="244" width="23" height="22" rx="7" fill="#243147"/>
   <circle cx="27" cy="254" r="10" fill="#566780" stroke="#263853" strokeWidth="3"/>
   <path d="M14 268L21 261H34L42 270 38 315 32 323H20L13 311Z" fill="url(#shell)" stroke="#8496aa"/>
   <path d="M18 274L22 280 31 280 37 272M21 297L31 303" fill="none" stroke="#8195ad"/>
   <rect x="17" y="318" width="19" height="16" rx="5" fill="#17263b"/>
   <path d="M11 327H38L46 343 40 349H8L2 344Z" fill="#243247"/><path d="M4 342H44" stroke="#647593" strokeWidth="3"/>
  </g>
  <g transform="rotate(-10 56 95)">
   <circle cx="49" cy="94" r="16" fill="#182639"/><path d="M43 88Q48 74 62 78 75 84 71 106L50 112 41 99Z" fill="url(#shell)" stroke="#92a1b6"/>
   <path d="M46 109L66 104 68 145 46 146Z" fill="url(#shell)" stroke="#92a1b6"/>
   <path d="M49 111L52 138 66 140" fill="none" stroke="#94a2b6"/>
   <circle cx="57" cy="149" r="13" fill="#18253a"/><circle cx="57" cy="149" r="8" fill="#42526b"/>
   <path d="M45 160L62 157 70 165 67 203 51 206 43 180Z" fill="url(#shell)" stroke="#94a3b8"/>
   <path d="M51 206L66 203 72 215 68 232 56 234 49 224Z" fill="#192940"/>
   <path d="M69 216L67 231M65 218L63 232M60 217L59 230" stroke="#667896" strokeWidth="2"/>
  </g>
 </g>
}
export default function InspectionArt(){
 return <svg className="gArt" viewBox="0 0 620 440" role="img" aria-label="G1 교육 모형이 철근의 중심 간격을 검측하는 장면. 왼쪽 구역은 150mm, 오른쪽 구역은 180mm인 수업용 사례.">
  <defs>
   <linearGradient id="shell"><stop stopColor="#899db6"/><stop offset=".23" stopColor="#dce7f1"/><stop offset=".48" stopColor="#fbfdff"/><stop offset="1" stopColor="#acbace"/></linearGradient>
   <linearGradient id="visor" x2=".6" y2="1"><stop stopColor="#61728d"/><stop offset=".54" stopColor="#182538"/><stop offset="1" stopColor="#061225"/></linearGradient>
   <pattern id="rib" width="7" height="10" patternUnits="userSpaceOnUse"><rect width="7" height="10" fill="#536781"/><path d="M0 0L7 4M0 5L7 9" stroke="#7f93ab"/></pattern>
   <linearGradient id="light"><stop stopColor="#2d7cff" stopOpacity=".10"/><stop offset="1" stopColor="#2975ff" stopOpacity=".26"/></linearGradient>
  </defs>
  <path d="M13 363L203 285 607 327 426 429Z" fill="#d9e5f5"/><path d="M13 363V375L426 440V429Z" fill="#adbed5"/><path d="M426 429L607 327V336L426 440Z" fill="#879fbd"/>
  <path d="M41 351L463 408M159 304L555 354M282 294L98 375M390 309L212 395M493 316L323 407" fill="none" stroke="#b5c9e2"/>
  <path d="M252 58H565V334L252 302Z" fill="#c0d2e6" opacity=".6"/>
  {[262,302,342,382,422,470,518,558].map((x,i)=><rect key={x} x={x} y={40+i%2*8} width="7" height={264+i*4} fill="url(#rib)"/>)}
  {[74,115,156,197,238,279].map((y,i)=><g key={y}><path d={'M245 '+y+' L578 '+(y+i*5+1)} stroke="#465c75" strokeWidth="6"/><path d={'M245 '+(y-2)+' L578 '+(y+i*5-1)} stroke="#97aec6" strokeWidth="1.5"/></g>)}
  <path d="M198 113L518 86V290L198 132Z" fill="url(#light)"/><path d="M198 123L449 185" stroke="#2670dc" strokeDasharray="5 5" strokeWidth="1.7"/>
  <rect x="400" y="97" width="96" height="164" rx="8" fill="#ffc052" fillOpacity=".13" stroke="#eb851a" strokeWidth="2.5" strokeDasharray="7 4"/>
  {[{x:326,m:150,c:'#067c74',w:40},{x:449,m:180,c:'#ab510a',w:48}].map(({x,m,c,w})=><g key={x} fill={c}><rect x={x-42} y="4" width="84" height="31" rx="8"/><text x={x} y="25" fontSize="16" fill="white" textAnchor="middle" fontWeight="700">{m} mm</text>
   <path d={'M'+(x-w/2)+' 60h'+w+'m0 -6v12m-'+w+' 0v-12'} stroke={c} strokeWidth="2.7"/></g>)}
  <ellipse cx="173" cy="370" rx="114" ry="17" fill="#344e78" opacity=".17"/>
  <g transform="translate(157 30) scale(1.02)">
   <Limb side={1}/><Limb side={-1}/>
   <rect x="-27" y="147" width="54" height="43" fill="#24344b" rx="13"/>
   <path d="M-33 170L33 170 39 190 14 202H-14L-40 191Z" fill="url(#shell)" stroke="#8194ae"/>
   <path d="M-23 178H23L13 194H-13Z" fill="#192a44"/>
   <path d="M-45 86Q-35 68 0 70 35 67 45 86L40 120 28 155Q0 170 -28 155L-40 120Z" fill="url(#shell)" stroke="#8ea3bf"/>
   <path d="M-38 108L-27 135 0 147 27 135 39 108M-39 94L-26 84 24 84 36 96" fill="none" stroke="#8297b2"/>
   <rect x="-17" y="92" width="34" height="36" rx="14" fill="#182840"/><circle cx="0" cy="101" r="5" fill="#24ead7"/><text x="0" y="120" fill="white" textAnchor="middle" fontWeight="700" fontSize="12">G1</text>
   <rect x="-14" y="49" width="30" height="28" rx="7" fill="#19283c"/>
   <g transform="translate(6 2) rotate(6 0 27)">
    <path d="M-29 26Q-30 -1 2 -1 30 0 32 25L26 50 6 64 -14 59 -28 44Z" fill="url(#shell)" stroke="#8196b1"/>
    <path d="M-16 20Q5 8 29 15 39 24 30 45L15 55 -5 51 -17 36Z" fill="url(#visor)" stroke="#122037" strokeWidth="2"/>
    <path d="M-10 24Q11 14 28 19" fill="none" stroke="#91a7bc" strokeWidth="1.7"/><rect x="-8" y="30" width="34" height="8" rx="4" fill="#060e1a"/>
    <circle cx="0" cy="34" r="2.7" fill="#7bffff"/><circle cx="19" cy="34" r="2.7" fill="#7bffff"/>
    <ellipse cx="-23" cy="33" rx="6" ry="11" fill="#182943"/>
   </g>
  </g>
  <g transform="translate(255 336)"><rect width="260" height="48" rx="10" fill="#fff" stroke="#c8d6eb"/><circle cx="23" cy="24" r="6" fill="#e4871b"/><text x="41" y="30" fill="#263b58" fontSize="17" fontWeight="700">철근 중심 간격 · 재검토 후보</text></g>
 </svg>
}
