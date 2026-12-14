# HCT Unity Lab

한국어 Docusaurus 수업 사이트입니다. 첫 강의는 건설용 호이스트의 층 호출, 등속 이동, 정지 위치와 운행 시간 검증을 다룹니다.

## 개발과 미리보기

Node.js 22 이상에서 저장소 루트에서 실행합니다.

```sh
npm ci
npm start
```

배포본 생성은 `npm run build`, 생성한 사이트 확인은 `npm run serve`입니다.

## GitHub Pages

[실습 사이트](https://soullees90-jpg.github.io/hct-unity-lab/)는 이 저장소의 `main` 브랜치 최상위 폴더에서 제공됩니다. 강의 원고와 프로젝트는 `source` 브랜치에서 편집합니다.

1. `source` 브랜치에서 강의를 수정하고 미리보기로 확인합니다.
2. `npm run build`로 새 배포본을 만듭니다.
3. `main` 브랜치에 새 `build` 폴더의 내용 전체를 복사합니다. 숨김 파일 `.nojekyll`도 포함합니다. 기존 배포본에서 더 이상 쓰지 않는 파일은 변경 내역을 검토한 뒤 정리합니다.
4. `main`에 커밋하고 푸시하면 GitHub Pages가 사이트를 갱신합니다. Actions에서 배포 상태를 확인합니다.

## 강의 편집

- 강의 본문은 `docs/hoist/`의 MDX 파일입니다.
- 단계의 순서와 요약은 `sidebars.js`와 `src/components/Lab.jsx`에서 편집합니다.
- 홈 화면은 `src/pages/index.jsx`, 스타일은 `src/css/custom.css`에 있습니다.
- 브라우저 데모는 `static/lab/hoist.html`에 있습니다.
- 완료 표시는 각 학생의 브라우저에 저장됩니다.

## Unity 예제

메뉴 HCT Lab → Create Hoist Scene이 실습 장면을 생성합니다. 시작본에는 빈 호출 함수와 미연결 패널이 있습니다. 완성본에는 이동 코드와 패널 참조가 들어 있습니다. Unity 스크립트 수정 뒤 `python scripts/package-unity.py`로 다운로드 ZIP 두 개를 갱신하세요. 이동 코드가 바뀌면 3단계의 코드 예제도 갱신하세요.
