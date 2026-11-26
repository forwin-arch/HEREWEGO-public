const teams = [
  { id: "samsung", name: "삼성 라이온즈", short: "삼성", payroll2025: 132.07, daumId: "383" },
  { id: "kt", name: "kt wiz", short: "KT", payroll2025: 105.1093, daumId: "394601" },
  { id: "kia", name: "KIA 타이거즈", short: "KIA", payroll2025: 123.0265, daumId: "389" },
  { id: "lg", name: "LG 트윈스", short: "LG", payroll2025: 131.5486, daumId: "387" },
  { id: "doosan", name: "두산 베어스", short: "두산", payroll2025: 105.5154, daumId: "385" },
  { id: "ssg", name: "SSG 랜더스", short: "SSG", payroll2025: 131.13, daumId: "384" },
  { id: "nc", name: "NC 다이노스", short: "NC", payroll2025: 89.4777, daumId: "172615" },
  { id: "hanwha", name: "한화 이글스", short: "한화", payroll2025: 126.5346, daumId: "390" },
  { id: "lotte", name: "롯데 자이언츠", short: "롯데", payroll2025: 122.11, daumId: "386" },
  { id: "kiwoom", name: "키움 히어로즈", short: "키움", payroll2025: 43.9756, daumId: "382" }
];

const salaryCap2027 = 151.1709;

const sources = [
  { id: "list", outlet: "스포츠동아", date: "11.16", title: "KBO, FA 승인 선수 22명 공시…본격적인 돈전쟁 시작됐다", url: "https://sports.donga.com/sports/article/all/20261116/135032224/1" },
  { id: "latest", outlet: "스포츠경향", date: "11.26", title: "구자욱은 그렇다치고…6인의 FA 외야수 진로는?", url: "https://sports.khan.co.kr/article/202611260200006?pt=nv" },
  { id: "market", outlet: "일요신문", date: "11.26", title: "삼성은 잡고 싶고 SSG·두산은 탐내고…FA 최대어 구자욱의 몸값은", url: "https://www.ilyo.co.kr/?ac=article_view&entry_id=513806" },
  { id: "yang", outlet: "한겨레", date: "11.17", title: "“두산서 은퇴하고 싶었다” 양의지, 2년 최대 55억 FA 계약", url: "https://www.hani.co.kr/arti/sports/baseball/1287664.html" },
  { id: "otaegon", outlet: "엑스포츠뉴스", date: "11.17", title: "FA 1호 계약…오태곤, SSG와 3년 11억원 잔류", url: "https://www.xportsnews.com/article/2220204" },
  { id: "choi", outlet: "엑스포츠뉴스", date: "11.18", title: "최지훈, SSG와 4년 67억원 계약", url: "https://www.xportsnews.com/article/2220592" },
  { id: "moon", outlet: "스포츠동아", date: "11.22", title: "SSG, 문승원까지 15억 원 계약…FA 집토끼 전원 단속", url: "https://sports.donga.com/sports/article/all/20261122/135067273/1" },
  { id: "ssg", outlet: "뉴스1", date: "11.23", title: "내부 FA 3명 붙잡은 SSG, 이제 외부 FA에 눈길", url: "https://www.news1.kr/sports/baseball/6361985" },
  { id: "cap2025", outlet: "스포츠경향", date: "12.18.25", title: "2025 구단별 상위 40명 보수와 2027 샐러리캡 상한", url: "https://sports.khan.co.kr/article/202512181724003?pt=nv" },
  { id: "capRules", outlet: "연합뉴스", date: "09.24.25", title: "KBO, 2027년 샐러리캡 하한 도입 및 상한 조정", url: "https://www.yna.co.kr/view/AKR20250924132400007?input=1195m" },
  { id: "priceScenario", outlet: "스타뉴스", date: "11.20", title: "삼성 구자욱·원태인 FA 계약 규모와 샐러리캡 시나리오", url: "https://www.starnewskorea.com/sports/2026/11/20/2026111921343961656" },
  { id: "compensation", outlet: "아주경제", date: "11.22", title: "원태인·구자욱 및 FA 등급별 보상 규모", url: "https://www.ajunews.com/view/20261122152804004" },
  { id: "daumRoster", outlet: "다음스포츠", date: "2026 시즌", title: "KBO 구단별 선수단 명단", url: "https://sports.daum.net/team/kbo" }
];

const players = [
  { name: "원태인", team: "samsung", position: "선발 투수", grade: "A", stage: "contact", stageLabel: "영입 검토 보도", retention: 65, confidence: "보통", marketEstimate: "연평균 30억 원 가정", marketEstimateNote: "전 단장 기고의 비교 시나리오이며 구단 제시액이나 계약 전망 확정치가 아닙니다.", priceSource: "priceScenario", note: "삼성의 잔류 의지와 NC의 공개적인 관심이 함께 보도됐습니다.", source: "market" },
  { name: "전병우", team: "samsung", position: "내야수", grade: "C", stage: "market", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "FA 승인 이후 개별 협상 내용은 공개 보도에서 확인되지 않았습니다.", source: "list" },
  { name: "구자욱", team: "samsung", position: "외야수", grade: "A", stage: "contact", stageLabel: "복수 구단 접촉", retention: 50, confidence: "보통", marketEstimate: "10년 220억 원 시나리오", marketEstimateNote: "전 단장 기고가 다룬 가정치입니다. 보도된 구단 제안이나 계약 확정액이 아닙니다.", priceSource: "priceScenario", note: "삼성·SSG·두산의 접촉 및 해외 구단 신분 조회가 보도됐습니다.", source: "market" },
  { name: "김민수", team: "kt", position: "투수", grade: "B", stage: "market", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "FA 승인 명단은 확인됐으며, 개별 협상 소식은 추가 확인이 필요합니다.", source: "list" },
  { name: "한승혁", team: "kt", position: "투수", grade: "B", stage: "market", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "FA 승인 명단은 확인됐으며, 개별 협상 소식은 추가 확인이 필요합니다.", source: "list" },
  { name: "김상수", team: "kt", position: "내야수", grade: "C", stage: "market", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "FA 승인 명단은 확인됐으며, 개별 협상 소식은 추가 확인이 필요합니다.", source: "list" },
  { name: "오윤석", team: "kt", position: "내야수", grade: "B", stage: "market", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "FA 승인 명단은 확인됐으며, 개별 협상 소식은 추가 확인이 필요합니다.", source: "list" },
  { name: "김민혁", team: "kt", position: "외야수", grade: "A", stage: "market", stageLabel: "시장 진행 중", retention: 52, confidence: "낮음", note: "외야 FA 매물이 많아 경쟁 구도와 계약 조건이 변수로 언급됐습니다.", source: "latest" },
  { name: "배정대", team: "kt", position: "외야수", grade: "A", stage: "market", stageLabel: "시장 진행 중", retention: 52, confidence: "낮음", note: "외야 FA 매물이 많아 경쟁 구도와 계약 조건이 변수로 언급됐습니다.", source: "latest" },
  { name: "김태군", team: "kia", position: "포수", grade: "B", stage: "market", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "FA 승인 명단은 확인됐으며, 개별 협상 내용은 공개 보도에서 확인되지 않았습니다.", source: "list" },
  { name: "김호령", team: "kia", position: "외야수", grade: "C", stage: "contact", stageLabel: "타 구단 관심 보도", retention: 40, confidence: "낮음", note: "롯데·NC가 영입 가능성을 검토한다는 구단 발언이 보도됐습니다.", source: "market" },
  { name: "박동원", team: "lg", position: "포수", grade: "B", stage: "market", stageLabel: "시장 진행 중", retention: 58, confidence: "낮음", note: "FA 승인 이후 개별 협상 내용은 공개 보도에서 확인되지 않았습니다.", source: "list" },
  { name: "홍창기", team: "lg", position: "외야수", grade: "A", stage: "contact", stageLabel: "내부 협상 보도", retention: 60, confidence: "보통", note: "LG의 다년 계약 추진과 시즌 성적이 변수로 보도됐습니다.", source: "latest" },
  { name: "박치국", team: "doosan", position: "투수", grade: "B", stage: "market", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "FA 승인 명단은 확인됐으며, 개별 협상 내용은 공개 보도에서 확인되지 않았습니다.", source: "list" },
  { name: "양의지", team: "doosan", position: "포수", grade: "C", stage: "signed", stageLabel: "계약 확정", retention: 100, confidence: "확정", contract: "두산 2년 최대 55억 원", note: "FA 시장 개장 다음 날 원소속팀 두산과 계약했습니다.", source: "yang" },
  { name: "정수빈", team: "doosan", position: "외야수", grade: "B", stage: "contact", stageLabel: "에이전트 접촉 보도", retention: 70, confidence: "보통", note: "두산이 정수빈 측 에이전트와 면담했다는 보도가 나왔습니다.", source: "market" },
  { name: "문승원", team: "ssg", position: "투수", grade: "C", stage: "signed", stageLabel: "계약 확정", retention: 100, confidence: "확정", contract: "SSG 2+1년 15억 원", note: "11월 22일 SSG와 계약하며 잔류를 확정했습니다.", source: "moon" },
  { name: "오태곤", team: "ssg", position: "내야·외야", grade: "C", stage: "signed", stageLabel: "계약 확정", retention: 100, confidence: "확정", contract: "SSG 3년 11억 원", note: "FA 시장 개장 첫날 SSG와 계약했습니다.", source: "otaegon" },
  { name: "최지훈", team: "ssg", position: "외야수", grade: "B", stage: "signed", stageLabel: "계약 확정", retention: 100, confidence: "확정", contract: "SSG 4년 최대 67억 원", note: "오태곤에 이어 SSG와 계약하며 잔류했습니다.", source: "choi" },
  { name: "권희동", team: "nc", position: "외야수", grade: "B", stage: "contact", stageLabel: "시장 진행 중", retention: 55, confidence: "낮음", note: "원소속팀 NC의 관심은 있으나 구체적인 면담·계약은 확인되지 않았습니다.", source: "latest" },
  { name: "박상원", team: "hanwha", position: "투수", grade: "A", stage: "market", stageLabel: "시장 진행 중", retention: 58, confidence: "낮음", note: "한화는 내부 FA 잔류에 우선 집중한다는 입장을 밝혔습니다.", source: "market" },
  { name: "최재훈", team: "hanwha", position: "포수", grade: "B", stage: "market", stageLabel: "시장 진행 중", retention: 58, confidence: "낮음", note: "한화는 내부 FA 잔류에 우선 집중한다는 입장을 밝혔습니다.", source: "market" }
];

const teamFilters = document.getElementById("team-filters");
const playerGrid = document.getElementById("player-grid");
const teamSummaryGrid = document.getElementById("team-summary-grid");
const teamDetail = document.getElementById("team-detail");
const capOverview = document.getElementById("cap-overview");
const sourceList = document.getElementById("source-list");
const searchInput = document.getElementById("player-search");
const statusFilter = document.getElementById("status-filter");
const emptyState = document.getElementById("empty-state");
let selectedTeam = "all";
let selectedTeamDetail = "samsung";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function sourceById(id) {
  return sources.find((source) => source.id === id);
}

function teamById(id) {
  return teams.find((team) => team.id === id);
}

function renderTeamFilters() {
  const chips = [{ id: "all", short: "전체 구단" }, ...teams];
  teamFilters.innerHTML = chips.map((team) => `
    <button class="filter-chip${team.id === selectedTeam ? " selected" : ""}" type="button" data-team="${team.id}" aria-pressed="${team.id === selectedTeam}">
      ${escapeHtml(team.short)}
    </button>
  `).join("");
  teamFilters.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedTeam = button.dataset.team;
      renderTeamFilters();
      renderPlayers();
    });
  });
}

function renderPlayers() {
  const query = searchInput.value.trim().toLocaleLowerCase("ko");
  const stage = statusFilter.value;
  const visible = players.filter((player) => {
    const matchesTeam = selectedTeam === "all" || player.team === selectedTeam;
    const matchesSearch = !query || player.name.toLocaleLowerCase("ko").includes(query);
    const matchesStage = stage === "all" || player.stage === stage;
    return matchesTeam && matchesSearch && matchesStage;
  });

  playerGrid.innerHTML = visible.map((player) => {
    const team = teamById(player.team);
    const source = sourceById(player.source);
    const estimateSource = player.priceSource ? sourceById(player.priceSource) : null;
    const stageClass = player.stage === "signed" ? "status-signed" : player.stage === "contact" ? "status-contact" : "";
    const forecastClass = player.confidence === "낮음" ? "forecast-low" : "";
    return `
      <article class="player-card">
        <div class="player-card-top">
          <span class="player-team">${escapeHtml(team.name)}</span>
          <span class="grade-tag">${escapeHtml(player.grade)}등급</span>
        </div>
        <div class="player-name-row">
          <h3 class="player-name">${escapeHtml(player.name)}</h3>
          <span class="player-position">${escapeHtml(player.position)}</span>
        </div>
        <p class="player-contract">${player.contract ? escapeHtml(player.contract) : "&nbsp;"}</p>
        <div class="price-estimate">
          <span>FA 계약 금액 참고</span>
          <strong>${escapeHtml(player.contract || player.marketEstimate || "공개 전망 자료 없음")}</strong>
          <small>${escapeHtml(player.marketEstimateNote || (player.contract ? "구단 발표 계약액(최대액 포함)" : "추정액을 임의로 만들지 않았습니다."))}</small>
          ${estimateSource ? `<a href="${escapeHtml(estimateSource.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(estimateSource.outlet)} 근거 ↗</a>` : ""}
        </div>
        <span class="player-status ${stageClass}">${escapeHtml(player.stageLabel)}</span>
        <div class="forecast ${forecastClass}">
          <div class="forecast-head">
            <span>${player.stage === "signed" ? "원소속팀 잔류 확정" : `원소속팀 잔류 추정 · ${escapeHtml(player.confidence)} 신뢰`}</span>
            <strong>${player.retention}%</strong>
          </div>
          <div class="progress-track" role="progressbar" aria-label="${escapeHtml(player.name)} 원소속팀 잔류 추정" aria-valuenow="${player.retention}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-value" style="width:${player.retention}%"></div>
          </div>
        </div>
        <p class="player-note">${escapeHtml(player.note)}</p>
        <a class="player-source" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.outlet)} 기사 보기 ↗</a>
      </article>
    `;
  }).join("");

  document.getElementById("result-count").textContent = `${visible.length}명`;
  emptyState.hidden = visible.length > 0;
}

function renderTeamSummaries() {
  teamSummaryGrid.innerHTML = teams.map((team) => {
    const teamPlayers = players.filter((player) => player.team === team.id);
    const signedPlayers = teamPlayers.filter((player) => player.stage === "signed");
    const positions = [...new Set(teamPlayers.map((player) => player.position))];
    return `
      <button class="team-summary${team.id === selectedTeamDetail ? " team-summary-selected" : ""}" type="button" data-team-detail="${team.id}" aria-pressed="${team.id === selectedTeamDetail}">
        <span class="team-summary-head">
          <span class="team-summary-name">${escapeHtml(team.name)}</span>
          <span class="team-count">${teamPlayers.length}명</span>
        </span>
        ${teamPlayers.length ? `
          <span class="team-positions">${positions.map((position) => `<span class="position-chip">${escapeHtml(position)}</span>`).join("")}</span>
          <span class="team-signings">${signedPlayers.length ? `잔류 확정 · ${signedPlayers.map((player) => escapeHtml(player.name)).join(" · ")}` : "계약 확정 선수 없음"}</span>
        ` : `<span class="team-no-fa">FA 승인 선수 없음</span>`}
        <span class="team-open-label">구단 현황 보기 ↗</span>
      </button>
    `;
  }).join("");
  teamSummaryGrid.querySelectorAll("[data-team-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedTeamDetail = button.dataset.teamDetail;
      renderTeamSummaries();
      renderTeamDetail();
    });
  });
  renderCapOverview();
  renderTeamDetail();
}

function formatEok(value) {
  return `${value.toFixed(2)}억`;
}

function renderCapOverview() {
  capOverview.innerHTML = `
    <article class="cap-stat cap-stat-primary">
      <span>2027 샐러리캡 상한</span>
      <strong>${formatEok(salaryCap2027)}</strong>
      <small>10개 구단 공통 상한 · KBO 발표</small>
    </article>
    <article class="cap-stat">
      <span>2027 샐러리캡 하한</span>
      <strong>60.65억</strong>
      <small>도입 기준액 · 이후 연 5% 조정</small>
    </article>
    <article class="cap-stat cap-stat-note">
      <span>해석 주의</span>
      <strong>구단별 여유액은 참고치</strong>
      <small>아래 계산은 2025년 공표 상위 40인 보수만 빼고 계산한 비교값입니다. 2027년 실제 잔여액은 아닙니다.</small>
    </article>
  `;
}

function renderTeamDetail() {
  const team = teamById(selectedTeamDetail);
  if (!team) return;
  const teamPlayers = players.filter((player) => player.team === team.id);
  const referenceRoom = salaryCap2027 - team.payroll2025;
  const faRows = teamPlayers.length
    ? teamPlayers.map((player) => `
        <li class="team-detail-player">
          <span><strong>${escapeHtml(player.name)}</strong><small>${escapeHtml(player.position)} · ${escapeHtml(player.grade)}등급</small></span>
          <span class="team-detail-status">${escapeHtml(player.stageLabel)}${player.contract ? ` · ${escapeHtml(player.contract)}` : ""}</span>
        </li>
      `).join("")
    : `<li class="team-detail-empty">현재 확인된 2027 FA 승인 선수 없음</li>`;
  teamDetail.innerHTML = `
    <div class="team-detail-heading">
      <div>
        <p class="eyebrow eyebrow-dark">TEAM SNAPSHOT</p>
        <h3>${escapeHtml(team.name)}</h3>
      </div>
      <span class="team-initial" aria-hidden="true">${escapeHtml(team.short)}</span>
    </div>
    <div class="team-detail-metrics">
      <div><span>2025 상위 40인 보수</span><strong>${formatEok(team.payroll2025)}</strong></div>
      <div><span>2027 상한까지 단순 차액</span><strong>${formatEok(referenceRoom)}</strong></div>
      <div><span>2027 FA 승인 선수</span><strong>${teamPlayers.length}명</strong></div>
    </div>
    <h4>2027 FA 변동 대상</h4>
    <ul class="team-detail-list">${faRows}</ul>
    <div class="roster-status">
      <strong>2026 전체 1군 로스터는 다음스포츠에서 확인할 수 있습니다.</strong>
      <p>선수단 자료의 재게시 이용 조건을 확인하기 전까지 전체 명단은 복제하지 않고 원문으로 연결합니다. 보호선수 명단도 공개되지 않아 보상선수 이름은 임의로 채우지 않았습니다. FA 계약이 확정되면 이 페이지의 변동 내역을 갱신합니다.</p>
      <a href="https://sports.daum.net/team/kbo/${encodeURIComponent(team.daumId)}/squad" target="_blank" rel="noopener noreferrer">${escapeHtml(team.name)} 2026 선수단 보기 ↗</a>
    </div>
  `;
}

function renderSources() {
  sourceList.innerHTML = sources.map((source) => `
    <a class="source-item" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">
      <span class="source-outlet">${escapeHtml(source.outlet)}</span>
      <span class="source-title">${escapeHtml(source.title)}</span>
      <span class="source-date">${escapeHtml(source.date)}</span>
    </a>
  `).join("");
}

document.getElementById("approved-count").textContent = players.length;
document.getElementById("signed-count").textContent = players.filter((player) => player.stage === "signed").length;
document.getElementById("market-count").textContent = players.filter((player) => player.stage !== "signed").length;
searchInput.addEventListener("input", renderPlayers);
statusFilter.addEventListener("change", renderPlayers);
renderTeamFilters();
renderPlayers();
renderTeamSummaries();
renderSources();
