// ragService.js - very small mock RAG
import { productChunks } from '../data/mockEmails.js';

export function retrieveContext(emailText = '', k = 3) {
  const text = emailText.toLowerCase();
  const scored = productChunks.map(c => {
    const score = c.tags.reduce((s, tag) => s + (text.includes(tag) ? 1 : 0), 0);
    return { chunk: c, score };
  }).sort((a,b) => b.score - a.score);

  return scored.slice(0, k).map(s => s.chunk.text);
}

export function generateReply(retrievedContexts = [], originalEmail = '') {
  const ctx = retrievedContexts.length ? `Context:\n- ${retrievedContexts.join('\n- ')}\n\n` : '';
  const generic = originalEmail.toLowerCase().includes('demo') ? 'Please book a demo using the link above.' : 'Thanks — I can help, please share your availability.';
  return `${ctx}Hi,\n\n${generic}\n\nBest,\nReachInbox Team`;
}
