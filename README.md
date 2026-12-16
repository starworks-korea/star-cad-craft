# Star CAD Craft (스타 CAD 크래프트)

**Model 3D parts as code, and let your AI agent drive the CAD.**
**3D 모델을 코드로 쓰고, AI 에이전트가 CAD를 직접 다루게 합니다.**

Star CAD Craft is a browser CAD by [STARWORKS](https://starworks-korea.github.io/) with a Rust/WebAssembly engine and CATIA-like workbenches (Part Design, Sketcher, GSD, Assembly, Drafting, Robot, FEM).
This repository holds the open parts that connect it to editors and AI tools: the VS Code extension, the AI guide and examples.

스타 CAD 크래프트는 스타웍스가 만든 브라우저 CAD입니다(Rust/WebAssembly 엔진, CATIA 방식 작업대).
이 저장소에는 편집기·AI 연동용 공개 부분(VS Code 확장, AI 안내서, 예제)이 있습니다.

- Web CAD / 웹에서 바로 쓰기: https://starworks-korea.github.io/ko/tools.html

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
