# swrtm 입력 (.rtm) — 한 줄 한 명령, `#` 뒤는 설명
단위: 길이·두께 mm, 투과율 m² (k1= k2=) 또는 카드 꼴 mm² (ka1= …), 점도 Pa·s, **압력 bar 절대압**(대기 = 1), 유량 cm³/s.

| 줄 | 뜻 | 기본 |
|---|---|---|
| `rtm <제목>` (`infusion` 도 됨) | 제목 | rtm |
| `mesh rect l= w= nx= ny=` · `mesh disk r= n=` · `mesh cyl r= l= ang= nx= ny=` · `mesh annulus r0= r= nr= [nt=]` | 격자 만들기 (swshell 과 같음 + 고리판) | — |
| `node <id> x y z` · `tri <id> n1 n2 n3 [h=]` · `quad …` | 직접 격자 | — |
| `thick <mm>` | 두께 | 3 |
| `vf <0..0.9>` | 섬유 체적률 (공극률 = 1 − vf) | 0.52 |
| `resin mu=<Pa·s>` | 수지 점도 | 0.1 |
| `cure default` · `cure card=<RES-*.toml>` · `cure A1= E1= A2= E2= M= N= DC= ALC0= ALCT= AMU= EMU= AMU2= EMU2= AGEL= VA= VB= MUMAX=` · `cure off` | 경화·점도 (SW_042, AMU·MUMAX 는 MPa·s). 있으면 `resin mu=` 는 안 씀 | 없음 (점도 일정). `cure` 만 쓰면 RES-OLIN-AIRSTONE-780E |
| `temp mold=<℃>` · `temp file=<field.csv>` · `tpoint x y z T` | 금형(수지) 온도. 표·점이면 절점마다 가장 가까운 점 값 (swtherm field.csv: x y z T 열) | 60 ℃ (cure 일 때) |
| `bag [p=1] [card=<COMPACT-*.toml>] [vf0= p0= bb= vfmax= smin=]` | 진공백 인퓨전: 두께가 수지 압력 따라 바뀜 (σ = p − p_수지, Vf = VF0(σ/P0)^BB, P0·SMIN MPa). `thick`·`vf` 는 섬유 양(c = thick·vf), vf 를 안 주면 다 눌린 값 | 없음 (굳은 금형). `bag` 만 쓰면 COMPACT-GLASS-NCF-444-WET, 1 bar |
| `medium h=<mm> k=<m²> [phi=] [x\|y\|z lo hi]` | 분배 매체(flow mesh) 층, 범위를 주면 그 요소만 (보통 배출구 앞 수십 mm 에서 멈춤) | phi 0.8 |
| `solid [layers=8] [mlayers=2]` | 두꺼운 3D: 쉘(금형 면)을 법선 쪽으로 두께만큼 밀어 예비성형체 층 layers 개 + 매체 층 mlayers 개(사면체). 앞뒤 차이(lead-lag)를 봄. `bag` 과 같이 못 씀 | 없음 (쉘) |
| `perm … k3=<m²>` · `perm … k3r=<K3/K2>` | 두께 방향 투과율 (3D 만) | K3 = K2/10 |
| `inlet …` · `vent …` `side=all\|top\|bottom` | 3D 에서 두께 방향 어느 절점에 줄지 (top = 맨 위, 매체가 있으면 매체 위) | all |
| `steps 0` | 걸음 한도 없음(정확, 3D 는 느림) | 1000 |
| `postfill [inlet=closed\|open] [tmax=<s>] [tol=0.01]` | 다 채운 뒤 블리딩: 배출구로 수지가 빠지며 두께·Vf 가 다 눌린 값으로 (`bag` 이 있어야 함, 쉘만). tol = 평형 판정(압력 차 / 처음 압력 차, 열어 두면 들어옴·빠짐 차) | 없음. 쓰면 주입구 닫음, tmax = 채움 시간 × 1000 |
| `alpha0 <0..1>` | 넣는 수지의 경화도 (섞은 뒤 시간이 지난 수지) | 씨앗 1e-4 (자촉매) 또는 0 |
| `perm k1=<m²> [k2=] [ang=°] [dir=x\|y\|z\|a,b,c]` | 주 투과율, K1 방향 = dir 을 요소 면에 투영 후 ang 만큼 돌림 | 카드 PERM-GLASS-NCF-444-BENCH |
| `perm ka1= kb1= ka2= kb2=` | SW_040 꼴 K = KA·exp(KB·Vf), mm² | |
| `perm card=<파일.toml>` | 카드 파일 읽기 (네이티브만; CAD 는 값을 풀어 넣음) | |
| `region x\|y\|z lo hi [h= vf= k1= k2= ka1=… ang=]` | 요소 가운데가 그 범위면 값 바꿈 (레이스트래킹 띠, 두께 계단) | |
| `inlet line x=\|y=\|z= p=` · `inlet x= y= z= [r=] p=` · `inlet node=<id> p=` | 압력 주입구 (bar 절대), 선은 그 선 위 절점, r 은 반지름 안 절점 | p 3 |
| `inlet … q=<cm³/s>` | 유량 주입구 (선이면 변 길이로 나눔) | |
| `vent …  [p=]` | 배출구 (같은 자리 지정법), 인퓨전은 p=0.01~0.05 | p 1 |
| `pamb <bar>` | 배출구가 하나도 없을 때 앞면 압력 (이때 갇힌 공기는 계산 안 함) | 1 |
| `pmax <bar>` | 유량 주입구 압력 한도 — 넘으면 멈춤 | 없음 |
| `probe x= y= z=` | 그 점 채운 시각·최대 압력 | |
| `steps <n>` | 걸음 수 목표 (0 = 한 절점씩 정확히) | 1000 |
| `tmax <s>` | 이 시간에서 멈춤 (예: 겔화 시간) | 없음 |
| `end` | 끝 | |

가장 짧은 입력 (기본값으로 풀림, 판정은 check):
```
mesh rect l=300 w=50 nx=60 ny=6
inlet line x=0
vent line x=300
```
