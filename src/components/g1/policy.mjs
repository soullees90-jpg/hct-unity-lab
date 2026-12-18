// Pure transitions shared by the lesson, policy trainer and regression tests.
// Lane, barrier and yaw indices are 0, 1, 2. Yaw 1 is straight ahead.
export const actions=['왼쪽 이동','오른쪽 이동','왼쪽 회전','오른쪽 회전','촬영'];
export const zones=['A','B','C'];
export const directions=['왼쪽 26.6°','정면','오른쪽 26.6°'];
export function initial(barrier=1,lane=1){
  return {lane,barrier,yaw:1,mask:0,steps:0,score:0,history:[],status:'검측을 시작하세요.'};
}
export const target=s=>s.lane+s.yaw-1;
export const blocked=s=>target(s)===1&&s.lane===s.barrier;
export const done=s=>s.mask===7||s.steps>=16;
export const seen=(s,i)=>!!(s.mask&(1<<i));
export const count=s=>zones.filter((_,i)=>seen(s,i)).length;
const key=s=>((s.barrier*3+s.lane)*3+s.yaw)*8+s.mask;
const within=i=>i>=0&&i<=2;
export function act(s,a,log=true){
  if(done(s))return s;
  const n={...s,steps:s.steps+1};
  let invalid=false, bonus=0, message='';
  if(a===4){
    const t=target(s);
    if(!within(t))message='검측 구역 밖입니다. 방향을 바꾸세요.';
    else if(blocked(s))message='B가 가려졌습니다. 옆으로 이동한 뒤 B를 향하세요.';
    else if(seen(s,t))message=zones[t]+'는 이미 기록했습니다.';
    else{
      n.mask|=1<<t;
      bonus=n.mask===7?3:1;
      message=zones[t]+' 구역의 간격을 기록했습니다.';
    }
    invalid=bonus===0;
  } else{
    const field=a<2?'lane':'yaw', v=s[field]+(a%2===0?-1:1);
    if(within(v))n[field]=v;
    else {invalid=true;message=a<2?'이동 범위를 벗어났습니다.':'더 돌릴 수 없습니다.'}
  }
  n.reward=Number((bonus-.02-(invalid ? .2 : 0)).toFixed(2));
  n.score=s.score+n.reward;
  if(log){
    n.history=[...s.history,{step:n.steps,a,lane:n.lane,yaw:n.yaw,mask:n.mask,reward:n.reward}];
    n.status=n.mask===7?'검측 완료 · 세 구역의 기록을 비교하세요.':done(n)?'16회 제한에 도달했습니다. 다시 시도하세요.':message||(!within(target(n))?'구역 밖을 보고 있습니다.':blocked(n)?'B 구역이 가려져 있습니다.':zones[target(n)]+' 구역을 보고 있습니다.');
  }
  return n;
}
export function greedy(q,s){
  const row=q[key(s)];
  return row.indexOf(Math.max(...row));
}
function randomStream(seed){
  let v=seed>>>0;
  return ()=>{v=(1664525*v+1013904223)>>>0;return v/4294967296};
}
export function train(episodes=6000,seed=42){
  const r=randomStream(seed);
  const q=Array.from({length:216},()=>[0,0,0,0,0]);
  for(let i=0;i<episodes;i++){
    let s=initial(Math.floor(r()*3),Math.floor(r()*3));
    const epsilon=Math.max(.06,.9-i/4000);
    while(!done(s)){
      const a=r()<epsilon?Math.floor(r()*5):greedy(q,s);
      const next=act(s,a,false);
      const targetValue=next.reward+(done(next)?0:.95*Math.max(...q[key(next)]));
      q[key(s)][a]+=.22*(targetValue-q[key(s)][a]);
      s=next;
    }
  }
  return q;
}
export function evaluate(q){
  const rows=[];
  for(let b=0;b<3;b++)for(let lane=0;lane<3;lane++){
    let s=initial(b,lane);
    while(!done(s))s=act(s,greedy(q,s));
    // The reference patrol approaches lane 1, then goes straight across the wall.
    let base=initial(b,lane);
    for(const a of [...Array(lane).fill(0),4,1,4,1,4])base=act(base,a);
    rows.push({b,lane,base,s});
  }
  return rows;
}
