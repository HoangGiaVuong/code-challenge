"use strict";
// import { Sequelize } from 'sequelize';
// import dotenv from 'dotenv';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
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
const sequelize_1 = require("sequelize");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const sequelize = new sequelize_1.Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: 'postgres',
    logging: false,
});
exports.sequelize = sequelize;
