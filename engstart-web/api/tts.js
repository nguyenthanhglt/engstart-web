// Vercel Serverless Function v70: /api/tts
// - mode=ipa / ipa-word / word: Giữ nguyên tuyệt đối chuẩn IPA & từ điển UK/US
// - mode=hala: Giọng gọi thoại tự nhiên (Gemini TTS có cooldown chống đơ + không đọc nhầm prompt + Google TTS nối chunk mượt không cắt cụt ở 200 ký tự)

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

async function fetchWikimediaMp3(filename, signal) {
  const clean = String(filename || '').replace(/[^a-zA-Z0-9._-]/g, '');
  if (!clean) return null;
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(clean)}&prop=videoinfo&viprop=derivatives|url&format=json`;
  const r = await fetch(apiUrl, { signal, headers: { 'User-Agent': 'EngStartKidLearning/1.0 (https://vercel.app)' } });
  if (!r.ok) return null;
  const data = await r.json();
  const pages = (data && data.query && data.query.pages) || {};
  const page = Object.values(pages)[0];
  const vi = page && page.videoinfo && page.videoinfo[0];
  if (!vi) return null;
  const derivs = Array.isArray(vi.derivatives) ? vi.derivatives : [];
  const mp3 = derivs.find(d => d && ((d.type && d.type.includes('mpeg')) || (d.src && d.src.toLowerCase().endsWith('.mp3'))));
  const audioUrl = (mp3 && mp3.src) || vi.url;
  if (!audioUrl) return null;
  const ar = await fetch(audioUrl, { signal, headers: { 'User-Agent': 'EngStartKidLearning/1.0 (https://vercel.app)' } });
  if (!ar.ok) return null;
  const buf = Buffer.from(await ar.arrayBuffer());
  const ct = (mp3 && 'audio/mpeg') || ar.headers.get('content-type') || 'audio/ogg';
  return { buf, ct };
}

async function fetchIpaDictionaryWordMp3(word, lang, signal) {
  const suffix = String(lang).toLowerCase() === 'en-gb' ? '-uk.mp3' : '-us.mp3';
  const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`, {
    signal, headers: { 'User-Agent': UA }
  });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('IPA word dictionary unavailable');
  const entries = await r.json();
  if (!Array.isArray(entries)) throw new Error('Invalid IPA word dictionary response');
  let chosen = null;
  for (const entry of entries) {
    for (const ph of (Array.isArray(entry.phonetics) ? entry.phonetics : [])) {
      const url = ph && typeof ph.audio === 'string' ? ph.audio : '';
      let parsed;
      try { parsed = new URL(url); } catch { continue; }
      if (/^https?:$/.test(parsed.protocol) && parsed.pathname.toLowerCase().endsWith(suffix)) {
        chosen = url;
        break;
      }
    }
    if (chosen) break;
  }
  if (!chosen) return null;
  const ar = await fetch(chosen, { signal, headers: { 'User-Agent': UA } });
  if (ar.status === 404) return null;
  if (!ar.ok) throw new Error('IPA word recording unavailable');
  return Buffer.from(await ar.arrayBuffer());
}

async function fetchDictionaryWordMp3(word, lang, signal) {
  const w = String(word || '').toLowerCase().replace(/[^a-z'-]/g, '').trim();
  if (!w || w.includes(' ')) return null;
  const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(w)}`, {
    signal, headers: { 'User-Agent': UA }
  });
  if (!r.ok) return null;
  const entries = await r.json();
  if (!Array.isArray(entries)) return null;
  const urls = [];
  for (const entry of entries) {
    for (const ph of (entry.phonetics || [])) {
      if (ph && ph.audio && /^https?:\/\//.test(ph.audio)) {
        urls.push(ph.audio);
      }
    }
  }
  if (!urls.length) return null;
  const wantUk = String(lang || '').toLowerCase().includes('gb') || String(lang || '').toLowerCase().includes('uk');
  let chosen = urls.find(u => wantUk ? /-uk\.mp3/i.test(u) : /-us\.mp3/i.test(u));
  if (!chosen) chosen = urls.find(u => /\.mp3$/i.test(u)) || urls[0];
  const ar = await fetch(chosen, { signal, headers: { 'User-Agent': UA } });
  if (!ar.ok) return null;
  return { buf: Buffer.from(await ar.arrayBuffer()), ct: 'audio/mpeg' };
}

function splitForGoogleTts(text, maxLen = 175) {
  // Index Unicode code points. Prefer a sentence, then a word, then a hard cut.
  const chars = Array.from(String(text || '').replace(/\s+/g, ' ').trim());
  const chunks = [];
  for (let start = 0; start < chars.length;) {
    let end = Math.min(start + maxLen, chars.length);
    if (end < chars.length) {
      for (const boundary of [/[.!?;:。！？,，]/, /\s/]) {
        let pos = end;
        while (pos > start + maxLen / 2 && !boundary.test(chars[pos - 1])) pos--;
        if (pos > start + maxLen / 2) { end = pos; break; }
      }
    }
    const chunk = chars.slice(start, end).join('').trim();
    if (chunk) chunks.push(chunk);
    start = end;
  }
  return chunks;
}

async function fetchGoogleTtsSingle(text, lang, signal) {
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(lang)}&q=${encodeURIComponent(text)}`;
  const r = await fetch(url, {
    signal, headers: { 'User-Agent': UA, Referer: 'https://translate.google.com/' }
  });
  if (!r.ok || /text\/|json/i.test(r.headers.get('content-type') || '')) throw new Error('No speech');
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length < 100 || (buf.toString('ascii', 0, 3) !== 'ID3' &&
      !(buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0))) throw new Error('Invalid MP3');
  return buf;
}

async function fetchGoogleTtsMp3(text, lang) {
  const chunks = splitForGoogleTts(text);
  if (!chunks.length) return null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3850);
  try {
    // Parallel requests with one deadline. Promise.all keeps the original order.
    const bufs = await Promise.all(chunks.map(c => fetchGoogleTtsSingle(c, lang, controller.signal)));
    return { buf: Buffer.concat(bufs), ct: 'audio/mpeg' };
  } catch {
    controller.abort();
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

const HALA_TTS_CACHE = new Map();
let geminiTtsCooldownUntil = 0;

function pcmToWavBuffer(pcmBuf, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const dataSize = pcmBuf.length;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);
  return Buffer.concat([header, pcmBuf]);
}

const HALA_GEMINI_VOICES = {
  en: { sarcastic: 'Kore', drama: 'Puck', gentle: 'Vindemiatrix' },
  zh: { sarcastic: 'Zephyr', drama: 'Laomedeia', gentle: 'Sulafat' },
  vi: { sarcastic: 'Leda', drama: 'Aoede', gentle: 'Achernar' }
};

function pickGeminiHalaVoice(lang, personaId) {
  const bucket = /^zh/i.test(lang) ? 'zh' : (/^vi/i.test(lang) ? 'vi' : 'en');
  const pKey = personaId === 'drama' ? 'drama' : (personaId === 'gentle' ? 'gentle' : 'sarcastic');
  return HALA_GEMINI_VOICES[bucket][pKey];
}

async function fetchGeminiHalaTts(text, lang, personaId = 'sarcastic') {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;
  if (Date.now() < geminiTtsCooldownUntil) return null;

  // Keep ultra-short single words snappy via fast TTS instead of burning Gemini TTS RPM or misreading prompts
  const trimmed = String(text || '').trim();
  if (trimmed.length < 4) return null;

  const pKey = personaId === 'drama' ? 'drama' : (personaId === 'gentle' ? 'gentle' : 'sarcastic');
  const cacheKey = `${lang}|${pKey}|${trimmed}`;
  const cached = HALA_TTS_CACHE.get(cacheKey);
  if (cached && Date.now() - cached.at < 3600 * 1000) return cached.audio;

  const isZh = /^zh/i.test(lang);
  const isVi = /^vi/i.test(lang);
  const isUk = /gb|uk/i.test(lang);
  const voiceName = pickGeminiHalaVoice(lang, pKey);

  // IMPORTANT: Never prepend prose instructions directly before user text (Gemini TTS may speak them aloud!).
  // Use strict systemInstruction + clean transcript text only.
  const toneDesc = pKey === 'drama'
    ? 'lively, cheerful, high-energy, upbeat, expressive warm friend with animated intonation'
    : (pKey === 'gentle'
        ? 'gentle, warm, soft, unhurried, calm and patient tutor with soothing clear pacing'
        : 'sharp-witted, playful, cheeky, lightly teasing close friend with crisp lively intonation');
  const langLabel = isZh
    ? (/tw/i.test(lang) ? 'Taiwan Mandarin Chinese' : 'Standard Mandarin Chinese')
    : (isVi ? 'natural Vietnamese' : `${isUk ? 'British' : 'American'} English`);

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(apiKey)}`;
  const payload = JSON.stringify({
    systemInstruction: {
      parts: [{
        text: `You are a native TTS voice actor speaking ${langLabel} as a ${toneDesc}. Speak ONLY the exact user text naturally and expressively. Never add extra words, never read instructions.`
      }]
    },
    contents: [{ parts: [{ text: trimmed }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName }
        }
      }
    }
  });

  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7800);
    try {
      const r = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: payload
      });
      if (!r.ok) {
        if (r.status === 429 || r.status === 403 || r.status === 404) {
          geminiTtsCooldownUntil = Date.now() + 60 * 1000;
          return null;
        }
        if (r.status >= 500 && attempt === 0) {
          await new Promise(res => setTimeout(res, 350));
          continue;
        }
        return null;
      }
      const data = await r.json();
      const part = data?.candidates?.[0]?.content?.parts?.find(p => p?.inlineData?.data);
      if (!part) return null;
      const rawBuf = Buffer.from(part.inlineData.data, 'base64');
      const mime = String(part.inlineData.mimeType || 'audio/L16;rate=24000');
      if (rawBuf.length < 100 || !/^audio\/(L16|pcm|wav|mpeg|mp3|ogg)(;|$)/i.test(mime)) return null;
      let outBuf = rawBuf;
      let outCt = mime;
      if (/audio\/L16|audio\/pcm/i.test(mime)) {
        const rateMatch = mime.match(/rate=(\d+)/i);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        outBuf = pcmToWavBuffer(rawBuf, sampleRate, 1, 16);
        outCt = 'audio/wav';
      }
      const audio = { buf: outBuf, ct: outCt, voiceName };
      if (HALA_TTS_CACHE.size >= 60) {
        const firstKey = HALA_TTS_CACHE.keys().next().value;
        if (firstKey) HALA_TTS_CACHE.delete(firstKey);
      }
      HALA_TTS_CACHE.set(cacheKey, { audio, at: Date.now() });
      return audio;
    } catch (e) {
      if (attempt === 0) {
        await new Promise(res => setTimeout(res, 350));
        continue;
      }
      return null;
    } finally {
      clearTimeout(timeout);
    }
  }
  return null;
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Expose-Headers', 'X-TTS-Provider, X-TTS-Voice');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const body = req.method === 'POST'
    ? (typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {}))
    : {};
  const q = req.query || {};

  const mode = String(q.mode || body.mode || '').trim();
  const file = String(q.file || body.file || '').trim();
  const maxTextLen = mode === 'hala' ? 450 : 240;
  const text = Array.from(String(q.text || body.text || '').trim()).slice(0, maxTextLen).join('');
  const lang = String(q.lang || body.lang || 'en-GB').trim();
  const persona = String(q.persona || body.persona || 'sarcastic').trim();

  try {
    // IPA requests are terminal: never substitute a word or generated speech.
    if (mode === 'ipa') {
      if (!file) return res.status(400).end('Missing IPA file');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const ipaAudio = await fetchWikimediaMp3(file, controller.signal);
        if (!ipaAudio) return res.status(404).end('IPA audio not found');
        const buf = ipaAudio.buf;
        const hasId3 = buf.length >= 3 && buf.subarray(0, 3).toString('ascii') === 'ID3';
        const hasMpegFrame = buf.length >= 2 && buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
        if (!/^audio\/mpeg(?:;|$)/i.test(ipaAudio.ct) || (!hasId3 && !hasMpegFrame)) {
          return res.status(502).end('IPA MP3 audio unavailable');
        }
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Cache-Control', 'public, max-age=604800');
        return res.status(200).send(buf);
      } catch (e) {
        return res.status(502).end('IPA audio upstream failed');
      } finally {
        clearTimeout(timeout);
      }
    }

    if (mode === 'ipa-word') {
      if (!/^en-(?:gb|us)$/i.test(lang)) return res.status(400).end('Unsupported IPA word accent');
      if (!/^[a-zA-Z]+(?:['-][a-zA-Z]+)*$/.test(text)) return res.status(400).end('IPA word requires one English word');
      const exactLang = lang.toLowerCase() === 'en-gb' ? 'en-GB' : 'en-US';
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      try {
        const buf = await fetchIpaDictionaryWordMp3(text, exactLang, controller.signal);
        if (buf) {
          const hasId3 = buf.length >= 3 && buf.subarray(0, 3).toString('ascii') === 'ID3';
          const hasMpegFrame = buf.length >= 2 && buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
          if (hasId3 || hasMpegFrame) {
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Cache-Control', 'public, max-age=604800');
            return res.status(200).send(buf);
          }
        }
      } catch (e) {
        // Fall through to exact-accent MP3 TTS below
      } finally {
        clearTimeout(timeout);
      }
      const ttsAudio = await fetchGoogleTtsMp3(text, exactLang);
      if (ttsAudio) {
        res.setHeader('Content-Type', ttsAudio.ct);
        res.setHeader('Cache-Control', 'public, max-age=604800');
        return res.status(200).send(ttsAudio.buf);
      }
      return res.status(502).end('IPA word audio upstream failed');
    }

    if (!text) return res.status(400).end('Missing text');

    if (mode === 'hala') {
      res.setHeader('Cache-Control', 'private, no-store');
      const halaAudio = await fetchGeminiHalaTts(text, lang, persona);
      if (halaAudio) {
        res.setHeader('Content-Type', halaAudio.ct);
        res.setHeader('X-TTS-Provider', 'gemini');
        res.setHeader('X-TTS-Voice', halaAudio.voiceName || pickGeminiHalaVoice(lang, persona));
        return res.status(200).send(halaAudio.buf);
      }
      const fallbackAudio = await fetchGoogleTtsMp3(text, lang);
      if (fallbackAudio) {
        res.setHeader('Content-Type', fallbackAudio.ct);
        res.setHeader('X-TTS-Provider', 'google');
        res.setHeader('X-TTS-Voice', 'google-tts');
        return res.status(200).send(fallbackAudio.buf);
      }
      return res.status(502).end('Nguyễn Thành AI chưa phát được âm thanh');
    }

    const isSingleEnWord = (mode === 'word' || /^[a-zA-Z'-]{1,28}$/.test(text)) && lang.toLowerCase().startsWith('en');
    if (isSingleEnWord) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4200);
      const dictAudio = await fetchDictionaryWordMp3(text, lang, controller.signal)
        .catch(() => null).finally(() => clearTimeout(timer));
      if (dictAudio) {
        res.setHeader('Content-Type', dictAudio.ct);
        res.setHeader('Cache-Control', 'public, max-age=604800');
        return res.status(200).send(dictAudio.buf);
      }
    }

    const ttsAudio = await fetchGoogleTtsMp3(text, lang);
    if (ttsAudio) {
      res.setHeader('Content-Type', ttsAudio.ct);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.status(200).send(ttsAudio.buf);
    }

    return res.status(502).end('TTS upstream failed');
  } catch (e) {
    return res.status(500).end('TTS error');
  }
};
