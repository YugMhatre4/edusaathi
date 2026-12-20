import { Router } from 'express';
import ChatMessage from '../models/ChatMessage.js';
import Activity from '../models/Activity.js';
import { requireAuth } from '../middleware/auth.js';
import { isLLMEnabled } from '../services/llm.js';
import { listTopics, normaliseLanguage, tutorReply } from '../services/tutorService.js';
import { SUGGESTED_QUESTIONS } from '../data/tutorKnowledge.js';

const router = Router();

function messageToClient(m, lang) {
  return {
    id: m._id,
    role: m.role,
    content: m.content,
    topic: m.topic,
    topicTitle: m.topic ? (listTopics(lang).find((t) => t.key === m.topic)?.title || null) : null,
    source: m.source,
    type: m.type,
    language: m.language,
    suggestions: m.suggestions || [],
    createdAt: m.createdAt,
  };
}

router.get('/messages', requireAuth, async (req, res, next) => {
  try {
    const lang = normaliseLanguage(req.user.preferredLanguage);
    const rows = await ChatMessage.find({ user: req.user._id, sessionId: 'default' }).sort({ createdAt: 1 }).limit(80);
    res.json({
      messages: rows.slice(-60).map((m) => messageToClient(m, lang)),
      aiEnabled: isLLMEnabled(),
      language: lang,
      suggestedQuestions: SUGGESTED_QUESTIONS[lang] || SUGGESTED_QUESTIONS.en,
      topics: listTopics(lang),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/chat', requireAuth, async (req, res, next) => {
  try {
    const { message, language } = req.body || {};
    const text = typeof message === 'string' ? message.trim() : '';
    if (!text) return res.status(400).json({ message: 'Type a question to ask the tutor.' });
    if (text.length > 1000) return res.status(400).json({ message: 'Please keep your question under 1000 characters.' });

    const lang = normaliseLanguage(language || req.user.preferredLanguage);
    const historyRows = await ChatMessage.find({ user: req.user._id, sessionId: 'default' }).sort({ createdAt: -1 }).limit(10);
    const history = historyRows
      .reverse()
      .map((m) => ({ role: m.role, content: m.content }));
    const lastAssistantWithTopic = [...historyRows].reverse().find((m) => m.role === 'assistant' && m.topic);

    const reply = await tutorReply({
      message: text,
      language: lang,
      lastTopicKey: lastAssistantWithTopic ? lastAssistantWithTopic.topic : null,
      history,
      level: req.user.level,
    });

    const userMsg = await ChatMessage.create({
      user: req.user._id,
      sessionId: 'default',
      role: 'user',
      content: text,
      language: lang,
    });
    const assistantMsg = await ChatMessage.create({
      user: req.user._id,
      sessionId: 'default',
      role: 'assistant',
      content: reply.content,
      topic: reply.topic,
      source: reply.source,
      type: reply.type,
      language: reply.language,
      suggestions: reply.suggestions || [],
    });
    await Activity.create({
      user: req.user._id,
      type: 'tutor',
      text: reply.topicTitle ? `Asked the AI tutor about ${reply.topicTitle}` : 'Asked the AI tutor a question',
      minutes: 0,
    });

    res.json({
      userMessage: messageToClient(userMsg, lang),
      reply: {
        ...messageToClient(assistantMsg, lang),
        topicTitle: reply.topicTitle,
        notice: reply.notice || null,
        aiEnabled: isLLMEnabled(),
      },
      aiEnabled: isLLMEnabled(),
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/messages', requireAuth, async (req, res, next) => {
  try {
    await ChatMessage.deleteMany({ user: req.user._id, sessionId: 'default' });
    res.json({ message: 'Chat history cleared.' });
  } catch (err) {
    next(err);
  }
});

export default router;
