// mockEmails.js
import { v4 as uuidv4 } from 'uuid';

/*
 Two mock accounts (assignment requires minimum 2 accounts).
 This is the authoritative data for the mock backend.
*/

const accounts = [
  { id: 'acc1', email: 'account1@example.com', label: 'Account One' },
  { id: 'acc2', email: 'account2@example.com', label: 'Account Two' }
];

const productChunks = [
  { id: 'p1', text: 'Meeting link: https://cal.com/example', tags: ['meeting', 'demo'] },
  { id: 'p2', text: 'Pricing: $99/month. Contact sales@example.com', tags: ['pricing'] },
  { id: 'p3', text: 'Feature: Real-time IMAP sync and AI categorization.', tags: ['features'] }
];

const nowISO = () => new Date().toISOString();

// initial mock emails (mixed accounts, folders)
let emails = [
  // Account 1 emails
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Interested in a demo',
    body: 'Hi — we would like a product demo next week. Please share your availability.',
    from: 'alice@company.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Interested',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Out of Office: John',
    body: 'I will be out from Oct 20 to Oct 25.',
    from: 'john@company.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Out of Office',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Follow up: Product discussion',
    body: 'Can we connect tomorrow to discuss product features?',
    from: 'mark@business.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Follow Up',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Reminder: Invoice #1023 due',
    body: 'Please process the pending payment for September.',
    from: 'billing@vendor.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Finance',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Re: Team sync notes',
    body: 'Here are the minutes of today’s sync call.',
    from: 'teamlead@project.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Internal',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'SENT',
    subject: 'Proposal for new campaign',
    body: 'Please find the attached proposal for review.',
    from: 'account1@example.com',
    to: ['client@marketing.com'],
    date: nowISO(),
    aiCategory: 'Sent Proposal',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Weekly report',
    body: 'Attached is the weekly report for your review.',
    from: 'report@system.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Report',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Security alert',
    body: 'Login attempt detected from new device.',
    from: 'security@system.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Alert',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Event invitation',
    body: 'You’re invited to our annual meetup event next month.',
    from: 'events@company.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Event',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc1',
    folder: 'INBOX',
    subject: 'Subscription renewal',
    body: 'Your subscription will expire soon. Renew to continue service.',
    from: 'no-reply@subscriptions.com',
    to: ['account1@example.com'],
    date: nowISO(),
    aiCategory: 'Reminder',
    indexedAt: nowISO()
  },

  // Account 2 emails
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Claim your prize!',
    body: 'Congratulations you won a gift card. Click suspicious link.',
    from: 'spam@scam.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Spam',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'SENT',
    subject: 'Re: Application update',
    body: 'Thanks — I am available on Monday for the technical round.',
    from: 'account2@example.com',
    to: ['recruiter@company.com'],
    date: nowISO(),
    aiCategory: 'Meeting Booked',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Welcome to the platform!',
    body: 'Thank you for joining. Explore the new dashboard today.',
    from: 'support@startup.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Welcome',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Re: Meeting recap',
    body: 'Here’s the summary of our previous discussion.',
    from: 'colleague@team.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Follow Up',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Your report is ready',
    body: 'You can download your performance report from the dashboard.',
    from: 'noreply@analytics.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Report',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Schedule confirmation',
    body: 'Your meeting has been scheduled for Friday 2 PM.',
    from: 'assistant@company.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Meeting Confirmed',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Newsletter: October Highlights',
    body: 'Catch up on the latest features and updates this month.',
    from: 'newsletter@updates.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Newsletter',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'SENT',
    subject: 'Feedback on proposal',
    body: 'Please find my comments attached.',
    from: 'account2@example.com',
    to: ['client@consulting.com'],
    date: nowISO(),
    aiCategory: 'Feedback',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Action required: Update info',
    body: 'Please verify your account details before Oct 25.',
    from: 'noreply@system.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Reminder',
    indexedAt: nowISO()
  },
  {
    id: uuidv4(),
    accountId: 'acc2',
    folder: 'INBOX',
    subject: 'Discount offer for loyal customers',
    body: 'Enjoy 20% off on your next purchase.',
    from: 'offers@shop.com',
    to: ['account2@example.com'],
    date: nowISO(),
    aiCategory: 'Promotions',
    indexedAt: nowISO()
  }
];

// helpers for simulation
function addMockEmail({ accountId = 'acc1', folder = 'INBOX', subject, body, from }) {
  const e = {
    id: uuidv4(),
    accountId,
    folder,
    subject: subject || 'Automated test email',
    body: body || 'This is a simulated email.',
    from: from || 'simulator@example.com',
    to: [accounts.find(a => a.id === accountId).email],
    date: nowISO(),
    aiCategory: 'Uncategorized',
    indexedAt: nowISO()
  };
  emails.unshift(e);
  return e;
}

export { accounts, emails, productChunks, addMockEmail };
