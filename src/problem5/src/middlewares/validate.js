"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.firstCharSchema = exports.validate = void 0;
const joi_1 = __importDefault(require("joi"));
const validate = (schema, property = 'body', options) => (req, res, next) => {
    const { error, value } = schema.validate(req[property], options);
    if (error) {
        return res.status(400).json({ message: error.message });
    }
    req[property] = value; // Optional: overwrite with validated value
    next();
};
exports.validate = validate;
exports.firstCharSchema = joi_1.default.object({
    char: joi_1.default.string().length(1).regex(/^[A-Za-z]$/).required(),
});
