const short = id => `https://www.youtube.com/shorts/${id}`;
const workshop = seconds => `https://www.youtube.com/watch?v=wIQ2or3Lh4s&t=${seconds}s`;
const claude = 'https://code.claude.com/docs/en';
const chatgpt = 'https://learn.chatgpt.com/docs';
const stitch = 'https://github.com/google-labs-code/stitch-skills';
const claudeShort = short('79-GDKCayKM');
const chatgptShort = short('6I7507H8RdA');
const stitchShort = short('zT2IqZRnkLw');

export const skillPicks = [
  { id: 'claude', title: 'Claude', description: 'Claude Code로 화면을 설계하고 코드를 검토하거나, Claude에서 반복 문서 작업을 정리할 때.', entries: [
    ['Playground', '플러그인', '버튼과 글꼴을 바꿔 보면서 결과를 즉시 확인하는 단일 HTML 시안을 만듭니다.', '가상 시험 일정 화면의 글자 크기와 카드 간격을 조절하는 시안을 만들어줘. 마음에 드는 설정을 요청문으로 복사할 수 있게 해줘.', workshop(46), 'https://claude.com/marketplace/plugins/playground', '추가 영상 00:46'],
    ['HTML Plan', '요청 방식', '복잡한 구현 계획을 브라우저에서 읽을 수 있는 HTML로 정리합니다.', '등록과 검색 기능의 변경 계획을 HTML 한 장에 정리해줘. 바꿀 파일과 확인할 항목을 보여주고, 구현은 계획을 검토한 뒤 진행하자.', workshop(107), `${claude}/commands`, '추가 영상 01:47 · Anthropic 명령 문서는 계획 모드 참고용'],
    ['Karpathy Guidelines', '공개 지침', '가정을 먼저 밝히고, 필요한 부분만 바꾸며, 성공 여부를 확인할 기준을 정합니다.', '검색 안내 문구만 바꾸기 전에 가정을 적고, 결과가 0개와 1개일 때를 각각 확인해줘.', workshop(168), 'https://github.com/multica-ai/andrej-karpathy-skills', '추가 영상 02:48 · 사전의 Karpathy 관련 항목과 함께 보기'],
    ['Superpowers', '플러그인 · 스킬 묶음', '기획, 작업 분할, 테스트, 디버깅, 코드 리뷰를 순서 있게 진행하는 스킬 묶음입니다.', '일정 검색 기능을 만들기 전에 요구사항을 확인하고, 작은 작업과 테스트 기준으로 나눠줘.', claudeShort, 'https://github.com/obra/superpowers', '기존 사전 관련 항목을 보강하는 참고'],
    ['find-skills', '스킬', '하려는 일에 맞는 공개 스킬 후보를 찾고 원문을 비교합니다.', '모바일 웹 화면 검토 스킬 후보 3개를 찾아줘. 작성자, 원문, 필요한 권한과 도구를 비교하고 설치 전 결과를 보여줘.', short('8ifYz2Qq0dA'), 'https://github.com/vercel-labs/skills/blob/main/skills/find-skills/SKILL.md'],
    ['docx · Internal Comms', '스킬', 'docx는 Word 문서 작업에, Internal Comms는 진행 보고나 공지 초안에 활용합니다.', '가상 시험 메모를 보고용 Word 초안으로 정리해줘. 확정 결과와 미확인 사항을 표시하고, 주간 공유용 요약도 작성해줘.', short('E1d2KT4Ek-o'), 'https://github.com/anthropics/skills'],
    ['Codex 리뷰 연결', 'OpenAI 플러그인', 'Claude Code 안에서 Codex에 코드 검토를 맡길 수 있습니다.', '연결된 환경에서 /codex:review로 변경을 읽기 전용으로 검토하고, 의심되는 문제의 재현 방법을 확인합니다.', short('uwa_I6cLF4o'), 'https://github.com/openai/codex-plugin-cc'],
    ['서브에이전트 · 워크플로', '제품 기능', '조사와 테스트 계획처럼 분리할 수 있는 일을 역할별로 맡기고 결과를 모읍니다.', '목록 검색 화면에서 입력 오류와 모바일 배치를 각각 검토한 뒤 빈도와 영향을 비교해줘.', claudeShort, `${claude}/how-claude-code-works`],
    ['Chrome · 커넥터 · Remote Control', '제품 기능', 'Chrome 연동은 화면 조작, 커넥터는 외부 서비스 연결, Remote Control은 다른 기기에서 세션을 이어가는 데 쓰입니다.', '허용된 테스트 환경에서 공개 데모의 빈 입력 안내를 확인하고 결과만 정리해줘.', claudeShort, `${claude}/overview`],
    ['AutoResearch', '커뮤니티 스킬', '같은 기준으로 변경 전후를 측정하고, 개선 효과가 있던 시도만 남기는 실험 방식입니다.', '가상 데이터로 렌더링 시간을 측정해줘. 실험은 복사본에서 최대 3회로 제한하고 기준값, 변경, 결과를 기록해줘.', workshop(255), 'https://github.com/uditgoenka/autoresearch', '추가 영상 04:15 · Karpathy 원본 연구 저장소와 별도 프로젝트'],
    ['/loop · /schedule', '반복·예약 기능', 'loop는 열린 세션에서 반복 확인하고, schedule은 클라우드 예약 작업을 구성합니다.', '테스트 상태를 일정 간격으로 총 3회만 읽고 요약해줘. 실행 환경과 중지 방법을 먼저 알려줘.', workshop(337), `${claude}/overview`, '추가 영상 05:37 Loop · 06:25 Schedule'],
    ['/batch · /simplify', '개발 작업 기능', 'batch는 큰 변경을 나누는 데, simplify는 변경 코드의 중복과 복잡함을 살피는 데 사용합니다.', '폼 안내 문구 수정과 검색 로직을 분리하고, 같은 파일을 동시에 수정할 가능성을 먼저 확인해줘.', workshop(432), 'https://support.claude.com/en/articles/14554000-claude-code-power-user-tips', '추가 영상 07:12 Batch · 07:58 Simplify'],
    ['/doctor · /insights', '진단 기능', 'doctor는 설치와 설정을 점검하고, insights는 이 기기의 최근 세션 사용 패턴을 보고서로 정리합니다.', '설정 점검 결과에서 바로 고칠 문제와 추가로 확인할 항목을 나눠줘.', workshop(534), `${claude}/commands`, '추가 영상 08:54 Checkup · 09:59 Insights'],
  ] },
  { id: 'chatgpt', title: 'ChatGPT', description: '반복되는 업무 규칙을 스킬로 저장하고, 자료 조사나 보고서 같은 작업에 적용할 때.', entries: [
    ['Skills', '스킬 작성·재사용', '반복하는 일의 입력, 절차, 결과 형식을 안내서로 남겨 다시 씁니다.', '가상 시험 기록에서 시험명·조건·판정을 표로 정리하는 스킬 초안을 만들어줘. 값이 없으면 미확인으로 표시해줘.', chatgptShort, `${chatgpt}/build-skills`],
    ['ChatGPT Work · Dots', '제품 기능', 'Work는 조사나 문서 작성처럼 결과물이 있는 작업을 맡기는 데, Dots는 상황을 기억하며 후속 작업을 이어가는 데 쓰입니다.', '공개 자료로 주간 기술 동향 요약을 만들고, 결과에 날짜와 출처를 달아줘.', chatgptShort, `${chatgpt}/dots/tasks-and-memory`],
    ['Plugins', '제품 기능', '허용된 앱이나 자료를 ChatGPT 작업에 연결합니다. 사용할 수 있는 앱과 권한은 환경에 따라 달라집니다.', '승인된 테스트 폴더의 가상 자료를 읽고, 참조한 파일과 요약만 알려줘.', chatgptShort, `${chatgpt}/plugins`],
    ['Appshots · Computer Use · Remote', '제품 기능', 'Appshots는 현재 창의 맥락을 전달하고, Computer Use는 화면을 조작하며, Remote는 연결된 기기에서 작업을 확인하거나 이어갑니다.', '공개 데모 화면을 기준으로 잘린 글자와 작은 버튼을 찾아줘. 어디를 확인했는지 함께 적어줘.', chatgptShort, `${chatgpt}/remote-connections`],
    ['짧은 프롬프트 패턴', '요청 방식', 'ALT3나 ELI10처럼 영상에서 소개한 표현을 쓸 때는 원하는 결과도 문장으로 적습니다.', '대안을 3개 제시하고, 각각의 이유와 단점을 비교해줘. 10살도 이해할 수 있도록 쉬운 말로 써줘.', short('R87a8A6uTxA'), `${chatgpt}/prompting`, '영상 속 별칭은 공식 명령이나 설정 이름과 구분'],
  ] },
  { id: 'antigravity', title: 'Google Antigravity', description: 'PICKIT 스킬 모음에 나온 Stitch Skills를 Antigravity에서 쓰는 방법과 Google 공식 스킬 작성 자료를 모았습니다.', entries: [
    ['Stitch Skills', '스킬 묶음 · MCP 연결', 'Stitch와 연결해 자연어로 화면 시안을 만들거나 편집합니다. Google 저장소에서 Antigravity 호환성을 확인할 수 있습니다.', '가상 시험 일정 목록을 모바일 카드와 PC 표로 각각 시안으로 만들어줘. 검색 위치가 잘 보이게 해줘.', stitchShort, stitch, 'PICKIT 종합 스킬 쇼츠에서 발견 · Antigravity 적용은 Google 공식 원문 참고'],
    ['DESIGN.md 추출', 'Stitch 스킬', '기존 화면 코드에서 색상, 글꼴, 여백 같은 디자인 규칙을 추출해 다음 화면에 재사용합니다.', '내 가이드북의 공개 CSS를 분석해 색상·글꼴·버튼 간격을 DESIGN.md 초안으로 정리해줘.', stitchShort, stitch, 'PICKIT에 소개된 Stitch Skills의 공식 저장소에서 확인한 적용 예'],
    ['나만의 SKILL.md', '공식 실습', 'Antigravity가 반복 작업에 참고할 지침과 필요한 자료를 한 폴더에 모읍니다.', '가상 예제 사이트를 변경할 때마다 390px 화면과 기본 버튼을 확인하는 스킬 초안을 써줘.', 'https://www.youtube.com/watch?v=4mnP1lRdUm8', 'https://codelabs.developers.google.com/getting-started-with-antigravity-skills', 'Google 공식 보충 영상'],
  ] },
];

const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function renderSkillPicks() {
  return `<section id="skill-picks" hidden aria-labelledby="skill-picks-title">
    <div class="section-heading">
      <h2 id="skill-picks-title" tabindex="-1">AI 도구별 추천 스킬</h2>
      <button class="quiet" data-reset>사전으로 돌아가기</button>
    </div>
    <p>PICKIT 쇼츠와 추가 영상에서 골랐습니다. 도구별로 펼쳐 한 줄 설명, 연습 예시, 원문을 확인하세요.</p>
    <nav class="skill-picks-nav" aria-label="AI 도구별 분류">${skillPicks.map(group => `<a href="#skill-picks-${group.id}">${group.title}</a>`).join('')}</nav>
    ${skillPicks.map(group => `<details class="cli-group" id="skill-picks-${group.id}">
      <summary>${group.title} · ${group.entries.length}개</summary>
      <p class="skill-picks-intro">${group.description}</p>
      <div class="skill-picks-list">${group.entries.map(([name, type, description, example, video, source, note]) => `<details class="skill-pick">
        <summary><strong>${escape(name)}</strong> <span>${escape(type)}</span><small>${escape(description)}</small></summary>
        <p>${escape(example)}</p>${note ? `<p class="skill-pick-note">${escape(note)}</p>` : ''}
        <div class="skill-pick-links"><a href="${escape(video)}" target="_blank" rel="noopener noreferrer">영상 보기</a><a href="${escape(source)}" target="_blank" rel="noopener noreferrer">공식 문서·원본 저장소</a></div>
      </details>`).join('')}</div>
    </details>`).join('')}
    <p class="skill-picks-credit">영상 설명과 챕터에서 주제를 골랐습니다. 기능과 호환성은 각 원문에서 확인하세요. <a href="https://www.youtube.com/@PICKIT_OFFICIAL-f9u/shorts" target="_blank" rel="noopener noreferrer">PICKIT 쇼츠</a></p>
  </section>`;
}
