# 소재 모델·소재 카드 형식 기준 (12/25, 모든 해석 스레드 공통)

대표님 12/25: "나중에 리서치해서 찾으면 늦다. 기본으로 갖고 있어야 한다." → LS-DYNA *MAT_ 전체 목록([MAT_CATALOG.md](MAT_CATALOG.md))을 두고, 모델 정의·Rust 계산(MOD-019 swmat)·소재 카드를 이 저장소에 기본으로 둔다.

## 1. 두 가지 파일
| 무엇 | 위치 | 한 장 = | 주인 |
|---|---|---|---|
| 재료 모델(식) | `materials/models/<ID>.md` | *MAT_ 카드 하나(변수 목록·식·출처) | 소재 모델 스레드 |
| 소재 카드(값) | `materials/cards/<분류>/<카드ID>.toml` | CAD 소재 창의 소재 하나 | 소재 물성 스레드(분야별로 EOS·유동·전자기 스레드, 복합소재 스레드) |
| 계산(Rust) | `modules/MOD-019_swmat/` | 모델마다 응력 갱신 함수 | 소재 모델 스레드 |

## 2. 모델 ID 규칙
- LS-DYNA 번호 그대로 3자리: `MAT_024`. 같은 번호의 변형은 꼬리표: `MAT_077_H`, `MAT_077_O`, `MAT_072R3`.
- 덧붙이는 카드: `MAT_ADD_EROSION`, `MAT_ADD_DAMAGE_GISSMO`, `MAT_ADD_THERMAL_EXPANSION`.
- 상태 방정식: `EOS_001`(*EOS_LINEAR_POLYNOMIAL) … LS-DYNA *EOS_ 번호 그대로.
- 열 재료: `MAT_T01`(*MAT_THERMAL_ISOTROPIC) … LS-DYNA *MAT_THERMAL_ 번호.
- LS-DYNA 에 없는 것: `SW_###` — 000~009 시험 곡선 · 010~019 유체(EOS·유동·전자기 스레드) · 020~029 복합재 적층 · 030~039 전자기(EOS·유동·전자기 스레드) · 040~049 복합재 성형(투과율·직물 압축·수지 경화·프리프레그 전단, 복합소재 스레드) · 050~059 열·상변화 · 060~ 기타.
- 모델 파일 주인(겹치지 않게): 금속·고무·폼·폴리머·LS-DYNA 직물/프리프레그 성형 카드(034·234·235·249·293·277) = 소재 모델 스레드 / 복합재 파손·손상(054·058·138·261·262·215)·SW_040~049 = 복합소재 스레드 / EOS_·SW_010~019·SW_033~ = EOS·유동·전자기 스레드.
- 파일 이름 = `<ID>_<LS-DYNA 이름>.md` (이름의 공백은 `_`).

## 3. 모델 파일 머리(+++ TOML)
```toml
id = "MAT_036"
card = "*MAT_3-PARAMETER_BARLAT"
title = "한 줄 한국어 설명"
kind = "solid"        # solid | shell_only | beam | discrete | fluid | em | thermal | eos | addon | cohesive
status = "구현"        # 목록 | 정의 | 계획 | 구현 | 검증
version = "1.0"
refs = ["Barlat1989", "LSDYNA-V2"]       # references/REFERENCES.md 키
solvers = ["MOD-019"]                    # 계산하는 모듈
k_layout = [["MID","RO","E","PR","HR","P1","P2","ITER"], ...]   # .k 카드 줄 배치(8칸씩)
params = [ { name = "E", unit = "stress", desc = "영률", req = true, default = 0.0 }, ... ]
```
- **변수 이름 = LS-DYNA 변수 이름 그대로, 대문자**(RO, E, PR, SIGY, ETAN, R00, R45, R90, LCSS …). 우리 확장 변수는 desc 에 "SW 추가" 라고 적는다.
- 상태: 목록 = 번호만, 정의 = 변수·식 정리, 계획 = 계산 만들 차례, 구현 = Rust 계산 있음, 검증 = 정해·CalculiX 대조 통과.
- 본문: 식(원 논문 기준으로 새로 씀, 매뉴얼 글·표 옮겨 싣지 않음), 우리 확장, 판 이력.
- unit 이름: stress, density, ratio, rate(1/s), temperature(℃), length, energy, specific_heat, conductivity, curve, table, int, flag.

## 4. 소재 카드(값)
```toml
id = "AL-5182-O"
name = "알루미늄 5182-O 판재"
model = "MAT_036"
units = "mm-t-s-N-MPa"     # 기본. 다른 단위는 SI·mm-kg-ms 만
status = "문헌값"           # 시험값 | 문헌값 | 교재값 | 규격값 | 검토 전 | 가정
confidential = false        # 의뢰처 자료면 true → GitHub·홈페이지 금지, 카드는 대표님 PC 에만

[params]                    # 키 = 모델 params 이름 그대로
RO = 2.7e-9
E = 70000.0
PR = 0.33
M = 8.0
R00 = 0.94
R45 = 0.62
R90 = 0.81
HR = 3.0

[curve.LCID]                # 곡선 이름 = 그 곡선을 받는 모델 변수 이름
eps = [0.0, 0.05, 0.1]      # 유효 소성 변형률(로그)
sig = [130.0, 220.0, 260.0] # 참 응력 MPa

[table.LCSS]                # 온도·속도별 여러 곡선(*DEFINE_TABLE 과 같은 뜻)
axis = "RATE"               # "RATE"(1/s) | "T"(℃) | "SPEED"(mm/s, 시험 속도 묶음) | "SHEAR"(°)
values = [0.001, 1.0, 100.0]
# 이어서 [curve.LCSS_1] [curve.LCSS_2] [curve.LCSS_3] 순서
# 변수 표: 곡선 대신 values 와 길이가 같은 변수별 배열을 둘 수도 있음(단위 셀 카드 [table.SHEAR] EA = […] 식) → swmat Card::at("SHEAR", γ)

[curve.FLD]                 # 성형 한계: 로그 변형률 e2(부) → e1(주). swmat 는 LCFLD(039)·FLDCID(190) 이름도 같은 곡선으로 받음
e2 = [-0.2, 0.0, 0.2]
e1 = [0.35, 0.22, 0.30]

[flc]                       # 시험 FLC 자료(materials/flc/<id>.toml)를 고를 때. 카드 안 [curve.FLD] 보다 앞섬
use = "<id>"                # materials/flc 파일 id
pick = "T"                  # "T"(묶음 온도 표 그대로 [table.FLD]) | "20" 같은 값 하나(그 곡선만 [curve.FLD])

[contact]                   # CONDITIONS.md: FS FD DC VC
[damping]                   # CONDITIONS.md: ALPHA BETA ZETA ETA

[props]                     # 모델 밖 일반 물성(읽기만, 검사 안 함)
RM = 275.0                  # 인장강도 MPa
A = 26.0                    # 연신율 %
# HARD = "HB 70", TMELT = 638.0 (℃)

[thermal]                   # *MAT_THERMAL_ISOTROPIC 이름 그대로
TC = 120.0                  # 열전도율 W/m·K
HC = 900.0                  # 비열 J/kg·K

[expansion]                 # *MAT_ADD_THERMAL_EXPANSION
ALPHA = 2.4e-5              # 1/K
# 직교 이방(복합재): ALPHA = a 방향, ALPHA_B·ALPHA_C = b·c 방향 (R17 LCIDY·LCIDZ 상수 곡선 × MULTY·MULTZ 에 해당)

[pair]                      # 복합재: 성형용(경화 전) ↔ 구조용(경화 후) 짝 (COMPOSITE_STAGES.md)
stage = "forming"           # forming | curing | structural (카드 맨 위 stage = 로 써도 같음)
structural = "CFRP-IM7-8552-UD"   # 짝 카드 id — 성형 카드는 structural, 구조 카드는 forming. 짝 없으면 빈칸
carry = ["fiber_dir", "thickness", "shear_angle"]   # 넘길 것: fiber_dir·thickness·shear_angle·cure·stress

[source]
kind = "문헌"               # 시험 | 문헌 | 규격 | 가정
refs = ["..."]
note = "값을 어디서 어떻게 옮겼는지"
estimated = ["K", "N", "curve.LCID"]   # 규격·문헌값에서 식으로 추정한 칸(식은 note 에)
condition = "실온, 준정적, 압연 방향 0°"

[history]
"2026-12-25" = "첫 카드"
```
- 배열 변수(Ogden MU·ALPHA 등)는 TOML 배열.
- 곡선 하나로 충분한 변수(LCSS·LCID·HLCID 등)에 곡선을 주면 `[curve.<변수>]`, 여러 곡선이면 `[table.<변수>]`.
- `swcae export <저장소> <카드> k` 는 k_layout 에 있는 곡선·표 변수를 `*DEFINE_CURVE`·`*DEFINE_TABLE`(번호 100, 200 …)로 함께 내고 그 번호를 칸에 넣는다. `axis = "T"` 표는 `*SW_TEMPERATURE_TABLE` 줄도 붙인다(swform 이 온도 표로 읽음). k_layout 에 없는 이름(예: `[table.LCID_SLOW]`)은 내지 않는다 — 바꿔 쓰려면 그 표를 LCID 로 옮긴다.
- 의뢰처 소재(confidential = true)는 공개 저장소·홈페이지에 올리지 않는다.
- 복합재 [pair]: 짝 카드의 값은 출처가 있는 것만, 없으면 빈칸. 넘기는 계산은 swmat::carry(take → apply_state·apply_card). 모델 파일 머리에도 stage = "forming" | "curing" | "structural" 을 적는다.

## 5. Rust 계산 약속 (MOD-019 swmat)
(MOD-015 = swflow3d, MOD-017 = swprop(EOS·유체·전자기 물성 함수). 상태 방정식은 `swprop::eos::Eos::from_card` 를 부른다.)
- `swmat::Model::from_card(model_id, params, curves)` → 모델 하나. 없는 모델 ID 는 "목록에 있지만 계산 없음 — status" 오류를 돌려 준다.
- 응력 갱신: `update(&self, st: &mut State, deps: [f64; 6], dt) -> [f64; 6]` (3D, 회전 보정된 변형률 증분, Voigt 11 22 33 12 23 13, 공학 전단 γ). 쉘은 `update_ps`(σ33 = 0).
- 큰 변형 솔버(swnl)는 로그 변형률 증분 + Kirchhoff 응력으로 같은 함수를 부른다.
- 상태 변수 = `State { eps_p, alpha[6], d, t, extra[..] }` (유효 소성 변형률, 뒷응력, 손상, 온도).
