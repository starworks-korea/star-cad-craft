# swdyna 입력 (.k)
LS-DYNA 키워드 이름·칸 그대로. 칸 뜻은 LS-DYNA 매뉴얼 R17(쪽 번호는 references/lsdyna/LEDGER_R17.md)에서 확인. 아래는 swdyna 가 **계산하는** 칸만.

| 키워드 | 쓰는 칸 |
|---|---|
| *NODE, *SET_NODE/PART/SHELL/SOLID(_LIST·_GENERATE), *SET_SEGMENT | swkey 공용 |
| *PART | PID SECID MID HGID |
| *PART_COMPOSITE | 층 MID THICK B |
| *SECTION_SHELL | SECID ELFORM(2) SHRF NIP ICOMP / T1~T4 / ICOMP=1 이면 β 줄 |
| *SECTION_SOLID | SECID ELFORM(1·2) |
| *ELEMENT_SHELL(_THICKNESS·_BETA), *ELEMENT_SOLID | 연결, 두께, PSI |
| *MAT_001 · *MAT_002 · *MAT_003 · *MAT_024 | 탄성·직교 이방(AOPT 0)·등방 경화·조각 선형 소성(ETAN·LCSS·EPS/ES) |
| 그 밖의 *MAT_ (swmat 40종: 004·006·007·012·018·019·034·036·037·039·057·063·064·076·081·089·098·103·106·112·122·123·127·133·165·181·183·190·224·234·235·249·249_UDFIBER·255·277·293 …) | 소재 꾸러미 swmat 으로 계산. 곡선 칸은 *DEFINE_CURVE 를 붙임. *DEFINE_TABLE 은 이음(속도·온도 표), *MAT_ADD_* 는 아직 |
| *HOURGLASS, *CONTROL_HOURGLASS | IHQ QM / IHQ QH |
| *CONTROL_TERMINATION · _TIMESTEP · _DYNAMIC_RELAXATION · _BULK_VISCOSITY · _ENERGY · _SHELL | ENDTIM ENDCYC / DTINIT TSSFAC DT2MS / NRCYCK DRTOL DRFCTR / Q1 Q2 / (늘 셈) / (읽기만) |
| *DEFINE_CURVE | LCID SIDR SFA SFO OFFA OFFO |
| *BOUNDARY_SPC_NODE·_SET, *BOUNDARY_SPC_SYMMETRY_PLANE(_SET), *BOUNDARY_PRESCRIBED_MOTION_NODE·_SET | DOF, 대칭면 점·법선·TOL, DOF VAD LCID SF DEATH BIRTH |
| *LOAD_NODE_POINT·_SET, *LOAD_SEGMENT(_SET), *LOAD_SHELL_ELEMENT·_SET, *LOAD_BODY_X·Y·Z | DOF LCID SF / LCID SF AT |
| *DAMPING_GLOBAL, *DAMPING_PART_MASS(_SET) | LCID VALDMP / PID LCID SF |
| *INITIAL_VELOCITY(_NODE·_GENERATION), *INITIAL_STRESS_SHELL·_SOLID, *INITIAL_STRAIN_SHELL | 속도·회전, 응력·EPS(LARGE 0·1) |
| *DATABASE_GLSTAT·_NODOUT·_HISTORY_NODE(_SET), *INTERFACE_SPRINGBACK_LSDYNA | 출력 간격·절점, dynain 쓰기(이방성 층은 이력 변수 1~3 = 섬유 방향 전역 벡터, 받는 쪽 *INCLUDE_STAMPED IORTHO=1) |
| *CONTACT_{AUTOMATIC_,FORMING_,(AUTOMATIC_/FORMING_)ONE_WAY_}SURFACE_TO_SURFACE, *CONTACT_{,AUTOMATIC_,FORMING_}NODES_TO_SURFACE, *CONTACT_(AUTOMATIC_)SINGLE_SURFACE (_ID 머리줄) | 카드 1 SSID MSID SSTYP(2·3·4, SINGLE 은 0=모든 파트) MSTYP(2·3) / 카드 2 FS FD DC VC VDC BT DT / 카드 3 SFS SFM SST MST SFST SFMT / 카드 A SOFT SOFSCL |
| *SW_CONTACT_FRICTION (우리 것) | 줄 1 CID LAW(COULOMB·EXPDECAY·TABLE·VISCOUS·HERSEY) TEMP(°C) / 줄 2 값(쉼표 또는 10칸): EXPDECAY μs μk dc · VISCOUS τ0 μ η h n Ea Tref · HERSEY μ0 a b η Ea Tref · TABLE 은 줄마다 μ v p T |
| *SW_CONTACT_COHESIVE (우리 것) | CID K TN TS GIC GIIC ETA TOL — 시작 때 TOL 안(0 이면 두께 오프셋+0.01 mm)에 있는 절점을 붙임, 쌍선형·Camanho–Dávila·BK |
| *CONSTRAINED_SPOTWELD(_ID) | N1 N2 SN SS N M TF (EP 안 씀) — 짝 운동학 묶음, r=(⟨fn⟩/SN)^N+(fs/SS)^M ≥ 1 또는 t ≥ TF 면 풂 → 닫힘 접촉 |
| *CONSTRAINED_TIED_NODES_FAILURE | NSID EPPF — 세트 안 같은 자리 절점끼리 묶고 붙은 요소 ε̄p ≥ EPPF 면 풂 |
| *SW_BREAK(_ID) (우리 것) | 1: ID TYPE(0 대칭면·1 짝) NSID BSID OPEN CRIT(1 FORCE 2 STRESS 3 PEEQ 4 VCCT 5 CTOD 6 CTOA) NREL AFTER(0 접촉·1 자유) / 2: NX NY NZ(열리는 방향) MU MAXREL AREA NAVG / 3: 기준 값(FORCE NF SF M P, STRESS SN SS M P, PEEQ EPS, VCCT GIC GIIC Q, CTOD CTOD DIST, CTOA ANGLE DIST) → release.csv·break.csv |
| *SW_SHELL_BENDING (우리 것) | 줄마다: PID BEND(폭 1 mm 당 굽힘 강성 N·mm, > 0) RT(비틀림 비율, 기본 0.5) — 그 파트 쉘은 층이 막만 받고 굽힘은 BEND 로 따로(직물·경화 전 프리프레그) |

## 접촉 메모
- 쉘 두께 오프셋: 닿는 거리 = slave 반두께 + master 반두께(SST·MST 가 있으면 그 값, SFST·SFMT 배율). 금형–프리프레그, 층–층(층마다 파트) 모두 같은 식.
- AUTOMATIC_SURFACE_TO_SURFACE·SINGLE_SURFACE 는 두 방향(대칭 벌칙), FORMING_·ONE_WAY_·NODES_TO_SURFACE 는 slave 절점 → master 면 한 방향.
- 벌칙: SOFT 0 = 0.1·SFS·SFM·K·A/대각 길이(K = 체적 탄성), SOFT 1 = SOFSCL·질량/Δt² 과 큰 것.
- 출력 rcforc.csv: time, contact, pass, n_contact, n_bond, n_broken, fx fy fz(slave 가 받는 합), fn, ft, area, p_mean, pen_max (glstat 간격).
- 정적 답(DR)은 접촉이 있으면 KE 비가 1e-9 근처에서 작은 떨림으로 멈추지 않을 수 있음 → DRTOL 1e-6 이면 힘 0.01 % 안.

| *INCLUDE_STAMPED(_PART·_SET·_MATRIX…) | swkey 가 옮긴 두께·층 응력·소성 변형률·변형률·섬유 각(Layer.angle 첫째)을 쉘 처음 값으로, 층 수 다르면 T 보간 |
| *ELEMENT_TSHELL, *SECTION_TSHELL(ELFORM 1; 다른 ELFORM 은 1 로 + 경고, TSHEAR 안 씀), *PART_COMPOSITE_TSHELL | 두꺼운 쉘(절점 1–4 아래, 5–8 위). dynain 에는 아직 응력 안 씀 |
| *MAT_RIGID(MAT_020: RO E PR, CMO 0·1 CON1 CON2), *BOUNDARY_PRESCRIBED_MOTION_RIGID(PID DOF 1–3·5–7 VAD 0·1·2 LCID SF DEATH BIRTH), *LOAD_RIGID_BODY(PID DOF 1–3·5–7 LCID SF), *CONSTRAINED_EXTRA_NODES_NODE/SET | 강체 금형·펀치(src/rigid.rs). CMO −1·±2·COUPLE·VID·CID·M1–M3 은 경고 뒤 안 씀. 강체 절점의 SPC·절점 지정 운동은 안 씀 |
