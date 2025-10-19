import express from 'express';
import { accounts } from '../data/mockEmails.js';
const router = express.Router();

// GET /api/accounts
router.get('/accounts', (req, res) => {
  res.json(accounts);
});

export default router;
