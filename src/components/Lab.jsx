import React,{useState,useEffect} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

export const steps=[
  ['start','프로젝트 열기','Unity Hub에서 시작 프로젝트를 열고 실행 환경을 확인합니다.','5분'],
  ['scene','실습 장면 살펴보기','층 높이와 호이스트의 기준 좌표를 확인합니다.','4분'],
  ['motion','호이스트 이동 코드 작성','목표 층까지 일정한 속도로 움직이는 함수를 작성합니다.','8분'],
  ['panel','층 호출 버튼 연결','호출 패널에 호이스트를 연결하고 이동시킵니다.','4분'],
  ['verify','운행 결과 검증','정지 높이와 소요 시간을 예측값과 비교합니다.','4분']
];
export function Simulation(){
  return <iframe className="sim" title="호이스트 층 호출 시뮬레이터" src={useBaseUrl('/lab/hoist.html')}/>;
}
export function Download({solution=false}){
  return <a className="filelink" download href={useBaseUrl('/downloads/Hoist-'+(solution?'solution':'starter')+'.zip')}>{solution?'완성 프로젝트':'시작 프로젝트'} <small>ZIP ↓</small></a>;
}
export function Check({id}){
  const [done,setDone]=useState(false);
  const key='hct-unity-hoist-v1:'+id;
  useEffect(()=>{try{setDone(localStorage.getItem(key)==='1')}catch{}},[key]);
  function toggle(){
    const next=!done; setDone(next);
    try{localStorage.setItem(key,next?'1':'0')}catch{}
  }
  return <button type="button" data-check={id} aria-pressed={done} className="check" onClick={toggle}>{done?'✓ 완료한 단계':'이 단계 완료 표시'}</button>
}
