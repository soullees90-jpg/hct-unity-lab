import React,{useEffect,useState} from 'react';
import {actions,zones,directions,initial,act,train,evaluate,greedy,target,seen,blocked,count,done} from './policy.mjs';

function Plan({s,review}){
 const x=i=>116+174*i;
 const aim=target(s),start=x(s.lane),end=x(aim),stop=blocked(s);
 const bad=aim<0||aim>2||stop;
 const color=bad?'#fda574':'#52e9c8';
 return <svg className="sitePlan" viewBox="0 0 580 336" role="img" aria-label={'검측 평면도. 위치 P'+(s.lane+1)+' · '+directions[s.yaw]+' · '+(stop?'가림':zones[aim]||'범위 밖')}>
 <defs><pattern id="g1grid" width="29" height="29" patternUnits="userSpaceOnUse"><path d="M0 29V0H29" stroke="#344662" fill="none" strokeWidth="1"/></pattern></defs>
 <rect width="580" height="336" fill="#10213b"/><rect width="580" height="336" fill="url(#g1grid)" opacity=".85"/>
 <path d="M27 28H553" stroke="#8194af" strokeWidth="8"/>
 {zones.map((z,i)=><g key={z} transform={'translate('+x(i)+' 54)'}>
  <rect x="-75" y="-40" width="150" height="57" rx="6" fill={seen(s,i)?'#184a4d':'#243a57'} stroke={seen(s,i)?'#51e4c1':i===aim?color:'#647c9c'} strokeWidth="2"/>
  {[-60,-30,0,30,60].map(k=><circle key={k} cx={k} cy="16" r="5" stroke="#9daec6" fill="#445975"/>)}
  <text textAnchor="middle" fill="white" y="-7" fontWeight="700" fontSize="19">{z}{seen(s,i)?'  '+(review===i?'180':'150')+' mm':''}</text>
 </g>)}
 <path d={'M'+start+' 262L'+(end-31)+' 70H'+(end+31)+'Z'} fill={color} opacity=".14"/>
 <path d={'M'+start+' 262L'+end+' 70'} stroke={color} strokeWidth="3" strokeDasharray="7 5"/>
 <g transform={'translate('+(290+43.5*(s.barrier-1))+' 118)'}>
 <rect x="-15" y="-10" width="30" height="20" fill="#ffb454" stroke="#ffdda8" rx="3"/>
 <path d="M-9 8L-1 -8M1 8L9 -8" stroke="#905116" strokeWidth="4"/>
 <text x="21" y="5" fill="#ffce8c" fontSize="15" fontWeight="700">가림막</text></g>
 {zones.map((z,i)=><g key={z} transform={'translate('+x(i)+' 262)'}><circle r="35" fill="#132946" stroke={s.lane===i?'#4fe8cd':'#8d9eb8'} strokeDasharray={i===s.lane?null:'4 4'} strokeWidth="1.8"/>
 <text fill="#f8fcff" textAnchor="middle" y="58" fontSize="17">P{i+1}</text></g>)}
 <g transform={'translate('+start+' 262) rotate('+((s.yaw-1)*26.565)+')'}>
 <rect x="-28" y="-11" width="56" height="26" rx="12" fill="#98b3cd" stroke="#e3eeff" strokeWidth="2"/>
 <path d="M0 -52L-7 -39H7Z" fill={color}/>
 <rect x="-16" y="-20" width="32" height="36" rx="13" fill="#f0f7ff"/><rect x="-13" y="-18" width="26" height="12" rx="6" fill="#112541"/>
 <path d="M-6 -12H6" stroke="#5af6de" strokeWidth="3"/>
 </g>
 <text x="19" y="185" fill="#bbe0ff" fontSize="16">위에서 본 현장</text>
 </svg>
}
function save(name,items){
 const url=URL.createObjectURL(new Blob(['\uFEFF'+items.map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),850);
}
function trialRows(rows,episodes){
 const data=[['episodes','seed','method','blocked_P','start_P','coverage_of_3','success','actions','reward','action_sequence']];
 rows.forEach(({b,lane,s,base})=>[base,s].forEach((t,i)=>data.push([i?episodes:0,42,i?'Q-learning':'front',b+1,lane+1,count(t),t.mask===7?1:0,t.steps,t.score.toFixed(2),t.history.map(h=>h.a).join(' ')])));
 return data;
}
export default function Simulator({training=false}){
 const [lane,L]=useState(1),[review,R]=useState(1),[s,S]=useState(()=>initial());
 const [episodes,N]=useState(6000),[model,M]=useState(null),[auto,P]=useState(false);
 const rows=model?.rows;
 const finished=done(s);
 const reset=(b=s.barrier,l=lane)=>{P(false);L(l);S(initial(b,l));};
 function learn(){
   reset();const q=train(episodes);M({q,rows:evaluate(q),episodes});
 }
 function move(a){if(!auto)S(old=>act(old,a))}
 useEffect(()=>{
   if(!auto||!model)return;
   if(done(s)){P(false);return}
   const id=setTimeout(()=>S(act(s,greedy(model.q,s))),570);
   return ()=>clearTimeout(id);
 },[auto,s,model]);
 function replay(){if(auto)P(false);else {S(initial(s.barrier,lane));P(true)}}
 return <div className="gSim">
  {training&&<div className="trainBox">
   <div className="trainButtons"><label>학습량 <select value={episodes} onChange={e=>{N(+e.target.value);M(null);reset()}}>{[100,1000,6000].map(n=><option key={n} value={n}>{n.toLocaleString('en-US')}회</option>)}</select></label>
   <button className="teal" onClick={learn}>Q 학습 실행</button>
   <button disabled={!model} onClick={replay}>{auto?'재생 멈추기':'학습한 정책 재생'}</button></div>
   {rows?<div className="scores" role="status"><span>정면 순회 <b>{rows.filter(r=>r.base.mask===7).length} / 9</b></span><span>학습한 정책 <b>{rows.filter(r=>r.s.mask===7).length} / 9</b></span>
   <button onClick={()=>save('G1-evaluation-'+episodes+'.csv',trialRows(rows,episodes))}>비교표 CSV ↓</button></div>:<p>학습을 실행하면 9가지 조건의 완료 횟수를 비교합니다.</p>}
  </div>}
  <div className="selectors">
   <label>출발 <select aria-label="출발 위치" value={lane} onChange={e=>reset(s.barrier,+e.target.value)}>{[0,1,2].map(i=><option key={i} value={i}>P{i+1}</option>)}</select></label>
   <label>B가 가려지는 위치 <select aria-label="가림 위치" value={s.barrier} onChange={e=>reset(+e.target.value)}>{[0,1,2].map(i=><option key={i} value={i}>P{i+1}</option>)}</select></label>
   <button onClick={()=>reset()}>↺ 처음부터</button>
  </div>
  <Plan s={s} review={review}/>
  <div className="readout"><b>기록 {count(s)} / 3</b><span>행동 {s.steps} / 16</span><span>보상 {s.score.toFixed(2)}</span></div>
  <div className="gFeedback" role="status"><b>P{s.lane+1} · {directions[s.yaw]}</b><br/>{s.status}</div>
  <div className="gControls">{actions.map((title,i)=><button key={i} className={i===4?'teal':''} disabled={auto||finished} onClick={()=>move(i)}><span aria-hidden="true">{['←','→','↶','↷','◎'][i]}</span>{title}</button>)}</div>
  <div className="evidence">{zones.map((z,i)=><div key={z}><b>{z}</b> {seen(s,i)?<span className={review===i?'alertText':''}>{review===i?'180 mm · 재검토':'150 mm · 범위\u00a0내'}</span>:'미확인'}</div>)}</div>
  <div className="gBottom"><button onClick={()=>{reset();R(r=>r===2?-1:r+1)}}>다른 배근 사례</button><button disabled={!s.steps} onClick={()=>save('G1-log.csv',[['step','action','P','yaw_deg','mask','reward','A_mm','B_mm','C_mm'],...s.history.map(h=>[h.step,h.a,h.lane+1,(h.yaw-1)*26.565,h.mask,h.reward,...zones.map((_,i)=>seen(h,i)?(i===review?180:150):'')])])}>행동 기록 CSV ↓</button></div>
 </div>
}
