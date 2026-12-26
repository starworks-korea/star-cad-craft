# swshell 입력 (.shell) — 한 줄에 한 낱말 + key=value, # 뒤는 주석
단위: 길이·두께 mm, 유량 cm³/s, 점도 Pa·s, 응력 Pa, 녹은 수지 온도 ℃, Cross-WLF T* 는 K, 압력 한도 MPa.

| 줄 | 뜻 |
|---|---|
| `shell <이름>` | 제목 |
| `mesh disk r= n=` | 원판 반지름 r, 고리 n 개(고리 k 에 6k 절점), 가운데 절점 = (0,0,0) |
| `mesh rect l= w= nx= ny=` | x 0..l, y 0..w 판 |
| `mesh cyl r= l= ang= nx= ny=` | 반지름 r 원통 일부(각 ang°), x = 축, y 방향이 원호 |
| `node <번호> x y z` · `tri <번호> n1 n2 n3 [h=]` · `quad <번호> n1..n4 [h=]` | 직접 격자 (quad 는 삼각형 둘) |
| `thick <mm>` | 기본 두께 |
| `region x\|y\|z <아래> <위> h=` | 요소 중심이 그 범위면 두께 h |
| `gate node=<번호> q=` · `gate x= y= z= q=` · `gate line x=\|y=\|z= q=` | 유량 게이트 (가까운 절점 / 선 위 절점에 변 길이로 나눔). 여러 줄 = 여러 게이트 |
| `visc newton eta=` · `visc power m= n=` · `visc cross n= tau= eta0=` · `visc cross n= tau= d1= a1= [a2=51.6] tstar=` + `melt t=` | 점도. Cross-WLF η0 = D1 exp(−A1(T−T*)/(A2+T−T*)), T = melt + 273.15 |
| `pmax <MPa>` | 게이트 압력이 넘으면 멈춤(덜 참) |
| `probe x= y= z=` | 그 점 가까운 절점의 채운 시각·최대 압력을 머리 줄에 |
| `steps <n>` | 걸음 수 목표(기본 1000): Δt ≥ (부피/유량)/n, 그 사이 차는 절점은 함께 채우고 넘친 부피는 이웃 앞면으로 넘김. 0 = 한 절점씩 정확히 |
| `ftol <0..0.5>` | 거의 같은 때 차는 절점 묶기(상대 시간, 기본 1e-6) |
| `tol <rel>` | 비뉴턴 Picard 압력 변화 한도(기본 1e-4) |

## 결과
- `# 키=값`: status(filled / short shot …), nodes, elements, gates, volume_mm3, flow_cm3s, fill_time_s, filled_frac, filled_nodes, p_gate_99pct_MPa, p_gate_max_MPa, volume_error, visc, steps, fluidity, probeN.
- `## nodes`: id x_mm y_mm z_mm t_fill_s p_end_MPa p_max_MPa (못 채운 절점 t_fill = nan).
- `## hist`: t_s p_gate_MPa vol_mm3 filled_frac vin_mm3 (400 줄 이하로 솎음).
- 실행 파일은 결과 폴더에 summary.txt·nodes.tsv·hist.tsv.
- p_gate_max 는 마지막 몇 절점만 열려 오르는 끝 순간 값까지 넣은 것 — 보통 비교는 p_gate_99pct.
