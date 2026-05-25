/* ===============================
   要素取得
=============================== */
const tapStart       = document.getElementById('tap-start');
const tapBtn         = document.getElementById('tap-btn');
const allScreens     = [...document.querySelectorAll('.screen')];
const scrStandby     = document.getElementById('screen-standby');
const scrIntro       = document.getElementById('screen-intro');
const scrOnair       = document.getElementById('screen-onair');
const scrLetter      = document.getElementById('screen-letter');
const scrDj2         = document.getElementById('screen-dj2');
const scrTrivia      = document.getElementById('screen-trivia');
const scrEnding      = document.getElementById('screen-ending');
const scrPresent     = document.getElementById('screen-present');
const scrFinal       = document.getElementById('screen-final');

const countdownEl    = document.getElementById('countdown');
const introTextEl    = document.getElementById('intro-text');
const djText         = document.getElementById('dj-text');
const dj2Text        = document.getElementById('dj2-text');
const triviaText     = document.getElementById('trivia-text');
const endingTextEl   = document.getElementById('ending-text');
const letterPage     = document.getElementById('letter-page');
const pageCur        = document.getElementById('page-cur');
const pageTotal      = document.getElementById('page-total');
const letterBtn      = document.getElementById('letter-btn');
const hbCard         = document.getElementById('hb-card');
const presentMsg     = document.getElementById('present-msg');
const presentSub     = document.getElementById('present-sub');
const presentViewer  = document.getElementById('present-viewer');
const cakeViewer     = document.getElementById('cake-viewer');
const nextBtnPresent = document.getElementById('next-btn-present');
const confettiCanvas = document.getElementById('confetti-canvas');

/* ===============================
   BGM / SE
=============================== */
const bgmNoise  = new Audio('BGM/ノイズ.mp3');
const bgmIntro  = new Audio('BGM/自己紹介.mp3');
const bgmRadio  = new Audio('BGM/ラジオ.mp3');
const bgmHB     = new Audio('BGM/Happy Birthday.mp3');
const bgmEnding = new Audio('BGM/エンディング.mp3');
const seChar    = new Audio('BGM/文字.mp3');

bgmNoise.volume  = 0.4;  bgmNoise.loop  = true;
bgmIntro.volume  = 0.5;  bgmIntro.loop  = false;
bgmRadio.volume  = 0.45; bgmRadio.loop  = true;
bgmHB.volume     = 0.7;  bgmHB.loop     = false;
bgmEnding.volume = 0.6;  bgmEnding.loop = true;
seChar.volume    = 0.18;

const allBgmList = [bgmNoise, bgmIntro, bgmRadio, bgmHB, bgmEnding];

function stopAll(){
  allBgmList.forEach(b => { b.pause(); b.currentTime = 0; });
}
function playBgm(bgm){
  stopAll();
  bgm.currentTime = 0;
  bgm.play().catch(() => {});
}
function playCharSe(){
  const s = seChar.cloneNode();
  s.volume = 0.18;
  s.play().catch(() => {});
}

/* ===============================
   ユーティリティ
=============================== */
function showScreen(target){
  allScreens.forEach(s => s.classList.remove('active'));
  target.classList.add('active');
}
function sleep(ms){ return new Promise(r => setTimeout(r, ms)); }

function typewrite(el, text, speed = 75){
  return new Promise(resolve => {
    el.textContent = '';
    let i = 0;
    const tick = () => {
      if(i < text.length){
        const ch = text[i++];
        el.textContent += ch;
        if(ch !== ' ' && ch !== '\n') playCharSe();
        setTimeout(tick, speed);
      } else {
        resolve();
      }
    };
    tick();
  });
}

async function runLines(el, lines, charSpeed = 72, lineDelay = 2800){
  for(let i = 0; i < lines.length; i++){
    await typewrite(el, lines[i], charSpeed);
    if(i < lines.length - 1) await sleep(lineDelay);
  }
}

/* ===============================
   コンテンツ
=============================== */
const introLines = [
  'MIDNIGHT REI：「本日深夜の放送、\nMIDNIGHT FM の MIDNIGHT REI が\nお送りいたします。」',
  'MIDNIGHT REI：「夜更かしのお供に、\n今夜もここにいます。\nどうぞ最後まで\nお付き合いください。」',
];

const djLines = [
  'MIDNIGHT REI：「こんばんは。\n深夜のラジオ、聴いていますか？」',
  'MIDNIGHT REI：「今何時ごろですか？\nこんな時間まで起きてるんですね。\nまあ、深夜ラジオって\nそういうものですよね。」',
  'MIDNIGHT REI：「深夜って、不思議な時間で。\n昼間より少し、正直になれる気がします。\nなんでですかね。\n静かだからかな。」',
  'MIDNIGHT REI：「今日はどんな一日でしたか？\n疲れましたか？\n色々あった日でも、\nとりあえず今夜はゆっくりしてください。」',
  'MIDNIGHT REI：「外は静かですか？\nこっちは少し風があります。\n深夜の風って、昼間と違って\nなんか柔らかい気がして好きです。」',
  'MIDNIGHT REI：「深夜ラジオって、\n誰かと夜を共有してる感じがして\nいいんですよね。\n一人で聴いてても、\nどこかで誰かも聴いてる。」',
  'MIDNIGHT REI：「まあ、急ぎません。\n今夜はゆっくり進めます。\nお茶でも飲みながら\n聴いていてください。」',
  'MIDNIGHT REI：「ところで、今夜は\n特別な放送があります。\n誰かに届けたい言葉がある、\nそういうお便りを\n預かっています。」',
  'MIDNIGHT REI：「準備はいいですか？\nそれでは、始めましょう。\n今夜のリクエストコーナーです。」',
];

const letterPages = [
  '📻  リクエストコーナー\n\n今日の曲は……\n\n🎵  HAPPY BIRTHDAY\n\nラジオネーム SHOTA さんから\nお便りが届いています。\n\n「白木 和代さんへ」',
  'ははへ、\nお誕生日おめでとう！！\n\n今日という日に、\n少し伝えたいことがあって\n上手く伝えれるか分からないけど\nこのお便りを書きました。',
  'よく旅行とか\n連れて行ってくれてありがとう。\n\n楽しかった思い出がたくさんあって\n本当に最高です。\nあの時間、今でも覚えてます。',
  'ははってさ、なんか、\n一緒にいると\nこっちまで楽になるんよね。\n\nそういう人、\nなかなかいないと思う。',
  'いつもありがとうね。\n\nなんか普段は言えないので\nこういう機会に\n伝えられてよかった。\n\n素敵な一日にしてね。',
  '생일 축하해요、백목 화대씨。\n（お誕生日おめでとうございます、白木 和代さん。）\n\nSHOTA 로부터\n（SHOTA より）',
];
const MUSIC_PAGE = 0;

const dj2Lines = [
  'MIDNIGHT REI：「届きましたか、今のお便り。」',
  'MIDNIGHT REI：「読んでいて、こっちまで\nなんか、じんとしてしまいました。」',
  'MIDNIGHT REI：「旅行に連れていってもらった話、\nいいですよね。\n一緒に行った場所って、\nずっと覚えてるもんですよ。\n景色とか、食べたものとか、\n細かいことまで。」',
  'MIDNIGHT REI：「近い存在だからこそ、\n逆に言いにくいこともあるんですよね。\nありがとうって、照れくさくて\nなかなか言えないじゃないですか。\nでも今夜、ちゃんと言葉にしてくれた。」',
  'MIDNIGHT REI：「『こっちまで楽になる』って\nすごい言葉だと思いました。\n元気づけるとか、励ますとかじゃなくて\nただそこにいるだけで楽になる。\nそれが一番むずかしいことだと思います。」',
  'MIDNIGHT REI：「でも、ちゃんと見てたんですね。\nSHOTA さん、和代さんのこと。」',
  'MIDNIGHT REI：「こういう気持ち、なかなか\n普段は言えないじゃないですか。\n照れくさくて、タイミングもなくて。」',
  'MIDNIGHT REI：「だから深夜ラジオに\n送ってくれたんだと思います。\n今夜、ちゃんと届きましたよ。」',
  'MIDNIGHT REI：「和代さん、聴いていますか？\n誰かがこんなふうに\n思ってくれている人生って、\nすごく豊かだと思います。」',
  'MIDNIGHT REI：「お誕生日、おめでとうございます。」',
];

const triviaLines = [
  'MIDNIGHT REI：「ところで、今日5月25日って\nどんな日か知っていますか？」',
  'MIDNIGHT REI：「実は1955年に\n『広辞苑』の初版が発行された日なんです。\n日本語の言葉を全部集めた辞典。\nすごい量の言葉が\n一冊に詰まっているんですよね。」',
  'MIDNIGHT REI：「それから、日本で初めて\n食堂車が走った日でもあります。\n旅をしながら食事ができる、\n当時は夢みたいな話だったでしょうね。」',
  'MIDNIGHT REI：「あと、語呂合わせで\n『ホゴネコの日』でもあるそうです。\n0525……ごーにーごー……ホゴネコ。\nかわいい語呂合わせですよね。」',
  'MIDNIGHT REI：「言葉の日、旅の日、命を大切にする日。\nなんか、今日という日に\nちょっと特別な意味が重なりますよね。」',
  'MIDNIGHT REI：「言葉で誰かに気持ちを伝えること。\n大切な人と旅をした思い出。\nそばにいる人をちゃんと見ること。\n……全部、今夜の放送と\nつながっている気がします。」',
  'MIDNIGHT REI：「そんな日に生まれた和代さんは、\nきっとそういうものを\n自然に持っている人なんだと思います。」',
  'MIDNIGHT REI：「改めて、お誕生日おめでとうございます。」',
];

const endingLines = [
  'MIDNIGHT REI：「今夜の放送、最後になりました。」',
  'MIDNIGHT REI：「長い放送でしたね。\n最後まで聴いてくれて\nありがとうございます。」',
  'MIDNIGHT REI：「今夜、SHOTA さんから\nたくさんの言葉が届きました。\n旅のこと、一緒にいた時間のこと、\nずっと思ってたこと。」',
  'MIDNIGHT REI：「こういう気持ちって、\n伝えるのに勇気がいりますよね。\nそれでも今夜、ちゃんと言葉にして\n届けてくれた。\nすごいことだと思います。」',
  'MIDNIGHT REI：「和代さん、今夜はどうでしたか。\n少し、照れくさかったですか？\nそれとも、うれしかったですか？」',
  'MIDNIGHT REI：「まあ、どっちでもいいんです。\n受け取ってもらえたなら、\nそれで十分です。」',
  'MIDNIGHT REI：「お誕生日って、\n自分が生まれた日というより\n周りの人が『いてくれてよかった』\nって思う日だと思うんですよね。」',
  'MIDNIGHT REI：「今夜の放送が、\nそのことを少し\n感じてもらえる時間に\nなっていたらうれしいです。」',
  'MIDNIGHT REI：「それでは最後に。\nMIDNIGHT FM から\n和代さんへ。」',
  'MIDNIGHT REI：「今日という日が、\nあなたにとって\nやさしい一日でありますように。」',
  'MIDNIGHT REI：「改めて、お誕生日おめでとうございます。\n今夜の放送はここまでです。\nおやすみなさい。」',
];

/* ===============================
   タップで音声ブロック解除 → 起動
=============================== */
tapBtn.addEventListener('click', async () => {
  // 全音声を一瞬再生→即停止してブロック解除
  await Promise.all(allBgmList.concat(seChar).map(async b => {
    try { await b.play(); b.pause(); b.currentTime = 0; } catch(e) {}
  }));

  // タップ画面フェードアウト
  tapStart.style.opacity = '0';
  await sleep(500);
  tapStart.style.display = 'none';

  startCountdown();
}, { once: true });

/* ===============================
   ①スタンバイ
=============================== */
async function startCountdown(){
  bgmNoise.play().catch(() => {});
  for(let n = 5; n >= 0; n--){
    countdownEl.textContent = n;
    if(n > 0) await sleep(1000);
  }
  bgmNoise.pause();
  bgmNoise.currentTime = 0;
  scrStandby.classList.add('fade-dark');
  await sleep(650);
  showScreen(scrIntro);
  await sleep(400);
  await startIntro();
}

/* ===============================
   ②自己紹介
=============================== */
async function startIntro(){
  playBgm(bgmIntro);
  await runLines(introTextEl, introLines, 72, 2800);
  await sleep(1400);
  bgmIntro.pause();
  bgmIntro.currentTime = 0;
  playBgm(bgmRadio);
  showScreen(scrOnair);
  await sleep(500);
  await startOnair();
}

/* ===============================
   ③ON AIR
=============================== */
async function startOnair(){
  await runLines(djText, djLines, 72, 2800);
  await sleep(1200);
  showScreen(scrLetter);
  await sleep(400);
  startLetter();
}

/* ===============================
   ④お便りコーナー
=============================== */
let currentPage = 0;

function startLetter(){
  pageTotal.textContent = letterPages.length;
  stopAll();
  showLetterPage(0);
}

async function showLetterPage(idx){
  currentPage = idx;
  pageCur.textContent = idx + 1;
  letterBtn.disabled = true;
  if(idx === MUSIC_PAGE) playBgm(bgmHB);
  await typewrite(letterPage, letterPages[idx], 68);
  letterBtn.textContent = idx === letterPages.length - 1 ? 'DJ トークへ' : '次のページへ';
  letterBtn.disabled = false;
}

letterBtn.addEventListener('click', async () => {
  letterBtn.disabled = true;
  if(currentPage < letterPages.length - 1){
    await showLetterPage(currentPage + 1);
  } else {
    playBgm(bgmRadio);
    showScreen(scrDj2);
    await sleep(500);
    await startDj2();
  }
});

/* ===============================
   ⑤DJ語りかけ
=============================== */
async function startDj2(){
  await runLines(dj2Text, dj2Lines, 72, 2800);
  await sleep(1200);
  showScreen(scrTrivia);
  await sleep(500);
  await startTrivia();
}

/* ===============================
   ⑥5月25日コーナー
=============================== */
async function startTrivia(){
  await runLines(triviaText, triviaLines, 72, 2800);
  await sleep(1200);
  showScreen(scrEnding);
  await sleep(500);
  await startEnding();
}

/* ===============================
   ⑦エンディング
=============================== */
async function startEnding(){
  playBgm(bgmEnding);
  await runLines(endingTextEl, endingLines, 72, 2800);
  await sleep(1200);
  hbCard.style.display = 'block';
  await sleep(3000);
  showScreen(scrPresent);
}

/* ===============================
   ⑧プレゼント画面
=============================== */
let cakeShown = false;

presentViewer.addEventListener('click', async () => {
  if(cakeShown) return;
  cakeShown = true;
  presentMsg.textContent = '開いています……';
  presentMsg.style.animation = 'none';
  presentSub.textContent = '';

  const anims = presentViewer.availableAnimations;
  if(anims && anims.length > 0){
    presentViewer.animationName = anims[0];
    presentViewer.play({ repetitions: 1 });
    await sleep(2800);
  } else {
    await sleep(900);
  }

  presentViewer.style.display = 'none';
  cakeViewer.style.display = 'block';
  presentMsg.textContent = '🎂  HAPPY BIRTHDAY！';
  presentMsg.style.animation = 'pulse 1.8s ease-in-out infinite';
  presentSub.textContent = 'ドラッグで回せます';
  nextBtnPresent.style.display = 'block';
});

nextBtnPresent.addEventListener('click', () => {
  showScreen(scrFinal);
  startConfetti();
});

/* ===============================
   ⑨最終画面・クラッカー全画面
=============================== */
function startConfetti(){
  const canvas = confettiCanvas;
  const ctx    = canvas.getContext('2d');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = [
    '#f0d79d','#d6b36a','#f472b6','#a78bfa',
    '#34d399','#60a5fa','#fb923c','#ffffff',
    '#fde68a','#c4b5fd','#6ee7b7',
  ];

  const particles = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 8 + 3,
    d: Math.random() * 4 + 1.5,
    color: colors[Math.floor(Math.random() * colors.length)],
    tiltAngle: Math.random() * Math.PI * 2,
    tiltAngleInc: Math.random() * 0.07 + 0.04,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  }));

  let frame = 0;

  function draw(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.tiltAngle += p.tiltAngleInc;
      p.y += Math.cos(frame / 10) + p.d;
      p.x += Math.sin(frame / 20) * 1.5;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.tiltAngle);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.88;

      if(p.shape === 'rect'){
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.r / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if(p.y > canvas.height + 20){
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
    frame++;
    if(frame < 360){
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(draw);
}
