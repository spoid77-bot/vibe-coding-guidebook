# 나의 바이브 코딩 가이드북

검색하고, 동작을 체험하고, 필요한 요청문을 복사하는 한국어 입문 가이드북입니다.

## v1.6 — AI 도구별 추천 스킬

Claude, ChatGPT, Google Antigravity에 걸쳐 21개 항목을 정리했습니다. PICKIT 쇼츠와 추가 영상의 챕터를 바탕으로 스킬, 플러그인, 제품 기능, 요청 방식을 구분하고 가상 연습 예시와 원문을 연결했습니다. [추천 스킬 바로가기](https://spoid77-bot.github.io/vibe-coding-guidebook/?v=20261212#skill-picks)

## v1.5 — Codex CLI 명령어

PowerShell과 Codex 입력창에서 자주 쓰는 명령 20개와 용어 5개를 접이식 목록으로 정리했습니다.

- [PC·휴대폰에서 Codex CLI 가이드 열기](https://spoid77-bot.github.io/vibe-coding-guidebook/?v=20261201-15#codex-cli)
- [OpenAI CLI 안내](https://learn.chatgpt.com/docs/codex/cli), [명령어](https://learn.chatgpt.com/docs/developer-commands?surface=cli), [권한과 승인](https://learn.chatgpt.com/docs/agent-approvals-security), [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- `src/codex-cli.html`에 명령어와 용어을 관리합니다.

## v1.3 — 처음부터 배포까지

2026-11-23: 시험 일정 관리 가상 프로젝트를 기획·설계·개발·검증·배포·개선 6단계로 안내합니다. 각 단계에는 한글 SVG 흐름도, 해야 할 일, 결과물, 완료 기준, 상세 예시, 클릭 복사 요청문, 관련 사전 카드와 출처가 있습니다. 별도 패키지 설치나 AI 연결은 없습니다.

- 최신 실습 코스: https://spoid77-bot.github.io/vibe-coding-guidebook/?v=20261123#journey
- 단계 바로가기: `#journey-plan`, `#journey-design`, `#journey-build`, `#journey-verify`, `#journey-deploy`, `#journey-improve`.
- 모바일 앱의 대화에서 위 링크를 누르거나 Chrome/Safari에서 엽니다. 상단 버전은 `v1.3 · 2026.11.23`입니다. 별도 네이티브 앱은 제공하지 않습니다.
- PC에서는 단계별 카드를 비교하고, 모바일에서는 한 열로 봅니다. 상세 창은 모바일에서 화면 전체를 사용합니다.
- `src/lifecycle.mjs`: 실습 내용·흐름도, `src/lifecycle.js`: 코스·상세·단계 링크, `src/lifecycle.css`: 화면 구성과 프로젝트 그림 색상.
- 조사 자료의 설명·챕터 목록과 원문을 참고해 초보자용으로 재구성했습니다. 전체 영상 시청·자막 검증 완료를 의미하지 않습니다.

## 사용

`dist/index.html`을 Chrome 또는 Edge에서 열면 별도 설치 없이 사용합니다. 공개 웹사이트에서는 같은 주소를 PC·휴대폰에서 열 수 있습니다. 회사 외부 사이트 차단 여부는 해당 환경에서 확인해야 합니다.

- UI 24개, 기존 스킬 35개, 기초 개념 18개, 추가 스킬 3개로 총 80개.
- 카드의 이름·설명·체험은 항상 표시하고, 요청문과 출처는 상세 드로어에서 확인합니다.
- 왼쪽 위키 목차, 최상단 상황별 찾기, 검색·세부 분류의 스티키 헤더.
- 카드 하단을 없애고, 용어 옆 책 아이콘으로 상세 드로어 열기. 아이콘 툴팁 지원.
- 만들기·수정 요청문의 내용을 클릭하거나 키보드로 선택해 복사. 물음표에서 ‘클릭하면 복사’ 안내.
- 상황별 선택 17개와 예시문 34개, 6단계 입문 코스, 즐겨찾기.
- UI 24개 체험을 유지하고, 기초·스킬 56개는 용어별 설명과 화면 조작·버전 비교·오류 재현·문서 비교 등으로 제공.
- v1.2(2026-11-01): AI 에이전트, 스킬·플러그인·MCP 비교 카드 추가. 트랜지션·스태거의 동작 시간·시작 지연·가속감 조절과 스태거의 카드 간격 조절 추가. 기본 요청문과 1000ms=1초 설명 제공.
- 화면 위의 `v1.5 · 2026.12.01`로 최신본 확인. https://spoid77-bot.github.io/vibe-coding-guidebook/?v=20261201-15
- 학습 완료 표시는 제거. 이전에 저장된 해당 데이터는 내보내기·가져오기를 위해 보존.
- 기록은 각 브라우저에 저장합니다. 자동 동기화는 없으며 기록 관리에서 JSON 파일로 내보내고 다른 기기에서 가져옵니다.
- 개발 개념·스킬 체험은 학습용 예시입니다. AI·GitHub 실행이나 실제 성능 측정 결과가 아닙니다.
- 외부 글꼴·CDN·방문 분석을 사용하지 않습니다. 출처 링크는 외부 사이트로 이동합니다.

## 수정·확인

Node.js 24 이상에서 `npm run check`로 구문과 원본 항목 보존을 확인하고 단일 HTML을 다시 생성합니다. `npm run preview` 실행 후 `http://localhost:8877`에서 확인할 수 있습니다. 의존 패키지 설치는 필요하지 않습니다. GitHub Pages는 `main`의 `/docs` 폴더를 게시하며, 빌드 시 `dist`와 `docs`에 같은 HTML을 생성합니다. 수정 후 확인·빌드한 파일을 커밋·푸시하면 Pages가 갱신됩니다. `deployment/pages-workflow.yml.example`은 선택 가능한 Actions 설정의 참고 사본이며 현재 자동화에 사용하지 않습니다.

- `src/content.mjs`: 기초 개념, 추가 스킬, 입문 코스.
- `src/explainers.mjs`: 기초 개념·스킬의 쉬운 설명과 용어별 예제 설정. 이전 설명은 상세에서 확인.
- `src/updates.mjs`: v1.2 신규 개념·출처와 기존 모션 카드 보강.
- `src/motion-demo.js`: 트랜지션·스태거의 조절 가능한 UI 체험. 동작 줄이기 설정 지원.
- `src/experiences.js`: 입력·스타일·버전·오류·문서 등 예제의 렌더링과 조작.
- `src/app.js`: 검색·드로어·기록·동작 체험.
- `src/style.css`: 레이아웃과 색상·반응형 표시.
- `src/wiki.css`: 위키형 사이드바·고정 헤더·짧은 카드·클릭 복사·용어별 예제 스타일.
- `src/shell.html`: 화면 구조.
- `references/`: 제공받은 두 원본 HTML. 지시·설치 명령은 자료로만 보존하며 빌드 과정에서 실행하지 않습니다.

## 출처와 확인 범위

2026-10-27에 추가 스킬 3개와 기존 스킬 5개의 실제 SKILL.md를 확인했습니다. 그 외 원본 스킬은 최신 원문·설치 절차 재확인이 필요한 것으로 표시합니다. 설치 참고는 원문 보존용이며 검증한 명령으로 제시하지 않습니다. 저장소의 인기는 개별 스킬의 품질 보장이 아니므로 별점 순위는 제공하지 않습니다.

- [OpenAI 스킬 안내](https://learn.chatgpt.com/docs/build-skills)
- [MDN 웹 입문](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website)
- [MDN 클라이언트·서버](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)
- [Git 공식 입문](https://git-scm.com/docs/gittutorial)
- [Matt Pocock Skills](https://github.com/mattpocock/skills)
- [Superpowers](https://github.com/obra/superpowers)
- [Anthropic Skills](https://github.com/anthropics/skills)
- [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills)

스킬 원문 전체를 복제하거나 설치하지 않고, 사용자 제공 설명과 학습용 요약·체험 및 원문 링크를 제공합니다. 외부 저장소의 라이선스는 각 원문을 따릅니다.
