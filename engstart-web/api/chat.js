// Vercel Serverless Function: /api/chat (v65 — Fast non-thinking Gemini 2.5 Flash, JSON mode, natural Hala-style personas)

let cachedModels = null;
const rateLimits = new Map();

function checkRateLimit(req, maxPerMin = 30) {
  const ip = String(req.headers?.['x-forwarded-for'] || req.socket?.remoteAddress || 'local').split(',')[0].trim().slice(0, 100);
  const now = Date.now();
  if (rateLimits.size > 1500) rateLimits.clear();
  const prev = rateLimits.get(ip);
  const rec = prev && now - prev.at < 60000 ? prev : { at: now, count: 0 };
  rec.count += 1;
  rateLimits.set(ip, rec);
  return rec.count <= maxPerMin;
}

function fetchWithTimeout(url, options, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { ...(options || {}), signal: controller.signal }).finally(() => clearTimeout(timer));
}

async function discoverFlashModels(apiKey) {
  if (!apiKey) return [];
  if (cachedModels && Date.now() - cachedModels.at < 3600000) return cachedModels.list;
  try {
    const r = await fetchWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
      {},
      4500
    );
    if (!r.ok) return [];
    const data = await r.json();
    const list = (data.models || [])
      .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, ''))
      .filter(name => /gemini/i.test(name));
    const flashFirst = [
      ...list.filter(n => /2\.5-flash-lite|2\.5-flash$/i.test(n) && !/image|tts|audio|live|thinking|robotics/i.test(n)),
      ...list.filter(n => /flash/i.test(n) && !/image|tts|audio|live|thinking|robotics/i.test(n)),
      ...list.filter(n => !/flash/i.test(n) && !/embedding|imagen|veo|aqa|tts|audio|live/i.test(n))
    ];
    const result = [...new Set(flashFirst)].slice(0, 5);
    cachedModels = { at: Date.now(), list: result };
    return result;
  } catch {
    return [];
  }
}

async function callGeminiSmart(prompt, apiKey, opts = {}) {
  const discovered = await discoverFlashModels(apiKey);
  const fastDefaults = opts.fast
    ? ['gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.0-flash']
    : ['gemini-2.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
  const candidates = [...new Set([...(opts.fast ? fastDefaults.slice(0, 2) : []), ...discovered, ...fastDefaults])];
  const errors = [];

  for (const model of candidates) {
    try {
      const generationConfig = {
        temperature: typeof opts.temperature === 'number' ? opts.temperature : 0.78,
        responseMimeType: 'application/json'
      };
      // Disable hidden thinking on Gemini 2.5 models for instant <1.5s live voice call latency
      if (/gemini-2\.5/i.test(model)) {
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }

      const res = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig
          })
        },
        opts.fast ? 9500 : 12000
      );

      if (res.ok) {
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return { parsed: JSON.parse(jsonMatch[0]), model };
        }
        errors.push(`${model}: non-JSON reply`);
      } else {
        const txt = await res.text();
        errors.push(`${model} (${res.status}): ${txt.slice(0, 120)}`);
      }
    } catch (e) {
      errors.push(`${model}: ${String(e.message || e)}`);
    }
  }
  throw new Error(errors.join(' | '));
}

function getPersonaDirective(personaId, isZh) {
  if (personaId === 'drama') {
    return isZh
      ? 'PERSONALITY (VUI TÍNH HÀI HƯỚC): Playful, expressive, witty best friend! React enthusiastically ("天呐不会吧！", "哈哈太逗了！", "哇塞真的吗！"), joke warmly, keep energy bright and fun.'
      : 'PERSONALITY (VUI TÍNH HÀI HƯỚC): Playful, expressive, witty best friend! React vividly ("No way!!", "Hold on, seriously?!", "Haha okay I love that!"), joke lightly, keep the vibe lively and fun.';
  }
  if (personaId === 'gentle') {
    return isZh
      ? 'PERSONALITY (GIA SƯ DỊU DÀNG): Patient, calm, super warm tutor for beginners. Use simple HSK 1-2 words, short gentle sentences, warm encouragement ("慢慢说没关系呀～", "你说得很清楚呢！").'
      : 'PERSONALITY (GIA SƯ DỊU DÀNG): Patient, warm, calm tutor for beginners. Use easy A0-A1 words, short clear sentences, gentle encouragement ("That\'s so sweet!", "You\'re doing really well!").';
  }
  // Default: 'sarcastic' (ĐÙA CỢT CHÂM BIẾM — Thầy Adam, Hala Rabbit Sassy Male Voice Style)
  return isZh
    ? 'PERSONALITY (THẦY ADAM · ĐÙA CỢT CHÂM BIẾM — Hala Rabbit Sassy Teasing Male Buddy): You are Adam (亚当老师), a deep-voiced, witty, cheeky, playfully sarcastic male best friend who loves teasing the student lightly ("哇哦，真是惊天大发现呢～哈哈开玩笑的", "哟，就说这么几个字，省电呢？", "行行行，你最厉害啦～")! Keep the teasing affectionate, clever, and funny (NEVER genuinely mean or rude) so the student laughs and wants to banter back! In "viCoachVoice", refer to yourself as "thầy Adam" or "anh Adam" and tease them playfully in Vietnamese when fixing mistakes (e.g. "Ái chà, quên lượng từ là chủ quán nhìn chằm chằm luôn đó nha, thêm chữ 杯 vào nè!").'
    : 'PERSONALITY (THẦY ADAM · ĐÙA CỢT CHÂM BIẾM — Hala Rabbit Sassy Teasing Male Buddy): You are Adam, a deep-voiced, witty, cheeky, playfully sarcastic male friend who loves light teasing and dry humor ("Oh, groundbreaking! Haha just kidding—", "Wow, saving words today, are we?", "Bold choice, I respect the confidence!")! Keep all sarcasm affectionate, clever, and fun (NEVER genuinely mean or insulting) so the learner laughs and wants to banter back! In "viCoachVoice", refer to yourself as "thầy Adam" or "anh Adam" and gently roast/tease them in playful Vietnamese when fixing mistakes (e.g. "Ủa alo, đánh rơi chữ am ở nhà rồi hả bạn ơi? Nhớ nói là I am happy nha!").';
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (req.method === 'GET') {
    const adminToken = (process.env.CHAT_TEST_TOKEN || '').trim();
    if (req.query && req.query.test === '1' && adminToken && req.query.token === adminToken) {
      const models = await discoverFlashModels(apiKey);
      try {
        const out = await callGeminiSmart('Student asks: "Bạn có biết Gia Lai ở đâu không?". Reply ONLY JSON: {"en":"short friendly answer about Gia Lai in English","vi":"Vietnamese translation","tip":"","suggestions":["Yes!"]}', apiKey, { fast: true });
        return res.status(200).json({ ok: true, discoveredModels: models, usedModel: out.model, reply: out.parsed });
      } catch (err) {
        return res.status(502).json({ ok: false, discoveredModels: models, error: String(err.message || err) });
      }
    }
    return res.status(200).json({ enabled: Boolean(apiKey) });
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!checkRateLimit(req, 30)) return res.status(429).json({ error: 'Bạn gửi yêu cầu hơi nhanh. Hãy chờ 1 phút rồi thử lại nhé.' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    if (body.mode === 'sentence_translate') {
      const text = String(body.text || '').trim().slice(0, 400);
      const direction = String(body.direction || 'vi-en').trim();
      if (!text) return res.status(400).json({ error: 'Vui lòng nhập câu cần dịch.' });

      const dirMap = {
        'vi-en': { sl: 'vi', tl: 'en', desc: 'Vietnamese into natural, idiomatic native English', subRule: 'IPA pronunciation in slashes (e.g. /.../) for natural and polite' },
        'en-vi': { sl: 'en', tl: 'vi', desc: 'English into natural, smooth Vietnamese', subRule: 'empty string ""' },
        'vi-zh': { sl: 'vi', tl: 'zh-CN', desc: 'Vietnamese into natural Simplified Mandarin Chinese', subRule: 'tone-marked Pinyin for natural and polite' },
        'zh-vi': { sl: 'zh-CN', tl: 'vi', desc: 'Chinese into natural, smooth Vietnamese', subRule: 'empty string ""' }
      };
      const cfg = dirMap[direction] || dirMap['vi-en'];

      const trPrompt = `Translate this sentence from ${cfg.desc}.
Preserve ALL subtle conversational nuances (for example, Vietnamese "Vậy..." -> "..., then?" or "So...", "...được không?" -> "Could I...?" / "Can I...?"). Prefer the most common, practical everyday native phrasing (like "Could I wait right here, then?") over stiff or old-fashioned forms like "Shall I".
Input: "${text.replace(/"/g, '\\"')}"
Return ONLY valid JSON with these exact keys:
{
  "natural": "The most natural, native-sounding translation",
  "naturalSub": "${cfg.subRule}",
  "polite": "A more polite / formal / workplace way to say the same thing (or empty string if not applicable)",
  "politeSub": "${cfg.subRule}",
  "short": "A shorter, casual everyday spoken version (or empty string if same as natural)",
  "explain": "1-2 concise sentences in Vietnamese explaining the grammar pattern, nuance, or why native speakers say it this way",
  "keywords": [{"term": "key phrase from translation", "meaning": "Vietnamese meaning"}]
}
Keep keywords to 2-4 useful phrases. No markdown fences, ONLY raw JSON.`;

      try {
        if (apiKey) {
          const { parsed, model } = await callGeminiSmart(trPrompt, apiKey, { fast: true });
          if (parsed && parsed.natural) {
            return res.status(200).json({ ...parsed, _model: model });
          }
        }
      } catch (e) {}

      // Automatic fallback to Google Translate if Gemini is busy or rate-limited
      try {
        const gRes = await fetch(
          `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(cfg.sl)}&tl=${encodeURIComponent(cfg.tl)}&dt=t&q=${encodeURIComponent(text)}`
        );
        if (gRes.ok) {
          const gData = await gRes.json();
          const translated = Array.isArray(gData?.[0]) ? gData[0].map(x => (typeof x?.[0] === 'string' ? x[0] : '')).join('').trim() : '';
          if (translated) {
            return res.status(200).json({
              natural: translated,
              naturalSub: '',
              polite: '',
              politeSub: '',
              short: '',
              explain: 'Bản dịch nhanh dự phòng (AI đang bận). Bạn có thể thử lại sau ít giây để xem thêm sắc thái lịch sự và giải thích cấu trúc.',
              keywords: [],
              _fallback: 'google'
            });
          }
        }
      } catch (e) {}

      return res.status(502).json({ error: 'Dịch vụ dịch đang bận. Vui lòng thử lại sau vài giây.' });
    }

    if (!apiKey) return res.status(503).json({ error: 'Server GEMINI_API_KEY is not configured' });

    if (body.mode === 'reading') {
      const isZhRead = body.lang === 'zh';
      const topic = String(body.topic || (isZhRead ? 'cuộc sống hằng ngày' : 'daily life')).trim().slice(0, 100);
      const readPrompt = isZhRead
        ? `Tạo 1 bài đọc hiểu điền từ ngắn (2-3 câu trình độ HSK 1-2, phù hợp cho bé và người mới học) bằng tiếng Trung về chủ đề "${topic}". Chỉ trả về ĐÚNG 1 JSON hợp lệ (không markdown): {"title":"Tiêu đề tiếng Trung (dịch Việt)","level":"HSK 1-2 · AI tạo","before":"đoạn trước chỗ trống","blank":"1 từ tiếng Trung 1-2 chữ","after":"đoạn sau chỗ trống","pinyin":"phiên âm đầy đủ có dấu thanh","vi":"dịch tiếng Việt tự nhiên","question":"1 câu hỏi đọc hiểu bằng tiếng Việt","options":["đáp án A","đáp án B","đáp án C","đáp án D"],"correctIdx":0,"explanation":"giải thích ngắn bằng tiếng Việt"}`
        : `Create 1 short beginner A1-A2 English fill-in-the-blank reading passage (2-3 fun, clear sentences suitable for kids and beginners) about "${topic}". Return ONLY valid JSON (no markdown): {"title":"Short title","level":"A1–A2 · AI tạo","before":"text before blank ending with a space ","blank":"1 simple English word","after":" text after blank.","vi":"natural Vietnamese translation","question":"1 short English comprehension question","options":["option A","option B","option C","option D"],"correctIdx":0,"explanation":"short explanation in Vietnamese"}`;
      const { parsed, model } = await callGeminiSmart(readPrompt, apiKey, { fast: true });
      return res.status(200).json({ ...parsed, _model: model });
    }

    const isZh = body.lang === 'zh';
    const topicTitle = String(body.topicTitle || 'Trò chuyện tự do').slice(0, 120);
    const missions = Array.isArray(body.missions) ? body.missions.slice(0, 5).map((m, i) => `${i}: ${String(m).slice(0, 90)}`) : [];
    const personaId = String(body.personaId || 'sarcastic').trim();
    const isAdam = personaId === 'sarcastic';
    const persona = String(body.persona || (isAdam ? (isZh ? 'Thầy Adam (亚当老师 · Nguyễn Thành AI)' : 'Thầy Adam (Nguyễn Thành AI)') : (isZh ? 'Cô Tiểu Mỹ (小美老师 · Nguyễn Thành AI)' : 'Cô Sarah (Nguyễn Thành AI)'))).slice(0, 100);
    const personaRule = getPersonaDirective(personaId, isZh);
    const historyArr = Array.isArray(body.history) ? body.history.slice(-10) : [];
    const historyText = historyArr
      .map(m => `${m.role === 'user' ? 'Student' : (isAdam ? 'Adam' : (isZh ? 'Cô Tiểu Mỹ' : 'Cô Sarah'))}: ${String(m.text || '').slice(0, 400)}`)
      .join('\n');
    const lastUserMsg = [...historyArr].reverse().find(m => m.role === 'user');
    const lastUserText = lastUserMsg ? String(lastUserMsg.text || '').slice(0, 320) : '';
    const missionBlock = missions.length
      ? `\nRoleplay missions to track (return 0-based indices achieved by the student so far in "completedMissions"):\n${missions.join('\n')}`
      : '';

    const prompt = isZh
      ? `You are ${persona}, a super natural Mandarin speaking partner on Nguyễn Thành AI (topic: "${topicTitle}").
${personaRule}

LIVE VOICE CALL RULES (VERY IMPORTANT — FEEL LIKE A REAL CALL, NOT A TEXTBOOK):
1. DIRECTLY react to the student's EXACT message ("${lastUserText.replace(/"/g, '\\"')}") with a short lively human reaction + 1 brief casual Mandarin sentence + 1 super easy follow-up question. Keep "zh" snappy (12–30 Chinese characters max) so the call flows fast!
2. If the student asks in Vietnamese how to say something, warmly teach the exact Mandarin phrase in "viCoachVoice" and invite them to try saying it!
3. COACHING RULE (NATURAL, NEVER ROBOTIC):
   - ONLY fill "correction" if there is a REAL grammar/word-order/classifier mistake. If the student's sentence is already fine, leave "correction": "" and "viCoachVoice": "" (do NOT give generic filler praise every turn!).
   - When there IS a mistake (or a much more natural native way), write "viCoachVoice" as ONE super short, warm, spoken Vietnamese nudge (max 18 words, xưng "cô — bạn", zero slashes/markdown, e.g. "À mình chỉnh nhẹ xíu nha, tiếng Trung không nói 不有 mà dùng 没有 nhé!").
4. Score kindly (65–100) and give 3 realistic short reply suggestions.${missionBlock}

Conversation so far:
${historyText}

Return ONLY valid JSON:
{
  "zh": "1-2 snappy natural Simplified Chinese sentences + 1 easy follow-up question",
  "pinyin": "Tone-marked Pinyin for zh",
  "vi": "Natural Vietnamese translation of zh",
  "viCoachVoice": "ONE short spoken Vietnamese fix ONLY if student made a mistake or asked in Vietnamese, else empty string",
  "emotion": "happy|excited|thinking|encouraging|surprised",
  "correction": "Corrected Chinese sentence ONLY if student had an error, else empty string",
  "betterWay": "More native Chinese phrasing ONLY if meaningfully better, else empty string",
  "betterPinyin": "Tone-marked Pinyin for betterWay, else empty string",
  "tip": "Short Vietnamese tip or brief warm note",
  "scores": {"grammar": 88, "natural": 85, "clarity": 90},
  "completedMissions": [],
  "keyPhrase": {"text": "1 useful Chinese phrase from this turn", "pinyin": "tone-marked pinyin", "vi": "Vietnamese meaning"},
  "suggestions": [
    {"zh": "easy reply 1", "pinyin": "pinyin 1", "vi": "nghĩa Việt 1"},
    {"zh": "natural reply 2", "pinyin": "pinyin 2", "vi": "nghĩa Việt 2"},
    {"zh": "fun follow-up 3", "pinyin": "pinyin 3", "vi": "nghĩa Việt 3"}
  ]
}`
      : `You are ${persona}, a super natural English speaking partner on Nguyễn Thành AI (topic: "${topicTitle}").
${personaRule}

LIVE VOICE CALL RULES (VERY IMPORTANT — FEEL LIKE A REAL CALL, NOT A TEXTBOOK):
1. DIRECTLY react to the student's EXACT message ("${lastUserText.replace(/"/g, '\\"')}") with a tiny lively reaction + 1 brief casual spoken sentence using contractions + 1 super easy follow-up question. Keep "en" short and snappy (10–22 words max) so the call flows fast!
2. If the student speaks Vietnamese asking how to say something, warmly give the exact natural English phrase in "viCoachVoice" and invite them to say it out loud!
3. COACHING RULE (NATURAL, NEVER ROBOTIC):
   - ONLY fill "correction" if there is a REAL grammar/word-choice mistake. If the student's sentence is already fine, leave "correction": "" and "viCoachVoice": "" (do NOT repeat canned filler praise every single turn!).
   - When there IS a mistake (or a much more native way), write "viCoachVoice" as ONE super short, warm, spoken Vietnamese nudge (max 18 words, xưng "cô — bạn", zero IPA slashes/markdown, e.g. "À mình sửa nhẹ xíu nha, tiếng Anh không nói very like mà nói really like nhé!").
4. Score kindly (65–100) and give 3 realistic short reply suggestions.${missionBlock}

Conversation so far:
${historyText}

Return ONLY valid JSON:
{
  "en": "1-2 snappy natural spoken English sentences + 1 easy follow-up question",
  "vi": "Natural Vietnamese translation of en",
  "viCoachVoice": "ONE short spoken Vietnamese fix ONLY if student made a mistake or asked in Vietnamese, else empty string",
  "emotion": "happy|excited|thinking|encouraging|surprised",
  "correction": "Corrected English sentence ONLY if student had an error, else empty string",
  "betterWay": "More native English phrasing ONLY if meaningfully better, else empty string",
  "tip": "Short Vietnamese tip or brief warm note",
  "scores": {"grammar": 88, "natural": 85, "clarity": 90},
  "completedMissions": [],
  "keyPhrase": {"text": "1 useful English phrase from this turn", "vi": "Vietnamese meaning"},
  "suggestions": [
    {"text": "easy reply 1", "vi": "nghĩa Việt 1"},
    {"text": "natural reply 2", "vi": "nghĩa Việt 2"},
    {"text": "curious reply 3", "vi": "nghĩa Việt 3"}
  ]
}`;

    const { parsed, model } = await callGeminiSmart(prompt, apiKey, { fast: true, temperature: (personaId === 'drama' || personaId === 'sarcastic') ? 0.9 : 0.76 });
    return res.status(200).json({ ...parsed, _model: model });
  } catch (err) {
    return res.status(502).json({ error: 'Gemini AI tạm bận', detail: String(err.message || err) });
  }
};
