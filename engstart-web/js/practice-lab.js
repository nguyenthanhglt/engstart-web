/* Nguyen Thanh - interactive study games (v53: added Mandarin Tone Trainer & Spot-the-Mistake + SFX/Combo hooks). */
(() => {
  'use strict';
  const KEY = 'engstart_practice_lab_v1';
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const shuffle = a => { const b = a.slice(); for (let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
  const tidy = value => String(value||'').normalize('NFC').toLowerCase().replace(/[.,?!;:，。！？、]/g,'').replace(/\s+/g,' ').trim();
  const statsDefault = () => ({en:{played:0,correct:0,total:0,days:{}}, zh:{played:0,correct:0,total:0,days:{}}});
  let stats = statsDefault();
  try { const saved=JSON.parse(localStorage.getItem(KEY)||'null'); if(saved && typeof saved==='object') for (const l of ['en','zh']) if(saved[l]) stats[l]={...stats[l],...saved[l],days:saved[l].days||{}}; } catch(_){}

  const TONE_ITEMS = [
    { hanzi:'妈', py:'mā', base:'ma', tone:1, vi:'mẹ' },
    { hanzi:'麻', py:'má', base:'ma', tone:2, vi:'cây gai / tê' },
    { hanzi:'马', py:'mǎ', base:'ma', tone:3, vi:'con ngựa' },
    { hanzi:'骂', py:'mà', base:'ma', tone:4, vi:'mắng' },
    { hanzi:'八', py:'bā', base:'ba', tone:1, vi:'số 8' },
    { hanzi:'拔', py:'bá', base:'ba', tone:2, vi:'nhổ lên' },
    { hanzi:'把', py:'bǎ', base:'ba', tone:3, vi:'cầm / nắm' },
    { hanzi:'爸', py:'bà', base:'ba', tone:4, vi:'bố' },
    { hanzi:'他', py:'tā', base:'ta', tone:1, vi:'anh ấy' },
    { hanzi:'塔', py:'tǎ', base:'ta', tone:3, vi:'ngọn tháp' },
    { hanzi:'踏', py:'tà', base:'ta', tone:4, vi:'giẫm bước' },
    { hanzi:'师', py:'shī', base:'shi', tone:1, vi:'thầy / sư' },
    { hanzi:'十', py:'shí', base:'shi', tone:2, vi:'số 10' },
    { hanzi:'史', py:'shǐ', base:'shi', tone:3, vi:'lịch sử' },
    { hanzi:'是', py:'shì', base:'shi', tone:4, vi:'là / đúng' },
    { hanzi:'一', py:'yī', base:'yi', tone:1, vi:'số 1' },
    { hanzi:'移', py:'yí', base:'yi', tone:2, vi:'di chuyển' },
    { hanzi:'椅', py:'yǐ', base:'yi', tone:3, vi:'cái ghế' },
    { hanzi:'亿', py:'yì', base:'yi', tone:4, vi:'một trăm triệu' },
    { hanzi:'买', py:'mǎi', base:'mai', tone:3, vi:'mua' },
    { hanzi:'卖', py:'mài', base:'mai', tone:4, vi:'bán' },
    { hanzi:'写', py:'xiě', base:'xie', tone:3, vi:'viết' },
    { hanzi:'谢', py:'xiè', base:'xie', tone:4, vi:'cảm ơn' },
    { hanzi:'书', py:'shū', base:'shu', tone:1, vi:'quyển sách' }
  ];

  const TONE_META = [
    { tone:1, name:'Thanh 1 (55)', desc:'Ngang cao đều', mark:'ā', svg:'<svg viewBox="0 0 80 42" fill="none"><path d="M10 10 H70" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/></svg>' },
    { tone:2, name:'Thanh 2 (35)', desc:'Đi lên nhanh', mark:'á', svg:'<svg viewBox="0 0 80 42" fill="none"><path d="M12 30 L68 10" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round"/><path d="M58 8 L69 10 L62 19" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { tone:3, name:'Thanh 3 (214)', desc:'Xuống trầm rồi lên', mark:'ǎ', svg:'<svg viewBox="0 0 80 42" fill="none"><path d="M10 22 L34 35 L70 14" stroke="#D97706" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { tone:4, name:'Thanh 4 (51)', desc:'Rơi mạnh dứt khoát', mark:'à', svg:'<svg viewBox="0 0 80 42" fill="none"><path d="M12 9 L68 33" stroke="#E11D48" stroke-width="4.5" stroke-linecap="round"/><path d="M62 23 L69 33 L57 34" stroke="#E11D48" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
  ];

  const MISTAKE_BANK = {
    en: [
      { vi:'Cô ấy không thích cà phê.', tokens:['She',"don't",'like','coffee.'], bad:1, fix:"She doesn't like coffee.", exp:'Chủ ngữ ngôi 3 số ít “She” dùng doesn’t, không dùng don’t!' },
      { vi:'Hôm qua tôi đã không đi học.', tokens:['I',"didn't",'went','to','school','yesterday.'], bad:2, fix:"I didn't go to school yesterday.", exp:'Đã mượn trợ động từ “didn’t” thì động từ chính trả về nguyên mẫu “go”!' },
      { vi:'Tôi thích ăn kem.', tokens:['I','am','liking','ice','cream.'], bad:2, fix:'I like ice cream.', exp:'Động từ chỉ cảm xúc/sở thích (like, love, want, know) không chia V-ing!' },
      { vi:'Anh ấy đi làm mỗi ngày.', tokens:['He','go','to','work','every','day.'], bad:1, fix:'He goes to work every day.', exp:'Thói quen Hiện tại đơn với chủ ngữ “He” phải thêm -es thành “goes”!' },
      { vi:'Tôi có một chiếc ô.', tokens:['I','have','a','umbrella.'], bad:2, fix:'I have an umbrella.', exp:'“umbrella” bắt đầu bằng nguyên âm /ʌ/ nên dùng “an”, không dùng “a”!' },
      { vi:'Bạn có bao nhiêu người bạn?', tokens:['How','much','friends','do','you','have?'], bad:1, fix:'How many friends do you have?', exp:'“friends” là danh từ đếm được số nhiều nên phải hỏi “How many”!' },
      { vi:'Chủ nhật chúng tôi đi bơi.', tokens:['We','go','swimming','in','Sunday.'], bad:3, fix:'We go swimming on Sunday.', exp:'Trước các thứ trong tuần (Monday, Sunday...) luôn dùng giới từ “on”!' },
      { vi:'Bạn nên uống nước ấm.', tokens:['You','should','to','drink','warm','water.'], bad:2, fix:'You should drink warm water.', exp:'Sau động từ khuyết thiếu (should, can, must) dùng V nguyên mẫu, KHÔNG có “to”!' },
      { vi:'Có hai chú mèo ở đây.', tokens:['There','is','two','cats','here.'], bad:1, fix:'There are two cats here.', exp:'“two cats” là số nhiều nên bắt buộc dùng “There are”!' },
      { vi:'Tôi đã sống ở đây được 5 năm.', tokens:['I','have','lived','here','since','5','years.'], bad:4, fix:'I have lived here for 5 years.', exp:'Trước khoảng thời gian (5 years) dùng “for”, còn mốc thời gian (2021) mới dùng “since”!' },
      { vi:'Trà này ngon hơn trà kia.', tokens:['This','tea','is','more','good','than','that','one.'], bad:3, fix:'This tea is better than that one.', exp:'So sánh hơn của “good” là dạng bất quy tắc “better”, không nói “more good”!' },
      { vi:'Tên cô ấy là Lan.', tokens:['She','name','is','Lan.'], bad:0, fix:'Her name is Lan.', exp:'Trước danh từ “name” cần tính từ sở hữu “Her”, không dùng “She”!' },
      { vi:'Bạn đã ăn sáng chưa?', tokens:['Did','you','ate','breakfast?'], bad:2, fix:'Did you eat breakfast?', exp:'Đã mượn “Did” ở đầu câu hỏi thì động từ “eat” giữ nguyên mẫu!' },
      { vi:'Anh ấy bơi rất giỏi.', tokens:['He','can','swims','very','well.'], bad:2, fix:'He can swim very well.', exp:'Sau “can” không bao giờ thêm -s vào động từ!' },
      { vi:'Tôi hứng thú với tiếng Anh.', tokens:['I','am','interesting','in','English.'], bad:2, fix:'I am interested in English.', exp:'Mô tả cảm xúc của người dùng đuôi -ed (“interested in”), không dùng “interesting”!' },
      { vi:'Tôi rất thích món ăn Việt Nam.', tokens:['I','very','like','Vietnamese','food.'], bad:1, fix:'I really like Vietnamese food.', exp:'Tiếng Anh không đặt “very” trước động từ “like” — hãy nói “really like” hoặc “... very much”!' },
      { vi:'Nhìn kìa! Trời đang mưa ngoài kia.', tokens:['Look!','It','rain','outside.'], bad:2, fix:'Look! It is raining outside.', exp:'Có dấu hiệu “Look!” đang xảy ra ngay lúc nói nên dùng Hiện tại tiếp diễn “is raining”!' },
      { vi:'Em gái tôi 10 tuổi.', tokens:['My','sister','are','ten','years','old.'], bad:2, fix:'My sister is ten years old.', exp:'“My sister” là số ít tương đương “she” nên đi với “is”!' }
    ],
    zh: [
      { vi:'Hôm nay tôi rất vui.', tokens:['我','是','高兴'], pys:['wǒ','shì','gāoxìng'], bad:1, fix:'我很高兴。', fixPy:'Wǒ hěn gāoxìng.', exp:'Trước tính từ (高兴) KHÔNG dùng 是 — người Trung dùng 很 (hěn)!' },
      { vi:'Tôi không có tiền.', tokens:['我','不有','钱'], pys:['wǒ','bù yǒu','qián'], bad:1, fix:'我没有钱。', fixPy:'Wǒ méiyǒu qián.', exp:'Phủ định của 有 (có) LUÔN là 没有 (méiyǒu), không bao giờ nói 不有!' },
      { vi:'Hôm qua tôi đã không đi học.', tokens:['昨天','我','不去','学校'], pys:['zuótiān','wǒ','bú qù','xuéxiào'], bad:2, fix:'昨天我没去学校。', fixPy:'Zuótiān wǒ méi qù xuéxiào.', exp:'Phủ định chuyện đã xảy ra trong quá khứ (hôm qua) dùng 没 (méi), không dùng 不!' },
      { vi:'Tôi rất thích uống trà.', tokens:['我','喜欢','很','喝茶'], pys:['wǒ','xǐhuan','hěn','hē chá'], bad:2, fix:'我很喜欢喝茶。', fixPy:'Wǒ hěn xǐhuan hē chá.', exp:'Phó từ mức độ 很 luôn đứng TRƯỚC 喜欢 (我很喜欢), không đứng sau!' },
      { vi:'Quyển sách của tôi rất mới.', tokens:['书','的','我','很','新'], pys:['shū','de','wǒ','hěn','xīn'], bad:0, fix:'我的书很新。', fixPy:'Wǒ de shū hěn xīn.', exp:'Sở hữu tiếng Trung ngược tiếng Việt: 我的书 (của tôi + sách), không nói 书的我!' },
      { vi:'Bạn tên là gì?', tokens:['你','叫','谁','名字？'], pys:['nǐ','jiào','shéi','míngzi'], bad:2, fix:'你叫什么名字？', fixPy:'Nǐ jiào shénme míngzi?', exp:'Hỏi tên dùng 什么名字 (shénme míngzi), không dùng 谁!' },
      { vi:'Tôi học tiếng Trung ở nhà.', tokens:['我','学习','在家','汉语'], pys:['wǒ','xuéxí','zài jiā','Hànyǔ'], bad:2, fix:'我在家学习汉语。', fixPy:'Wǒ zài jiā xuéxí Hànyǔ.', exp:'Cụm địa điểm (在家) trong tiếng Trung luôn đứng TRƯỚC động từ (学习)!' },
      { vi:'Hôm nay thời tiết rất nóng.', tokens:['今天','天气','是','很热'], pys:['jīntiān','tiānqì','shì','hěn rè'], bad:2, fix:'今天天气很热。', fixPy:'Jīntiān tiānqì hěn rè.', exp:'Câu mô tả bằng tính từ (很热) không thêm 是 ở giữa!' },
      { vi:'Tôi đã không mua quần áo.', tokens:['我','没买','了','衣服'], pys:['wǒ','méi mǎi','le','yīfu'], bad:2, fix:'我没买衣服。', fixPy:'Wǒ méi mǎi yīfu.', exp:'Đã phủ định quá khứ bằng 没 (méi) thì BỎ trợ từ 了 ở cuối động từ!' },
      { vi:'Chiếc áo này rất đẹp.', tokens:['这','个','衣服','很好看'], pys:['zhè','gè','yīfu','hěn hǎokàn'], bad:1, fix:'这件衣服很好看。', fixPy:'Zhè jiàn yīfu hěn hǎokàn.', exp:'Lượng từ chuẩn cho quần áo (衣服) là 件 (jiàn), không dùng 个!' },
      { vi:'Bây giờ mấy giờ rồi?', tokens:['现在','什么','点','了？'], pys:['xiànzài','shénme','diǎn','le'], bad:1, fix:'现在几点了？', fixPy:'Xiànzài jǐ diǎn le?', exp:'Hỏi mấy giờ dùng 几点 (jǐ diǎn), không dùng 什么点!' },
      { vi:'Bạn có uống cà phê không?', tokens:['你','喝','咖啡','的？'], pys:['nǐ','hē','kāfēi','de'], bad:3, fix:'你喝咖啡吗？', fixPy:'Nǐ hē kāfēi ma?', exp:'Tạo câu hỏi Có/Không luôn thêm trợ từ 吗 (ma) ở cuối câu!' },
      { vi:'Một ly trà bao nhiêu tiền?', tokens:['一杯','茶','几','钱？'], pys:['yì bēi','chá','jǐ','qián'], bad:2, fix:'一杯茶多少钱？', fixPy:'Yì bēi chá duōshao qián?', exp:'Hỏi giá tiền dùng cụm cố định 多少钱 (duōshao qián)!' },
      { vi:'Hôm qua tôi đã đi bệnh viện.', tokens:['昨天','我','去','医院','正在'], pys:['zuótiān','wǒ','qù','yīyuàn','zhèngzài'], bad:4, fix:'昨天我去医院了。', fixPy:'Zuótiān wǒ qù yīyuàn le.', exp:'Chuyện đã xong hôm qua dùng 了 (le); 正在 chỉ hành động ĐANG diễn ra!' }
    ]
  };

  let lang='en', audience='all', game=null, data=[], position=0, correct=0, hasAnswered=false, selected=null, matches=[], expectedAnswer='', sound=null;
  let lastGame='quiz', toneTimer;
  function cancelTone() {
    clearTimeout(toneTimer);
    toneTimer = null;
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelTone(); });
  window.addEventListener('pagehide', cancelTone);
  const el=()=>document.getElementById('practice-lab-root');
  function save(){try{localStorage.setItem(KEY,JSON.stringify(stats));}catch(_){}}
  function allWords(){
    if(lang==='zh')return (typeof ZH_TOPICS==='undefined'?[]:ZH_TOPICS).flatMap(t=>(t.words||[]).map(w=>({id:w.id,word:w.hanzi,vi:w.vi,ipa:w.pinyin||'',group:t.title}))).filter(w=>w.word&&w.vi);
    return (typeof TOPICS_DATA==='undefined'?[]:TOPICS_DATA).filter(t=>audience==='all'||typeof TOPIC_AUDIENCE==='undefined'||(TOPIC_AUDIENCE[t.id]||'both')==='both'||TOPIC_AUDIENCE[t.id]===audience).flatMap(t=>t.lessons.flatMap(l=>l.words.map(w=>({id:w.id,word:w.en,vi:w.vi,ipa:w.ipa||'',group:t.title})))).filter(w=>w.word&&w.vi);
  }
  const englishSentences=()=> (typeof TOPICS_DATA==='undefined'?[]:TOPICS_DATA).filter(t=>audience==='all'||typeof TOPIC_AUDIENCE==='undefined'||(TOPIC_AUDIENCE[t.id]||'both')==='both'||TOPIC_AUDIENCE[t.id]===audience).flatMap(t=>t.lessons.flatMap(l=>(l.sentences||[]).map(s=>({parts:s.words,vi:s.vi,full:s.words.join(' ')})))).filter(s=>s.parts?.length>=3);
  const chineseSentences=[
    {parts:['我','学习','汉语'],vi:'Tôi học tiếng Trung.'},{parts:['你','喜欢','喝茶','吗'],vi:'Bạn có thích uống trà không?'},
    {parts:['我','很','喜欢','这个'],vi:'Tôi rất thích cái này.'},{parts:['我','去','学校'],vi:'Tôi đi học.'},
    {parts:['今天','天气','很好'],vi:'Hôm nay thời tiết rất đẹp.'},{parts:['我','想','喝水'],vi:'Tôi muốn uống nước.'},
    {parts:['谢谢','你的','帮助'],vi:'Cảm ơn sự giúp đỡ của bạn.'},{parts:['我们','坐','出租车','吧'],vi:'Chúng ta đi taxi nhé.'},
    {parts:['她','是','老师'],vi:'Cô ấy là giáo viên.'},{parts:['你','叫','什么','名字'],vi:'Bạn tên gì?'}
  ].map(s=>({...s,full:s.parts.join('')}));

  const ui = (text)=>{ const box=el();if(box)box.innerHTML=text;};
  function say(text, overrideLang, rate){ if(sound)try{sound.pause();sound=null;}catch(_){}; try{ window.EngStartPracticeLabSpeaker?.(text, overrideLang || lang, rate); }catch(_){}}
  function button(text,action,classes=''){return `<button type="button" data-lab-action="${action}" class="lab-button ${classes}">${text}</button>`;}
  function top(){ const s=stats[lang],accuracy=s.total?Math.round(s.correct/s.total*100):0; const daily=Object.keys(s.days||{}).length;
    return `<div class="lab-hero"><div><span class="lab-kicker">NGUYỄN THÀNH · HỌC QUA CHƠI</span><h2>Trò chơi &amp; luyện nghe</h2><p>Luyện chủ động với âm thanh phản hồi tăng tông theo combo, nhận kết quả ngay lập tức.</p></div><div class="lab-tabs"><button type="button" data-lab-lang="en" class="${lang==='en'?'selected':''}">🇬🇧 Tiếng Anh</button><button type="button" data-lab-lang="zh" class="${lang==='zh'?'selected':''}">🇨🇳 Tiếng Trung</button></div></div>
    <div class="lab-metrics"><div><b>${s.played}</b><small>Lượt đã hoàn thành</small></div><div><b>${accuracy}%</b><small>Đáp án đúng</small></div><div><b>${daily}</b><small>Ngày đã luyện</small></div></div>`; }
  function recentDays(){
    const today=new Date();const days=[];
    for(let i=6;i>=0;i--){const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()-i);const key=d.toLocaleDateString('en-CA');const n=Number(stats[lang].days[key]||0);days.push({label:['CN','T2','T3','T4','T5','T6','T7'][d.getDay()],n});}
    const max=Math.max(1,...days.map(x=>x.n));
    return `<div class="lab-week"><div><strong>Hoạt động 7 ngày gần đây</strong><p>Lượt hoàn thành theo ngày và tự cộng vào Nhiệm vụ ngày.</p></div><div class="lab-week-bars">${days.map(x=>`<div title="${x.n} lượt"><span>${x.n||''}</span><i style="height:${Math.max(8,Math.round(x.n/max*48))}px;opacity:${x.n?1:.23}"></i><small>${x.label}</small></div>`).join('')}</div></div>`;
  }
  function home(){ cancelTone(); game=null;position=0;correct=0;selected=null;matches=[];
    const count=allWords().length;
    ui(`${top()}<div class="lab-filter"><div><strong>Kho bài tập</strong> <span>${count} từ đang có</span></div>${lang==='en'?`<div class="lab-pills"><button data-lab-audience="all" class="${audience==='all'?'active':''}">Tất cả</button><button data-lab-audience="kids" class="${audience==='kids'?'active':''}">Trẻ em</button><button data-lab-audience="adult" class="${audience==='adult'?'active':''}">Người lớn</button></div>`:'<span>Tiếng Trung HSK · có thêm game Bắt 4 Thanh Điệu</span>'}</div>
    <div class="lab-grid">
    ${tile('tones','🎵','Bắt 4 Thanh Điệu Trung','Nghe âm tiết và chọn đúng đường nét thanh 1–4 (— ↗ ∨ ↘) theo combo!','Chơi Bắt Thanh Điệu','teal')}
    ${tile('fixmistake','🔨','Bắt lỗi câu Việt-hóa','Chạm đúng từ sai kinh điển người Việt hay mắc để đập lỗi & sửa chuẩn!','Săn lỗi ngay','amber')}
    ${tile('quiz','🧠','Trắc nghiệm','Chọn đúng nghĩa tiếng Việt của từ, nhận kết quả ngay.','Bắt đầu trắc nghiệm','pink')}
    ${tile('match','🔗','Nối từ','Ghép 5 từ với nghĩa tương ứng, luyện trí nhớ.','Chơi nối từ','blue')}
    ${tile('dictation','🎧','Nghe & chép chính tả','Nghe từ rồi gõ lại chính xác; có nút nghe chậm.','Bắt đầu nghe–chép','gold')}
    ${tile('order','🧩','Xếp câu','Sắp xếp các mảnh từ thành câu hoàn chỉnh.','Bắt đầu xếp câu','green')}
    </div>${recentDays()}<div class="lab-footer"><strong>Tiếp tục luyện kỹ năng</strong><p>Phát âm IPA, học video, hội thoại và Cô giáo AI của web vẫn giữ nguyên.</p><div class="lab-shortcuts"><button data-main-nav="pronunciation">Phát âm IPA →</button><button data-main-nav="videos">Học qua video →</button><button data-main-nav="tutor">Cô giáo AI →</button></div></div>`);
  }
  function tile(id,emoji,name,desc,cta,color){return `<article class="lab-tile lab-${color}"><div class="lab-emoji">${emoji}</div><h3>${name}</h3><p>${desc}</p>${button(cta,'start:'+id,'lab-start')}</article>`;}

  function start(kind){
    lastGame = kind;
    game=kind;position=0;correct=0;hasAnswered=false;matches=[];selected=null;
    if(kind==='tones'){
      data = shuffle(TONE_ITEMS).slice(0, 10);
      draw();
      return;
    }
    if(kind==='fixmistake'){
      const pool = MISTAKE_BANK[lang] || MISTAKE_BANK.en;
      data = shuffle(pool).slice(0, Math.min(10, pool.length));
      draw();
      return;
    }
    const words=shuffle(allWords());
    if(!words.length){ui(`${top()}<div class="lab-panel">Chưa có dữ liệu từ vựng trong danh mục này. ${button('Quay lại','home')}</div>`);return;}
    if(kind==='match'){ data=shuffle(words).slice(0,15); if(data.length<5){home();return;} data=data.slice(0,Math.floor(data.length/5)*5); }
    else if(kind==='order'){data=shuffle(lang==='zh'?chineseSentences:englishSentences()).slice(0,8);}
    else data=words.slice(0,Math.min(10,words.length));
    if(!data.length){home();return;}
    draw();
  }

  function layout(content){
    const total=game==='match'?data.length/5:data.length;
    const names={quiz:'Trắc nghiệm',match:'Nối từ',dictation:'Nghe & chép',order:'Xếp câu',tones:'🎵 Bắt 4 Thanh Điệu (Tiếng Trung)',fixmistake:'🔨 Bắt lỗi câu Việt-hóa'};
    ui(`${top()}<div class="lab-play"><div class="lab-playhead"><div><button data-lab-action="home" class="lab-back">← Trò chơi</button> <strong>${names[game]||game}</strong></div><span>${position+1} / ${total}</span></div><div class="lab-progress"><i style="width:${Math.min(100,100*position/total)}%"></i></div>${content}</div>`);
  }

  function draw(){
    cancelTone();
    hasAnswered=false;expectedAnswer='';
    if(game==='quiz')quiz();
    else if(game==='match')match();
    else if(game==='dictation')dictation();
    else if(game==='tones')tones();
    else if(game==='fixmistake')fixmistake();
    else order();
  }

  function tones(){
    const item = data[position];
    expectedAnswer = `Thanh ${item.tone} · ${item.hanzi} (${item.py}) — ${item.vi}`;
    layout(`<div class="lab-question"><span>Nghe &amp; đoán thanh điệu ${position+1}/10</span><h3>🎧 Âm tiết: “${escapeHtml(item.base)}”</h3><p>Nghe kỹ độ lên xuống của giọng rồi chọn đúng thanh điệu (1–4)!</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button type="button" class="lab-listen" data-lab-action="listen">🔊 Nghe âm tiết</button><button type="button" class="lab-listen" data-lab-action="slow">🐢 Nghe chậm</button></div></div>
      <div class="lab-tone-grid">${TONE_META.map(t=>`<button type="button" class="lab-tone-btn" data-lab-tone="${t.tone}">${t.svg}<strong>${t.name}</strong><small>${t.desc}</small></button>`).join('')}</div>
      <div id="lab-feedback" aria-live="polite"></div>`);
    toneTimer = setTimeout(() => {
      if (!document.hidden && game==='tones' && data[position]===item && !el()?.closest('.hidden')) say(item.hanzi,'zh',0.9);
    }, 150);
  }

  function fixmistake(){
    const item = data[position];
    const isZh = lang === 'zh';
    expectedAnswer = item.fix;
    layout(`<div class="lab-question"><span>Săn lỗi sai ${position+1}/${data.length}</span><h3>🔨 Chạm vào từ bị sai trong câu!</h3><p>Ý người nói muốn diễn đạt: <strong>“${escapeHtml(item.vi)}”</strong></p></div>
      <div class="lab-mistake-tokens">${item.tokens.map((tok, i)=>`<button type="button" class="lab-token-btn" data-lab-bug="${i}"><span>${escapeHtml(tok)}</span>${isZh && item.pys && item.pys[i] ? `<small>${escapeHtml(item.pys[i])}</small>`:''}</button>`).join('')}</div>
      <div id="lab-feedback" aria-live="polite"></div>`);
  }

  function quiz(){const item=data[position];const distractors=shuffle(allWords().filter(w=>w.id!==item.id&&tidy(w.vi)!==tidy(item.vi))).map(w=>w.vi);const choices=shuffle([item.vi,...[...new Set(distractors)].slice(0,3)]); expectedAnswer=item.vi;
    layout(`<div class="lab-question"><span>Câu hỏi ${position+1}</span><h3>${escapeHtml(item.word)}</h3><p>${escapeHtml(item.ipa)} · Chọn nghĩa phù hợp</p><button class="lab-listen" data-lab-action="listen">🔊 Nghe từ</button></div><div class="lab-choices">${choices.map((v,i)=>`<button type="button" data-lab-pick="${i}" data-value="${escapeHtml(v)}">${escapeHtml(v)}</button>`).join('')}</div><div id="lab-feedback" aria-live="polite"></div>`);
  }
  function dictation(){const item=data[position];expectedAnswer=item.word;
    layout(`<div class="lab-question"><span>Nghe &amp; gõ lại từ ${position+1}</span><h3>🎧 Nghe rồi viết</h3><p>${lang==='zh'?'Gõ chữ Hán tương ứng với âm bạn nghe.':'Nhập đúng từ tiếng Anh vừa nghe.'}</p><button class="lab-listen" data-lab-action="listen">🔊 Phát mẫu</button><button class="lab-listen" data-lab-action="slow">🐢 Nghe chậm</button></div><form id="lab-dictation-form"><label for="lab-type">Câu trả lời của bạn</label><input id="lab-type" autocomplete="off" spellcheck="false" placeholder="${lang==='zh'?'Nhập chữ Hán…':'Type what you hear…'}" required /><button type="submit" class="lab-submit">Kiểm tra đáp án</button></form><div id="lab-feedback" aria-live="polite"></div>`);
  }
  function match(){const group=data.slice(position*5,position*5+5);if(!group.length){finish();return;}
    matches=[];selected=null;expectedAnswer='';const left=shuffle(group),right=shuffle(group);
    layout(`<div class="lab-question"><h3>🔗 Ghép từ với nghĩa</h3><p>Bấm một từ bên trái, sau đó bấm nghĩa đúng bên phải.</p></div><div class="lab-matching"><div>${left.map(w=>`<button type="button" data-lab-match="word" data-id="${escapeHtml(w.id)}">${escapeHtml(w.word)}</button>`).join('')}</div><div>${right.map(w=>`<button type="button" data-lab-match="meaning" data-id="${escapeHtml(w.id)}">${escapeHtml(w.vi)}</button>`).join('')}</div></div><div id="lab-feedback" aria-live="polite">Đã ghép 0/5</div>`);
  }
  function order(){const item=data[position];selected=[];expectedAnswer=item.full;const indices=shuffle(item.parts.map((_,i)=>i));
    layout(`<div class="lab-question"><span>Xếp câu ${position+1}</span><h3>${escapeHtml(item.vi)}</h3><p>Chạm vào các mảnh từ theo đúng thứ tự.</p><button class="lab-listen" data-lab-action="listen">🔊 Nghe câu</button></div><div class="lab-order-picked" id="lab-order-picked">Chọn từ bên dưới…</div><div class="lab-order-pool">${indices.map(i=>`<button type="button" data-lab-part="${i}">${escapeHtml(item.parts[i])}</button>`).join('')}</div><div class="lab-controls"><button data-lab-action="undo">↩ Làm lại</button><button class="lab-submit" data-lab-action="check-order">Kiểm tra câu</button></div><div id="lab-feedback" aria-live="polite"></div>`);
  }

  function respond(ok, extraHtml = ''){
    if(hasAnswered)return;hasAnswered=true;
    cancelTone();
    const undo=el()?.querySelector('[data-lab-action="undo"]');if(undo)undo.disabled=true;
    const gameLang = game==='tones' ? 'zh' : lang;
    if(ok){ correct++; window.EngStartEngagement?.record?.('correct', { lang: gameLang }); }
    else { window.EngStartEngagement?.record?.('wrong', { lang: gameLang }); }
    const fb=document.getElementById('lab-feedback');
    if(fb)fb.innerHTML=`<div class="lab-result ${ok?'ok':'wrong'}"><b>${ok?'✓ Chính xác!':'Chưa đúng rồi!'}</b><p>Đáp án: <strong>${escapeHtml(expectedAnswer)}</strong></p>${extraHtml}<button type="button" data-lab-action="next">${position+1>=data.length?'Xem kết quả 🏆':'Câu tiếp theo →'}</button></div>`;
    document.querySelectorAll('[data-lab-pick]').forEach(b=>{b.disabled=true;b.classList.toggle('correct',tidy(b.dataset.value)===tidy(expectedAnswer));});
    const submit=document.querySelector('#lab-dictation-form button[type=submit]');if(submit)submit.disabled=true;
  }

  function next(){position++;if(position>=data.length)finish();else draw();}
  function finish(){
    const finishedGame = game;
    const gameLang = finishedGame === 'tones' ? 'zh' : lang;
    const number=data.length;
    stats[gameLang].played++;stats[gameLang].correct+=correct;stats[gameLang].total+=number;
    const today=new Date().toLocaleDateString('en-CA');
    stats[gameLang].days[today]=(stats[gameLang].days[today]||0)+1;
    save();
    window.EngStartEngagement?.record?.('game', { game: finishedGame, score: correct, total: number, lang: gameLang });
    if (typeof addXp === 'function') {
      const bonus = Math.max(10, Math.min(30, correct * 3));
      addXp(bonus, `Hoàn thành trò chơi (+${bonus} XP)`);
    }
    if (correct >= Math.ceil(number * 0.7) && typeof confetti === 'function') {
      try { confetti({ particleCount: 65, spread: 65, origin: { y: 0.65 } }); } catch (_) {}
    }
    game=null;
    ui(`${top()}<div class="lab-finish"><span>🏆</span><h3>Hoàn thành bài luyện!</h3><div><b>${correct}/${number}</b> đáp án đúng</div><p>${correct===number?'Xuất sắc tuyệt đối! Chuỗi combo đỉnh quá!':correct>=Math.ceil(number*0.7)?'Rất tốt! Đã cộng XP và cập nhật Nhiệm vụ ngày!':'Chơi thêm 1 ván nữa để quen tai và phá kỷ lục nhé!'}</p>${button('Chơi lại','restart','lab-submit')} ${button('Chọn trò chơi khác','home')}</div>`);
  }

  function handleMatch(btn){if(!game||game!=='match')return;const id=btn.dataset.id,side=btn.dataset.labMatch;if(matches.includes(id))return;
    if(side==='word'){document.querySelectorAll('[data-lab-match=word]').forEach(b=>b.classList.remove('selected'));selected=id;btn.classList.add('selected');return;}
    if(!selected)return;
    if(id===selected){matches.push(id);correct++;window.EngStartEngagement?.record?.('correct',{lang});document.querySelectorAll(`[data-lab-match][data-id="${id}"]`).forEach(b=>{b.disabled=true;b.classList.add('matched');});}
    else{window.EngStartEngagement?.record?.('wrong',{lang});btn.classList.add('miss');setTimeout(()=>btn.classList.remove('miss'),500);}
    selected=null;document.querySelectorAll('[data-lab-match=word]').forEach(b=>b.classList.remove('selected'));
    const fb=document.getElementById('lab-feedback');if(fb)fb.textContent=`Đã ghép ${matches.length}/5`;
    if(matches.length>=5){hasAnswered=true;if(fb)fb.innerHTML=`<div class="lab-result ok"><b>✓ Đã nối đủ 5 cặp!</b><button data-lab-action="next-group">${(position+1)*5>=data.length?'Xem kết quả 🏆':'Nhóm tiếp theo →'}</button></div>`;}
  }

  function listen(){
    cancelTone();
    if(game==='order')say(data[position].full);
    else if(game==='tones')say(data[position].hanzi,'zh',0.9);
    else if(game==='fixmistake')say(data[position].fix, lang);
    else if(game==='match')return;
    else say(data[position].word);
  }

  const onClick=e=>{
    if(!el()||el().closest('.hidden'))return;
    const l=e.target.closest('[data-lab-lang]');if(l){lang=l.dataset.labLang;home();return;}
    const a=e.target.closest('[data-lab-audience]');if(a){audience=a.dataset.labAudience;home();return;}
    const matchBtn=e.target.closest('[data-lab-match]');if(matchBtn){handleMatch(matchBtn);return;}
    const p=e.target.closest('[data-lab-pick]');if(p){respond(tidy(p.dataset.value)===tidy(expectedAnswer));return;}
    const toneBtn=e.target.closest('[data-lab-tone]');
    if(toneBtn && game==='tones' && !hasAnswered){
      const picked=Number(toneBtn.dataset.labTone), item=data[position], ok=picked===item.tone;
      document.querySelectorAll('[data-lab-tone]').forEach(b=>{
        b.disabled=true;
        if(Number(b.dataset.labTone)===item.tone) b.classList.add('correct');
        else if(b===toneBtn && !ok) b.classList.add('wrong');
      });
      respond(ok, `<p style="font-size:13px;margin:4px 0;">Chữ Hán: <strong style="font-size:18px;">${escapeHtml(item.hanzi)}</strong> (${escapeHtml(item.py)}) = ${escapeHtml(item.vi)}</p>`);
      return;
    }
    const bugBtn=e.target.closest('[data-lab-bug]');
    if(bugBtn && game==='fixmistake' && !hasAnswered){
      const picked=Number(bugBtn.dataset.labBug), item=data[position], ok=picked===item.bad;
      document.querySelectorAll('[data-lab-bug]').forEach(b=>{
        b.disabled=true;
        if(Number(b.dataset.labBug)===item.bad) b.classList.add('is-smashed');
        else if(b===bugBtn && !ok) b.classList.add('is-miss');
      });
      const extra = `${item.fixPy ? `<p style="font-size:12px;color:#0369A1;margin:2px 0;">${escapeHtml(item.fixPy)}</p>` : ''}<p style="font-size:12px;margin:4px 0;">💡 ${escapeHtml(item.exp)}</p><button type="button" class="lab-listen" data-lab-action="listen" style="margin:4px 8px 4px 0;">🔊 Nghe câu đúng</button>`;
      respond(ok, extra);
      return;
    }
    const part=e.target.closest('[data-lab-part]');if(part&&game==='order'&&!hasAnswered){const i=Number(part.dataset.labPart);if(selected.includes(i))return;selected.push(i);part.disabled=true;part.classList.add('matched');const holder=document.getElementById('lab-order-picked');holder.innerHTML=selected.map(i=>`<span>${escapeHtml(data[position].parts[i])}</span>`).join(' ');return;}
    const action=e.target.closest('[data-lab-action]')?.dataset.labAction;if(!action)return;
    if(action==='home')home();
    else if(action.startsWith('start:'))start(action.split(':')[1]);
    else if(action==='restart')start(lastGame||'quiz');
    else if(action==='listen')listen();
    else if(action==='slow'){
      const item=data[position];
      if(game==='tones') say(item.hanzi,'zh',0.65);
      else if(window.EngStartPracticeLabSpeaker) window.EngStartPracticeLabSpeaker(item.word,lang,.7);
    }
    else if(action==='next')next();
    else if(action==='next-group'){position++;if((position*5)>=data.length)finish();else draw();}
    else if(action==='undo'&&game==='order'&&!hasAnswered)order();
    else if(action==='check-order'&&game==='order'&&!hasAnswered){if(selected.length!==data[position].parts.length){const fb=document.getElementById('lab-feedback');if(fb)fb.textContent='Hãy chọn đủ các từ trước khi kiểm tra.';return;} const entered=lang==='zh'?selected.map(i=>data[position].parts[i]).join(''):selected.map(i=>data[position].parts[i]).join(' ');respond(tidy(entered)===tidy(expectedAnswer));}
  };
  document.addEventListener('click',e=>{const startBtn=e.target.closest('[data-lab-action^="start:"]');if(startBtn)lastGame=startBtn.dataset.labAction.split(':')[1];onClick(e);});
  document.addEventListener('submit',e=>{if(e.target.id!=='lab-dictation-form'||game!=='dictation'||hasAnswered)return;e.preventDefault();respond(tidy(document.getElementById('lab-type').value)===tidy(expectedAnswer));});
  window.EngStartPracticeLab={
    render: home,
    leave: cancelTone,
    launch(kind, targetLang) {
      if (targetLang === 'en' || targetLang === 'zh') lang = targetLang;
      start(kind);
    }
  };
})();
