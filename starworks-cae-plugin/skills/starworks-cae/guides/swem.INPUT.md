# swx_em 입력 (.inp, CalculiX 식 문법 + EM 키워드)

`**` 로 시작하면 주석. 키워드는 대소문자 구분 없음. 길이 mm.

| 줄 | 뜻 | 예 |
|---|---|---|
| `*EM, TYPE=` | ELECTROSTATIC · CURRENT · MAGNETOSTATIC (필수) | `*EM, TYPE=MAGNETOSTATIC` |
| `*NODE` 다음 줄들 | `번호, x, y, z` (mm) | `1, 0.0, 0.0, 0.0` |
| `*ELEMENT, TYPE=C3D4, ELSET=이름` | `번호, n1, n2, n3, n4` (C3D10 은 앞 4개만 씀) | |
| `*ELSET, ELSET=이름` | 요소 번호 목록 → 그 이름으로 옮김 | |
| `*NSET, NSET=이름` | 절점 번호 목록 (줄당 여러 개, 쉼표) | |
| `*EM MATERIAL, ELSET=이름, ...` | `EPSR=`(비유전율, 기본 1) `SIGMA=`(S/m, 기본 0) `MUR=`(비투자율·자석은 μ_rec, 기본 1) `BR=`(T) `MX= MY= MZ=`(자화 방향) `BH=`(B-H 표 이름) | `*EM MATERIAL, ELSET=MAG, MUR=1.05, BR=1.2, MZ=1` |
| `*BH TABLE, NAME=이름` 다음 줄들 | `H(A/m), B(T)` 오름차순, 첫 줄 0,0. 표 끝 넘으면 기울기 μ0 | `200, 0.8` |
| `*POTENTIAL, NSET=이름, VALUE=` | 고정 퍼텐셜(V 또는 A) | `*POTENTIAL, NSET=GND, VALUE=0` |
| `*CONTROL, TOL=, MAXIT=, RELAX=, CGTOL=, CGMAX=` | 비선형·선형 풀이 설정 (기본 1e-3, 50, 0.5, 1e-10, 20000) | |
| `*EM FORCE, ELSET=이름` | (0.2.0 Rust, 0.3.0 껍질 적분) 그 묶음의 흡착력 — 공기 쪽은 껍질 적분, 다른 물체에 바로 붙은 면은 가상 공기 틈, summary 에 force_이름_x·y·z (N). 포트란 0.1.0 은 이 줄을 건너뜀 | `*EM FORCE, ELSET=STEEL` |
| `*EM MERGE[, TOL=mm]` | (0.3.0) 같은 좌표(TOL 안, 기본 1e-6 mm) 절점을 하나로 — 파트마다 절점을 따로 적은 맞물린 격자(CAD conformal=1). 요소·NSET 은 대표 절점으로, 절점 결과는 사본에도 | `*EM MERGE, TOL=1e-6` |
| 줄 끝 `** …` | (0.2.0) 주석으로 떼어 냄 | |
| `*NSET`·`*ELSET` 에 `GENERATE` | (0.2.0) `처음, 끝, 간격` | |

모든 ELSET 에 `*EM MATERIAL` 이 있어야 하고, `*POTENTIAL` 이 하나 이상 있어야 함(없으면 해가 하나로 안 정해짐).
