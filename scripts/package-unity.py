from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import json

root = Path(__file__).resolve().parents[1]
starter = """using UnityEngine;

public class HoistController : MonoBehaviour
{
    public void CallFloor(int floor)
    {
        // 3단계에서 전체 이동 코드를 작성하세요.
    }
}
"""
for mode in ('starter', 'solution'):
    folder = 'Hoist-' + mode
    with ZipFile(root / f'static/downloads/{folder}.zip','w', ZIP_DEFLATED) as archive:
        def write(name, content):
            archive.writestr(f'{folder}/{name}', content)
        for name in ('HoistController', 'FloorPanel', 'LabScene'):
            source = (root / f'unity/{name}.cs').read_text()
            if name == 'LabScene':
                source = source.replace('// FINISHED_WIRING', 'panel.hoist = lift;' if mode == 'solution' else '// Assign Hoist in the Floor Panel inspector.')
            elif name == 'HoistController' and mode == 'starter':
                source = starter
            directory = 'Editor' if name == 'LabScene' else 'Scripts'
            write(f'Assets/{directory}/{name}.cs',source)
        write('Packages/manifest.json',json.dumps({'dependencies':{
            'com.unity.modules.imgui':'1.0.0',
            'com.unity.modules.physics':'1.0.0'
        }}, indent=2))
        write('ProjectSettings/ProjectVersion.txt','m_EditorVersion: 6000.0.62f1\n')
        write('README.txt', 'Unity Hub에서 이 폴더를 추가하고 Unity 6.0 LTS로 엽니다.\n메뉴 HCT Lab > Create Hoist Scene으로 실습 장면을 생성하세요.\n')
