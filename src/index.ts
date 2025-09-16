
import express, { Request, Response } from 'express';
import { router } from './routes';

const app = express();

app.use(express.json());
const port = 3336;

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.use('/api', router);

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});