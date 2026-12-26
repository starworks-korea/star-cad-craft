# Star CAD Craft (스타 CAD 크래프트)

**Model 3D parts as code, and let your AI agent drive the CAD.**
**3D 모델을 코드로 쓰고, AI 에이전트가 CAD를 직접 다루게 합니다.**

Star CAD Craft is an AI-connected **CAE** system by [STARWORKS](https://starworks-korea.github.io/): it analyzes the physics of robots and products, drives the robot from the results, and shows how the product deforms and moves. Scan comparison, inspection, structural / flow / EM / composite analysis and robot control live in one browser app (Rust/WebAssembly engine; workbenches Part Design, Sketcher, GSD, Assembly, Drafting, Robot, FEM, Flow, Scan).
This repository holds the open parts that connect it to editors and AI tools: the VS Code extension, the AI guide and examples.

스타 CAD 크래프트는 로봇과 제품의 물리를 해석하고, 그 결과로 로봇을 직접 제어하며, 제품의 변형과 움직임을 눈으로 확인하는 AI 연동 **CAE** 시스템입니다(스캔 비교·검사·구조/유동/전자기장/복합소재 해석·로봇 제어, Rust/WebAssembly 엔진).
이 저장소에는 편집기·AI 연동용 공개 부분(VS Code 확장, AI 안내서, 예제)이 있습니다.

- Web CAD / 웹에서 바로 쓰기: https://starworks-korea.github.io/ko/tools.html
- CAE solvers inside an AI chat / AI 대화 안에서 솔버 돌리기: [`cae-skill/`](cae-skill/) (programs only, own terms / 실행 파일만, 별도 사용 조건)

## Use it with / 함께 쓰는 도구
| Tool | How |
|---|---|
| **VS Code** (+ Claude Code, Codex, Gemini CLI, Copilot, Cline) | Install the extension in [`vscode-ext/`](vscode-ext/) → open a folder → *Star CAD Craft: New Model File* → save a `.swcad` file and the 3D view redraws |
| **Claude Code / Codex / Gemini CLI** (terminal) | Put [`guides/SWCAD_GUIDE.md`](guides/SWCAD_GUIDE.md) in your project; the agent writes `.swcad` files and reads `<name>.result.json` / `<name>.png` |
| **Chrome + AI extension** | Open the web CAD and ask with the words **"스타캐드 커맨드"** (Star CAD command) so the AI uses the command interface (`CAD.run(...)`) instead of clicking menus |

## .swcad in 10 lines
```
let W = 80
let H = 40
sketch xy
rect 0,0 {W},{H}
pad length=10
for k = 0 to 2
  hole d=6 depth=10 x={(k-1)*25} y=0
end
fillet r=2
view iso
```
Units: mm and degrees. Full syntax and command list: [`guides/SWCAD_GUIDE.md`](guides/SWCAD_GUIDE.md). More in [`examples/`](examples/).

## Repository layout / 구성
```
vscode-ext/     VS Code extension source (publisher: starworks-korea, id: star-cad-craft)
guides/         AI guide (syntax, commands, agent loop)
examples/       .swcad examples
.github/        auto-publish to the VS Code Marketplace (needs VSCE_PAT secret) + hourly sync of guides/ from the CAD source (SYNC.txt)
```

## Roadmap / 다음 단계
- MCP server (Model Context Protocol) and listing in the official MCP Registry
- Open VSX listing
- Claude Code plugin marketplace

## License
MIT for the files in this repository. The web CAD and its engine are provided by STARWORKS under their own terms.
문의 / Contact: https://starworks-korea.github.io/
