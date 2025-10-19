import express from 'express';
import { emails, addMockEmail } from '../data/mockEmails.js';
import { retrieveContext, generateReply } from '../services/ragService.js';

const router = express.Router();

/**
 * GET /api/emails
 * optional query: q, account, folder, page, limit
 */
router.get('/emails', (req, res) => {
  const { q = '', account, folder, page = 1, limit = 50 } = req.query;
  const qLower = q.toLowerCase();
  let results = emails.filter(e => {
    if (account && e.accountId !== account) return false;
    if (folder && e.folder.toLowerCase() !== folder.toLowerCase()) return false;
    if (!q) return true;
    return (e.subject + ' ' + e.body + ' ' + e.from).toLowerCase().includes(qLower);
  });

  // pagination
  const start = (Number(page) - 1) * Number(limit);
  const paged = results.slice(start, start + Number(limit));
  res.json({ total: results.length, page: Number(page), limit: Number(limit), data: paged });
});

/**
 * GET /api/emails/search?q=
 */
router.get('/emails/search', (req, res) => {
  const { q = '' } = req.query;
  const qLower = q.toLowerCase();
  const found = emails.filter(e => (e.subject + ' ' + e.body + ' ' + e.from).toLowerCase().includes(qLower));
  res.json(found);
});

/**
 * POST /api/emails/:id/suggest-reply
 * returns mock RAG-generated suggested reply
 */
router.post('/emails/:id/suggest-reply', (req, res) => {
  const id = req.params.id;
  const email = emails.find(e => e.id === id);
  if (!email) return res.status(404).json({ error: 'Email not found' });

  const contexts = retrieveContext(email.body, 3);
  const suggestedReply = generateReply(contexts, email.body);
  res.json({ suggestedReply, contexts });
});

/**
 * POST /api/emails/simulate
 * Simulate a new incoming email to demonstrate real-time behaviour.
 * body: { accountId, folder, subject, body, from }
 */
router.post('/emails/simulate', (req, res) => {
  const { accountId = 'acc1', folder = 'INBOX', subject, body, from } = req.body || {};
  const newEmail = addMockEmail({ accountId, folder, subject, body, from });

  // simulate webhook/slack trigger for Interested category (if you want)
  // if (newEmail.aiCategory === 'Interested') { sendSlack(newEmail) }

  res.status(201).json(newEmail);
});

export default router;
