import React from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import InspectionArt from '../components/g1/InspectionArt';
import {lessons,Tabs,useG1} from '../components/g1/Course';
export default function G1Home(){
 const anchors=useBrokenLinks();anchors.collectAnchor('course');anchors.collectAnchor('kit');
 const [done]=useG1(),next=lessons.find(([id])=>!done.includes(id));
 return <Layout title="G1 휴머노이드 철근 검측" description="Unitree G1 EDU를 모형화한 검측 로봇으로 철근 간격을 확인하고, Q 학습과 Unity ML-Agents PPO를 실습합니다.">
  <main className="labhome gHome"><Tabs second/>
  <div className="sky"><section className="heroLab wrap">
   <div className="intro"><div className="eyebrow"><i/> UNITREE G1 EDU <span>/</span> 능동 시각 검측</div>
    <h1>G1 휴머노이드의<br/><em>철근 검측 훈련</em></h1>
    <p>가림막 뒤의 철근을 확인하려면 어디에 서야 할까요? 촬영 위치와 방향을 직접 고른 뒤, 강화학습으로 로봇이 검측 경로를 찾게 해 보세요.</p>
    <div className="buttons"><Link className="primaryBtn" to={'/guide/g1/'+(next?.[0]||'mission')+'/'}>{done.length?(next?'이어서 실습하기':'다시 실습하기'):'실습 시작하기'} <span>→</span></Link><Link className="secondaryBtn" to="/guide/g1/practice/">바로 조종하기</Link></div>
   </div><InspectionArt/>
  </section></div>
  <div className="wrap lower"><section id="course">
   <div className="courseHead"><h2>실습 과정</h2><span>{done.length} / 7 완료</span><progress value={done.length} max="7" aria-label="G1 실습 진도"/></div>
   <ol className="courseList">{lessons.map(([id,name,desc],i)=><li key={id}><Link to={'/guide/g1/'+id+'/'}><b className={done.includes(id)?'done':''}>{done.includes(id)?'✓':'0'+(i+1)}</b><div><strong>{name}</strong><p>{desc}</p></div><span>›</span></Link></li>)}</ol>
   <p className="note">이 브라우저에 과정별 진도를 따로 저장합니다.</p>
  </section>
  <div><aside className="materials" id="kit"><h2>수업 준비</h2><p>1~4단계는 브라우저에서 진행합니다. 5~6단계는 Unity 2021.3과 ML-Agents Release 20이 필요합니다.</p>
   <ul>{[['C#','G1 검측 장면','로봇 모형과 검측 환경 자동 생성'],['PPO','학습 설정','G1Inspector 정책과 평가 모드'],['CSV','실험 기록표','위치별 누락과 행동 수 비교']].map(([ext,name,desc])=><li key={name}><span className="ext ZIP">{ext}</span><div><b>{name}</b><small>{desc}</small></div></li>)}</ul>
   <p>실습 키트와 기록표는 수업에서 별도로 받으세요.</p><Link to="/guide/g1/unity/">Unity 설치와 실행 안내 →</Link>
  </aside><p className="note">실물 로봇 없이 진행할 수 있습니다. 그림과 센서값은 교육용이며 실제 시공 판정 기준과 구분합니다.</p></div>
  </div>
  <footer className="wrap">HCT Unity Lab <span>Human-Centered Construction Technology Lab</span></footer></main>
 </Layout>
}
