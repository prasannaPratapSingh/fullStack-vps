import express from 'express';
import userRouter from './routes/users.routes.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../../frontend/dist')));

app.get('/healthCheck', (req, res) => {
    res.status(200).json({ message: 'Hello, World!' });
});

app.use('/api/v1/users', userRouter);

// Catch-all for React Router — must be LAST
app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/dist', 'index.html'));
});

export default app;