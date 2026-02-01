import express from 'express';
import { config } from 'dotenv';

import userRoutes from './routes/userRoutes.ts';
import loggerMiddleware from './middlewares/loggerMiddleware.ts';

config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(loggerMiddleware);
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server is listening on Port ${PORT}`);
});