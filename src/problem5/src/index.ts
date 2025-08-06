import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRouters';
import { sequelize } from './config/database';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/users', userRoutes);

// Test DB connection and sync
sequelize.authenticate()
  .then(() => {
    console.log('Database connected...');
    return sequelize.sync({ force: true }); // optional: { force: true }
  })
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  })
  .catch((err: any) => {
    console.error('Unable to connect to DB:', err);
  });