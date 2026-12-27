# Starworks CAE skill for AI chats / 스타웍스 해석 스킬

Run Starworks solvers inside an AI chat: heat transfer and resin cure, composite laminate damage, RTM/infusion filling, nonlinear structure, explicit dynamics and more. The AI uses the bundled programs and material cards, not its own code.

AI 대화 안에서 스타웍스 솔버를 돌립니다. 열전달·수지 경화, 복합재 적층판 손상, RTM·인퓨전 수지 채움, 비선형 구조, 양해법 등. AI 는 자기가 짠 코드가 아니라 꾸러미 안의 솔버와 소재 카드로 풉니다.

## Install / 설치 (한 번)
1. Download / 받기: [starworks-cae-0.7.0.zip](https://github.com/starworks-korea/star-cad-craft/raw/main/cae-skill/starworks-cae-0.7.0.zip) (17 MB, do not unzip / 압축 풀지 않음)
2. claude.ai → Settings → Capabilities → turn on "Create and edit files" (older name: "Code execution and file creation") / 설정 「기능」에서 "파일 만들기 및 편집"(옛 이름 "코드 실행 및 파일 만들기") 켜기
3. Click **Plugins** in the sidebar (or open claude.ai/plugins) → **Add** → **Upload plugin** → choose the zip. It then shows under "Your plugins". / 왼쪽 「플러그인」(또는 claude.ai/plugins) → 「추가」 → 「플러그인 업로드」로 파일 올리기. 올라가면 「내 플러그인」에 보입니다.
   - Older layout: Customize → Skills → "+" → Create skill → Upload a skill. / 옛 화면: Customize → Skills → "+" → Upload a skill.
   - Team/Enterprise: an owner must allow code execution and skills in Organization settings → Plugins. / 팀·기업 요금제는 관리자가 조직 설정 「플러그인」에서 코드 실행과 스킬을 허용해야 합니다.

## Use / 쓰기
In a new chat / 새 대화에서:
- `starworks-cae 로 열전달 예제 nafems-t3 를 풀고 그림으로 보여줘`
- `복합소재 적층판 인장 해석해줘`
- (STEP 파일을 붙이고) `이 부품 아랫면을 150도로 두고 윗면은 공기 대류로 열전달 해석해줘`
- `두께 0.5 mm 판을 지름 16 mm 펀치로 블랭킹(타발)하는 해석 해줘, 틈새 5%` (10~20분 걸립니다)
- `평직 프리프레그를 반구 펀치로 드레이핑하는 해석 해줘` (1~4분)
- `100×100×1 mm 알루미늄 6061-T6 판을 지름 30 둥근 펀치로 30 mm 누르는 성형해석 해줘` (2~5분)

## What is inside / 들어 있는 것
- Solver programs for Linux x86-64 (they run in the AI's cloud sandbox; nothing is installed on your computer) / 리눅스용 솔버 실행 파일(AI 쪽 클라우드에서 돕니다. 내 컴퓨터에 설치하는 것은 없습니다)
- Material cards (representative values from standards, handbooks and papers, or stated assumptions), input guides, examples / 소재 카드(규격·핸드북·논문 대표값 또는 가정값), 입력 안내, 예제
- Source code is not included / 소스 코드는 들어 있지 않습니다

## Limits / 한계
- Works where the AI can run Linux programs (claude.ai web chats). Not on macOS local sessions or Gemini. / AI 가 리눅스 프로그램을 돌릴 수 있는 곳(claude.ai 웹 대화)에서 됩니다. 맥 로컬 실행·Gemini 는 안 됩니다.
- STEP (.step/.stp) solids are read, meshed and their faces picked by words ("bottom face at 150 ℃"); heat transfer uses this mesh directly. Separate bodies are not joined; no IGES/STL. / STEP 솔리드를 읽어 격자로 나누고 "아랫면 150도"처럼 말로 면을 골라 조건을 겁니다(열전달에 바로 연결). 몸체 사이 이음, IGES·STL 은 아직 없습니다.
- Circular blanking (`swblank`): punch force and rollover are calculated; sheared / fracture length and burr are printed as "검증 전 참고값" (not yet validated), and anything outside the validated case (TS275 0.5 mm, Ø16, clearance 3·5 %) is marked "검증 범위 밖". / 원형 블랭킹: 펀치 하중·처짐은 계산값, 전단면·파단면·버는 "검증 전 참고값"으로 표시됩니다.
- Hemisphere draping of a fabric / prepreg sheet (`swdrape`): punch Ø100 and sheet 240×240 are fixed; only the one-ply woven case is validated (fishnet solution, RMS 1.4–1.9°), UD plies are "검증 전 참고값". / 반구 드레이핑: 형상 고정, 평직 한 장만 검증됨, UD 적층은 "검증 전 참고값".
- Sheet-metal forming (`swform`, with the round-punch deck generator `rdcup`): shells and rigid tools; contact force is noisy, so the guide tells the AI to say whether a peak force is the smoothed or the single-sample value. / 판재 성형: 쉘 요소·강체 금형, 최대 힘은 다듬은 값인지 한 시점 값인지 밝힙니다.

## Verification / 검증
Results are computed values that no person has checked. Need an analysis verified? Starworks compares it with physical tests and corrects the model (paid).
이 꾸러미가 내는 값은 사람이 확인하지 않은 계산값입니다. 해석에 대한 검증이 필요하신가요? ㈜스타웍스가 실물 시험과 비교해 검증하고 해석을 고쳐 드립니다(유료).
→ https://starworks-korea.github.io/ko/contact.html

## Terms / 사용 조건
This folder is **not** under the repository's MIT licence. See `TERMS.md` inside the zip: free for your own direct use; redistribution, bundling into products and paid analysis services need an agreement with Starworks; no reverse engineering; no warranty.
이 폴더는 저장소의 MIT 라이선스가 아닙니다. 압축 파일 안 `TERMS.md` 를 따릅니다. 직접 쓰는 것은 무료, 다시 나눠 주기·제품에 넣기·돈 받는 해석 서비스는 ㈜스타웍스와 협의, 역분석 금지, 무보증.

Check / 확인: `sha256sum -c SHA256SUMS.txt`
