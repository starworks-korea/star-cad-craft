# swpipe 입력 형식 (MOD-014)
한 줄에 하나, `#` 뒤는 설명. 첫 낱말이 `gas`·`tube`·`state`·`split` 중 하나라도 있으면 **기체 관**, 아니면 **배관망**.

## 1. 배관망 (.pipe) — 비압축 정상 상태
| 줄 | 뜻 | 단위·기본값 |
|---|---|---|
| `fluid water` / `air` / `oil` | 물 20 ℃ ρ 998.2·μ 1.002e-3, 공기 20 ℃ ρ 1.204·μ 1.813e-5, 기름(ISO VG46 40 ℃) ρ 870·μ 0.087 | 기본 water |
| `fluid rho=… mu=…` 또는 `rho …` `mu …` | 직접 값 | kg/m³, Pa·s |
| `g 9.80665` | 중력 | m/s² |
| `tol 1e-9` | 뉴턴 멈춤(최대 \|ΔQ\|/최대 \|Q\|) | — |
| `node <이름> [z=] [h=] [p=] [q=]` | 절점. h= 고정 수두, p= 계기압(z 와 함께 수두로 바뀜), q= **나가는** 유량(사용량, 음수 = 들어옴) | m, m, kPa, L/s |
| `pipe <이름> <시작> <끝> L= D= [eps=] [K=]` | 관. 양(+) 유량 = 시작 → 끝 | m, mm, mm(기본 0.0015), — |
| `valve <이름> <시작> <끝> D= K= [L=0]` | 국부 손실만(밸브·엘보 등) | mm |
| `pump <이름> <흡입> <토출> h0= qmax=` | 펌프 H = h0(1 − (Q/qmax)²) | m, L/s |
고정 수두 절점이 하나 이상 있어야 함. 절점 순서는 상관없음(관 줄은 마지막에 읽음).

## 2. 기체 관 (.gas) — 1D 오일러, 이상 기체 (SI)
| 줄 | 뜻 | 기본값 |
|---|---|---|
| `gas gamma=1.4` | 비열비 | 1.4 |
| `tube L=1 n=400 [x0=0]` | 관 길이 m, 칸 수, 왼쪽 끝 x | 1, 400 |
| `split x=0.5` | 처음 왼쪽/오른쪽 상태가 나뉘는 곳 | 0.5 |
| `state left rho= u= p=` / `state right …` | 처음 상태 kg/m³, m/s, Pa | Sod 값 |
| `bc left open\|wall right open\|wall` | 끝 조건(open = 파가 빠져나감, wall = 반사) | open |
| `tend 0.2` · `cfl 0.5` · `out n=5` | 끝 시각 s, Courant 수(≤0.9), 내보낼 장면 수 | |

## 3. 출력
- 보고서 글: `#` 요약 줄 → 배관망 `[nodes]`·`[links]` 표(탭) / 기체 x·ρ·u·p·Mach 표(마지막 장면).
- 실행 파일에 결과 폴더를 주면 summary.txt(요약 줄 key 문장 + elapsed_s), result.tsv(보고서 전체), 기체는 hist.csv(step,t_s,dt_s,Co,mass,energy).
