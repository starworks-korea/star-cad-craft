# swpart 입력 (.part, 글 한 줄 = 명령 하나, `#` 뒤는 주석)
단위는 마음대로이되 한 벌로 맞춤. 옛 전극 사례 = μm·μs·pg (탄성률 kPa = pg/(μm·μs²), 보고 압력은 MPa).

| 명령 | 뜻 |
|---|---|
| `swpart \| 제목` | 첫 줄(선택) |
| `seed 20261225` | 난수 씨앗(크기 분포·RSA) |
| `stl <파일>` | 닫힌 STL(글·이진) = 그릇·솔리드. 보고의 solid_volume 으로 닫혔는지 확인 |
| `box lo=x,y,z hi=x,y,z` · `sphere c=x,y,z r= [sub=4]` · `cyl r= h= [n=96]` | 기본 솔리드(원통은 z=0~h, 축 z) |
| `mesh <file.inp\|file.k>` | 격자 읽기: .inp *NODE·*ELEMENT TYPE=C3D4/C3D8, .k *NODE·*ELEMENT_SOLID(4면체는 n4=…=n8) |
| `fill lattice dx= [fcc] [gap=] [cellvol]` | 바둑판 채움. 기본은 입자 부피 합 = 솔리드 부피로 맞춤, `cellvol` 이면 dx³ 그대로. `gap=` 겉면에서 띄움 |
| `fill relax dx= [iters=200]` | 바둑판 + 밀어내기 이완(겉면에 고르게) |
| `fill mesh n=3 [dem]` | 요소마다 n 개씩(6면체 n³, 4면체 n(n+1)(n+2)/6), 부피 보존 |
| `fill psd d50= d10= d90= [dmin= dmax=] phi=0.35` | 부피 기준 대수정규 분포, σ = ln(d90/d10)/(2·1.2816). 또는 `sigma=`, `classes=5:0.2,8:0.3,…`(지름:부피 비), `d=`(한 크기). `nowall` 이면 겉면 틈 검사 안 함 |
| `export k [sph\|dem] [pid=1] [rho=] [file=]` | LS-DYNA: SPH = *ELEMENT_SPH_VOLUME, DEM = *ELEMENT_DISCRETE_SPHERE(질량 = ρV, 관성 0.4mr², 반지름). *PART·*SECTION·*MAT 는 CAD·소재 꾸러미가 붙임 |
| `export lammps\|csv\|pack\|stl [rho=] [file=]` | LAMMPS data(atom_style sphere), CSV, 옛 배치 파일(x y z r rho), 그릇 STL |
| `dem const pack=<파일> vel=5 steps=211400 [box=60 z0=330 nout=1000]` | 상자 안 위 판 등속 압축(옛 LAMMPS in.smoke 와 같은 흐름) |
| `dem press pack= model=tn p=19.82,42.71,… vel=3 vpress=2 hset=180 [nrelax=25000] muside=0` | 단계 압착: 모으기(hset 까지) → 쉼 → 목표 압력까지 누름 → 뗌 → 쉼 → 다음 목표(옛 포트란 mode 2) |
| `dem settle g=0,0,-9.81e-3 steps=` | 그릇(stl·box·sphere·cyl) 안 중력 퇴적 |
| `dem press … bond sb=1.35e5 sigc=3e4 [st= tauc= sigy= fb=0.24 lam=1 bzeta=0]` | 바인더 결합(BPM, Potyondy–Cundall 증분식): 쉼 끝에 중심 거리 < (ri+rj)(1+fb) 인 쌍을 묶음. sb·st = 면적당 강성(힘/길이³), rb = lam·ri·rj/(ri+rj), sigc·tauc = 인장·전단 끊김 강도, sigy = 눌림 항복(기본 sigc), 0 이면 안 끊김. 보고 `# bonds=` 와 단계별 끊긴 수 |

DEM 공통 키: `e=1.42e8 nu=0.25 rest=0.25 mu=0.3 py=1.21978e6 dt=2e-4 gam=2e-2 skin=1 xt=1 rho=4.75 tag=`(기본값 = 옛 NMC 사례). `model=hertz`(기본)·`tn`(Thornton–Ning). `pack=` 가 없으면 바로 앞 fill 의 입자를 씀.

예: examples/sph_box.part, dem_cyl.part, mesh_hex.part(+hex.inp).
브라우저·AI 통로: 입력 끝에 `@file c.stl` … `@end` 로 파일을 넣고 sp_run 하면 결과가 `## file <이름>` 절로 돌아옴.
