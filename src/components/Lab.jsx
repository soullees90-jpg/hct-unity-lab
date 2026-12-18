import React,{useState,useEffect} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Link from '@docusaurus/Link';

export const steps=[
 ['scenario','터파기 시나리오 이해하기','굴삭기와 덤프트럭이 함께 작업할 수 있는 조건을 찾습니다.'],
 ['setup','Unity와 ML-Agents 설치하기','Unity 패키지와 Python 학습 환경을 연결할 준비를 합니다.'],
 ['grid','5×5 터파기 현장 만들기','세 종류의 셀을 배치하고 높이와 좌표를 확인합니다.'],
 ['agents','두 장비를 에이전트로 설정하기','관측값 7개와 행동 6개를 설정하고 직접 조종합니다.'],
 ['rewards','행동과 보상 분석하기','작업에 성공했을 때 두 장비가 받는 보상을 계산합니다.'],
 ['training','PPO 학습 실행하기','두 정책의 설정을 확인하고 Unity와 학습기를 연결합니다.'],
 ['results','TensorBoard로 결과 해석하기','보상과 에피소드 길이를 비교하고 실패 원인을 찾습니다.']
];
const key="hct-rl-01:";
export function useProgress(list=steps, storageKey=key){
 const [done,update]=useState([]);
 useEffect(()=>{
  function sync(){try{update(list.filter(([id])=>localStorage.getItem(storageKey+id)==='1').map(s=>s[0]))}catch{}}
  sync();window.addEventListener('storage',sync);return ()=>window.removeEventListener('storage',sync)
 },[list,storageKey]);
 return [done,(id)=>{const next=!done.includes(id);try{localStorage.setItem(storageKey+id,next?'1':'0')}catch{} update(next?[...done,id]:done.filter(k=>k!==id))}];
}
export function Check({id}){
 const [done,toggle]=useProgress(),checked=done.includes(id);
 return <div className="checkLine"><button type="button" data-check={id} aria-pressed={checked} onClick={()=>toggle(id)}><span>{checked?'✓':''}</span>{checked?'완료한 단계':'이 단계 완료 표시'}</button>
 <Link to="/#course">진도 {done.length} / {steps.length}</Link></div>
}
export function Download({name='requirements-win.txt',label='Windows 설치 목록 받기'}){
 return <a className="download" href={useBaseUrl('/files/'+name)} download={name}>{label} <span>↓</span></a>
}
export function Materials(){
 return <aside id="files" className="materials"><h2>실습 자료</h2><p>수업에서 공유받은 세 파일을 준비하세요.</p>
 <ul>{[['PPT','00.실습 전 환경셋팅','설치 순서와 버전 확인'],['PPT','00.강화학습 실습','터파기 시나리오와 Unity 화면'],['ZIP','0807RL','장비 모델, C# 스크립트, 학습 설정']].map(([ext,name,desc])=><li key={name}><span className={'ext '+ext}>{ext}</span><div><b>{name}</b><small>{desc}</small></div></li>)}</ul>
 <Download/><Link to="/guide/rl/setup/">설치 안내 보기 →</Link>
 </aside>
}
export function Quiz({q,choices,answer,why}){
 const [pick,set]=useState(-1);
 return <section className="quiz"><small>이해도 확인</small><h3>{q}</h3>
 {choices.map((opt,i)=><button type="button" key={i} aria-pressed={i===pick} className={i===pick?(i===answer?'yes':'no'):''} onClick={()=>set(i)}><span>{'ABC'[i]}</span> {opt}</button>)}
 <div role="status">{pick!==-1&&<p><strong>{pick===answer?'정답입니다. ':'다시 생각해 보세요. '}</strong>{why[pick]}</p>}</div></section>
}
export function Grid(){
 const [at,set]=useState([0,0]);
 const get=(x,z)=>x===2&&z===2?'Dumpsite':x<=0&&z<=0?'Soil':'Walkway';
 return <div className="fieldDemo"><div className="matrix">
 <span>Z ↑</span>{[-2,-1,0,1,2].map(x=><span key={x}> {x}</span>)}
 {[2,1,0,-1,-2].map(z=><React.Fragment key={z}><span>{z}</span>{[-2,-1,0,1,2].map(x=>
 <button type="button" key={x} className={get(x,z)} aria-label={'X '+x+' Z '+z} aria-pressed={at[0]===x&&at[1]===z} onClick={()=>set([x,z])}>{get(x,z)[0]}</button>)}</React.Fragment>)}
 </div><div><small>칸을 눌러 좌표 확인</small><h3 aria-live="polite">{get(...at)}Cell<br/>({at[0]}, 0, {at[1]})</h3><p>S　토사 9칸<br/>W　통로 15칸<br/>D　하차장 1칸</p><small>오른쪽으로 X 증가 →</small></div></div>
}
export function Inspector(){
 const [truck,switchTo]=useState(false);
 return <section className="inspector">
 <div>{['굴삭기','덤프트럭'].map((l,i)=><button type="button" key={i} aria-pressed={truck===!!i} onClick={()=>switchTo(!!i)}>{l}</button>)}</div>
 <p>Behavior Parameters</p>
 <dl>{[['Behavior Name',truck?'DumpTruckAgent':'ExcavatorAgent'],['Vector Observation · Space Size','7'],['Stacked Vectors','1'],['Continuous Actions','0'],['Discrete Branches','1'],['Branch 0 Size','6'],['Model','None'],['Behavior Type','Default']].map(([a,b])=><React.Fragment key={a}><dt>{a}</dt><dd>{b}</dd></React.Fragment>)}</dl>
 </section>
}

export function ExitTest(){
 const [ramp,set]=useState(false);
 const heights=[.5,ramp ? .75 : 1,1];
 return <div className="exitTest">
  <div className="elevations">{heights.map((h,i)=><React.Fragment key={i}>
    {i!==0&&<span className={h-heights[i-1]>.25?'blocked':''}>{h-heights[i-1]>.25?'×':'→'}</span>}
    <div style={{height:(h*80+35)+'px'}}>{['토사','출구','통로'][i]}<br/>{h.toFixed(2)}</div>
  </React.Fragment>)}</div>
  <p role="status">{ramp?'0.25씩 두 번 올라갑니다. 이제 하차장으로 돌아갈 수 있습니다.':'0.50을 한 번에 오를 수 없어 트럭이 갇힙니다.'}</p>
  <button type="button" aria-pressed={ramp} onClick={()=>set(!ramp)}>{ramp?'원래 높이로 복원':'출구 한 칸을 0.75로 낮추기'}</button>
 </div>
}
