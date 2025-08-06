// import { Sequelize } from 'sequelize';
// import dotenv from 'dotenv';

// dotenv.config();

// console.log('Database configuration loaded from .env file DB_HOST:',
//   process.env.DB_HOST,
//   'DB_PORT:', process.env.DB_PORT,
//   'DB_NAME:', process.env.DB_NAME,
//   'DB_USER:', process.env.DB_USER,
//   'DB_PASSWORD:', process.env.DB_PASSWORD ? '******' : 'not set');


// export const sequelize = new Sequelize(
//   process.env.DB_NAME!,
//   process.env.DB_USER!,
//   process.env.DB_PASSWORD!,
//   {
//     host: process.env.DB_HOST,
//     port: Number(process.env.DB_PORT),
//     dialect: 'postgres',
//     logging: false,
//   }
// );

import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME as string,
  process.env.DB_USER as string,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: 'postgres',
    logging: false,
  }
);

export { sequelize };