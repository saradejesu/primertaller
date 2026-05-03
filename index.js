import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import gamesRoutes from './src/app/modules/games/games.routes.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/games', gamesRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});