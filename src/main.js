import './style.css';

const major = [
  ['愚者', 'THE FOOL', '新しい始まり、自由な一歩、可能性。'], ['魔術師', 'THE MAGICIAN', '才能を使う力、意志、創造の始まり。'],
  ['女教皇', 'THE HIGH PRIESTESS', '静かな直感、内なる知恵、待つこと。'], ['女帝', 'THE EMPRESS', '豊かさ、育む力、満たされること。'],
  ['皇帝', 'THE EMPEROR', '安定、責任、確かな基盤。'], ['教皇', 'THE HIEROPHANT', '学び、信頼できる助言、伝統。'],
  ['恋人たち', 'THE LOVERS', '心からの選択、調和、つながり。'], ['戦車', 'THE CHARIOT', '前進する意志、行動、勝利。'],
  ['力', 'STRENGTH', '穏やかな強さ、自信、忍耐。'], ['隠者', 'THE HERMIT', '内省、探求、自分だけの答え。'],
  ['運命の輪', 'WHEEL OF FORTUNE', '転機、流れの変化、めぐり合わせ。'], ['正義', 'JUSTICE', '公平な判断、誠実さ、バランス。'],
  ['吊るされた男', 'THE HANGED MAN', '視点を変える、手放す、静かな成熟。'], ['死神', 'DEATH', '終わりと変容、不要なものを手放す。'],
  ['節制', 'TEMPERANCE', '調整、穏やかな調和、ちょうどよさ。'], ['悪魔', 'THE DEVIL', '執着に気づく、欲望、ほどく勇気。'],
  ['塔', 'THE TOWER', '突然の気づき、崩壊からの解放。'], ['星', 'THE STAR', '希望、癒やし、未来への信頼。'],
  ['月', 'THE MOON', '曖昧さ、感受性、不安の奥の直感。'], ['太陽', 'THE SUN', '喜び、生命力、素直な成功。'],
  ['審判', 'JUDGEMENT', '目覚め、再出発、呼びかけに応える。'], ['世界', 'THE WORLD', '完成、達成、ひとつの区切り。']
].map(([name, en, meaning], index) => ({ name, en, meaning, family: 'major', number: index }));

const suits = [
  ['ワンド', 'WANDS', '火', ['情熱の芽生え、創造的な衝動。','選択肢を見渡し、未来を描く。','協力による前進、小さな達成。','安らぎ、祝福、居場所。','競い合いから学ぶ、試行錯誤。','勝利、自信、認められる喜び。','信念を守る、立場を貫く。','速い展開、迷わず進む。','粘り強さ、あと一歩の踏ん張り。','責任を整理し、荷を軽くする。','新しい情熱、ひらめきの知らせ。','冒険心、自由な挑戦。','情熱を行動に変える、前進。','あたたかな自信、創造性を育む。']],
  ['カップ', 'CUPS', '水', ['心が満ちる、愛の始まり。','通じ合う心、対等な関係。','喜びを分かち合う、祝福。','本音を見つめる、満たされなさ。','喪失を受け止め、残るものを見る。','思い出、やさしさ、無邪気さ。','願い、選択、夢を見極める。','手放して次へ進む、旅立ち。','心の充足、願いが叶う。','幸福なつながり、安心できる場所。','優しい知らせ、感性を信じる。','素直な好意、心を開く。','愛を行動で示す、誠実さ。','深い共感、包み込む力。']],
  ['ソード', 'SWORDS', '風', ['澄んだ決断、真実を見抜く。','慎重なバランス、選ぶ時間。','痛みを認める、心の整理。','休息、回復、静けさ。','衝突のあと、何を守るか。','距離を置く、環境を変える。','柔軟な工夫、賢い立ち回り。','思考の縛りに気づく、解放。','不安を言葉にする、夜明け前。','一区切り、苦しみから抜ける。','知的な知らせ、好奇心。','率直さ、真実を伝える。','論理と決断、境界線を引く。','明晰な視点、公平な判断。']],
  ['ペンタクル', 'PENTACLES', '土', ['豊かさの種、現実的な好機。','育てる努力、着実な積み重ね。','協働、技術を磨く、形にする。','守る力、安定を求める心。','不足感、助けを受け取る。','与える・受け取る、循環。','長い目で育てる、忍耐。','集中、熟練、日々の鍛錬。','自立、実り、心地よい豊かさ。','受け継がれる安定、豊かな土台。','学びの知らせ、新たな実践。','堅実な一歩、自然とつながる。','信頼できる努力、責任感。','豊かさを育む、現実的な愛情。']]
];
const ranks = ['エース','2','3','4','5','6','7','8','9','10','ペイジ','ナイト','クイーン','キング'];
const cards = [...major, ...suits.flatMap(([suit, enSuit, element, meanings]) => meanings.map((meaning, i) => ({ name: `${suit}の${ranks[i]}`, en: `${['ACE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','PAGE','KNIGHT','QUEEN','KING'][i]} OF ${enSuit}`, meaning, family: suit, element, number: i + 1 })))];

const $ = (id) => document.getElementById(id);
const makeArt = (card, reversed) => {
  const palette = { major: '#c9b582', 'ワンド': '#d8875b', 'カップ': '#7eacc3', 'ソード': '#b6b9c5', 'ペンタクル': '#9dac76' };
  const glyph = card.family === 'major' ? ['○','✦','◐','♛','▣','✧','♡','➤','∞','△','◌','⚖','▽','⟡','☯','⛓','▰','★','☾','☀','♧','◎'][card.number] : ({ 'ワンド': '╱', 'カップ': '⌒', 'ソード': '†', 'ペンタクル': '✦' }[card.family]);
  $('card-art').style.setProperty('--accent', palette[card.family]);
  $('card-art').innerHTML = `<div class="card-inner ${reversed ? 'is-reversed' : ''}"><div class="card-no">${String(card.number).padStart(2, '0')}</div><div class="card-frame"><div class="glyph">${glyph}</div><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="spark s1">·</div><div class="spark s2">✦</div></div><div class="card-label">${card.en}</div></div>`;
};
const draw = () => {
  const card = cards[Math.floor(Math.random() * cards.length)];
  const reversed = Math.random() < .5;
  $('orientation').textContent = reversed ? 'REVERSED · 逆位置' : 'UPRIGHT · 正位置';
  $('card-name').textContent = card.name;
  $('card-english').textContent = card.en;
  $('meaning').textContent = card.meaning;
  $('note').textContent = reversed ? 'いまは少し立ち止まり、このカードが伝えることを内側で確かめるときです。' : 'このカードが映す、いまのあなたへの小さなメッセージです。';
  makeArt(card, reversed);
  $('intro').hidden = true; $('result').hidden = false; window.scrollTo({ top: 0, behavior: 'smooth' });
};
$('draw').addEventListener('click', draw);
$('back').addEventListener('click', () => { $('result').hidden = true; $('intro').hidden = false; $('question').focus(); });
