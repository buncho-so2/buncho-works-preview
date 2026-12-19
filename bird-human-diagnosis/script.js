const questions = [
  { text:"文鳥が近づいてきました。あなたは？", choices:[
    {label:"すかさずおやつを差し出す", value:"A"},
    {label:"とりあえず話しかける", value:"B"}
  ]},
  { text:"文鳥が寝ているとき、あなたは？", choices:[
    {label:"そっと見守る", value:"A"},
    {label:"かわいすぎてつい覗き込む", value:"B"}
  ]},
  { text:"文鳥が何かを落としました。", choices:[
    {label:"すぐ拾って片付ける", value:"A"},
    {label:"落とした瞬間を見て笑ってしまう", value:"B"}
  ]},
  { text:"文鳥に怒られました。", choices:[
    {label:"何が悪かったのか反省する", value:"A"},
    {label:"なぜ怒られたのか分からないまま謝る", value:"B"}
  ]}
];

const results = {
  AAA:{name:"高性能おやつ供給装置", comment:"食料調達能力に優れる。文鳥からの信頼は厚い。", memo:"ただし、おやつがない日は評価が急落する。"},
  AAB:{name:"移動式止まり木", comment:"安定した足場として認識されている。座っているだけでも職務を果たしている。", memo:"たまに動くのが難点。"},
  ABA:{name:"巨大な謎の同居鳥", comment:"鳴き声を真似するなど、鳥類への憧れが強い。", memo:"鳴き真似の精度は評価対象外。"},
  ABB:{name:"過保護な巣守り係", comment:"安全管理に熱心。文鳥の暮らしをよく見守っている。", memo:"心配しすぎて文鳥に呆れられている。"},
  BAA:{name:"掃除しても無駄な人", comment:"清掃能力は認めるが、成果が持続しない。", memo:"文鳥側にも多少の責任がある。"},
  BAB:{name:"感情を読み取る観察対象", comment:"文鳥の一挙手一投足を見逃さない。観察熱心な個体。", memo:"観察しているつもりが観察されている。"},
  BBA:{name:"謎の大型生物", comment:"行動原理が理解不能。既存の分類では説明が難しい。", memo:"今後も継続調査が必要。"},
  BBB:{name:"専属下僕（優良個体）", comment:"文鳥の要求をよく理解している。献身性が認められる。", memo:"主従関係については認識に相違がある。"}
};

const rankData = {
  A:{
    rank:"優良観察対象",
    comment:"自己の行動を振り返る能力を確認。改善の可能性を評価する。",
    memo:"反省の姿勢は評価する。ただし、次回も同じ行動を取る可能性は否定できない。"
  },
  B:{
    rank:"予測不能個体",
    comment:"人間特有の行動原理を確認できず。引き続き観察が必要。",
    memo:"謝罪は確認した。原因については本人も理解していない可能性がある。"
  }
};

const app = document.getElementById("app");
let current = 0;
let answers = [];

function renderStart(){
  current = 0; answers = [];
  app.innerHTML = `
    <section class="card">
      <div class="eyebrow">BUNCHO RESEARCH INSTITUTE</div>
      <div class="bird-wrap" aria-hidden="true"><span class="bird">(•ө•)</span><span class="spark one">✦</span><span class="spark two">✧</span></div>
      <h1>文鳥による<br>人類観察報告書</h1>
      <p class="subtitle">〜あなたは文鳥にどう評価されているのか〜</p>
      <p class="intro">文鳥研究所の主任研究員が、あなたの人間としての適性を査定します。<br>全4問。気負わず回答してください。</p>
      <button class="btn primary" id="start">観察を開始する</button>
      <p class="footer">CONFIDENTIAL? いえ、みんなで遊んでね。</p>
    </section>`;
  document.getElementById("start").addEventListener("click", renderQuestion);
}

function renderQuestion(){
  const q = questions[current];
  const progress = Math.round((current / questions.length) * 100);
  app.innerHTML = `
    <section class="card">
      <div class="progress-row"><span>観察項目 ${current+1} / ${questions.length}</span><span>${progress}%</span></div>
      <div class="track"><div class="fill" style="width:${progress}%"></div></div>
      <div class="q-label">RESEARCH QUESTION ${String(current+1).padStart(2,"0")}</div>
      <h2 class="question">${q.text}</h2>
      <div id="choices"></div>
      <p class="note">研究員の目はごまかせません。直感でお答えください。</p>
    </section>`;
  const choices = document.getElementById("choices");
  q.choices.forEach((choice,index)=>{
    const button = document.createElement("button");
    button.className = "btn choice";
    button.innerHTML = `<span class="letter">${choice.value}</span><span class="choice-text"></span><span class="arrow" aria-hidden="true">›</span>`;
    button.querySelector(".choice-text").textContent = choice.label;
    button.addEventListener("click",()=>selectAnswer(choice.value));
    choices.appendChild(button);
  });
}

function selectAnswer(value){
  answers[current] = value;
  current++;
  if(current < questions.length) renderQuestion();
  else renderResult();
}

function renderResult(){
  const resultKey = answers.slice(0,3).join("");
  const result = results[resultKey];
  const rank = rankData[answers[3]];
  const reportNumbers = {AAA:"01",AAB:"02",ABA:"03",ABB:"04",BAA:"05",BAB:"06",BBA:"07",BBB:"08"};
  app.innerHTML = `
    <section class="card">
      <div class="eyebrow">BUNCHO RESEARCH INSTITUTE</div>
      <div class="bird-wrap" aria-hidden="true"><span class="bird">(•ө•)</span><span class="spark one">✦</span><span class="spark two">✧</span></div>
      <div class="report">
        <div class="report-top"><span class="report-id">HUMAN OBSERVATION REPORT / No.${reportNumbers[resultKey]}</span><span class="stamp">査定済</span></div>
        <div class="center"><div class="section-label">調査対象の分類結果</div></div>
        <h2 class="result-name">${result.name}</h2>
        <div class="center"><span class="rank">評価ランク：${rank.rank}</span></div>
        <div class="section-label">総合コメント</div>
        <p>${result.comment}</p>
        <div class="section-label">主任研究員の観察メモ</div>
        <p class="memo">${result.memo}<br><br>${rank.memo}</p>
        <div class="section-label">評価補記</div>
        <p>${rank.comment}</p>
      </div>
      <p class="note">本報告書は文鳥研究所独自の基準による娯楽目的の査定です。人間としての価値を決めるものではありません。</p>
      <button class="btn primary" id="retry">もう一度観察を受ける</button>
      <button class="btn" id="share-x">𝕏 でシェアする</button>
      <button class="btn" id="share">その他の方法でシェアする</button>
      <p id="share-status" class="share-status" role="status" aria-live="polite"></p>
      <p class="footer">BUNCHO RESEARCH INSTITUTE · EST. TODAY</p>
    </section>`;
  document.getElementById("retry").addEventListener("click",renderStart);
  document.getElementById("share-x").addEventListener("click",shareToX);
  document.getElementById("share").addEventListener("click",shareResult);
}

function buildResultUrl(){
  const resultKey = answers.slice(0,3).join("");
  const url = new URL(location.origin + location.pathname);
  url.searchParams.set("result", resultKey);
  url.searchParams.set("rank", answers[3]);
  return url.toString();
}

function buildShareText(){
  const result = results[answers.slice(0,3).join("")];
  return `文鳥研究所による私の査定結果は「${result.name}」でした！評価ランクは「${rankData[answers[3]].rank}」。 #文鳥による人類観察報告書`;
}

function shareToX(){
  const text = buildShareText();
  const intentUrl = new URL("https://twitter.com/intent/tweet");
  intentUrl.searchParams.set("text", text);
  intentUrl.searchParams.set("url", buildResultUrl());
  window.open(intentUrl.toString(), "_blank", "noopener,noreferrer");
}

async function shareResult(){
  const text = buildShareText();
  const resultUrl = buildResultUrl();
  const fallbackText = `${text}\n${resultUrl}`;
  const data = {title:"文鳥による人類観察報告書",text,url:resultUrl};
  if(navigator.share){
    try {
      await navigator.share(data);
      showShareStatus("共有操作が完了しました！");
    } catch(error) {
      if(error.name !== "AbortError") fallbackCopy(fallbackText);
    }
  } else {
    fallbackCopy(fallbackText);
  }
}
function showShareStatus(message){
  const status = document.getElementById("share-status");
  if(status) status.textContent = message;
}

async function fallbackCopy(text){
  try {
    await navigator.clipboard.writeText(text);
    showShareStatus("シェア用の文章をコピーしました！");
  } catch {
    showShareStatus("自動コピーできませんでした。表示された文章を手動でコピーしてください。");
    window.prompt("この文章をコピーしてね",text);
  }
}
function renderInvalidLink(){
  current = 0;
  answers = [];
  app.innerHTML = `
    <section class="card">
      <div class="eyebrow">BUNCHO RESEARCH INSTITUTE</div>
      <div class="bird-wrap" aria-hidden="true"><span class="bird">(•ө•)</span><span class="spark one">✦</span><span class="spark two">✧</span></div>
      <h1>報告書を確認できません</h1>
      <p class="intro invalid-message">この報告書のURLは正しくないか、一部の情報が不足しているようです。<br>お手数ですが、最初から観察を受けてください。</p>
      <button class="btn primary" id="restart">最初から観察する</button>
      <p class="footer">BUNCHO RESEARCH INSTITUTE · URL CHECK</p>
    </section>`;
  document.getElementById("restart").addEventListener("click", renderStart);
}

function restoreResultFromUrl(){
  const params = new URLSearchParams(location.search);
  const resultValues = params.getAll("result");
  const rankValues = params.getAll("rank");

  // No result-related parameters: open the normal start screen.
  if(resultValues.length === 0 && rankValues.length === 0){
    renderStart();
    return;
  }

  // Reject missing/duplicate parameters and values outside the supported set.
  if(resultValues.length !== 1 || rankValues.length !== 1){
    renderInvalidLink();
    return;
  }

  const resultKey = resultValues[0];
  const rankKey = rankValues[0];
  if(!Object.prototype.hasOwnProperty.call(results, resultKey) ||
     (rankKey !== "A" && rankKey !== "B")){
    renderInvalidLink();
    return;
  }

  // Only validated internal keys reach the result renderer; raw URL input is never rendered.
  answers = [...resultKey, rankKey];
  renderResult();
}

restoreResultFromUrl();


// Version label: the preview and production share the same app version.
const appVersion = "v1.5.1";
const appEnvironment = location.pathname.startsWith("/buncho-works-preview/bird-human-diagnosis/") ? "PREVIEW" : "PRODUCTION";
document.getElementById("app-version").textContent = `${appVersion} · ${appEnvironment}`;
