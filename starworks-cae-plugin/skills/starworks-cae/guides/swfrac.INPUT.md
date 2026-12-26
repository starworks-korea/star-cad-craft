# swfrac 입력 (.frac) — 단위 mm · N · MPa · N/mm(= kJ/m²), 에너지 mJ
키워드 줄 + `이름=값`. `**`·`#` 줄은 주석. 모르는 키는 경고.

| 키워드 | 키 | 뜻 (기본값) |
|---|---|---|
| `*DCB` | L B H A0 | 시편 길이 150 · 폭 20 · 팔 하나 두께 1.98 · 처음 균열 55 (하중점에서 잰 길이) |
| `*MESH` | NX NY 또는 DX | 길이 방향 칸 수 600 (또는 칸 길이 DX) · 팔 두께 칸 4 |
| `*ELASTIC` | E1 E2 G12 NU12 | 팔 직교 이방성(1 = 길이·섬유, 2 = 두께), 평면 응력 |
| `*COHESIVE` | K T GIC | 벌칙 강성 1e5 N/mm³ · 층간 강도 45 MPa · 모드 I 파괴 인성 0.268 N/mm |
| `*STEP` | DMAX INC MAXIT TOL | 마지막 열림 Δ 10 mm · 목표 증분 수 1000(Δ 증분 = DMAX/INC, 호장법이 늘였다 줄임) · 뉴턴 40 · 1e-8 |
| `*OUTPUT` | EVERY | crack.csv 에 몇 증분마다 쓸지 10 |
| `*COMPARE` | EXP_PMAX REF_PMAX | 비교할 시험·참고 해석 최대 힘(있으면 요약에 차이 %) |

출력: `summary.txt`(먼저 읽음), `curve.csv`(inc, delta_mm, P_N, W_ext_mJ, U_bulk_mJ, U_coh_mJ, D_law_mJ, balance_err_mJ, a_mm, GIc_B_da_mJ, P_LEFM_SBT_N, P_LEFM_CBT_N), `crack.csv`(계면 절점별 δmax·손상 d), `curve.svg`, `run_record.toml`.

## 0.2 두 팔 모델 (모드 I·II·혼합) — `*SPECIMEN` 이 있으면 이 길
| 키워드 | 키 | 뜻 |
|---|---|---|
| `*SPECIMEN` | TYPE=DCB\|ENF\|MMB, L, B, H, A0, C | DCB: L = 시편 길이. ENF·MMB: L = 반 경간(받침 사이 2L), 가운데 누름. MMB: C = 지렛대 길이(ASTM D6671). H = 팔 하나 두께, A0 = 처음 균열(왼쪽 끝부터) |
| `*MESH` | DX NY | 칸 길이 · 팔 두께 칸 |
| `*ELASTIC` | E1 E2 G12 NU12 | 같음 |
| `*COHESIVE` | K T S GIC GIIC ETA | 벌칙 · 층간 강도 모드 I·II · 파괴 인성 I·II · B-K 지수 η (MAT_138 의 EN·T·S·GIC·GIIC·XMU=−η 와 같은 뜻) |
| `*CONTACT` | FACES=ON\|OFF | 균열면 마찰 없는 접촉 (ENF·MMB 기본 켬, DCB 기본 끔) |
| `*STEP` | DMAX INC | 마지막 하중점 변위(일의 짝 변위) · 목표 증분 수 |
| `*COMPARE` | EXP_PMAX REF_PMAX | 같음 |
출력은 같은 이름: summary.txt(모드 비 GII/G·B-K Gc·LEFM 보정 시작 힘과 차이), curve.csv(inc, D_mm, P_N, W_ext, U_bulk, U_coh, D_diss, balance_err, a_mm), crack.csv(x, δs, δn, d), curve.svg.

## 0.3 플라이 점진 손상 (구멍 판·무노치 띠 인장) — `*OHT` 또는 `*LAYUP` 이 있으면 이 길
| 키워드 | 키 | 기본값 · 뜻 |
|---|---|---|
| `*OHT` | D W L | 구멍 지름 6 · 판 폭 36 · 길이 2W. D=0 이면 구멍 없는 띠 |
| `*MESH` | H (MAPPED NT NR GRADE NX) | 균열 띠 칸 크기 D/24 (0.2~0.5 로 자름). 구멍 둘레 O-격자 + 바깥 직교 격자(구멍 위·아래 곧은 세로 칸 줄). MAPPED=1 이면 옛 방사 격자(균열이 비스듬히 갈라져 쓰지 않음) |
| `*LAYUP` | 각도 비율 … | 90 0.25 0 0.25 45 0.25 −45 0.25 (대칭·균형 적층, 면내 하중만) |
| `*PLY` | E1 E2 G12 NU12 | IM7/8552 171420 · 9080 · 5290 · 0.32 MPa |
| `*STRENGTH` | XT XC YT YC SL ST | 2326.2 · 1200.1 · 160.2(in-situ) · 199.8 · 130.2(in-situ) · ST 없으면 YC cos53°(sin53°+cos53°/tan106°) |
| `*FRACTURE` | GFT GFC GMT GMC GSH | 81.5 · 106.3 · 0.2774 · 1.31(가정) · 0.7879 N/mm (G1+ G1− G2+ G2− G6) |
| `*SOFT` | EXP \| LIN | 지수 연화(기본, Maimí 2007) 또는 선형 연화 |
| `*SOFT` FXT= FGT= | 0, 0.5 | 섬유 인장 두 단계 연화(파단 + 뽑힘): 꺾임 응력 비, 첫 단계 에너지 비. 권장 0.25·0.15 + `*NONLOCAL` |
| `*NONLOCAL` | R= (0 = 끔), L= (0 → 2R) | 섬유 인장 비국소 평균(0.3.3): 반지름 2R 안 요소 중심 종 꼴 무게로 ε1 평균, 섬유 띠 길이 L (칸 대신). 칸 H 는 R 보다 작게. L 은 띠 한계(summary band_limit) 보다 작아야 함 |
| `*CRITERION` | HASHIN \| LARC, ETAL= (기본 −SL cos2α0/(YC cos²α0)), G= (기본 GMT/GSH) | 판정(0.3.4): LaRC03 = 기지 인장 혼합 꼴·기지 압축 파괴면 α(0~53°)·섬유 꺾임 |
| `*LOAD` | COMP | 압축 하중(양해법만). 응력·힘은 크기로 보고 |
| `*EXPLICIT` | SLOW START RHO TIME DAMP DTMIN NOUT | 양해법(기본). 선형 정적 해의 첫 손상 하중 × START(0.9) 에서 준정적 속도장으로 시작, 속도 = UMAX/TIME × SLOW(0.1). DTMIN 보다 작은 칸은 질량 늘림 |
| `*IMPLICIT` | — | 할선 반복 + 점성(`*VISC ETA=`), 느리고 점성에 따라 값이 바뀜 |
| `*STEP` | UMAX STOP | 마지막 끝 변위(기본 2.2 XT/E1·L) · 최대 힘의 STOP(0.6) 아래로 떨어지면 멈춤 |
| `*COMPARE` | EXP REF | 시험·참고 해석 원거리 응력 σ∞ = P/W (MPa) |
출력: summary.txt(σ_max, 첫 손상, 띠 한계 길이, 운동 에너지 비), curve.csv(U, P, σ, 일·탄성·소산, 모드별 최대 손상), damage.csv(요소별 플라이 df·dm, 최대 힘 때와 끝), damage.svg(플라이별 손상 지도), run_record.toml.
