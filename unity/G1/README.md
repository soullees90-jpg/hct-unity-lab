# HCT Unity Lab · G1 철근 검측 실습

[수업 안내](https://soullees90-jpg.github.io/hct-unity-lab/g1/) · [Unity 설정](https://soullees90-jpg.github.io/hct-unity-lab/guide/g1/unity/)

기존 Unity 2021.3 LTS Built-In 3D 프로젝트에 추가하는 소스입니다. 설계도, 측정값, 가림 판정은 연습용입니다. 로봇의 관절이나 실제 장비를 제어하지 않습니다.

1. ML-Agents Release 20의 com.unity.ml-agents/package.json을 Package Manager에서 설치합니다.
2. Assets와 requirements-win.txt를 프로젝트 루트에 합칩니다.
3. HCT → G1 → Create Inspection Scene을 선택하고 Play를 누릅니다.
4. Heuristic Only에서는 Move L, Capture, Turn R, Capture, Move R, Capture 순서로 실행하면 4.88점을 얻습니다.
5. 학습할 때는 Default로 바꾸고 모델을 비운 뒤 프로젝트 폴더에서 cmd를 엽니다.

```bat
py -3.9 -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements-win.txt
mlagents-learn "Assets\Config\g1.yaml" --run-id=g1_wall_01 --seed=42
```

연결 대기 메시지가 나온 뒤 Unity의 Play를 누릅니다. 저장한 ONNX 모델을 연결하고 Inference Only로 설정하면 아홉 조건을 자동 평가합니다. Console에서 G1_EVAL로 검색하세요.
