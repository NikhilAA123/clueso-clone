import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'OK', service: 'AI Service' });
});

app.post('/summarize', async (req: Request, res: Response) => {
    const { content } = req.body;

    if (!content) {
        return res.status(400).json({ error: 'Content is required' });
    }

    // Mock AI summary
    const summary = `AI Summary of the content: ${content.substring(0, 50)}... (Simulated AI response)`;

    // In a real scenario, we would call OpenAI API here
    // const response = await openai.createCompletion({...})

    return res.json({ summary });
});

app.listen(PORT, () => {
    console.log(`🤖 AI Service running on port ${PORT}`);
});
