# swmat 입력 = 소재 카드 TOML (materials/FORMAT.md 4장)
- `model` = 모델 ID(MAT_036 …), `[params]` 키 = 모델 파일 params 이름(LS-DYNA 변수 대문자).
- 곡선 `[curve.<변수>]` eps/sig(또는 x/y, gamma/tau), 여러 곡선 `[table.<변수>] axis="RATE"|"T" values=[..]` + `[curve.<변수>_1]`…
- 열팽창: `[params] ALPHA_TE`(swmat 안 이름) — 카드의 `[expansion] ALPHA` 는 CAD 묶기 도구가 ALPHA_TE 로 넘김(다음 판에서 직접 읽음).
- 침식: SIGVM SIGP1 MXEPS EFFEPS(유효 소성 변형률로 봄) MXPRES MNPRES SW_CL 을 [params] 에.
- 단위: 카드 units 그대로 계산(일관 단위). 기본 mm-t-s-N-MPa.
