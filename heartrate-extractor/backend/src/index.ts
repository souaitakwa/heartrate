import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


function extractHeartRates(logString: string): number[] {
    const regex = /HeartRate\s*=\s*(\d+)/g;
    const heartRates: number[] = [];
    let match;

    while ((match = regex.exec(logString)) !== null) {
        const value = parseInt(match[1], 10);
        if (value > 0 && value < 250) {
            heartRates.push(value);
        }
    }

    return heartRates;
}


app.post('/api/extract-heartrates', (req: Request, res: Response) => {
  try {
    const { logString } = req.body;

    if (!logString || typeof logString !== 'string') {
      res.status(400).json({ error: 'logString is required and must be a string' });
      return;
    }

    const heartRates = extractHeartRates(logString);
    res.json({ heartRates });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
