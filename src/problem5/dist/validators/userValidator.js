"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryUserSchema = exports.updateUserSchema = exports.createUserSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createUserSchema = joi_1.default.object({
    username: joi_1.default.string().alphanum().min(3).max(30).required(),
    password: joi_1.default.string().min(6).required(),
    email: joi_1.default.string().email().required(),
});
exports.updateUserSchema = joi_1.default.object({
    username: joi_1.default.string().alphanum().min(3).max(30),
    password: joi_1.default.string().min(6),
    email: joi_1.default.string().email(),
}).min(1); // Require at least one field
exports.queryUserSchema = joi_1.default.object({
    username: joi_1.default.string().alphanum().min(3).max(30).optional(),
    email: joi_1.default.string().email().optional(),
});
