# swprop 입력 (명령 한 줄)
`swprop help` 가 전체 목록. 카드 이름은 materials/cards 의 id (대소문자 무시). 값은 `이름=값`, SI 단위.
| 명령 | 뜻 | 예 |
|---|---|---|
| list [분류] | 내장 카드 목록 | `list eos` |
| show <카드> | 값·출처·처음 압력·음속 | `show EOS-GRUN-CU-OFHC` |
| eos <카드> mu= e= | 압력·음속 | `eos EOS-GRUN-WATER mu=0.2` |
| hugoniot <카드> upmax= n= | 주 Hugoniot 표 | `hugoniot EOS-GRUN-PMMA upmax=1500` |
| impact <A> <B> v= tf= tt= zones= | 판 충돌: 임피던스 맞춤 + 1D 충격파 계산 | `impact EOS-GRUN-STL-4340 EOS-GRUN-EPOXY v=800` |
| visc / pvt / gas | 사출 점도 / pvT / 기체 | `visc PP-GENERIC-MELT gdot=1000 t=503.15` |
| magnet / loss / sigma | 자석 온도 / 철손 / 온도별 전도율 | `loss EM-M270-35A f=400 b=1.0` |
