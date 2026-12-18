from pathlib import Path
import csv, zipfile
root = Path(__file__).resolve().parents[1]
out = root/'static'/'files'
kit = root/'unity'/'G1'
with (out/'G1-worksheet.csv').open('w', encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f,lineterminator="\n")
 w.writerow(['방식','B가 가려지는 위치','출발 위치','기록 구역 수(0~3)','완료(1/0)','행동 수','B 재검토 후보 발견(1/0)','실험명 또는 시드','비고'])
 for name in ['정면 순회','Q-learning','PPO']:
  for b in range(1,4):
   for l in range(1,4):w.writerow([name,'P'+str(b),'P'+str(l),'','','','','',''])
with zipfile.ZipFile(out/'HCT-G1-Inspection.zip','w') as z:
 for f in sorted(kit.rglob('*'))+[out/'requirements-win.txt',out/'G1-worksheet.csv']:
  if f.is_file():
   path=f.relative_to(kit).as_posix() if f.is_relative_to(kit) else f.name
   info=zipfile.ZipInfo(path, (2026,1,1,0,0,0))
   z.writestr(info,f.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
