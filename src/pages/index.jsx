import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {Simulation,Download,steps} from '../components/Lab';
export default function Home(){
  return <Layout title="건설용 호이스트 움직이기" description="Unity로 건설용 호이스트의 층 호출과 정지 동작을 구현하는 한국어 실습">
    <main className="labhome">
      <div className="crumb">실습 홈 <span>/</span> 건설 시뮬레이션</div>
      <section className="heroLab"><div className="intro">
        <div className="subject"><i/> UNITY 실습 · 건설 시뮬레이션</div>
        <h1>건설용 호이스트<br/>움직이기<span>.</span></h1>
        <p>층 버튼을 누르면 어디에서 멈출까요?<br/>Unity에서 호이스트의 이동과 정지를 구현하고<br className="wide"/> 층별 운행 시간을 직접 측정해 보세요.</p>
        <div className="meta"><span>초급</span><span>약 25분</span><span>Unity 6.0 LTS</span></div>
        <Link className="primaryBtn" to="/guide/hoist/start/">실습 시작하기</Link>
      </div><figure className="demoBox"><Simulation/><figcaption>층 버튼을 눌러 완성 동작을 확인하세요.</figcaption></figure></section>
      <div className="lower"><section><h2>실습 순서</h2><ol className="courseList">{steps.map(([id,name,desc,min],i)=><li key={id}><Link to={'/guide/hoist/'+id+'/'}><b>{String(i+1).padStart(2,'0')}</b><div><strong>{name}</strong><p>{desc}</p></div><small>{min}</small></Link></li>)}</ol></section>
      <aside className="materials"><h2>실습 파일</h2><p>시작 프로젝트로 실습한 뒤 완성본과 비교해 보세요.</p><Download/><Download solution/><hr/><h3>준비물</h3><p>Unity Hub · Unity 6.0 LTS 에디터<br/>C# 스크립트를 편집할 코드 편집기</p></aside></div>
      <footer>HCT Unity Lab <span>건설 시뮬레이션 실습</span></footer>
    </main></Layout>
}
