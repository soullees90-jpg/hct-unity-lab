import React from 'react';
import Link from '@docusaurus/Link';
import {Download,useProgress} from '../Lab';
export const lessons=[
 ['mission','검측 임무 정의하기','타설 전 벽체에서 무엇을 촬영하고 무엇을 기록할지 정합니다.'],
 ['practice','G1을 움직여 직접 검측하기','가림막을 피해 세 구역을 촬영하고 검측 기록을 만듭니다.'],
 ['policy','관측·행동·보상 설계하기','촬영 누락을 막고 중복 촬영을 줄이는 보상을 설계합니다.'],
 ['learn','브라우저에서 정책 학습하기','Q 학습으로 촬영 순서를 익히고 정면 순회와 비교합니다.'],
 ['unity','Unity에 검측 현장 만들기','장면을 생성하고 G1 모형을 직접 조작합니다.'],
 ['ppo','PPO 학습과 모델 평가하기','학습 로그를 읽고 ONNX 모델로 아홉 조건을 점검합니다.'],
 ['report','검측 결과 보고하기','검측 누락과 재검토 후보를 구분하고 개선안을 제안합니다.']
];
export const useG1=()=>useProgress(lessons,'hct-g1-v1:');
export function Done({id}){
 const [done,toggle]=useG1(),checked=done.includes(id);
 return <div className="checkLine"><button type="button" data-check={id} aria-pressed={checked} onClick={()=>toggle(id)}><span>{checked?'✓':''}</span>{checked?'완료한 단계':'이 단계 완료 표시'}</button><Link to="/g1/#course">G1 진도 {done.length} / {lessons.length}</Link></div>
}
export function Tabs({second=false}){
 return <div className="courseTabs"><nav className="wrap" aria-label="실습 과정 선택"><Link className={!second?'selected':''} to="/"><i>01</i>굴삭기·덤프트럭</Link><Link className={second?'selected':''} to="/g1/"><i>02</i>G1 휴머노이드 검측</Link></nav></div>
}
export function Kit(){
 return <div className="gKit"><Download name="HCT-G1-Inspection.zip" label="Unity 실습 키트 받기"/><Download name="G1-worksheet.csv" label="실험 기록표 받기"/></div>
}
