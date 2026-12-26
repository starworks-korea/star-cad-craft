# swtherm 입력 (.k) — LS-DYNA 키워드 꼴
칸은 쉼표로 나누거나(자유 형식) 고정 폭(기본 10자, *NODE 8·16·16·16, *ELEMENT_SOLID 8자). `$` 줄은 주석. 단위는 일관 단위(온도 ℃).
변수 이름·칸 순서는 LS-DYNA R17(2026-06-11) 원문과 대조함(materials/R17_card_vars_열.txt). 읽지 않는 칸은 비워 두면 됨. `_TITLE` 이 붙으면 첫 줄은 제목.

## 형상
| 키워드 | 줄 | 뜻 |
|---|---|---|
| *NODE | NID X Y Z | 절점 |
| *ELEMENT_SOLID | EID PID N1..N8 (한 줄, 또는 EID PID 다음 줄에 N1..N8) | 8절점 육면체. N5=N6=N7=N8 = N4 이면 사면체 |
| *PART | 제목 / PID SECID MID EOSID HGID GRAV ADPOPT **TMID** | TMID 로 열 소재 고름 |
| *SET_NODE_LIST(_GENERATE) | SID / 절점 8개씩 (GENERATE: 처음 끝 짝) | 절점 묶음 |
| *SET_SEGMENT | SID / N1 N2 N3 N4 (3각은 N4 = N3 또는 빈칸) | 면 묶음 |
| *SET_SOLID · *SET_PART_LIST | SID / 요소(파트) 번호 | 요소 묶음 (*SET_PART 은 발열 SID 로 씀) |
| *DEFINE_CURVE | LCID SIDR SFA SFO OFFA OFFO / A O 짝 | 값 = SFO·곡선(SFA·A + OFFA) + OFFO |

## 소재
| 키워드 | 줄 |
|---|---|
| *MAT_THERMAL_ISOTROPIC | TMID TRO / HC TC |
| *MAT_THERMAL_ORTHOTROPIC | TMID TRO TGRLC TGMULT AOPT / HC K1 K2 K3 / XP YP ZP A1 A2 A3 / D1 D2 D3 (AOPT 0 = 전체 축, 2 = a·d 벡터) |
| *MAT_THERMAL_ISOTROPIC_TD | TMID TRO / T1..T8 / C1..C8 / K1..K8 |
| *MAT_THERMAL_ISOTROPIC_TD_LC | TMID TRO / HCLC TCLC (곡선 번호) |
| *SW_THERMAL_CARD | TMID 카드ID — 창고 소재 카드의 [params] RO·[thermal] TC HC·[expansion] ALPHA 를 씀(*SW_UNITS 로 단위 바꿈) |

## 경계·하중
| 키워드 | 줄 | 뜻 |
|---|---|---|
| *INITIAL_TEMPERATURE_SET / _NODE | NSID(0 = 전체) TEMP / NID TEMP | 처음 온도(뒤 줄이 앞 줄을 덮음) |
| *BOUNDARY_TEMPERATURE_SET / _NODE | NSID/NID LCID CMULT | T = CMULT·곡선(t) (LCID 0 이면 CMULT) |
| *BOUNDARY_CONVECTION_SET / _SEGMENT | SSID (또는 N1..N4) / HLCID HMULT TLCID TMULT | q = h(T∞ − T) |
| *BOUNDARY_FLUX_SET / _SEGMENT | SSID / LCID MLC1 MLC2 MLC3 MLC4 | 절점별 유속 × 곡선. **LS-DYNA 부호: 음수 = 몸 안으로 들어가는 열, 양수 = 나가는 열**(면 법선과 상관없음, R17 p724) |
| *LOAD_HEAT_GENERATION_SET / _SOLID | SID(*SET_SOLID) / EID, LCID CMULT | 부피당 발열 |

## 우리 키워드 (**SW)
| 키워드 | 줄 | 뜻 |
|---|---|---|
| *SW_UNITS | mm-t-s(기본) 또는 si | 카드 값 바꾸기에만 씀. mm-t-s: HC J/kgK ×1e6, HR J/g ×1e9; si: RO ×1e12, HR ×1e3 |
| *SW_LIBRARY | 저장소 경로 | 카드 찾는 곳(없으면 SWCAE_ROOT, 지금 폴더 위쪽, 빌드한 저장소) |
| *SW_CARD | TOML 글(다음 * 줄까지) | 카드를 덱 안에 넣음(wasm 에서는 이 길만) |
| *SW_INITIAL_STATE | 파일 경로 하나, 또는 표 글(머리 줄 x y z 또는 x_mm y_mm z_mm, [T] [alpha], 탭·쉼표·빈칸) | 다른 솔버 결과(수지 채움 swrtm nodes.tsv 등)를 가장 가까운 점으로 **경화 파트 절점에만** 옮김: 채움 끝 = 경화 시작 |
| *SW_CURE | PID 카드ID VR ROR ALPHA0 VSH | 파트를 경화 수지로: SW_042 카드(A1·A2·E·M·N·HR…) 또는 MAT_277 카드(K1 K2 C1 C2 M N QCURE, 확산 항은 SW_DC·SW_ALC0·SW_ALCT), 수지 부피 분율 VR, 수지 밀도 ROR(MAT_277 은 안 씀 — QCURE 가 부피당 덱 단위), 처음 경화도, 부피 경화 수축 VSH |
| *SW_EXPANSION | PID ALPHA TREF [ALPHA2 ALPHA3 CS1 CS2 CS3 AGEL] | 열팽창 변형률 내보내기(없으면 카드 [expansion]). 칸이 4개 이상이면 **재료 축별**(복합재): ε_k = ALPHA_k(T − TREF) − CS_k·(AGEL 뒤 Δα), ALPHA=1축. field.csv 의 eps1~3·a1·a2 로 나가고 그 절점 eps_th·eps_cure 는 0. TREF 는 굳는(응력 없는) 온도로 줄 것 |
| *SW_EXPANSION_AXES | PID MODE XP YP ZP AX AY AZ | 축별 값의 축: MODE 1 = 원통(점 P, 축 A) → 1 둘레·2 축·3 반지름(휜 적층의 섬유·폭·두께). 없으면 열 소재 직교 이방 축(AOPT), 그것도 없으면 전체 x y z |
| *SW_THERMAL_CONTACT | SSID_종 SSID_주 H0 K LMIN LMAX HLC FRAC | 면 사이 열전달: g ≤ LMIN → H0, ≤ LMAX → K/g, 그 밖 0. HLC 곡선을 곱함(금형 열림 등). H0 < 0 이면 \|H0\| = 면압 → h 곡선 번호(LS-DYNA 열 접촉과 같은 약속). FRAC = 마찰열 중 종 쪽 몫(기본 0.5) |
| *SW_CONTACT_STATE | 파일 경로 [시각] 또는 표 글 | 구조 접촉 결과(swnl contact.csv: x y z gap p, 있으면 tau v time)를 종 면 절점에 가까운 점으로 받음(거리 한도 = 그 절점 가장 짧은 모서리의 절반). 간극은 기하 간극 대신, 면압은 h(p) 에, \|τ·v\| 는 마찰열로. time 칸이 있으면 마지막(또는 준 시각에 가까운) 줄만 |

## 경화 단계별 스프링인 덱 (`swtherm pid 덱.pid [결과폴더]`, 예제 `swtherm demo pid-ersoy`)
2D 단면(원호 + 양쪽 날개), 폭 방향 일반 평면 변형률. 단계마다 그 상태(고무·유리) 강성으로 σ ← σ + C(Δε − Δε*) 를 쌓고, 금형이 빠지는 단계에서 남은 응력이 되튐.
| 키워드 | 칸 | 뜻 |
|---|---|---|
| *SW_PID_SECTION | R T PHI LF NTH NF NR TOOLSIDE LAYUP | R = 금형 쪽 면 반지름, T 두께, PHI 원호 각(도), LF 날개 길이(0 = 원호만), 요소 수(원호·날개·두께), TOOLSIDE OUTER(관 안에서 굳힘)·INNER(수형), LAYUP UD(섬유 = 둘레)·CROSS(0/90, 두께 등응력·면내 등변형률로 섞음) |
| *SW_PID_MAT | STATE E1 E2 E3 NU12 NU13 NU23 G12 G13 G23 A1 A2 A3 B1 B2 B3 | 상태 이름(예: RUBBERY·GLASSY)별 층 축 값, A = 열팽창(1/℃), B = 그 상태 경화 수축 변형률 |
| *SW_PID_TOOL | ALPHA_TOOL MU P TAUMAX [ZHOLD] | 금형 열팽창, 마찰 상한 τ = min(μP, τmax)(TAUMAX 0 = 마찰 없음, −1 = 붙음), ZHOLD 1(기본) = 금형 위에서 폭 방향 εz 를 금형이 잡음(긴 부품) |
| *SW_PID_STAGE | NAME STATE ONTOOL DT FBETA DT_TOOL | 위에서 아래 차례. Δε* = A·DT + B·FBETA, 금형도 DT_TOOL 만큼 늘어남. 마지막은 ONTOOL 0(탈형 뒤) |
| *SW_PID_CURE | HIST NODE AGEL [DALPHA_REF DEMOLD TROOM TOOLNODE TVOFF] | STAGE 대신 열 해석 기록(history.tsv 의 T_·a_·g_ 칸)에서 단계 자동: 겔(α ≥ AGEL) → 유리화(Tg(α) ≥ T + TVOFF) = RUBBERY 금형 위, → 탈형(END 기록 끝·VITR·시각 s) = GLASSY 금형 위, 탈형, TROOM 까지 식힘. 구간은 기록 시각마다 작은 단계(최대 40). FBETA = Δα/DALPHA_REF. 금형 온도 = TOOLNODE 칸(0 = 부품 절점). wasm·CAD 는 덱 뒤 `@history` 줄 다음에 기록 글 |
결과: 단계별 Δφ·등가 90° 스프링인·미끄러진 금형 절점 수(pid_summary.tsv). 원호만이면 금형 쪽 면 원 맞춤(지름 재기), 날개가 있으면 두 날개 가운데 선 사이 각.

## 풀이
| 키워드 | 줄 |
|---|---|
| *CONTROL_TERMINATION | ENDTIM (0 이면 정상) |
| *CONTROL_THERMAL_SOLVER | ATYPE(0 정상, 1 과도) PTYPE(1 = 비선형 피카드) SOLVER (빈칸) GPT … / 2a: MSGLVL MAXITR ABSTOL **RELTOL**(PCG 상대 허용, 기본 1e-10) |
| *CONTROL_THERMAL_TIMESTEP | TS(0 고정, 1 자동) TIP(θ: 0.5 CN, 1 후진) ITS TMIN TMAX DTEMP |
| *CONTROL_THERMAL_NONLINEAR | REFMAX TOL |
| *DATABASE_TPRINT · *DATABASE_HISTORY_NODE | DT · 절점 번호 |
