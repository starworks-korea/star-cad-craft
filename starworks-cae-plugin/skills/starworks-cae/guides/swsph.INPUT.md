# swsph 입력 (.sph, 글 한 줄 = 명령 하나, `#` 뒤는 주석)
단위는 한 벌(예: m·s·kg·Pa).

| 명령 | 뜻 |
|---|---|
| `swsph \| 제목` | 첫 줄(선택) |
| `tag <이름>` | 결과 파일 앞 이름 |
| `dx <간격>` | 입자 간격 (모양 명령보다 먼저) |
| `opt h=1.3 cfl=0.3 av=1,2 as=0.3 [delta=0]` | h/dx, 시간 간격 계수, 인공 점성 α,β, 인공 응력 ε, δ-SPH 밀도 확산(유체 0.1) |
| `mat <id> rho= e= nu= [sy= hard= epsf= pcut=] [eos=mg c0= s= g0=]` | 소재 (탄성 → J2 소성 → 파괴) |
| `fluid <id> rho= c0= [gamma=7] [mu=0]` | 약압축 유체(물·수지): Tait p = B((ρ/ρ0)^γ − 1), B = ρ0 c0²/γ, 층류 점성 μ (Pa·s). c0 ≥ 10 × 가장 빠른 속도 |
| `gravity gx,gy,gz` | 중력 가속도 (위치 에너지도 에너지 보고에 들어감) |
| `cyl part= mat= r= h= [c=x,y,z] [v=vx,vy,vz]` | 원통(축 z, 바닥 c) |
| `block part= mat= lo=x,y,z hi=x,y,z [v=]` | 상자 |
| `csv <파일> part= mat= [v=]` | swpart `export csv` (id,x,y,z,r,vol,src) 입자 |
| `hydrostatic zs=<수면>` | 모양 명령 뒤: 유체 입자 처음 압력을 정수압으로 (없으면 물기둥이 출렁임) |
| `wall n=nx,ny,nz d= [sym\|noslip]` | 평면 n·x = d, 입자는 n·x ≥ d 쪽. sym = 대칭면(미끄럼), noslip = 붙는 벽(점성 유체 바닥) |
| `run t=<끝 시간> [hist=200]` | 풀기 |

보고: `# end … length shortening widening max_ep damaged`, `# energy KE IE PE total (start)`, `# wall1 max_force`, `# damaged_z0 from to`.
파일: `{tag}_hist.tsv`(time KE IE KE+IE length widening max_ep n_damaged wall1_force momentum_z xmax zmax — xmax 는 유체 앞머리), `{tag}_final.csv`(x,y,z,vx,vy,vz,rho,p,seq,ep,dmg,part).
예: examples/bar_1d.sph, taylor_cu.sph, spall.sph, hydrostatic.sph, dambreak.sph, resin_spread.sph. 브라우저·AI: 입력 끝 `@file 이름` … `@end`, 결과는 `## file 이름` 절.
