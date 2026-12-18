import {Tabs} from "../components/g1/Course";
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import SiteDemo from '../components/SiteDemo';
import {Materials,steps,useProgress} from '../components/Lab';

export default function Home(){
 const anchors=useBrokenLinks();anchors.collectAnchor('files');anchors.collectAnchor('course');
 const [done]=useProgress(),next=steps.find(([id])=>!done.includes(id));
 return <Layout title="굴삭기와 덤프트럭의 협력 강화학습" description="Unity ML-Agents로 터파기 현장을 만들고 두 장비의 협력 정책을 PPO로 학습하는 한국어 실습">
 <main className="labhome"><Tabs/>
  <div className="sky"><section className="heroLab wrap">
   <div className="intro">
    <div className="eyebrow"><i/> UNITY ML-AGENTS <span>/</span> 건설 시뮬레이션</div>
    <h1>굴삭기와 덤프트럭의<br/><em>협력 강화학습</em></h1>
    <p>굴삭기가 흙을 파려면 트럭은 어디에 있어야 할까요?<br className="wide"/> Unity에서 터파기 현장을 만들고, 두 장비가 함께 일하는 방법을 학습시켜 보세요.</p>
    <div className="buttons"><Link className="primaryBtn" to={'/guide/rl/'+(next?.[0]||'scenario')+'/'}>{done.length?(next?'이어서 실습하기':'다시 실습하기'):'실습 시작하기'} <span>→</span></Link><a href="#files" className="secondaryBtn">실습 자료 보기</a></div>
   </div>
   <SiteDemo/>
  </section></div>
  <div className="wrap lower">
   <section id="course"><div className="courseHead"><h2>실습 과정</h2><span>{done.length} / {steps.length} 완료</span><progress value={done.length} max={steps.length} aria-label="완료한 단계"/></div>
   <ol className="courseList">{steps.map(([id,name,desc],i)=><li key={id}><Link to={'/guide/rl/'+id+'/'}><b className={done.includes(id)?'done':''}>{done.includes(id)?'✓':'0'+(i+1)}</b><div><strong>{name}</strong><p>{desc}</p></div><span>›</span></Link></li>)}</ol>
   <p className="note">완료한 단계는 현재 브라우저에 저장됩니다.</p></section>
   <div><Materials/><p className="note">실습 기준 · Unity 2021.3 LTS, Windows 64비트<br/>웹에서 작업 순서를 확인하고 실제 학습은 PC에서 진행합니다.</p></div>
  </div>
  <footer className="wrap">HCT Unity Lab <span>Human-Centered Construction Technology Lab</span></footer>
 </main></Layout>
}
