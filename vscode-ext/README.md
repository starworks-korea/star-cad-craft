# Star CAD Craft — Code Modeling for VS Code

**Model 3D parts as code and watch them redraw live.** / **3D 모델을 코드로 쓰고, 저장하는 순간 옆 화면에서 다시 그려집니다.**

Star CAD Craft (스타 CAD 크래프트) is an AI-connected CAE system by STARWORKS (physics analysis of robots and products, robot control from the results, deformation and motion you can see; Rust/WebAssembly engine).
This extension opens it beside your editor. Every time a `.swcad` file is saved — by you or by an AI agent such as **Claude Code, OpenAI Codex, Gemini CLI or Cline** — the model is rebuilt from the top.

## How it works / 쓰는 법
1. Open a folder and run **Star CAD Craft: New Model File** (or open any `.swcad` file).
2. Press the **Open 3D View** button in the editor title (or click *Star CAD* in the status bar).
3. Edit and save. The 3D view redraws; a wrong line gets a red underline.
4. Two-way: what you do on the 3D screen (menus, buttons, Command Terminal) is added to the end of the file as lines. / 화면에서 한 작업도 파일 끝에 줄로 붙습니다. Work the code cannot rebuild (opened files, FEM …) is written as a comment, and the CAD asks before redrawing over it.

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
```

## For AI agents / AI 와 함께
- After each run the extension writes `<name>.result.json` (OK/ERR per line, error line, model tree) and `<name>.png` (picture of the 3D view) next to the file, so an agent can check its own work.
- It also writes **SWCAD_GUIDE.md**, **SWCAD_RULES.md** and a marked section in **CLAUDE.md / AGENTS.md / GEMINI.md**. Agents read those files automatically when they start, so they learn the syntax and commands without you explaining anything. Your own text in those files is kept.

## Syntax
| line | meaning |
|---|---|
| `# comment` | comment |
| `let NAME = expr` | variable |
| `{expr}` | computed number inside a command |
| `for i = 0 to 3 [step 1]` … `end` | loop |
| `repeat N [as k]` … `end` | loop N times |
| other lines | one CAD command (`sketch`, `rect`, `circle`, `line`, `pad`, `pocket`, `hole`, `fillet`, `chamfer`, `shell`, `plane`, `view` …) |

Units are mm and degrees. The 3D view needs an internet connection (it loads the CAD from starworks-korea.github.io). The same `.swcad` folder also works in the web CAD in Chrome (Tools > Code Modeling: Connect Folder).

웹에서 바로 쓰기: https://starworks-korea.github.io/ko/tools.html
