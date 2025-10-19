import express from 'express';
import cors from 'cors';
import accountsRoutes from './routes/accountsRoutes.js';
import emailRoutes from './routes/emailRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', accountsRoutes);
app.use('/api', emailRoutes);

app.get('/', (req, res) => res.send('ReachInbox Mock Backend Running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
