const crypto = require('crypto');
const tls = require('tls');
// Vercel Serverless Function v78: /api/tts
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


function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const HALA_AZURE_VOICES = {
  'en-US': {
    sarcastic: { voice: 'en-US-AriaNeural', style: 'chat', rate: '+4%', pitch: '+3%' },
    drama: { voice: 'en-US-JennyNeural', style: 'cheerful', rate: '+6%', pitch: '+5%' },
    gentle: { voice: 'en-US-AvaMultilingualNeural', style: '', rate: '-6%', pitch: '-1%' }
  },
  'en-GB': {
    sarcastic: { voice: 'en-GB-SoniaNeural', style: 'cheerful', rate: '+3%', pitch: '+2%' },
    drama: { voice: 'en-GB-LibbyNeural', style: '', rate: '+6%', pitch: '+4%' },
    gentle: { voice: 'en-GB-MaisieNeural', style: '', rate: '-5%', pitch: '-1%' }
  },
  'zh-CN': {
    sarcastic: { voice: 'zh-CN-XiaoyiNeural', style: 'chat', rate: '+4%', pitch: '+3%' },
    drama: { voice: 'zh-CN-XiaoxiaoNeural', style: 'cheerful', rate: '+6%', pitch: '+4%' },
    gentle: { voice: 'zh-CN-XiaomengNeural', style: 'gentle', rate: '-6%', pitch: '-2%' }
  },
  'zh-TW': {
    sarcastic: { voice: 'zh-TW-HsiaoChenNeural', style: '', rate: '+4%', pitch: '+3%' },
    drama: { voice: 'zh-TW-HsiaoYuNeural', style: '', rate: '+6%', pitch: '+4%' },
    gentle: { voice: 'zh-TW-YunJheNeural', style: '', rate: '-5%', pitch: '-2%' }
  },
  'vi': {
    sarcastic: { voice: 'vi-VN-HoaiMyNeural', style: '', rate: '+6%', pitch: '+5%' },
    drama: { voice: 'vi-VN-NamMinhNeural', style: '', rate: '+5%', pitch: '+3%' },
    gentle: { voice: 'vi-VN-HoaiMyNeural', style: '', rate: '-6%', pitch: '-2%' }
  }
};

function pickAzureHalaVoice(lang, personaId) {
  const pKey = personaId === 'drama' ? 'drama' : (personaId === 'gentle' ? 'gentle' : 'sarcastic');
  let bucket = 'en-US';
  if (/^vi/i.test(lang)) bucket = 'vi';
  else if (/^zh-tw/i.test(lang)) bucket = 'zh-TW';
  else if (/^zh/i.test(lang)) bucket = 'zh-CN';
  else if (/gb|uk/i.test(lang)) bucket = 'en-GB';
  return { langTag: bucket === 'vi' ? 'vi-VN' : bucket, ...HALA_AZURE_VOICES[bucket][pKey] };
}

async function fetchAzureHalaTts(text, lang, personaId = 'sarcastic') {
  const key = (process.env.AZURE_SPEECH_KEY || '').trim();
  const region = (process.env.AZURE_SPEECH_REGION || '').trim();
  if (!key || !region) return null;
  const trimmed = String(text || '').trim();
  if (!trimmed) return null;

  const pKey = personaId === 'drama' ? 'drama' : (personaId === 'gentle' ? 'gentle' : 'sarcastic');
  const cfg = pickAzureHalaVoice(lang, pKey);
  const cacheKey = `az|${cfg.langTag}|${pKey}|${trimmed}`;
  const cached = HALA_TTS_CACHE.get(cacheKey);
  if (cached && Date.now() - cached.at < 3600 * 1000) return cached.audio;

  const bodyText = cfg.style
    ? `<mstts:express-as style="${cfg.style}"><prosody rate="${cfg.rate}" pitch="${cfg.pitch}">${escapeXml(trimmed)}</prosody></mstts:express-as>`
    : `<prosody rate="${cfg.rate}" pitch="${cfg.pitch}">${escapeXml(trimmed)}</prosody>`;
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${cfg.langTag}"><voice name="${cfg.voice}">${bodyText}</voice></speak>`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);
  try {
    const r = await fetch(`https://${encodeURIComponent(region)}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'NguyenThanhAI-TTS/1.0'
      },
      body: ssml
    });
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 100) return null;
    const audio = { buf, ct: 'audio/mpeg', provider: 'azure', voiceName: cfg.voice };
    if (HALA_TTS_CACHE.size >= 60) {
      const firstKey = HALA_TTS_CACHE.keys().next().value;
      if (firstKey) HALA_TTS_CACHE.delete(firstKey);
    }
    HALA_TTS_CACHE.set(cacheKey, { audio, at: Date.now() });
    return audio;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

const HALA_OPENAI_VOICES = {
  sarcastic: { voice: 'coral', instructions: 'Speak like a witty, playful, cheeky close friend with crisp lively intonation and light teasing humor.' },
  drama: { voice: 'nova', instructions: 'Speak cheerfully, energetically, and warmly like an enthusiastic best friend.' },
  gentle: { voice: 'sage', instructions: 'Speak softly, warmly, calmly, and patiently like a kind encouraging tutor.' }
};

async function fetchOpenAiHalaTts(text, lang, personaId = 'sarcastic') {
  const apiKey = (process.env.OPENAI_API_KEY || '').trim();
  if (!apiKey) return null;
  const trimmed = String(text || '').trim();
  if (!trimmed) return null;

  const pKey = personaId === 'drama' ? 'drama' : (personaId === 'gentle' ? 'gentle' : 'sarcastic');
  const cfg = HALA_OPENAI_VOICES[pKey];
  const cacheKey = `oai|${lang}|${pKey}|${trimmed}`;
  const cached = HALA_TTS_CACHE.get(cacheKey);
  if (cached && Date.now() - cached.at < 3600 * 1000) return cached.audio;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
  try {
    const r = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini-tts',
        voice: cfg.voice,
        input: trimmed,
        instructions: cfg.instructions,
        response_format: 'mp3'
      })
    });
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 100) return null;
    const audio = { buf, ct: 'audio/mpeg', provider: 'openai', voiceName: cfg.voice };
    if (HALA_TTS_CACHE.size >= 60) {
      const firstKey = HALA_TTS_CACHE.keys().next().value;
      if (firstKey) HALA_TTS_CACHE.delete(firstKey);
    }
    HALA_TTS_CACHE.set(cacheKey, { audio, at: Date.now() });
    return audio;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}


const HALA_ELEVEN_VOICES = {
  sarcastic: { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah', stability: 0.28, style: 0.85, speed: 1.04 },   // Sắc sảo, lanh lợi, nhấn nhá trêu nhẹ
  drama:     { id: 'IKne3meq5aSn9XLyUdCD', name: 'Charlie', stability: 0.22, style: 0.92, speed: 1.10 }, // Tươi vui, năng động (tông nam đối lập)
  gentle:    { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', stability: 0.85, style: 0.15, speed: 0.90 }  // Ấm áp, trầm dịu, chậm rãi
};

async function fetchElevenLabsHalaTts(text, lang, personaId = 'sarcastic') {
  if (/^vi/i.test(lang)) return null; // Keep Vietnamese on native Vietnamese voices (avoid foreign accent + save quota)
  const apiKey = (process.env.ELEVENLABS_API_KEY || '').trim();
  if (!apiKey) return null;
  const trimmed = String(text || '').trim();
  if (!trimmed) return null;

  const pKey = personaId === 'drama' ? 'drama' : (personaId === 'gentle' ? 'gentle' : 'sarcastic');
  const cfg = HALA_ELEVEN_VOICES[pKey];
  const cacheKey = `el2|${lang}|${pKey}|${trimmed}`;
  const cached = HALA_TTS_CACHE.get(cacheKey);
  if (cached && Date.now() - cached.at < 3600 * 1000) return cached.audio;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7500);
  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${cfg.id}?output_format=mp3_44100_64`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: trimmed,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: cfg.stability,
          similarity_boost: 0.78,
          style: cfg.style,
          speed: cfg.speed,
          use_speaker_boost: true
        }
      })
    });
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 100) return null;
    const audio = { buf, ct: 'audio/mpeg', provider: 'elevenlabs', voiceName: cfg.name };
    if (HALA_TTS_CACHE.size >= 60) {
      const firstKey = HALA_TTS_CACHE.keys().next().value;
      if (firstKey) HALA_TTS_CACHE.delete(firstKey);
    }
    HALA_TTS_CACHE.set(cacheKey, { audio, at: Date.now() });
    return audio;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

let edgeTtsCooldownUntil = 0;

function generateEdgeSecMsGec() {
  const TRUSTED = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
  const WINDOWS_EPOCH = 11644473600n;
  const nowSec = BigInt(Math.floor(Date.now() / 1000));
  let ticks = (nowSec + WINDOWS_EPOCH) * 10000000n;
  ticks -= ticks % 3000000000n;
  return crypto.createHash('sha256').update(`${ticks}${TRUSTED}`).digest('hex').toUpperCase();
}

function encodeWsTextFrame(text) {
  const payload = Buffer.from(text, 'utf8');
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(6);
    header[0] = 0x81;
    header[1] = 0x80 | len;
  } else if (len < 65536) {
    header = Buffer.alloc(8);
    header[0] = 0x81;
    header[1] = 0x80 | 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(14);
    header[0] = 0x81;
    header[1] = 0x80 | 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  const maskOffset = header.length - 4;
  const mask = crypto.randomBytes(4);
  mask.copy(header, maskOffset);
  const masked = Buffer.alloc(len);
  for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i & 3];
  return Buffer.concat([header, masked]);
}

function fetchEdgeHalaTts(text, lang, personaId = 'sarcastic') {
  if (Date.now() < edgeTtsCooldownUntil) return Promise.resolve(null);
  const trimmed = String(text || '').trim();
  if (!trimmed) return Promise.resolve(null);

  const pKey = personaId === 'drama' ? 'drama' : (personaId === 'gentle' ? 'gentle' : 'sarcastic');
  const cfg = pickAzureHalaVoice(lang, pKey);
  const cacheKey = `edge|${cfg.langTag}|${pKey}|${trimmed}`;
  const cached = HALA_TTS_CACHE.get(cacheKey);
  if (cached && Date.now() - cached.at < 3600 * 1000) return Promise.resolve(cached.audio);

  const host = 'speech.platform.bing.com';
  const reqId = crypto.randomUUID().replace(/-/g, '');
  const gec = generateEdgeSecMsGec();
  const path = `/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=6A5AA1D4EAFF4E9FB37E23D68491D6F4&ConnectionId=${reqId}&Sec-MS-GEC=${gec}&Sec-MS-GEC-Version=1-130.0.2849.68`;
  const wsKey = crypto.randomBytes(16).toString('base64');

  return new Promise(resolve => {
    let done = false;
    let upgraded = false;
    let recvBuf = Buffer.alloc(0);
    const audioChunks = [];
    let sock = null;
    const finish = result => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { if (sock) sock.destroy(); } catch {}
      resolve(result);
    };
    const timer = setTimeout(() => {
      edgeTtsCooldownUntil = Date.now() + 30 * 1000;
      finish(null);
    }, 4500);

    try {
      sock = tls.connect({ host, port: 443, servername: host }, () => {
        const handshake = [
          `GET ${path} HTTP/1.1`,
          `Host: ${host}`,
          'Upgrade: websocket',
          'Connection: Upgrade',
          `Sec-WebSocket-Key: ${wsKey}`,
          'Sec-WebSocket-Version: 13',
          'Origin: chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
          'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0',
          '',
          ''
        ].join('\r\n');
        sock.write(handshake);
      });

      sock.on('error', () => {
        edgeTtsCooldownUntil = Date.now() + 60 * 1000;
        finish(null);
      });
      sock.on('close', () => {
        if (!done) {
          if (audioChunks.length) {
            const buf = Buffer.concat(audioChunks);
            if (buf.length >= 100) {
              const audio = { buf, ct: 'audio/mpeg', provider: 'edge', voiceName: cfg.voice };
              if (HALA_TTS_CACHE.size >= 60) {
                const firstKey = HALA_TTS_CACHE.keys().next().value;
                if (firstKey) HALA_TTS_CACHE.delete(firstKey);
              }
              HALA_TTS_CACHE.set(cacheKey, { audio, at: Date.now() });
              return finish(audio);
            }
          }
          finish(null);
        }
      });

      sock.on('data', chunk => {
        recvBuf = Buffer.concat([recvBuf, chunk]);
        if (!upgraded) {
          const sepIdx = recvBuf.indexOf('\r\n\r\n');
          if (sepIdx === -1) return;
          const headerStr = recvBuf.subarray(0, sepIdx).toString('utf8');
          if (!/^HTTP\/1\.[01] 101 /i.test(headerStr)) {
            edgeTtsCooldownUntil = Date.now() + 90 * 1000;
            return finish(null);
          }
          upgraded = true;
          recvBuf = recvBuf.subarray(sepIdx + 4);

          const ts = new Date().toISOString();
          const configMsg =
            `X-Timestamp:${ts}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
            JSON.stringify({
              context: {
                synthesis: {
                  audio: {
                    metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' },
                    outputFormat: 'audio-24khz-48kbitrate-mono-mp3'
                  }
                }
              }
            });
          const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${cfg.langTag}'><voice name='${cfg.voice}'><prosody pitch='${cfg.pitch}' rate='${cfg.rate}' volume='+0%'>${escapeXml(trimmed)}</prosody></voice></speak>`;
          const ssmlMsg =
            `X-RequestId:${reqId}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:${ts}\r\nPath:ssml\r\n\r\n${ssml}`;
          sock.write(encodeWsTextFrame(configMsg));
          sock.write(encodeWsTextFrame(ssmlMsg));
        }

        // Parse incoming unmasked WS frames
        while (recvBuf.length >= 2) {
          const opcode = recvBuf[0] & 0x0f;
          let payloadLen = recvBuf[1] & 0x7f;
          let offset = 2;
          if (payloadLen === 126) {
            if (recvBuf.length < 4) break;
            payloadLen = recvBuf.readUInt16BE(2);
            offset = 4;
          } else if (payloadLen === 127) {
            if (recvBuf.length < 10) break;
            payloadLen = Number(recvBuf.readBigUInt64BE(2));
            offset = 10;
          }
          if (recvBuf.length < offset + payloadLen) break;
          const payload = recvBuf.subarray(offset, offset + payloadLen);
          recvBuf = recvBuf.subarray(offset + payloadLen);

          if (opcode === 0x02) {
            // Binary message: 2-byte header len + header + MP3 audio bytes
            if (payload.length >= 2) {
              const hLen = payload.readUInt16BE(0);
              if (payload.length > 2 + hLen) {
                const hdr = payload.subarray(2, 2 + hLen).toString('utf8');
                if (hdr.includes('Path:audio')) {
                  audioChunks.push(Buffer.from(payload.subarray(2 + hLen)));
                }
              }
            }
          } else if (opcode === 0x01) {
            const msg = payload.toString('utf8');
            if (msg.includes('Path:turn.end')) {
              const buf = Buffer.concat(audioChunks);
              if (buf.length >= 100) {
                const audio = { buf, ct: 'audio/mpeg', provider: 'edge', voiceName: cfg.voice };
                if (HALA_TTS_CACHE.size >= 60) {
                  const firstKey = HALA_TTS_CACHE.keys().next().value;
                  if (firstKey) HALA_TTS_CACHE.delete(firstKey);
                }
                HALA_TTS_CACHE.set(cacheKey, { audio, at: Date.now() });
                return finish(audio);
              }
              return finish(null);
            }
          } else if (opcode === 0x08) {
            return finish(null);
          }
        }
      });
    } catch {
      finish(null);
    }
  });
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
  if (/^vi/i.test(lang)) return null; // Never route Vietnamese through English-accent Gemini TTS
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

  // Official Gemini 2.5 Flash Preview TTS format: NO systemInstruction (causes 400/500 on TTS models).
  // Put a short English style directive before a colon directly in contents[0].parts[0].text.
  const styleCue = pKey === 'drama'
    ? 'Say cheerfully, enthusiastically, and expressively like a fun best friend'
    : (pKey === 'gentle'
        ? 'Say warmly, gently, softly, and calmly like a patient tutor'
        : 'Say playfully, cheekily, and expressively with light teasing intonation');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(apiKey)}`;
  const payload = JSON.stringify({
    contents: [{ parts: [{ text: `${styleCue}: ${trimmed}` }] }],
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
      const isVi = /^vi/i.test(lang);
      const azureAudio = await fetchAzureHalaTts(text, lang, persona);
      if (azureAudio) {
        res.setHeader('Content-Type', azureAudio.ct);
        res.setHeader('X-TTS-Provider', 'azure');
        res.setHeader('X-TTS-Voice', azureAudio.voiceName);
        return res.status(200).send(azureAudio.buf);
      }
      if (isVi) {
        const viAudio = await fetchGoogleTtsMp3(text, 'vi');
        if (viAudio) {
          res.setHeader('Content-Type', viAudio.ct);
          res.setHeader('X-TTS-Provider', 'vi-native');
          res.setHeader('X-TTS-Voice', 'vi-native');
          return res.status(200).send(viAudio.buf);
        }
        return res.status(502).end('Nguyễn Thành AI chưa phát được âm thanh tiếng Việt');
      }
      const openAiAudio = await fetchOpenAiHalaTts(text, lang, persona);
      if (openAiAudio) {
        res.setHeader('Content-Type', openAiAudio.ct);
        res.setHeader('X-TTS-Provider', 'openai');
        res.setHeader('X-TTS-Voice', openAiAudio.voiceName);
        return res.status(200).send(openAiAudio.buf);
      }
      const elevenAudio = await fetchElevenLabsHalaTts(text, lang, persona);
      if (elevenAudio) {
        res.setHeader('Content-Type', elevenAudio.ct);
        res.setHeader('X-TTS-Provider', 'elevenlabs');
        res.setHeader('X-TTS-Voice', elevenAudio.voiceName);
        return res.status(200).send(elevenAudio.buf);
      }
      const edgeAudio = await fetchEdgeHalaTts(text, lang, persona);
      if (edgeAudio) {
        res.setHeader('Content-Type', edgeAudio.ct);
        res.setHeader('X-TTS-Provider', 'edge');
        res.setHeader('X-TTS-Voice', edgeAudio.voiceName);
        return res.status(200).send(edgeAudio.buf);
      }
      const halaAudio = await fetchGeminiHalaTts(text, lang, persona);
      if (halaAudio) {
        res.setHeader('Content-Type', halaAudio.ct);
        res.setHeader('X-TTS-Provider', 'gemini');
        res.setHeader('X-TTS-Voice', halaAudio.voiceName || pickGeminiHalaVoice(lang, persona));
        return res.status(200).send(halaAudio.buf);
      }
      const fallbackAudio = await fetchGoogleTtsMp3(text, lang);
      if (fallbackAudio) {
        const isVi = /^vi/i.test(lang);
        res.setHeader('Content-Type', fallbackAudio.ct);
        res.setHeader('X-TTS-Provider', isVi ? 'vi-native' : 'google');
        res.setHeader('X-TTS-Voice', isVi ? 'vi-native' : 'google-tts');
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
