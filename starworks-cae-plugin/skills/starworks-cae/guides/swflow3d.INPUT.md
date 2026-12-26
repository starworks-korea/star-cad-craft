# swflow3d 입력 (.f3d) — 한 줄 = 한 명령, `#` 뒤는 주석, 단위 SI(m·kg·s)

실행: `swflow3d <입력.f3d> <결과 폴더>` (종료 코드 0 = 끝남, 2 = 입력 오류, 3 = 풀다 멈춤)

## 격자
| 명령 | 뜻 |
|---|---|
| `mesh box x0 x1 y0 y1 z0 z1 nx ny nz [gx= gy= gz=] [grade=both]` | 육면체 상자. 경계 xmin xmax ymin ymax zmin zmax, 영역 all. g = 끝 칸/첫 칸 비 |
| `mesh annulus ri ro nr nt z0 z1 nz [split=r] [gr=]` | 고리(원통 틈). 경계 inner outer zmin zmax. split 이 있으면 영역 inner(r<split)·outer 와 미끄럼 경계 slide_in·slide_out |
| `mesh cylinder d ro nr nt z0 z1 nz [cx= cy=] [gr=]` | 지름 d 원기둥 둘레 O-격자, 바깥 반지름 ro. 경계 cyl far zmin zmax |
| `mesh gmsh 파일.msh [scale=]` | Gmsh 2.2 ASCII. 물리 면 이름 = 경계, 물리 부피 이름 = 영역. 사면체·프리즘·피라미드·육면체 |

## 유체·경계
| 명령 | 뜻 |
|---|---|
| `fluid rho= mu=` 또는 `nu=` | 밀도, 점성 |
| `bc <경계> wall [u=ux,uy,uz] [w=wx,wy,wz o=ox,oy,oz]` | 벽(움직이는 벽 속도, 또는 축 o 둘레 각속도 w 로 도는 벽) |
| `bc <경계> inlet u=..` / `outlet p=` / `symmetry` | 입구 속도, 출구 압력, 대칭(미끄럼) |
| `bc <a> slide <b>` | 미끄럼 접면 a ↔ b (둘 다 적음) |

## 움직임
| 명령 | 뜻 |
|---|---|
| `zone <영역> mrf w=wx,wy,wz [o=] [rmax=]` | 회전 좌표계(MRF). 격자는 그대로, 영역(그리고 r ≤ rmax)에 코리올리·원심 |
| `motion <경계> osc a=ax,ay,az f=` | 경계가 x = a sin(2π f t) 로 진동 (격자 이동, ALE) |
| `motion <경계> vel u=..` | 경계가 일정 속도로 이동 |
| `motion zone <영역> rotate w=.. [o=]` | 영역 통째로 회전(미끄럼 격자) |
| `meshmotion blend r1= r2=` | 안쪽 점 움직임: 경계에서 r1 까지 같이, r2 밖은 고정, 사이는 코사인 |
| `meshmotion laplace [k=]` | 안쪽 점 움직임: 점 그래프 라플라스(무게 1/d^k) |
| `remesh q=0.5` | 칸 품질(부피 비·비직교) 이 q 아래로 떨어지면 생성기로 새 격자를 만들고 값을 옮김 |

## 풀이
| 명령 | 뜻 |
|---|---|
| `init u=..` | 처음 속도 |
| `scheme lud` (기본) / `scheme upwind` | 대류: 선형 풍상(지연 보정) / 1차 풍상 |
| `time euler` (기본) / `time bdf2` | 시간 적분 |
| `solve steady iter= tol= [au=0.7 ap=0.3]` | SIMPLE 정상 |
| `solve transient dt= t= [co=] [npiso=2]` | PISO 비정상, co 를 주면 Δt 를 쿠랑 수에 맞춤 |
| 공통 키 `nonorth=` `log=` | 비직교 보정 횟수, 기록 간격 |

## 결과
| 명령 | 내는 파일 |
|---|---|
| `probe 이름 x,y,z` | probes.csv 열 |
| `force <경계> [o=]` | history.csv 에 force_x·y·z·moment_z, summary.txt |
| `line 이름 x1,y1,z1 x2,y2,z2 n=` | line_이름.csv (s,x,y,z,u,v,w,p) |
| `write every=N` | frame_NNNN.vtk |

늘 내는 것: result.vtk, history.csv(`iter,t_s,dt_s,Co,res_u,res_v,res_w,res_p,divmax,…`), summary.txt(key=value, status=done|failed), log.txt.

**결과 판정(유동 전공이 아니어도)**: summary.txt 의 `trust=ok|check|bad` 와 `trust_notes=` (log.txt 끝에도 한국어로). 보는 것: 발산(NaN), 뒤집힌 칸, 비직교 70°/85°, 정상 해석 잔차가 목표의 10배 안인지, 쿠랑 수 > 2, 레이놀즈 수 > 2000(난류 모형 없음), 이동 격자 부피 보존, 칸 수(2배로 다시 풀어 1~2 % 안인지 보라는 안내). ok 여도 격자 수렴 확인은 사람이 할 일.

# swreact 입력 (.rx)
`swreact <입력.rx> <결과 폴더>`
| 명령 | 뜻 |
|---|---|
| `mech [a=] [ea_kcal=] [ord_f=] [ord_o=] [q=] [cp=]` | 한 단계 CH4 + 2 O2 → CO2 + 2 H2O 상수(기본 a=1.384e10, Ea 48.4 kcal/mol, −0.3·1.3, q 50 MJ/kg, cp 1430) |
| `ignition T0= [p=101325] phi=` | 0D 정압 점화 지연 τ (dT/dt 최대) |
| `flame Tu= p= phi= L= n= t= dt=` | 1D 예혼합 층류 화염 속도 S_L, 단열 화염 온도, 두께 |
