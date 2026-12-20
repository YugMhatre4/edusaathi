/**
 * EduSaathi AI tutor service.
 *
 * Two clearly separated modes:
 *  - "llm"  : an OpenAI-compatible model answers (only when OPENAI_API_KEY is set).
 *  - "demo" : a built-in English/Hindi/Marathi knowledge base answers with
 *             curated explanations, hints, steps, examples, summaries and practice questions.
 * The response always says which mode produced it, so demo answers are never
 * presented as live AI output.
 */
import { TOPICS, TUTOR_UI } from '../data/tutorKnowledge.js';
import { callLLM, isLLMEnabled } from './llm.js';

const LANGS = ['en', 'hi', 'mr'];

export function normaliseLanguage(lang) {
  return LANGS.includes(lang) ? lang : 'en';
}

/** Detect Hindi vs Marathi when the message is written in Devanagari. */
export function detectScriptLanguage(text) {
  if (!/[\u0900-\u097F]/.test(text)) return null;
  const marathiHits = (text.match(/आहे|आहेत|काय|कसे|कशी|कसा|समजाव|सांगा|सांग|मला|मध्ये|आणि|नाही|होय|पाऊल|पाऊले|द्या|करा|तुम्ही|मी |हे |ते /g) || []).length;
  const hindiHits = (text.match(/है|हैं|क्या|कैसे|कैसा|समझा|बताइ|बताओ|मुझे|में|और|नहीं|हाँ|दीजिए|कीजिए|करें|आप|यह|वह/g) || []).length;
  if (marathiHits > hindiHits) return 'mr';
  if (hindiHits > marathiHits) return 'hi';
  return 'hi';
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function keywordMatch(text, keyword) {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return false;
  if (/^[\x00-\x7F]+$/.test(kw)) {
    const re = new RegExp(`(^|[^a-z0-9])${escapeRegExp(kw)}([^a-z0-9]|$)`, 'i');
    return re.test(text);
  }
  return text.includes(keyword);
}

export function matchTopic(message) {
  const text = message.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (keywordMatch(text, kw)) score += Math.min(kw.length, 24) + 2;
    }
    for (const lang of LANGS) {
      const title = topic.title[lang];
      if (title && keywordMatch(text, title.toLowerCase())) score += 12;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  return best;
}

const PATTERNS = {
  greeting: /^(hi|hello|hey|hii+|namaste|namaskar|hola|नमस्ते|नमस्कार)[\s!.,]*$/i,
  hint: /(hint|hints|clue|हिंट|संकेत|इशारा|इशारा द)/i,
  practice: /(practice|quiz|question|questions|mcq|test me|अभ्यास|प्रश्न|प्रश्ने|सराव)/i,
  steps: /(step\s*by\s*step|steps|solution|solve|answer|explain the steps|स्टेप|चरण|पाऊले|उकल|सोडव|पाऊल)/i,
  example: /(example|examples|उदाहरण|उदा\.)/i,
  summary: /(summar|summary|in short|short note|सारांश|संक्षेप|थोडक्यात)/i,
  explain: /(explain|what is|what are|what's|define|definition|meaning|how|why|tell me about|समझा|बताइ|क्या है|काय आहे|कायआहे|कसे|का |म्हणजे)/i,
};

export function parseIntent(message) {
  const text = message.trim();
  if (PATTERNS.greeting.test(text)) return 'greeting';
  if (PATTERNS.hint.test(text)) return 'hint';
  if (PATTERNS.practice.test(text)) return 'practice';
  if (PATTERNS.example.test(text)) return 'example';
  if (PATTERNS.steps.test(text)) return 'steps';
  if (/\bshow me\b/i.test(text)) return 'steps';
  if (PATTERNS.summary.test(text)) return 'summary';
  return 'explain';
}

/** Very small linear-equation solver: matches patterns like "2x + 3 = 11" or "3x - 5 = 10". */
export function solveLinear(message) {
  const match = message.match(/(-?\d*)\s*x\s*([+-])\s*(\d+(?:\.\d+)?)\s*=\s*(-?\d+(?:\.\d+)?)/i);
  if (!match) return null;
  let a = match[1] === '' || match[1] === '+' ? 1 : match[1] === '-' ? -1 : Number(match[1]);
  if (!Number.isFinite(a) || a === 0) return null;
  const b = match[2] === '-' ? -Number(match[3]) : Number(match[3]);
  const c = Number(match[4]);
  if (!Number.isFinite(b) || !Number.isFinite(c)) return null;
  const x = (c - b) / a;
  return { a, b, c, x: Math.round(x * 1000) / 1000, equation: `${a < 0 ? '-' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${c}` };
}

function linearHint(eq, lang) {
  const bAbs = Math.abs(eq.b);
  const opWord = { en: eq.b >= 0 ? 'subtract' : 'add', hi: eq.b >= 0 ? 'घटाइए' : 'जोड़िए', mr: eq.b >= 0 ? 'वजा करा' : 'मिळवा' }[lang];
  if (lang === 'hi') {
    return `आपको समीकरण ${eq.equation} हल करना है। संकेत: पहले ${eq.b >= 0 ? `दोनों ओर से ${bAbs} ${opWord}` : `दोनों ओर ${bAbs} ${opWord}`}, फिर दोनों ओर को ${Math.abs(eq.a)} से भाग दीजिए। अपना उत्तर बताइए, या पूरा हल देखने के लिए "चरण दिखाइए" लिखिए।`;
  }
  if (lang === 'mr') {
    return `तुम्हाला ${eq.equation} हे समीकरण सोडवायचे आहे. संकेत: आधी ${eq.b >= 0 ? `दोन्ही बाजूंना ${bAbs} ${opWord}` : `दोन्ही बाजूंना ${bAbs} ${opWord}`}, मग दोन्ही बाजूंना ${Math.abs(eq.a)} ने भागा. तुमचे उत्तर सांगा, किंवा पूर्ण उकल हवी असेल तर "पाऊले दाखवा" लिहा.`;
  }
  return `You need to solve ${eq.equation}. Hint: first ${eq.b >= 0 ? `subtract ${bAbs} from both sides` : `add ${bAbs} to both sides`}, then divide both sides by ${Math.abs(eq.a)}. Tell me what you get, or say "show me the steps" for the full solution.`;
}

function linearSteps(eq, lang) {
  const rhs = eq.c - eq.b;
  const bAbs = Math.abs(eq.b);
  if (lang === 'hi') {
    return [
      `समीकरण: ${eq.equation}`,
      eq.b >= 0 ? `दोनों ओर से ${bAbs} घटाइए: ${eq.a}x = ${rhs}` : `दोनों ओर ${bAbs} जोड़िए: ${eq.a}x = ${rhs}`,
      `दोनों ओर को ${Math.abs(eq.a)} से भाग दीजिए: x = ${eq.x}`,
      `जाँच: ${eq.a} × ${eq.x} + (${eq.b}) = ${eq.c} ✓`,
    ];
  }
  if (lang === 'mr') {
    return [
      `समीकरण: ${eq.equation}`,
      eq.b >= 0 ? `दोन्ही बाजूंना ${bAbs} ने वजा करा: ${eq.a}x = ${rhs}` : `दोन्ही बाजूंना ${bAbs} मिळवा: ${eq.a}x = ${rhs}`,
      `दोन्ही बाजूंना ${Math.abs(eq.a)} ने भागा: x = ${eq.x}`,
      `तपासा: ${eq.a} × ${eq.x} + (${eq.b}) = ${eq.c} ✓`,
    ];
  }
  return [
    `Equation: ${eq.equation}`,
    eq.b >= 0 ? `Subtract ${bAbs} from both sides: ${eq.a}x = ${rhs}` : `Add ${bAbs} to both sides: ${eq.a}x = ${rhs}`,
    `Divide both sides by ${Math.abs(eq.a)}: x = ${eq.x}`,
    `Check: ${eq.a} × ${eq.x} + (${eq.b}) = ${eq.c} ✓`,
  ];
}

function linearReply(eq, intent, lang) {
  const topicTitle = lang === 'hi' ? 'रैखिक समीकरण' : lang === 'mr' ? 'रेषीय समीकरण' : 'Linear Equations';
  if (intent === 'steps') {
    return {
      content: `**${lang === 'hi' ? 'हल' : lang === 'mr' ? 'उकल' : 'Solution'}**\n\n${numbered(linearSteps(eq, lang))}\n\n**${lang === 'hi' ? 'उत्तर' : lang === 'mr' ? 'उत्तर' : 'Answer'}: x = ${eq.x}**`,
      topic: 'linear-equation',
      topicTitle,
      source: 'demo',
      type: 'steps',
      language: lang,
      suggestions: suggestionsFor('steps', lang),
    };
  }
  return {
    content: linearHint(eq, lang),
    topic: 'linear-equation',
    topicTitle,
    source: 'demo',
    type: 'hint',
    language: lang,
    suggestions: suggestionsFor('hint', lang),
  };
}

function pick(topicField, lang) {
  if (topicField == null) return '';
  if (typeof topicField === 'string') return topicField;
  return topicField[lang] ?? topicField.en;
}

function suggestionsFor(type, lang) {
  const s = TUTOR_UI[lang].suggestions;
  const order = {
    explain: [s.example, s.steps, s.hint, s.summary],
    hint: [s.steps, s.example],
    steps: [s.practice, s.example],
    example: [s.steps, s.practice],
    summary: [s.practice, s.steps],
    practice: [s.steps, s.example],
    greeting: [s.example, s.hint],
    fallback: [s.example],
  };
  return order[type] || [s.example, s.steps];
}

function numbered(lines) {
  return lines.map((line, i) => `${i + 1}. ${line}`).join('\n');
}

function bulleted(lines) {
  return lines.map((line) => `• ${line}`).join('\n');
}

function buildTopicReply(topic, type, lang, level) {
  const t = pick(topic.title, lang);
  const summary = pick(topic.summary, lang);
  const explain = pick(topic.explain, lang);
  const example = pick(topic.example, lang);
  const hint = pick(topic.hint, lang);
  const steps = pick(topic.steps, lang) || [];
  const practice = pick(topic.practice, lang) || [];
  const ui = TUTOR_UI[lang];

  if (type === 'hint') {
    return `${ui.hintIntro}\n\n**${t} — ${lang === 'hi' ? 'संकेत' : lang === 'mr' ? 'संकेत' : 'hint'}**\n${hint}`;
  }
  if (type === 'steps') {
    return `**${t} — ${lang === 'hi' ? 'चरण' : lang === 'mr' ? 'पाऊले' : 'step-by-step'}**\n\n${numbered(steps)}`;
  }
  if (type === 'example') {
    return `**${t} — ${lang === 'hi' ? 'उदाहरण' : lang === 'mr' ? 'उदाहरण' : 'example'}**\n${example}`;
  }
  if (type === 'summary') {
    return `**${t} — ${lang === 'hi' ? 'सारांश' : lang === 'mr' ? 'सारांश' : 'summary'}**\n${summary}\n\n${bulleted(steps.slice(0, 3))}`;
  }
  if (type === 'practice') {
    return `**${t} — ${lang === 'hi' ? 'अभ्यास प्रश्न' : lang === 'mr' ? 'अभ्यास प्रश्न' : 'practice questions'}**\n\n${numbered(practice)}\n\n${lang === 'en' ? 'Answer them in your own words, then ask me "show me the steps" to check.' : lang === 'hi' ? 'उत्तर अपने शब्दों में दीजिए, फिर जाँच के लिए "चरण दिखाइए" लिखिए।' : 'उत्तरे तुमच्या शब्दांत द्या, मग तपासण्यासाठी "पाऊले दाखवा" लिहा.'}`;
  }
  // explain (default)
  let body = `**${t}**\n${summary}\n\n${explain}`;
  if (level === 'advanced') {
    body += `\n\n**${lang === 'hi' ? 'आगे बढ़कर' : lang === 'mr' ? 'अधिक सविस्तर' : 'Go deeper'}**\n${numbered(steps)}`;
  }
  return body;
}

function buildSystemPrompt(lang, level) {
  const languageName = { en: 'English', hi: 'Hindi (Devanagari script)', mr: 'Marathi (Devanagari script)' }[lang];
  return (
    'You are EduSaathi AI Tutor, a patient and encouraging tutor for school and college students. ' +
    `Always answer in ${languageName}. Match the student's level: ${level}. ` +
    'Explain in simple words, give step-by-step working for problems, add one clear example, and summarise long topics with short bullet points. ' +
    'For exercises, first give a hint that helps the student think — only give the full solution when they ask for the steps or answer. ' +
    'Ask a short follow-up question at the end when it helps. Keep answers age-appropriate and safe, never ask for personal contact details, ' +
    'and if you are unsure say so instead of guessing.'
  );
}

/**
 * Produce a tutor reply.
 * @returns {Promise<{content:string, topic:string|null, topicTitle:string|null, source:'demo'|'llm', type:string, language:string, suggestions:string[], notice?:string}>}
 */
export async function tutorReply({ message, language = 'en', lastTopicKey = null, history = [], level = 'beginner' }) {
  const scriptLang = detectScriptLanguage(message);
  const lang = scriptLang || normaliseLanguage(language);
  const intent = parseIntent(message);
  const matched = matchTopic(message);
  const ui = TUTOR_UI[lang];

  if (intent === 'greeting') {
    return {
      content: ui.greeting,
      topic: null,
      topicTitle: null,
      source: 'demo',
      type: 'greeting',
      language: lang,
      suggestions: suggestionsFor('greeting', lang),
    };
  }

  // ---- deterministic linear-equation helper (works in both modes, hint-first) ----
  const explicitlyWantsSteps = /(step|steps|solution|show me|answer|पाऊले|चरण|उकल|स्टेप)/i.test(message);
  let eq = solveLinear(message);
  if (!eq && lastTopicKey === 'linear-equation' && !matched && (intent === 'hint' || intent === 'steps')) {
    // Follow-up on a previous equation (for example "show me the steps"): find the equation in the history.
    const previous = [...history].reverse().find((m) => m.role === 'user' && solveLinear(m.content));
    if (previous) eq = solveLinear(previous.content);
  }
  if (eq) {
    // Hint-first: a plain "solve 2x + 3 = 11" gives a hint; steps are shown only when asked for.
    return linearReply(eq, explicitlyWantsSteps ? 'steps' : 'hint', lang);
  }

  // ---- optional generative AI path ----
  if (isLLMEnabled()) {
    try {
      const text = await callLLM({
        system: buildSystemPrompt(lang, level),
        messages: [
          ...history.slice(-8).map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content })),
          { role: 'user', content: message },
        ],
      });
      return {
        content: text,
        topic: matched ? matched.key : lastTopicKey,
        topicTitle: matched ? matched.title[lang] || matched.title.en : null,
        source: 'llm',
        type: intent,
        language: lang,
        suggestions: suggestionsFor(intent === 'greeting' ? 'greeting' : intent, lang),
      };
    } catch (err) {
      // Fall through to the demo tutor, and tell the student why.
      const demo = buildDemoReply({ message, intent, matched, lastTopicKey, lang, level });
      demo.notice = 'The configured AI model could not be reached, so the demo tutor answered instead.';
      return demo;
    }
  }

  return buildDemoReply({ message, intent, matched, lastTopicKey, lang, level });
}

function buildDemoReply({ intent, matched, lastTopicKey, lang, level }) {
  const ui = TUTOR_UI[lang];
  const topic = matched || (lastTopicKey ? TOPICS.find((t) => t.key === lastTopicKey) : null);
  const followUpTypes = ['hint', 'steps', 'example', 'summary', 'practice'];

  if (!matched && followUpTypes.includes(intent) && !topic) {
    return {
      content: ui.noTopicForFollowup,
      topic: null,
      topicTitle: null,
      source: 'demo',
      type: 'fallback',
      language: lang,
      suggestions: TUTOR_UI[lang].suggestions ? suggestionsFor('fallback', lang) : [],
    };
  }
  if (!topic) {
    const list = TOPICS.map((t) => `• ${pick(t.title, lang)}`).join('\n');
    return {
      content: `${ui.fallback}\n\n${list}`,
      topic: null,
      topicTitle: null,
      source: 'demo',
      type: 'fallback',
      language: lang,
      suggestions: suggestionsFor('fallback', lang),
    };
  }
  const replyType = followUpTypes.includes(intent) ? intent : matched ? intent : 'explain';
  return {
    content: buildTopicReply(topic, replyType, lang, level),
    topic: topic.key,
    topicTitle: pick(topic.title, lang),
    source: 'demo',
    type: replyType,
    language: lang,
    suggestions: suggestionsFor(replyType, lang),
  };
}

export function listTopics(lang = 'en') {
  const l = normaliseLanguage(lang);
  return TOPICS.map((t) => ({ key: t.key, title: pick(t.title, l) }));
}
