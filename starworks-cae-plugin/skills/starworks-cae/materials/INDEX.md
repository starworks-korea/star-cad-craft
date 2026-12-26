# 소재 색인 (swcae index 가 자동으로 만듦 — 손으로 고치지 말 것)

## 재료 모델
| id | LS-DYNA 카드 | 이름 | 종류 | 상태 | 쓰는 모듈 | 파일 |
|---|---|---|---|---|---|---|
| EOS_001 | *EOS_LINEAR_POLYNOMIAL | 선형 다항식 EOS — 공기(감마 법칙)·물·일반 체적 탄성 | eos | 검증 | MOD-017 | [EOS_001_LINEAR_POLYNOMIAL.md](models/EOS_001_LINEAR_POLYNOMIAL.md) |
| EOS_002 | *EOS_JWL | JWL — 폭약 연소 생성물 팽창(폭풍·파편, MAT_008 고폭약 연소와 짝) | eos | 구현 | MOD-017 | [EOS_002_JWL.md](models/EOS_002_JWL.md) |
| EOS_004 | *EOS_GRUNEISEN | Mie–Grüneisen (충격 Hugoniot Us = C + S1 up …) — 금속·수지·물 충격파·고속 충돌 | eos | 검증 | MOD-017 | [EOS_004_GRUNEISEN.md](models/EOS_004_GRUNEISEN.md) |
| EOS_008 | *EOS_TABULATED_COMPACTION | 표 압밀 EOS — 다공질(흙·폼·분말·코어재) 다짐, 되돌이 기울기 K | eos | 구현 | MOD-017 | [EOS_008_TABULATED_COMPACTION.md](models/EOS_008_TABULATED_COMPACTION.md) |
| EOS_009 | *EOS_TABULATED | 표 EOS — 측정·SESAME 등 표를 그대로 (p = C(εV) + γT(εV)E) | eos | 구현 | MOD-017 | [EOS_009_TABULATED.md](models/EOS_009_TABULATED.md) |
| EOS_012 | *EOS_IDEAL_GAS | 이상 기체 — cv·cp 가 온도의 1·2차 (공기·폭풍파·에어백·충격관) | eos | 검증 | MOD-017 | [EOS_012_IDEAL_GAS.md](models/EOS_012_IDEAL_GAS.md) |
| EOS_019 | *EOS_MURNAGHAN | Murnaghan (Tait 꼴) — 약압축 물·액체 (SPH·ALE 물 튀김·슬로싱·수중 충격 가벼운 쪽) | eos | 검증 | MOD-017 | [EOS_019_MURNAGHAN.md](models/EOS_019_MURNAGHAN.md) |
| MAT_001 | *MAT_ELASTIC | 등방 선형 탄성 | solid | 구현 | MOD-001, MOD-004, MOD-005, MOD-006, MOD-019 | [MAT_001_ELASTIC.md](models/MAT_001_ELASTIC.md) |
| MAT_002 | *MAT_ORTHOTROPIC_ELASTIC | 직교 이방성 선형 탄성 (복합재 한 장·직물) | solid | 검증 | MOD-012, MOD-019 | [MAT_002_ORTHOTROPIC_ELASTIC.md](models/MAT_002_ORTHOTROPIC_ELASTIC.md) |
| MAT_003 | *MAT_PLASTIC_KINEMATIC | 이선형 탄소성 — 이동·등방 혼합 경화(BETA) + Cowper–Symonds 속도 | solid | 검증 | MOD-019 | [MAT_003_PLASTIC_KINEMATIC.md](models/MAT_003_PLASTIC_KINEMATIC.md) |
| MAT_004 | *MAT_ELASTIC_PLASTIC_THERMAL | 온도 표(T1..T8)로 E·ν·α·σy·Et 가 바뀌는 J2 소성 | solid_shell | 검증 | MOD-019 | [MAT_004_ELASTIC_PLASTIC_THERMAL.md](models/MAT_004_ELASTIC_PLASTIC_THERMAL.md) |
| MAT_005 | *MAT_SOIL_AND_FOAM | 흙·폼: 압력–부피 변형률 곡선 + 압력 의존 편차 항복(완전 소성) | solid | 검증 | MOD-019 | [MAT_005_SOIL_AND_FOAM.md](models/MAT_005_SOIL_AND_FOAM.md) |
| MAT_006 | *MAT_VISCOELASTIC | 선형 점탄성 G(t) = GI + (G0 − GI)e^{−βt}, 부피 탄성 | solid | 검증 | MOD-019 | [MAT_006_VISCOELASTIC.md](models/MAT_006_VISCOELASTIC.md) |
| MAT_007 | *MAT_BLATZ-KO_RUBBER | Blatz–Ko 고무(ν = 0.25 고정, 폼 고무) | solid | 검증 | MOD-019 | [MAT_007_BLATZ-KO_RUBBER.md](models/MAT_007_BLATZ-KO_RUBBER.md) |
| MAT_012 | *MAT_ISOTROPIC_ELASTIC_PLASTIC | 단순 이선형 등방 경화(G·BULK 입력) | solid | 검증 | MOD-019 | [MAT_012_ISOTROPIC_ELASTIC_PLASTIC.md](models/MAT_012_ISOTROPIC_ELASTIC_PLASTIC.md) |
| MAT_014 | *MAT_SOIL_AND_FOAM_FAILURE | MAT_005 + 당김 끊김(PC 에 닿으면 그 뒤 당김 0) | solid | 검증 | MOD-019 | [MAT_014_SOIL_AND_FOAM_FAILURE.md](models/MAT_014_SOIL_AND_FOAM_FAILURE.md) |
| MAT_015 | *MAT_JOHNSON_COOK | Johnson–Cook 경화·파단(속도·온도) | solid | 검증 | MOD-004, MOD-019 | [MAT_015_JOHNSON_COOK.md](models/MAT_015_JOHNSON_COOK.md) |
| MAT_018 | *MAT_POWER_LAW_PLASTICITY | 멱법칙 경화 σy = K(ε0 + ε̄p)ᴺ + Cowper–Symonds | solid | 검증 | MOD-019 | [MAT_018_POWER_LAW_PLASTICITY.md](models/MAT_018_POWER_LAW_PLASTICITY.md) |
| MAT_019 | *MAT_STRAIN_RATE_DEPENDENT_PLASTICITY | 속도에 따라 항복 응력이 바뀌는 등방 소성(속도 곡선) | solid_shell | 검증 | MOD-019, MOD-013 | [MAT_019_STRAIN_RATE_DEPENDENT_PLASTICITY.md](models/MAT_019_STRAIN_RATE_DEPENDENT_PLASTICITY.md) |
| MAT_020 | *MAT_RIGID | 강체(금형·프레스·치구) | solid | 계획 | MOD-004 | [MAT_020_RIGID.md](models/MAT_020_RIGID.md) |
| MAT_024 | *MAT_PIECEWISE_LINEAR_PLASTICITY | J2 탄소성 — 표 경화(구간 선형)·변형률 속도 | solid | 검증 | MOD-001, MOD-004, MOD-019 | [MAT_024_PIECEWISE_LINEAR_PLASTICITY.md](models/MAT_024_PIECEWISE_LINEAR_PLASTICITY.md) |
| MAT_026 | *MAT_HONEYCOMB | 허니콤: 다 눌리기 전 성분별 곡선 자름(직교·무결합) → 다 눌린 뒤 등방 탄소성 | solid | 검증 | MOD-019 | [MAT_026_HONEYCOMB.md](models/MAT_026_HONEYCOMB.md) |
| MAT_027 | *MAT_MOONEY-RIVLIN_RUBBER | Mooney-Rivlin 고무(2 상수, 거의 비압축) | solid | 계획 | MOD-004 | [MAT_027_MOONEY-RIVLIN_RUBBER.md](models/MAT_027_MOONEY-RIVLIN_RUBBER.md) |
| MAT_034M | *MAT_FABRIC_MAP | 직물 응력 맵(2축 표 PXX·PYY·SXY, 온도 T1~T8) 막 + 압착 | shell | 검증 | MOD-019 | [MAT_034M_FABRIC_MAP.md](models/MAT_034M_FABRIC_MAP.md) |
| MAT_034 | *MAT_FABRIC | 직물 막(직교, 압축 지움 CSE) — 쉘·막 전용 | shell_only | 검증 | MOD-019 | [MAT_034_FABRIC.md](models/MAT_034_FABRIC.md) |
| MAT_036 | *MAT_3-PARAMETER_BARLAT | Barlat 89 판재 이방 소성(r00·r45·r90, 지수 M) — 쉘 전용 | shell_only | 검증 | MOD-019 | [MAT_036_3-PARAMETER_BARLAT.md](models/MAT_036_3-PARAMETER_BARLAT.md) |
| MAT_037 | *MAT_TRANSVERSELY_ANISOTROPIC_ELASTIC_PLASTIC | Hill 48 횡이방 판재(평균 r 값 R 하나) — 쉘 전용 | shell_only | 검증 | MOD-019 | [MAT_037_TRANSVERSELY_ANISOTROPIC_ELASTIC_PLASTIC.md](models/MAT_037_TRANSVERSELY_ANISOTROPIC_ELASTIC_PLASTIC.md) |
| MAT_039 | *MAT_FLD_TRANSVERSELY_ANISOTROPIC | 횡이방 판재 소성(Hill, 평균 r) + 성형 한계(FLD) 지수 | shell | 검증 | MOD-019 | [MAT_039_FLD_TRANSVERSELY_ANISOTROPIC.md](models/MAT_039_FLD_TRANSVERSELY_ANISOTROPIC.md) |
| MAT_053 | *MAT_CLOSED_CELL_FOAM | 닫힌 셀 폼: 골격(주응력 크기 자름) + 갇힌 공기압 | solid | 검증 | MOD-019 | [MAT_053_CLOSED_CELL_FOAM.md](models/MAT_053_CLOSED_CELL_FOAM.md) |
| MAT_054 | *MAT_ENHANCED_COMPOSITE_DAMAGE | 복합재 쉘 손상(Chang–Chang 판정 + 파손 뒤 강성 저하) — 충돌·파단 | shell_only | 정의 | swcomp | [MAT_054_ENHANCED_COMPOSITE_DAMAGE.md](models/MAT_054_ENHANCED_COMPOSITE_DAMAGE.md) |
| MAT_057 | *MAT_LOW_DENSITY_FOAM | 저밀도 폼: 주 방향마다 압축 공칭 응력 곡선, 당김 자름 | solid | 검증 | MOD-019, MOD-013 | [MAT_057_LOW_DENSITY_FOAM.md](models/MAT_057_LOW_DENSITY_FOAM.md) |
| MAT_063 | *MAT_CRUSHABLE_FOAM | 깨지는 폼: 부피 압축 변형률에 따른 항복, 당김 잘라냄 | solid | 검증 | MOD-019 | [MAT_063_CRUSHABLE_FOAM.md](models/MAT_063_CRUSHABLE_FOAM.md) |
| MAT_064 | *MAT_RATE_SENSITIVE_POWERLAW_PLASTICITY | 속도 민감 멱법칙 소성 σ = K εᴹ ε̇ᴺ | solid_shell | 검증 | MOD-019, MOD-013 | [MAT_064_RATE_SENSITIVE_POWERLAW_PLASTICITY.md](models/MAT_064_RATE_SENSITIVE_POWERLAW_PLASTICITY.md) |
| MAT_076 | *MAT_GENERAL_VISCOELASTIC | 일반 선형 점탄성: 프로니 G·K 여러 항 + WLF 시간–온도 이동 | solid_shell | 검증 | MOD-019 | [MAT_076_GENERAL_VISCOELASTIC.md](models/MAT_076_GENERAL_VISCOELASTIC.md) |
| MAT_077_H | *MAT_HYPERELASTIC_RUBBER | 다항식 초탄성 고무 (Neo-Hooke·Mooney·Yeoh 를 한 카드로) | solid | 구현 | MOD-004 | [MAT_077_H_HYPERELASTIC_RUBBER.md](models/MAT_077_H_HYPERELASTIC_RUBBER.md) |
| MAT_077_O | *MAT_OGDEN_RUBBER | Ogden 고무(N 항) | solid | 구현 | MOD-004 | [MAT_077_O_OGDEN_RUBBER.md](models/MAT_077_O_OGDEN_RUBBER.md) |
| MAT_081 | *MAT_PLASTICITY_WITH_DAMAGE | 구간 선형 소성 + 선형 연화 손상(EPPF→EPPFR), 082 도 같은 식(등방) | solid_shell | 검증 | MOD-019, MOD-013 | [MAT_081_PLASTICITY_WITH_DAMAGE.md](models/MAT_081_PLASTICITY_WITH_DAMAGE.md) |
| MAT_082 | *MAT_PLASTICITY_WITH_DAMAGE_ORTHO | 081 과 같은 경화·손상(직교 손상은 아직 등방 식으로 풂) | solid_shell | 구현 | MOD-019, MOD-013 | [MAT_082_PLASTICITY_WITH_DAMAGE_ORTHO.md](models/MAT_082_PLASTICITY_WITH_DAMAGE_ORTHO.md) |
| MAT_089 | *MAT_PLASTICITY_POLYMER | 폴리머 소성(LCSS 곡선·LCSR 속도 배율) | solid_shell | 검증 | MOD-019, MOD-013 | [MAT_089_PLASTICITY_POLYMER.md](models/MAT_089_PLASTICITY_POLYMER.md) |
| MAT_098 | *MAT_SIMPLIFIED_JOHNSON_COOK | 온도 없는 Johnson–Cook (A + Bεⁿ)(1 + C ln ε̇*) + 최대 응력·파단 | solid | 검증 | MOD-019 | [MAT_098_SIMPLIFIED_JOHNSON_COOK.md](models/MAT_098_SIMPLIFIED_JOHNSON_COOK.md) |
| MAT_103 | *MAT_ANISOTROPIC_VISCOPLASTIC | Voce 두 항 등방 + Armstrong–Frederick 이동 + 점성 덧셈, 쉘은 Hill R 값 | solid_shell | 검증 | MOD-019, MOD-013 | [MAT_103_ANISOTROPIC_VISCOPLASTIC.md](models/MAT_103_ANISOTROPIC_VISCOPLASTIC.md) |
| MAT_106 | *MAT_ELASTIC_VISCOPLASTIC_THERMAL | 온도 곡선 E·ν·σy·α + Voce 두 항·AF 이동 경화·Cowper–Symonds | solid_shell | 검증 | MOD-019 | [MAT_106_ELASTIC_VISCOPLASTIC_THERMAL.md](models/MAT_106_ELASTIC_VISCOPLASTIC_THERMAL.md) |
| MAT_107 | *MAT_MODIFIED_JOHNSON_COOK | 수정 Johnson–Cook(Voce 더함)·Zerilli–Armstrong 경화 + 확장 JC·Cockcroft–Latham 손상 | solid_shell | 검증 | MOD-019 | [MAT_107_MODIFIED_JOHNSON_COOK.md](models/MAT_107_MODIFIED_JOHNSON_COOK.md) |
| MAT_112 | *MAT_FINITE_ELASTIC_STRAIN_PLASTICITY | 큰 탄성 변형 소성(재료 점은 024 반환, 솔버가 로그 변형률로) | solid | 검증 | MOD-019, MOD-013 | [MAT_112_FINITE_ELASTIC_STRAIN_PLASTICITY.md](models/MAT_112_FINITE_ELASTIC_STRAIN_PLASTICITY.md) |
| MAT_120 | *MAT_GURSON | Gurson–Tvergaard–Needleman 빈 구멍 성장 소성·핵 생성·합침 파단 | solid | 검증 | MOD-019 | [MAT_120_GURSON.md](models/MAT_120_GURSON.md) |
| MAT_122_3D | *MAT_HILL_3R_3D | 고체 Hill 48 직교 이방 소성(F G H L M N) + 직교 이방 탄성 | solid | 검증 | MOD-019 | [MAT_122_3D_HILL_3R_3D.md](models/MAT_122_3D_HILL_3R_3D.md) |
| MAT_122 | *MAT_HILL_3R | Hill 48 판재(r00·r45·r90) — 쉘 전용 | shell_only | 검증 | MOD-019 | [MAT_122_HILL_3R.md](models/MAT_122_HILL_3R.md) |
| MAT_122_TABULATED | *MAT_HILL_3R_TABULATED | Hill 48 판재(r 값 3개) + 0° 경화 곡선 LC00 — 쉘 | shell_only | 구현 | MOD-019 | [MAT_122_TABULATED_HILL_3R_TABULATED.md](models/MAT_122_TABULATED_HILL_3R_TABULATED.md) |
| MAT_123 | *MAT_MODIFIED_PIECEWISE_LINEAR_PLASTICITY | MAT_024 + 판 두께 줄임·큰 주 변형률 파단 | solid_shell | 검증 | MOD-019, MOD-013 | [MAT_123_MODIFIED_PIECEWISE_LINEAR_PLASTICITY.md](models/MAT_123_MODIFIED_PIECEWISE_LINEAR_PLASTICITY.md) |
| MAT_125 | *MAT_KINEMATIC_HARDENING_TRANSVERSELY_ANISOTROPIC | Yoshida–Uemori 두 면 이동 경화(바우싱거·스프링백) + Hill 수직 이방 R̄ + 탄성 계수 줄어듦 | shell_only | 구현 | MOD-019 | [MAT_125_KINEMATIC_HARDENING_TRANSVERSELY_ANISOTROPIC.md](models/MAT_125_KINEMATIC_HARDENING_TRANSVERSELY_ANISOTROPIC.md) |
| MAT_127 | *MAT_ARRUDA_BOYCE_RUBBER | Arruda–Boyce 8사슬 고무(급수 5항) | solid | 검증 | MOD-019 | [MAT_127_ARRUDA_BOYCE_RUBBER.md](models/MAT_127_ARRUDA_BOYCE_RUBBER.md) |
| MAT_133 | *MAT_BARLAT_YLD2000 | Barlat YLD2000-2d 판재 이방 항복(α1..α8) | shell | 검증 | MOD-019 | [MAT_133_BARLAT_YLD2000.md](models/MAT_133_BARLAT_YLD2000.md) |
| MAT_138 | *MAT_COHESIVE_MIXED_MODE | 응집 요소 혼합 모드 이선형(층간 박리·접착층) — Camanho–Dávila | cohesive | 정의 | swcomp | [MAT_138_COHESIVE_MIXED_MODE.md](models/MAT_138_COHESIVE_MIXED_MODE.md) |
| MAT_165 | *MAT_PLASTIC_NONLINEAR_KINEMATIC | Armstrong–Frederick 비선형 이동 경화 + 선형 등방(되풀이 하중·스프링백) | solid | 검증 | MOD-019 | [MAT_165_PLASTIC_NONLINEAR_KINEMATIC.md](models/MAT_165_PLASTIC_NONLINEAR_KINEMATIC.md) |
| MAT_181 | *MAT_SIMPLIFIED_RUBBER/FOAM | 시험 단축 곡선 하나로 쓰는 고무(주 늘음비 분리형, 콜링 되풀이) | solid | 검증 | MOD-019, MOD-013 | [MAT_181_SIMPLIFIED_RUBBER.md](models/MAT_181_SIMPLIFIED_RUBBER.md) |
| MAT_183 | *MAT_SIMPLIFIED_RUBBER_WITH_DAMAGE | 시험 곡선 고무 + 되돌림 손상(손상은 아직, 181 과 같은 탄성) | solid | 구현 | MOD-019, MOD-013 | [MAT_183_SIMPLIFIED_RUBBER_WITH_DAMAGE.md](models/MAT_183_SIMPLIFIED_RUBBER_WITH_DAMAGE.md) |
| MAT_190 | *MAT_FLD_3-PARAMETER_BARLAT | Barlat 89 판재 이방 + 성형 한계(FLD) 지수 | shell | 검증 | MOD-019 | [MAT_190_FLD_3-PARAMETER_BARLAT.md](models/MAT_190_FLD_3-PARAMETER_BARLAT.md) |
| MAT_214 | *MAT_DRY_FABRIC | 건식 직물(아라미드·유리·탄소 프리폼) 막: 날실·씨실 따로 조각 선 + 전단 3구간 + 속도 배율 | shell | 검증 | MOD-019 | [MAT_214_DRY_FABRIC.md](models/MAT_214_DRY_FABRIC.md) |
| MAT_224 | *MAT_TABULATED_JOHNSON_COOK | 표 Johnson–Cook: 속도·온도 표 경화 + 단열 발열 + 삼축도·속도·온도 파단 누적 | solid_shell | 검증 | MOD-019, MOD-013 | [MAT_224_TABULATED_JOHNSON_COOK.md](models/MAT_224_TABULATED_JOHNSON_COOK.md) |
| MAT_234 | *MAT_VISCOELASTIC_LOOSE_FABRIC | 느슨한 직물(건식 프리폼·에어백) 막: 실 3요소 점탄성 + 잠김 계수 α + 실 파괴 | shell | 검증 | MOD-019 | [MAT_234_VISCOELASTIC_LOOSE_FABRIC.md](models/MAT_234_VISCOELASTIC_LOOSE_FABRIC.md) |
| MAT_235 | *MAT_MICROMECHANICS_DRY_FABRIC | 건식 직물 미시역학(RTM·인퓨전 프리폼) 막: 실 강성 + 깎음 μ(θ) + 물결 각 + 실 파괴 + 점성 | shell | 검증 | MOD-019 | [MAT_235_MICROMECHANICS_DRY_FABRIC.md](models/MAT_235_MICROMECHANICS_DRY_FABRIC.md) |
| MAT_249_CRASH | *MAT_REINFORCED_THERMOPLASTIC_CRASH | 강화 열가소·복합재 구조·충돌(경화·굳은 뒤): MAT_249 꼴 + 섬유·기지 손상 + 섬유 점성 + 성형 섬유 방향 이어받기(IHIS) | solid | 검증 | MOD-019 | [MAT_249_CRASH_REINFORCED_THERMOPLASTIC_CRASH.md](models/MAT_249_CRASH_REINFORCED_THERMOPLASTIC_CRASH.md) |
| MAT_249 | *MAT_REINFORCED_THERMOPLASTIC | 열가소·프리프레그 성형(경화 전·녹은 상태): 기지 J2 + 섬유 최대 3묶음 f(λ) + 섬유 사이 전단(METH, NCF 스티치) | solid | 검증 | MOD-019 | [MAT_249_REINFORCED_THERMOPLASTIC.md](models/MAT_249_REINFORCED_THERMOPLASTIC.md) |
| MAT_249_UDFIBER | *MAT_REINFORCED_THERMOPLASTIC_UDFIBER | UD 테이프 성형: 기지 + 섬유 인장·압축(KAP)·면내 전단 G | shell | 검증 | MOD-019, MOD-013 | [MAT_249_UDFIBER.md](models/MAT_249_UDFIBER.md) |
| MAT_255 | *MAT_PIECEWISE_LINEAR_PLASTIC_THERMAL | 온도별 경화 곡선 표(TABIDT)·열팽창 곡선 | solid_shell | 검증 | MOD-019 | [MAT_255_PIECEWISE_LINEAR_PLASTIC_THERMAL.md](models/MAT_255_PIECEWISE_LINEAR_PLASTIC_THERMAL.md) |
| MAT_277 | *MAT_ADHESIVE_CURING_VISCOELASTIC | 경화하는 수지·접착제: Kamal 경화식 + WLF + 프로니 점탄성 + 화학 수축 | solid | 검증 | MOD-019 | [MAT_277_ADHESIVE_CURING_VISCOELASTIC.md](models/MAT_277_ADHESIVE_CURING_VISCOELASTIC.md) |
| MAT_293 | *MAT_COMPRF | 프리프레그 성형(COMPRF): 섬유 두 묶음 인장 ET·압축 EC + 전단 다항식 + 기지 | solid | 검증 | MOD-019 | [MAT_293_COMPRF.md](models/MAT_293_COMPRF.md) |
| MAT_ADD_CHEM_SHRINKAGE | *MAT_ADD_CHEM_SHRINKAGE | 덧붙임: 화학 수축 변형률(온도 곡선) | add | 검증 | MOD-019 | [MAT_ADD_CHEM_SHRINKAGE.md](models/MAT_ADD_CHEM_SHRINKAGE.md) |
| MAT_ADD_DAMAGE_DIEM | *MAT_ADD_DAMAGE_DIEM | 손상 시작·진전(연성·전단 기준, 소성 변위 기반 선형·지수 진전) | add | 검증 | MOD-019 | [MAT_ADD_DAMAGE_DIEM.md](models/MAT_ADD_DAMAGE_DIEM.md) |
| MAT_ADD_DAMAGE_GISSMO | *MAT_ADD_DAMAGE_GISSMO | GISSMO 손상 누적·불안정·응력 깎음(어떤 소성 모델에도 덧붙임) | add | 검증 | MOD-019 | [MAT_ADD_DAMAGE_GISSMO.md](models/MAT_ADD_DAMAGE_GISSMO.md) |
| MAT_ADD_EROSION | *MAT_ADD_EROSION | 파단 조건 덧붙임(요소 삭제) | addon | 구현 | MOD-004, MOD-019 | [MAT_ADD_EROSION.md](models/MAT_ADD_EROSION.md) |
| MAT_ADD_PERMEABILITY | *MAT_ADD_PERMEABILITY | 덧붙임: 투과율(다공질 수지 채움·압밀) | add | 검증 | MOD-019 | [MAT_ADD_PERMEABILITY.md](models/MAT_ADD_PERMEABILITY.md) |
| MAT_ADD_THERMAL_EXPANSION | *MAT_ADD_THERMAL_EXPANSION | 열팽창 덧붙임(등방·방향별 α, 온도 곡선, 할선 TREF) | addon | 검증 | MOD-019 | [MAT_ADD_THERMAL_EXPANSION.md](models/MAT_ADD_THERMAL_EXPANSION.md) |
| SW_001 | *MAT_SW_001_TEST_CURVE | 시험기 곡선 직접(우리 인장시험기 csv → 자동 맞춤) | solid | 계획 | MOD-004 | [SW_001_TEST_CURVE.md](models/SW_001_TEST_CURVE.md) |
| SW_010 | *MAT_SW_010_VISCOSITY | 유체 점도 — Newton·Cross·Carreau·멱법칙 + 온도 이동(Arrhenius·WLF) | fluid | 구현 | MOD-002, MOD-003 | [SW_010_VISCOSITY.md](models/SW_010_VISCOSITY.md) |
| SW_011 | *SW_011_CROSS_WLF | 사출 수지 점도 Cross-WLF (Moldflow 7상수 꼴, 압력 의존 T*) — 쉘 사출·3D 사출 기본 | fluid | 구현 | MOD-017 | [SW_011_CROSS_WLF.md](models/SW_011_CROSS_WLF.md) |
| SW_012 | *SW_012_TAIT_PVT | 수지 pvT 두 영역 수정 Tait (결정성·비결정성, 수축·보압) | fluid | 구현 | MOD-017 | [SW_012_TAIT_PVT.md](models/SW_012_TAIT_PVT.md) |
| SW_013 | *SW_013_GAS_SUTHERLAND | 이상 기체 + Sutherland 점도 (공기·질소·연소 가스, 유동·열 공용) | fluid | 구현 | MOD-017 | [SW_013_GAS_SUTHERLAND.md](models/SW_013_GAS_SUTHERLAND.md) |
| SW_014 | *SW_014_REACTION_1STEP | 한 단계 연소 반응 (Arrhenius, Westbrook–Dryer 꼴) — 연소 유동 기본 | fluid | 구현 | MOD-017 | [SW_014_REACTION_1STEP.md](models/SW_014_REACTION_1STEP.md) |
| SW_020 | *SW_UD_LAMINA | 일방향(UD) 프리프레그 한 장: MAT_002 탄성 + 강도 5~8개 + 장 두께 (파손 지수용) | solid | 구현 | MOD-012 | [SW_020_UD_LAMINA.md](models/SW_020_UD_LAMINA.md) |
| SW_021 | *SW_CONSTITUENT | 구성재(섬유·수지) 물성 — 혼합 법칙·Halpin–Tsai 로 한 장(SW_020) 물성을 만드는 재료 | solid | 구현 | swcomp | [SW_021_CONSTITUENT.md](models/SW_021_CONSTITUENT.md) |
| SW_030 |  | 선형 전자기 물성 (비유전율·전도율·비투자율) | emem | 구현 | MOD-007, MOD-017 | [SW_030_EM_LINEAR.md](models/SW_030_EM_LINEAR.md) |
| SW_031 |  | 비선형 연자성체 B-H 표 (강판·전기강판·페라이트) | emem | 구현 | MOD-007 | [SW_031_EM_BH_TABLE.md](models/SW_031_EM_BH_TABLE.md) |
| SW_032 |  | 영구자석 직선 감자 모델 (잔류 자속 밀도·회복 투자율·자화 방향) | emem | 구현 | MOD-007, MOD-017 | [SW_032_EM_PERMANENT_MAGNET.md](models/SW_032_EM_PERMANENT_MAGNET.md) |
| SW_033 | *SW_033_EM_CORE_LOSS | 철손 (Bertotti 3항: 히스테리시스·와전류·이상 손실) — 모터·변압기 강판 | em | 구현 | MOD-017 | [SW_033_EM_CORE_LOSS.md](models/SW_033_EM_CORE_LOSS.md) |
| SW_035 | *SW_035_EM_ORTHOTROPIC | 직교 이방성 전도율·유전율 (CFRP·적층판: 섬유 방향 σ1 ≫ σ2, σ3) | em | 정의 | MOD-017 | [SW_035_EM_ORTHOTROPIC.md](models/SW_035_EM_ORTHOTROPIC.md) |
| SW_040 | *SW_PERMEABILITY | 직물·예비성형체 투과율 K1·K2·K3 (Darcy, 섬유 체적률 함수) — RTM·인퓨전 충전 해석 | fluid | 구현 | swcomp | [SW_040_PERMEABILITY.md](models/SW_040_PERMEABILITY.md) |
| SW_041 | *SW_PREFORM_COMPACTION | 직물·프리프레그 두께 방향 압축 — 압력과 섬유 체적률 (RTM 금형 닫힘·인퓨전 진공·PCM 가압) | solid | 구현 | swcomp | [SW_041_PREFORM_COMPACTION.md](models/SW_041_PREFORM_COMPACTION.md) |
| SW_042 | *SW_RESIN_CURE_VISCOSITY | 열경화 수지 경화 반응(Kamal–Sourour+확산)·유리 전이(DiBenedetto)·점도(Castro–Macosko) — RTM·인퓨전·PCM·오토클레이브 | fluid | 구현 | swcomp | [SW_042_RESIN_CURE_VISCOSITY.md](models/SW_042_RESIN_CURE_VISCOSITY.md) |
| SW_043 | *SW_PREPREG_FORMING | 프리프레그·직물 성형 거동 — 면내 전단(피처 프레임)·잠김 각·굽힘·층간/금형 마찰(Hersey 수) (PCM·드레이핑) | shell_only | 구현 | swcomp | [SW_043_PREPREG_FORMING.md](models/SW_043_PREPREG_FORMING.md) |
| SW_060 | *SW_EOS_TILLOTSON | Tillotson — 초고속 충돌(얼음·암석·금속, 증발까지) — LS-DYNA 에 없음 | eos | 구현 | MOD-017 | [SW_060_EOS_TILLOTSON.md](models/SW_060_EOS_TILLOTSON.md) |
| SW_061 | *SW_EOS_STIFFENED_GAS | 굳힌 기체(stiffened gas) — 물·액체의 압축성 2상·수중 폭발·캐비테이션 | eos | 구현 | MOD-017 | [SW_061_EOS_STIFFENED_GAS.md](models/SW_061_EOS_STIFFENED_GAS.md) |
| SW_062 | *SW_EOS_NASG | Noble–Abel 굳힌 기체(NASG) — 물·증기 상변화 2상, 최신 2상 EOS | eos | 구현 | MOD-017 | [SW_062_EOS_NASG.md](models/SW_062_EOS_NASG.md) |
| SW_100 | *SW_100_VOCE | Voce 포화 경화 σy = SIGY + Q(1 − e^{−Bε̄p}) + Hε̄p (J2) | solid | 구현 | MOD-019 | [SW_100_VOCE.md](models/SW_100_VOCE.md) |
| SW_101 | *MAT_SW_101_KIM_VAN | Kim–Van 이방 항복(J2⁰·J3⁰ 12차, KV'20 대칭·KV'21 비대칭) 판재 소성 — 쉘 전용 | shell_only | 검증 | MOD-019, swform | [SW_101_KIM_VAN.md](models/SW_101_KIM_VAN.md) |

## 소재 카드
| id | 이름 | 재료 모델 | 단위 | 상태 | 출처 | 파일 |
|---|---|---|---|---|---|---|
| COH-IM7-8552-INTERLAMINAR | IM7/8552 층간(박리) 응집 — 모드 I·II 인성 | MAT_138 | mm-t-s-N-MPa | 문헌값 | Camanho2007, Turon2007 | [COH-IM7-8552-INTERLAMINAR.toml](cards/composite/cohesive/COH-IM7-8552-INTERLAMINAR.toml) |
| COH-T300-977-2-DCB | T300/977-2 층간 응집 — DCB(모드 I) 검증 기준 | MAT_138 | mm-t-s-N-MPa | 문헌값 | CamanhoDavila2002 | [COH-T300-977-2-DCB.toml](cards/composite/cohesive/COH-T300-977-2-DCB.toml) |
| MTX-EPOXY-GENERIC | 에폭시 수지(일반, 경화 후) — 가정 대표값 | SW_021 | mm-t-s-N-MPa | 가정 | Kaw2006 | [MTX-EPOXY-GENERIC.toml](cards/composite/constituent/MTX-EPOXY-GENERIC.toml) |
| MTX-PP-HOMO | 폴리프로필렌 호모 (열가소) — 원문 대조 전 | SW_021 | mm-t-s-N-MPa | 검토 전 | CAMPUSDB | [MTX-PP-HOMO.toml](cards/composite/constituent/MTX-PP-HOMO.toml) |
| COMPACT-GLASS-NCF-444-DRY | 유리 비크림프 직물 444 g/m² 건조 압축 (국제 시험 표준안 평균) | SW_041 | mm-t-s-N-MPa | 문헌값 | Yong2025 | [COMPACT-GLASS-NCF-444-DRY.toml](cards/composite/forming/COMPACT-GLASS-NCF-444-DRY.toml) |
| COMPACT-GLASS-NCF-444-WET | 유리 비크림프 직물 444 g/m² 젖은 압축 (국제 시험 표준안 평균) | SW_041 | mm-t-s-N-MPa | 문헌값 | Yong2025 | [COMPACT-GLASS-NCF-444-WET.toml](cards/composite/forming/COMPACT-GLASS-NCF-444-WET.toml) |
| PERM-GLASS-NCF-444-BENCH | 유리 ±45° 비크림프 직물 444 g/m² 면내 투과율 (국제 벤치마크 평균) | SW_040 | mm-t-s-N-MPa | 문헌값 | May2019 | [PERM-GLASS-NCF-444-BENCH.toml](cards/composite/forming/PERM-GLASS-NCF-444-BENCH.toml) |
| PERM-GLASS-TWILL-295-BENCH | 유리 2/2 능직 295 g/m² 면내 투과율 (국제 벤치마크 평균) | SW_040 | mm-t-s-N-MPa | 문헌값 | May2019 | [PERM-GLASS-TWILL-295-BENCH.toml](cards/composite/forming/PERM-GLASS-TWILL-295-BENCH.toml) |
| PPF-AS4-8552-UD | AS4/8552 UD 프리프레그(경화 전) 성형 — 마찰 범위 | SW_043 | mm-t-s-N-MPa | 문헌값 | Aveiga2023 | [PPF-AS4-8552-UD.toml](cards/composite/forming/PPF-AS4-8552-UD.toml) |
| RES-GURIT-PRIME130-FAST | Gurit PRIME 130 (SPX26528 + SPX26180 빠른 경화제) 에폭시 — 액상 성형 | SW_042 | mm-t-s-N-MPa | 문헌값 | Barcenas2023 | [RES-GURIT-PRIME130-FAST.toml](cards/composite/forming/RES-GURIT-PRIME130-FAST.toml) |
| RES-HEXCEL-8552 | HexPly 8552 에폭시 수지(항공 프리프레그) — 점도·Tg·반응열 | SW_042 | mm-t-s-N-MPa | 문헌값 | VanEe2009, GongadzeBristol | [RES-HEXCEL-8552.toml](cards/composite/forming/RES-HEXCEL-8552.toml) |
| RES-HEXION-EPIKOTE-50475 | Hexion EPIKOTE 50475 + EPIKURE 05500 빠른 경화 에폭시 (HP-RTM·액상 압축 성형) | SW_042 | mm-t-s-N-MPa | 문헌값 | Barcenas2023 | [RES-HEXION-EPIKOTE-50475.toml](cards/composite/forming/RES-HEXION-EPIKOTE-50475.toml) |
| RES-OLIN-AIRSTONE-780E | Olin Airstone 780E + 785H 에폭시 (인퓨전·RTM 표준 경화, 비교 기준) | SW_042 | mm-t-s-N-MPa | 문헌값 | Barcenas2023 | [RES-OLIN-AIRSTONE-780E.toml](cards/composite/forming/RES-OLIN-AIRSTONE-780E.toml) |
| CFRP-AS4-3501-6-WWFE | 탄소/에폭시 AS4/3501-6 UD (WWFE-I) — 원문 대조 전 | SW_020 | mm-t-s-N-MPa | 검토 전 | Soden1998, Hinton2004 | [CFRP-AS4-3501-6-WWFE.toml](cards/composite/lamina/CFRP-AS4-3501-6-WWFE.toml) |
| CFRP-IM7-8552-UD | 탄소/에폭시 IM7/8552 UD (손상 역학 검증 기준 소재, 파괴 에너지 포함) | SW_020 | mm-t-s-N-MPa | 문헌값 | Camanho2007 | [CFRP-IM7-8552-UD.toml](cards/composite/lamina/CFRP-IM7-8552-UD.toml) |
| CFRP-T300-5208 | 탄소/에폭시 T300/5208 일방향 (교과서 공개 물성) | SW_020 | mm-t-s-N-MPa | 교재값 | Tsai1980, Kaw2006 | [CFRP-T300-5208.toml](cards/composite/lamina/CFRP-T300-5208.toml) |
| CFRP-T300-BSL914C-WWFE | 탄소/에폭시 T300/BSL914C UD (세계 파손 예측 경연 WWFE-I) — 원문 대조 전 | SW_020 | mm-t-s-N-MPa | 검토 전 | Soden1998, Hinton2004 | [CFRP-T300-BSL914C-WWFE.toml](cards/composite/lamina/CFRP-T300-BSL914C-WWFE.toml) |
| GFRP-EGLASS-EPOXY | 유리/에폭시 E-glass 일방향 (교과서 공개 물성) | SW_020 | mm-t-s-N-MPa | 교재값 | Tsai1980, Kaw2006 | [GFRP-EGLASS-EPOXY.toml](cards/composite/lamina/GFRP-EGLASS-EPOXY.toml) |
| GFRP-EGLASS-LY556-WWFE | 유리/에폭시 E-glass/LY556 UD (WWFE-I) — 원문 대조 전 | SW_020 | mm-t-s-N-MPa | 검토 전 | Soden1998, Hinton2004 | [GFRP-EGLASS-LY556-WWFE.toml](cards/composite/lamina/GFRP-EGLASS-LY556-WWFE.toml) |
| GFRP-EGLASS-MY750-WWFE | 유리/에폭시 E-glass/MY750 UD (WWFE-I) — 원문 대조 전 | SW_020 | mm-t-s-N-MPa | 검토 전 | Soden1998, Hinton2004 | [GFRP-EGLASS-MY750-WWFE.toml](cards/composite/lamina/GFRP-EGLASS-MY750-WWFE.toml) |
| RVE-CFRP-T300-EPOXY-PW-SHEAR | 탄소 T300/에폭시 평직 전단각별(0~50°) 경화 후 — 단위 셀 계산값 | MAT_002 | mm-t-s-N-MPa | 계산값 | Xia2003, Hill1963, Levin1967, Soden1998 | [RVE-CFRP-T300-EPOXY-PW-SHEAR.toml](cards/composite/rve/RVE-CFRP-T300-EPOXY-PW-SHEAR.toml) |
| RVE-CFRP-T300-EPOXY-PW | 탄소 T300/에폭시 평직 — 단위 셀 계산값(실 Vf 0.72) | MAT_002 | mm-t-s-N-MPa | 계산값 | Xia2003, Hill1963, Levin1967, Soden1998 | [RVE-CFRP-T300-EPOXY-PW.toml](cards/composite/rve/RVE-CFRP-T300-EPOXY-PW.toml) |
| RVE-CFRP-T300-EPOXY-UD60 | 탄소 T300/에폭시 UD Vf 0.60 — 단위 셀 계산값 | MAT_002 | mm-t-s-N-MPa | 계산값 | Xia2003, Hill1963, Levin1967, Soden1998 | [RVE-CFRP-T300-EPOXY-UD60.toml](cards/composite/rve/RVE-CFRP-T300-EPOXY-UD60.toml) |
| RVE-GFRP-EGLASS-EPOXY-PW-SHEAR | 유리/에폭시 평직 전단각별(0~50°) 경화 후 — 단위 셀 계산값 | MAT_002 | mm-t-s-N-MPa | 계산값 | Xia2003, Hill1963, Levin1967 | [RVE-GFRP-EGLASS-EPOXY-PW-SHEAR.toml](cards/composite/rve/RVE-GFRP-EGLASS-EPOXY-PW-SHEAR.toml) |
| RVE-GFRP-EGLASS-EPOXY-PW | 유리/에폭시 평직 — 단위 셀 계산값(실 Vf 0.72) | MAT_002 | mm-t-s-N-MPa | 계산값 | Xia2003, Hill1963, Levin1967 | [RVE-GFRP-EGLASS-EPOXY-PW.toml](cards/composite/rve/RVE-GFRP-EGLASS-EPOXY-PW.toml) |
| RVE-GFRP-EGLASS-EPOXY-UD60 | 유리/에폭시 UD Vf 0.60 — 단위 셀 계산값 | MAT_002 | mm-t-s-N-MPa | 계산값 | Xia2003, Hill1963, Levin1967 | [RVE-GFRP-EGLASS-EPOXY-UD60.toml](cards/composite/rve/RVE-GFRP-EGLASS-EPOXY-UD60.toml) |
| EM-AIR | 공기 — 유전체 | SW_030 | SI | 문헌값 | Jackson1999 | [EM-AIR.toml](cards/em/EM-AIR.toml) |
| EM-AL-1350 | 알루미늄 전선용 1350 (61 % IACS) | SW_030 | SI | 규격값 | IEC60028, ASMHandbook2 | [EM-AL-1350.toml](cards/em/EM-AL-1350.toml) |
| EM-AL-6061-T6 | 알루미늄 6061-T6 | SW_030 | SI | 문헌값 | ASMHandbook2 | [EM-AL-6061-T6.toml](cards/em/EM-AL-6061-T6.toml) |
| EM-ALUMINA | 알루미나 99.5 % — 유전체 | SW_030 | SI | 문헌값 | vonHippel1954 | [EM-ALUMINA.toml](cards/em/EM-ALUMINA.toml) |
| EM-BRASS | 황동 C26000 | SW_030 | SI | 문헌값 | ASMHandbook2 | [EM-BRASS.toml](cards/em/EM-BRASS.toml) |
| EM-CFRP-UD-T300 | CFRP 일방향 T300급 (전도율 이방성) | SW_035 | SI | 문헌값 | Athanasopoulos2010, Kim2016 | [EM-CFRP-UD-T300.toml](cards/em/EM-CFRP-UD-T300.toml) |
| EM-CU-ANNEALED | 구리 (풀림, 100 % IACS) | SW_030 | SI | 규격값 | IEC60028 | [EM-CU-ANNEALED.toml](cards/em/EM-CU-ANNEALED.toml) |
| EM-EGLASS | E-glass 섬유 — 유전체 | SW_030 | SI | 문헌값 | Wallenberger2001 | [EM-EGLASS.toml](cards/em/EM-EGLASS.toml) |
| EM-EPOXY | 에폭시 (경화) — 유전체 | SW_030 | SI | 문헌값 | vonHippel1954 | [EM-EPOXY.toml](cards/em/EM-EPOXY.toml) |
| EM-FERRITE-BONDED | 고무 페라이트 (본드, 엔코더 띠) | SW_032 | SI | 문헌값 | Furlani2001 | [EM-FERRITE-BONDED.toml](cards/em/EM-FERRITE-BONDED.toml) |
| EM-FERRITE-Y30BH | 페라이트 Y30BH | SW_032 | SI | 문헌값 | IEC60404-8-1 | [EM-FERRITE-Y30BH.toml](cards/em/EM-FERRITE-Y30BH.toml) |
| EM-FR4 | FR-4 기판 — 유전체 | SW_030 | SI | 문헌값 | IPC4101 | [EM-FR4.toml](cards/em/EM-FR4.toml) |
| EM-M270-35A | 무방향성 전기강판 M270-35A (0.35 mm) | SW_031 | SI | 검토 전 | IEC60404-8-4 | [EM-M270-35A.toml](cards/em/EM-M270-35A.toml) |
| EM-M400-50A | 무방향성 전기강판 M400-50A (0.50 mm) | SW_031 | SI | 검토 전 | IEC60404-8-4 | [EM-M400-50A.toml](cards/em/EM-M400-50A.toml) |
| EM-NDFEB-N42 | 소결 NdFeB N42 | SW_032 | SI | 문헌값 | IEC60404-8-1, Furlani2001 | [EM-NDFEB-N42.toml](cards/em/EM-NDFEB-N42.toml) |
| EM-NDFEB-N42SH | 소결 NdFeB N42SH (고온) | SW_032 | SI | 문헌값 | IEC60404-8-1 | [EM-NDFEB-N42SH.toml](cards/em/EM-NDFEB-N42SH.toml) |
| EM-NDFEB-N52 | 소결 NdFeB N52 | SW_032 | SI | 문헌값 | IEC60404-8-1 | [EM-NDFEB-N52.toml](cards/em/EM-NDFEB-N52.toml) |
| EM-PA66 | PA66 (건조) — 유전체 | SW_030 | SI | 문헌값 | vonHippel1954 | [EM-PA66.toml](cards/em/EM-PA66.toml) |
| EM-PTFE | PTFE — 유전체 | SW_030 | SI | 문헌값 | vonHippel1954 | [EM-PTFE.toml](cards/em/EM-PTFE.toml) |
| EM-SMCO-2-17 | SmCo Sm2Co17 | SW_032 | SI | 문헌값 | IEC60404-8-1 | [EM-SMCO-2-17.toml](cards/em/EM-SMCO-2-17.toml) |
| EM-STL-1010 | 저탄소강 1010 (구조·요크용, 가정 곡선) | SW_031 | SI | 검토 전 | Bozorth1951 | [EM-STL-1010.toml](cards/em/EM-STL-1010.toml) |
| EM-SUS304 | 스테인리스 304 (풀림) | SW_030 | SI | 문헌값 | ASMHandbook1 | [EM-SUS304.toml](cards/em/EM-SUS304.toml) |
| EM-TI-6AL-4V | 티타늄 Ti-6Al-4V | SW_030 | SI | 문헌값 | ASMHandbook2 | [EM-TI-6AL-4V.toml](cards/em/EM-TI-6AL-4V.toml) |
| EM-WATER-DI | 탈이온수 — 유전체 | SW_030 | SI | 문헌값 | Lide2005 | [EM-WATER-DI.toml](cards/em/EM-WATER-DI.toml) |
| EOS-GRUN-AL-2024-T4 | 알루미늄 2024 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-AL-2024-T4.toml](cards/eos/EOS-GRUN-AL-2024-T4.toml) |
| EOS-GRUN-AL-6061-T6 | 알루미늄 6061-T6 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-AL-6061-T6.toml](cards/eos/EOS-GRUN-AL-6061-T6.toml) |
| EOS-GRUN-BRASS-CART | 황동 (탄피용 70/30) — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-BRASS-CART.toml](cards/eos/EOS-GRUN-BRASS-CART.toml) |
| EOS-GRUN-CU-OFHC | 구리 OFHC — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-CU-OFHC.toml](cards/eos/EOS-GRUN-CU-OFHC.toml) |
| EOS-GRUN-EPOXY | 에폭시 (경화) — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Marsh1980, Carter1995 | [EOS-GRUN-EPOXY.toml](cards/eos/EOS-GRUN-EPOXY.toml) |
| EOS-GRUN-HDPE | 고밀도 폴리에틸렌 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Marsh1980, Carter1995 | [EOS-GRUN-HDPE.toml](cards/eos/EOS-GRUN-HDPE.toml) |
| EOS-GRUN-MG-AZ31B | 마그네슘 AZ31B — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-MG-AZ31B.toml](cards/eos/EOS-GRUN-MG-AZ31B.toml) |
| EOS-GRUN-NI | 니켈 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-NI.toml](cards/eos/EOS-GRUN-NI.toml) |
| EOS-GRUN-PB | 납 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-PB.toml](cards/eos/EOS-GRUN-PB.toml) |
| EOS-GRUN-PC | 폴리카보네이트 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Marsh1980, Carter1995 | [EOS-GRUN-PC.toml](cards/eos/EOS-GRUN-PC.toml) |
| EOS-GRUN-PMMA | PMMA (아크릴) — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Marsh1980, Carter1995 | [EOS-GRUN-PMMA.toml](cards/eos/EOS-GRUN-PMMA.toml) |
| EOS-GRUN-PTFE | PTFE (테플론) — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Marsh1980, Carter1995 | [EOS-GRUN-PTFE.toml](cards/eos/EOS-GRUN-PTFE.toml) |
| EOS-GRUN-STL-4340 | 강 AISI 4340 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-STL-4340.toml](cards/eos/EOS-GRUN-STL-4340.toml) |
| EOS-GRUN-SUS-304 | 스테인리스 304 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-SUS-304.toml](cards/eos/EOS-GRUN-SUS-304.toml) |
| EOS-GRUN-TA | 탄탈럼 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-TA.toml](cards/eos/EOS-GRUN-TA.toml) |
| EOS-GRUN-TI-6AL-4V | 티타늄 Ti-6Al-4V — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-TI-6AL-4V.toml](cards/eos/EOS-GRUN-TI-6AL-4V.toml) |
| EOS-GRUN-W | 텅스텐 — Grüneisen 충격 EOS | EOS_004 | SI | 문헌값 | Steinberg1996, McQueen1970 | [EOS-GRUN-W.toml](cards/eos/EOS-GRUN-W.toml) |
| EOS-GRUN-WATER | 물 — Grüneisen 충격 EOS (3차 Us–up) | EOS_004 | SI | 문헌값 | Steinberg1987 | [EOS-GRUN-WATER.toml](cards/eos/EOS-GRUN-WATER.toml) |
| EOS-IDEAL-AIR | 공기 — 이상 기체 EOS_012 | EOS_012 | SI | 교재값 | Anderson2003 | [EOS-IDEAL-AIR.toml](cards/eos/EOS-IDEAL-AIR.toml) |
| EOS-JWL-COMPB | Composition B (ρ 1.717) — JWL 연소 생성물 | EOS_002 | SI | 문헌값 | Dobratz1985 | [EOS-JWL-COMPB.toml](cards/eos/EOS-JWL-COMPB.toml) |
| EOS-JWL-TNT | TNT (주조, ρ 1.63) — JWL 연소 생성물 | EOS_002 | SI | 문헌값 | Dobratz1985 | [EOS-JWL-TNT.toml](cards/eos/EOS-JWL-TNT.toml) |
| EOS-LINPOLY-AIR | 공기 — 선형 다항식 감마 법칙 (C4=C5=0.4) | EOS_001 | SI | 교재값 | LSDYNA-TH | [EOS-LINPOLY-AIR.toml](cards/eos/EOS-LINPOLY-AIR.toml) |
| EOS-MURN-WATER | 물 — Murnaghan(Tait) 약압축 (SPH·ALE 물) | EOS_019 | SI | 교재값 | Monaghan1994, Cole1948 | [EOS-MURN-WATER.toml](cards/eos/EOS-MURN-WATER.toml) |
| EOS-NASG-WATER-LIQ | 물(액체) — NASG | SW_062 | SI | 문헌값 | LeMetayer2016 | [EOS-NASG-WATER-LIQ.toml](cards/eos/EOS-NASG-WATER-LIQ.toml) |
| EOS-NASG-WATER-VAP | 수증기 — NASG | SW_062 | SI | 문헌값 | LeMetayer2016 | [EOS-NASG-WATER-VAP.toml](cards/eos/EOS-NASG-WATER-VAP.toml) |
| EOS-STIFF-WATER | 물 — 굳힌 기체 (2상 확산 계면) | SW_061 | SI | 문헌값 | Saurel1999 | [EOS-STIFF-WATER.toml](cards/eos/EOS-STIFF-WATER.toml) |
| EOS-TILL-AL | 알루미늄 (Tillotson) — Tillotson | SW_060 | SI | 문헌값 | Benz1999, Tillotson1962 | [EOS-TILL-AL.toml](cards/eos/EOS-TILL-AL.toml) |
| EOS-TILL-BASALT | 현무암 — Tillotson | SW_060 | SI | 문헌값 | Benz1999, Tillotson1962 | [EOS-TILL-BASALT.toml](cards/eos/EOS-TILL-BASALT.toml) |
| EOS-TILL-ICE | 얼음 (우박·조류 충돌 대체) — Tillotson | SW_060 | SI | 문헌값 | Benz1999, Tillotson1962 | [EOS-TILL-ICE.toml](cards/eos/EOS-TILL-ICE.toml) |
| FLU-AIR | 공기 — 이상 기체 + Sutherland | SW_013 | SI | 교재값 | White2006, Sutherland1893 | [FLU-AIR.toml](cards/fluid/FLU-AIR.toml) |
| FLU-CH4-AIR-1STEP | 메탄–공기 한 단계 연소 (Westbrook–Dryer) | SW_014 | SI | 문헌값 | Westbrook1981, Turns2012 | [FLU-CH4-AIR-1STEP.toml](cards/fluid/FLU-CH4-AIR-1STEP.toml) |
| FLU-CO2 | 이산화탄소 — 이상 기체 + Sutherland | SW_013 | SI | 교재값 | White2006, Sutherland1893 | [FLU-CO2.toml](cards/fluid/FLU-CO2.toml) |
| FLU-EPOXY-ASSUMED | 에폭시 일반 (가정값) | SW_010 | SI | 가정 | 가정 | [FLU-EPOXY-ASSUMED.toml](cards/fluid/FLU-EPOXY-ASSUMED.toml) |
| FLU-GLYCERIN-20C | 글리세린 20 ℃ (점성 검증 유체) | SW_010 | SI | 교재값 | White2011 | [FLU-GLYCERIN-20C.toml](cards/fluid/FLU-GLYCERIN-20C.toml) |
| FLU-KIT-SLURRY | KIT 수계 음극 슬러리 43 wt% — Cross | SW_010 | SI | 검토 전 | Hoffmann2023 | [FLU-KIT-SLURRY.toml](cards/fluid/FLU-KIT-SLURRY.toml) |
| FLU-N2 | 질소 — 이상 기체 + Sutherland | SW_013 | SI | 교재값 | White2006, Sutherland1893 | [FLU-N2.toml](cards/fluid/FLU-N2.toml) |
| FLU-OIL-VG46 | 유압·윤활유 ISO VG46 | SW_010 | SI | 검토 전 | ISO3448 | [FLU-OIL-VG46.toml](cards/fluid/FLU-OIL-VG46.toml) |
| FLU-VE-ASSUMED | 비닐에스터 일반 (가정값) | SW_010 | SI | 가정 | 가정 | [FLU-VE-ASSUMED.toml](cards/fluid/FLU-VE-ASSUMED.toml) |
| FLU-WATER-20C | 물 20 ℃ | SW_010 | SI | 교재값 | White2011, Incropera2007 | [FLU-WATER-20C.toml](cards/fluid/FLU-WATER-20C.toml) |
| PC-GENERIC-MELT | PC 일반 (사출) — Cross-WLF + Tait | SW_011 | SI | 가정 | Kennedy2013 | [PC-GENERIC-MELT.toml](cards/fluid/PC-GENERIC-MELT.toml) |
| PP-GENERIC-MELT | PP 단독중합 일반 (사출) — Cross-WLF + Tait | SW_011 | SI | 가정 | Kennedy2013 | [PP-GENERIC-MELT.toml](cards/fluid/PP-GENERIC-MELT.toml) |
| AL-6061-T6 | 알루미늄 6061-T6 (봉·판·덩어리) | MAT_024 | mm-t-s-N-MPa | 문헌값 | ASMH2, Jones1989 | [AL-6061-T6.toml](cards/metal/AL-6061-T6.toml) |
| AL-6063-T5 | 알루미늄 6063-T5 (압출재) | MAT_024 | mm-t-s-N-MPa | 문헌값 | ASMH2, Jones1989 | [AL-6063-T5.toml](cards/metal/AL-6063-T5.toml) |
| AL-6082-T6 | 알루미늄 6082-T6 (압출재) | MAT_024 | mm-t-s-N-MPa | 규격값 | EN755, Jones1989 | [AL-6082-T6.toml](cards/metal/AL-6082-T6.toml) |
| AL-7075-T6 | 알루미늄 7075-T6 | MAT_024 | mm-t-s-N-MPa | 문헌값 | ASMH2, Jones1989 | [AL-7075-T6.toml](cards/metal/AL-7075-T6.toml) |
| AL-A356-T6 | 알루미늄 주조 A356-T6 | MAT_024 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [AL-A356-T6.toml](cards/metal/AL-A356-T6.toml) |
| AL-ADC12 | 알루미늄 다이캐스팅 ADC12 | MAT_024 | mm-t-s-N-MPa | 규격값 | JISH5302 | [AL-ADC12.toml](cards/metal/AL-ADC12.toml) |
| CU-C1100-O | 무산소 아닌 터프피치 구리 C1100 (어닐링) | MAT_024 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [CU-C1100-O.toml](cards/metal/CU-C1100-O.toml) |
| CU-C2600-O | 황동 C2600 (70/30, 어닐링) | MAT_024 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [CU-C2600-O.toml](cards/metal/CU-C2600-O.toml) |
| FE-FC250 | 회주철 FC250 | MAT_001 | mm-t-s-N-MPa | 규격값 | JISG5501, ASMH1 | [FE-FC250.toml](cards/metal/FE-FC250.toml) |
| FE-FCD450 | 구상 흑연 주철 FCD450 | MAT_024 | mm-t-s-N-MPa | 규격값 | JISG5502, ASMH1 | [FE-FCD450.toml](cards/metal/FE-FCD450.toml) |
| MG-AZ91D | 마그네슘 다이캐스팅 AZ91D | MAT_024 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [MG-AZ91D.toml](cards/metal/MG-AZ91D.toml) |
| STL-GENERIC | 일반 구조용 강 (선형 탄성 기본값) | MAT_001 | mm-t-s-N-MPa | 검토 전 | Chopra2012 | [STL-GENERIC.toml](cards/metal/STL-GENERIC.toml) |
| STL-NAK80 | 플라스틱 금형강 NAK80 계 (HRC 37~43) | MAT_001 | mm-t-s-N-MPa | 문헌값 | ASMH1 | [STL-NAK80.toml](cards/metal/STL-NAK80.toml) |
| STL-P20 | 플라스틱 금형강 P20 (프리하든 HRC 28~34) | MAT_001 | mm-t-s-N-MPa | 문헌값 | ASMH1 | [STL-P20.toml](cards/metal/STL-P20.toml) |
| STL-S45C-N | 기계 구조용 탄소강 S45C (불림) | MAT_024 | mm-t-s-N-MPa | 규격값 | JISG4051 | [STL-S45C-N.toml](cards/metal/STL-S45C-N.toml) |
| STL-SCM440-QT | 크롬몰리브덴강 SCM440 (담금질·뜨임) | MAT_024 | mm-t-s-N-MPa | 규격값 | JISG4053 | [STL-SCM440-QT.toml](cards/metal/STL-SCM440-QT.toml) |
| STL-SKD11 | 냉간 금형강 SKD11 (담금질·뜨임 HRC 58~62) | MAT_001 | mm-t-s-N-MPa | 문헌값 | ASMH1 | [STL-SKD11.toml](cards/metal/STL-SKD11.toml) |
| STL-SKD61 | 열간 금형강 SKD61 (HRC 45~50) | MAT_001 | mm-t-s-N-MPa | 문헌값 | ASMH1 | [STL-SKD61.toml](cards/metal/STL-SKD61.toml) |
| STL-SM490A | 용접 구조용 강 SM490A | MAT_024 | mm-t-s-N-MPa | 규격값 | JISG3106, Jones1989 | [STL-SM490A.toml](cards/metal/STL-SM490A.toml) |
| STL-SS275 | 일반 구조용 강 SS275 (KS) | MAT_024 | mm-t-s-N-MPa | 규격값 | KSD3503, Jones1989 | [STL-SS275.toml](cards/metal/STL-SS275.toml) |
| STL-SS400 | 일반 구조용 강 SS400 | MAT_024 | mm-t-s-N-MPa | 규격값 | JISG3101, Jones1989 | [STL-SS400.toml](cards/metal/STL-SS400.toml) |
| STL-SUS304 | 스테인리스 SUS304 (봉·덩어리) | MAT_024 | mm-t-s-N-MPa | 규격값 | ASTMA240, Jones1989 | [STL-SUS304.toml](cards/metal/STL-SUS304.toml) |
| STL-SUS316L | 스테인리스 SUS316L (봉·덩어리) | MAT_024 | mm-t-s-N-MPa | 규격값 | ASTMA240, Jones1989 | [STL-SUS316L.toml](cards/metal/STL-SUS316L.toml) |
| STL-SUS630-H1150 | 석출 경화 스테인리스 SUS630 (17-4PH, H1150) | MAT_024 | mm-t-s-N-MPa | 규격값 | ASTMA564 | [STL-SUS630-H1150.toml](cards/metal/STL-SUS630-H1150.toml) |
| JC-1006 | 저탄소강 1006 (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983 | [JC-1006.toml](cards/metal-jc/JC-1006.toml) |
| JC-4340 | 고장력강 4340 (Johnson–Cook, HRC 30) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983, Johnson1985 | [JC-4340.toml](cards/metal-jc/JC-4340.toml) |
| JC-AL2024-T351 | 알루미늄 2024-T351 (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983, Johnson1985 | [JC-AL2024-T351.toml](cards/metal-jc/JC-AL2024-T351.toml) |
| JC-AL6061-T6 | 알루미늄 6061-T6 (Johnson–Cook, Lesuer) | MAT_015 | mm-t-s-N-MPa | 검토 전 | Lesuer2001 | [JC-AL6061-T6.toml](cards/metal-jc/JC-AL6061-T6.toml) |
| JC-AL7039 | 알루미늄 7039 (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983 | [JC-AL7039.toml](cards/metal-jc/JC-AL7039.toml) |
| JC-ARMCO-FE | 암코 철 (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983, Johnson1985 | [JC-ARMCO-FE.toml](cards/metal-jc/JC-ARMCO-FE.toml) |
| JC-BRASS | 카트리지 황동 70/30 (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983 | [JC-BRASS.toml](cards/metal-jc/JC-BRASS.toml) |
| JC-NI200 | 니켈 200 (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983 | [JC-NI200.toml](cards/metal-jc/JC-NI200.toml) |
| JC-OFHC-CU | 무산소 구리 OFHC (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983, Johnson1985 | [JC-OFHC-CU.toml](cards/metal-jc/JC-OFHC-CU.toml) |
| JC-S7 | 공구강 S-7 (Johnson–Cook) | MAT_015 | mm-t-s-N-MPa | 문헌값 | Johnson1983 | [JC-S7.toml](cards/metal-jc/JC-S7.toml) |
| JC-TI64 | 티타늄 Ti-6Al-4V (Johnson–Cook, Lesuer) | MAT_015 | mm-t-s-N-MPa | 검토 전 | Lesuer2000 | [JC-TI64.toml](cards/metal-jc/JC-TI64.toml) |
| PL-ABS | ABS (일반 사출) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-ABS.toml](cards/polymer/PL-ABS.toml) |
| PL-HDPE | 고밀도 폴리에틸렌 HDPE | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-HDPE.toml](cards/polymer/PL-HDPE.toml) |
| PL-LDPE | 저밀도 폴리에틸렌 LDPE | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-LDPE.toml](cards/polymer/PL-LDPE.toml) |
| PL-PA12 | 나일론 PA12 (사출·SLS 대표) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA12.toml](cards/polymer/PL-PA12.toml) |
| PL-PA6-COND | 나일론 PA6 (습윤 평형, 23 ℃ 50 %RH) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA6-COND.toml](cards/polymer/PL-PA6-COND.toml) |
| PL-PA6-DAM | 나일론 PA6 (건조) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA6-DAM.toml](cards/polymer/PL-PA6-DAM.toml) |
| PL-PA6-GF30-DAM | PA6 유리섬유 30 % (건조) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA6-GF30-DAM.toml](cards/polymer/PL-PA6-GF30-DAM.toml) |
| PL-PA66-COND | 나일론 PA66 (습윤 평형) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA66-COND.toml](cards/polymer/PL-PA66-COND.toml) |
| PL-PA66-DAM | 나일론 PA66 (건조) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA66-DAM.toml](cards/polymer/PL-PA66-DAM.toml) |
| PL-PA66-GF30-COND | PA66 유리섬유 30 % (습윤 평형) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA66-GF30-COND.toml](cards/polymer/PL-PA66-GF30-COND.toml) |
| PL-PA66-GF30-DAM | PA66 유리섬유 30 % (건조) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PA66-GF30-DAM.toml](cards/polymer/PL-PA66-GF30-DAM.toml) |
| PL-PBT-GF30 | PBT 유리섬유 30 % | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PBT-GF30.toml](cards/polymer/PL-PBT-GF30.toml) |
| PL-PBT | PBT | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PBT.toml](cards/polymer/PL-PBT.toml) |
| PL-PC | 폴리카보네이트 PC | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PC.toml](cards/polymer/PL-PC.toml) |
| PL-PCABS | PC/ABS 블렌드 | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PCABS.toml](cards/polymer/PL-PCABS.toml) |
| PL-PEEK | PEEK | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PEEK.toml](cards/polymer/PL-PEEK.toml) |
| PL-PET | PET | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PET.toml](cards/polymer/PL-PET.toml) |
| PL-PETG | PETG (3D 프린팅 대표) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PETG.toml](cards/polymer/PL-PETG.toml) |
| PL-PLA | PLA (3D 프린팅·사출 대표) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PLA.toml](cards/polymer/PL-PLA.toml) |
| PL-PMMA | 아크릴 PMMA | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PMMA.toml](cards/polymer/PL-PMMA.toml) |
| PL-POM | 폴리아세탈 POM | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-POM.toml](cards/polymer/PL-POM.toml) |
| PL-PP-B | 폴리프로필렌 PP 블록(내충격) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PP-B.toml](cards/polymer/PL-PP-B.toml) |
| PL-PP-GF30 | PP 유리섬유 30 % | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PP-GF30.toml](cards/polymer/PL-PP-GF30.toml) |
| PL-PP-H | 폴리프로필렌 PP 호모 | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PP-H.toml](cards/polymer/PL-PP-H.toml) |
| PL-PP-T20 | PP 탈크 20 % | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PP-T20.toml](cards/polymer/PL-PP-T20.toml) |
| PL-PPS-GF40 | PPS 유리섬유 40 % | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PPS-GF40.toml](cards/polymer/PL-PPS-GF40.toml) |
| PL-PS | 범용 폴리스티렌 GPPS | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PS.toml](cards/polymer/PL-PS.toml) |
| PL-PTFE | PTFE (테프론) | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PTFE.toml](cards/polymer/PL-PTFE.toml) |
| PL-PVC-U | 경질 PVC | MAT_024 | mm-t-s-N-MPa | 문헌값 | Osswald2006, Domininghaus2012 | [PL-PVC-U.toml](cards/polymer/PL-PVC-U.toml) |
| RUB-CR-60A | 클로로프렌 CR 60 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-CR-60A.toml](cards/rubber/RUB-CR-60A.toml) |
| RUB-EPDM-60A | EPDM 60 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-EPDM-60A.toml](cards/rubber/RUB-EPDM-60A.toml) |
| RUB-EPDM-70A | EPDM 70 Shore A (패킹·실) | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-EPDM-70A.toml](cards/rubber/RUB-EPDM-70A.toml) |
| RUB-EPDM-80A | EPDM 80 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-EPDM-80A.toml](cards/rubber/RUB-EPDM-80A.toml) |
| RUB-FKM-75A | 불소고무 FKM 75 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-FKM-75A.toml](cards/rubber/RUB-FKM-75A.toml) |
| RUB-NBR-70A | NBR 70 Shore A (오일 실·오링) | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-NBR-70A.toml](cards/rubber/RUB-NBR-70A.toml) |
| RUB-NBR-90A | NBR 90 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-NBR-90A.toml](cards/rubber/RUB-NBR-90A.toml) |
| RUB-NR-40A | 천연고무 NR 40 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-NR-40A.toml](cards/rubber/RUB-NR-40A.toml) |
| RUB-NR-50A | 천연고무 NR 50 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-NR-50A.toml](cards/rubber/RUB-NR-50A.toml) |
| RUB-NR-60A | 천연고무 NR 60 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-NR-60A.toml](cards/rubber/RUB-NR-60A.toml) |
| RUB-NR-70A | 천연고무 NR 70 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-NR-70A.toml](cards/rubber/RUB-NR-70A.toml) |
| RUB-TPU-85A | 열가소성 폴리우레탄 TPU 85 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-TPU-85A.toml](cards/rubber/RUB-TPU-85A.toml) |
| RUB-TPU-95A | 열가소성 폴리우레탄 TPU 95 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-TPU-95A.toml](cards/rubber/RUB-TPU-95A.toml) |
| RUB-TRELOAR-OGDEN | Treloar 가황 고무 — Ogden 3항 (검증 기준 소재) | MAT_077_O | mm-t-s-N-MPa | 검토 전 | Ogden1972, Treloar1944 | [RUB-TRELOAR-OGDEN.toml](cards/rubber/RUB-TRELOAR-OGDEN.toml) |
| RUB-VMQ-40A | 실리콘 고무 VMQ 40 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-VMQ-40A.toml](cards/rubber/RUB-VMQ-40A.toml) |
| RUB-VMQ-60A | 실리콘 고무 VMQ 60 Shore A | MAT_027 | mm-t-s-N-MPa | 가정 | Gent1958, Mooney1940, Rivlin1948 | [RUB-VMQ-60A.toml](cards/rubber/RUB-VMQ-60A.toml) |
| AL-1050-O | 알루미늄 1050-O 판재 (순 알루미늄) | MAT_036 | mm-t-s-N-MPa | 규격값 | EN485, ASMH2 | [AL-1050-O.toml](cards/sheet/AL-1050-O.toml) |
| AL-3003-H14 | 알루미늄 3003-H14 판재 | MAT_036 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [AL-3003-H14.toml](cards/sheet/AL-3003-H14.toml) |
| AL-5052-H32 | 알루미늄 5052-H32 판재 | MAT_036 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [AL-5052-H32.toml](cards/sheet/AL-5052-H32.toml) |
| AL-5052-O | 알루미늄 5052-O 판재 | MAT_036 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [AL-5052-O.toml](cards/sheet/AL-5052-O.toml) |
| AL-5083-O | 알루미늄 5083-O 판재 | MAT_036 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [AL-5083-O.toml](cards/sheet/AL-5083-O.toml) |
| AL-5182-O | 알루미늄 5182-O 판재 (차체 안쪽) | MAT_036 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [AL-5182-O.toml](cards/sheet/AL-5182-O.toml) |
| AL-5754-O | 알루미늄 5754-O 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | EN485 | [AL-5754-O.toml](cards/sheet/AL-5754-O.toml) |
| AL-6016-T4 | 알루미늄 6016-T4 판재 (차체 바깥) | MAT_036 | mm-t-s-N-MPa | 문헌값 | Prillhofer2014, Elsayed2023 | [AL-6016-T4.toml](cards/sheet/AL-6016-T4.toml) |
| AL-6061-T6-SHEET | 알루미늄 6061-T6 판재 | MAT_036 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [AL-6061-T6-SHEET.toml](cards/sheet/AL-6061-T6-SHEET.toml) |
| MG-AZ31B-O | 마그네슘 AZ31B-O 판재 | MAT_036 | mm-t-s-N-MPa | 문헌값 | ASMH2 | [MG-AZ31B-O.toml](cards/sheet/MG-AZ31B-O.toml) |
| STL-CP1000 | AHSS 복합 조직강 CP 800/1000 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-CP1000.toml](cards/sheet/STL-CP1000.toml) |
| STL-DC01 | 냉연 강판 DC01 (≈ SPCC) 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | EN10130 | [STL-DC01.toml](cards/sheet/STL-DC01.toml) |
| STL-DC03 | 냉연 강판 DC03 (≈ SPCD) 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | EN10130 | [STL-DC03.toml](cards/sheet/STL-DC03.toml) |
| STL-DC04 | 냉연 강판 DC04 (≈ SPCE) 심가공 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | EN10130 | [STL-DC04.toml](cards/sheet/STL-DC04.toml) |
| STL-DC05 | 냉연 강판 DC05 초심가공 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | EN10130 | [STL-DC05.toml](cards/sheet/STL-DC05.toml) |
| STL-DC06 | 냉연 강판 DC06 (IF 강) 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | EN10130 | [STL-DC06.toml](cards/sheet/STL-DC06.toml) |
| STL-DP1000 | AHSS 이상 조직강 DP 700/1000 (DP980) 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-DP1000.toml](cards/sheet/STL-DP1000.toml) |
| STL-DP500 | AHSS 이상 조직강 DP 300/500 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-DP500.toml](cards/sheet/STL-DP500.toml) |
| STL-DP600 | AHSS 이상 조직강 DP 350/600 (DP590) 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-DP600.toml](cards/sheet/STL-DP600.toml) |
| STL-DP800 | AHSS 이상 조직강 DP 500/800 (DP780) 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-DP800.toml](cards/sheet/STL-DP800.toml) |
| STL-HC340LA | 고장력 저합금 강판 HC340LA (HSLA 340) | MAT_036 | mm-t-s-N-MPa | 규격값 | EN10268 | [STL-HC340LA.toml](cards/sheet/STL-HC340LA.toml) |
| STL-HC420LA | 고장력 저합금 강판 HC420LA (HSLA 420) | MAT_036 | mm-t-s-N-MPa | 규격값 | EN10268 | [STL-HC420LA.toml](cards/sheet/STL-HC420LA.toml) |
| STL-HF1500 | 핫스탬핑 강 HF 1050/1500 (22MnB5 담금질 뒤) | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-HF1500.toml](cards/sheet/STL-HF1500.toml) |
| STL-MS1400 | AHSS 마르텐사이트강 MS 1150/1400 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-MS1400.toml](cards/sheet/STL-MS1400.toml) |
| STL-SUS304-SHEET | 스테인리스 SUS304 판재 (어닐링) | MAT_036 | mm-t-s-N-MPa | 규격값 | ASTMA240 | [STL-SUS304-SHEET.toml](cards/sheet/STL-SUS304-SHEET.toml) |
| STL-SUS316L-SHEET | 스테인리스 SUS316L 판재 (어닐링) | MAT_036 | mm-t-s-N-MPa | 규격값 | ASTMA240 | [STL-SUS316L-SHEET.toml](cards/sheet/STL-SUS316L-SHEET.toml) |
| STL-SUS430-SHEET | 스테인리스 SUS430 판재 (페라이트계) | MAT_036 | mm-t-s-N-MPa | 규격값 | ASTMA240 | [STL-SUS430-SHEET.toml](cards/sheet/STL-SUS430-SHEET.toml) |
| STL-TRIP700 | AHSS 변태 유기 소성강 TRIP 400/700 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | WAS2017 | [STL-TRIP700.toml](cards/sheet/STL-TRIP700.toml) |
| TI-GR2-SHEET | 순 티타늄 2종 (CP-Ti Gr.2) 판재 | MAT_036 | mm-t-s-N-MPa | 규격값 | ASTMB265 | [TI-GR2-SHEET.toml](cards/sheet/TI-GR2-SHEET.toml) |
