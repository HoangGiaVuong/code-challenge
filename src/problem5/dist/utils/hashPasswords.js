"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.compareWithHash = compareWithHash;
const bcrypt_1 = __importDefault(require("bcrypt"));
const saltRounds = 10;
function hashPassword(password) {
    return bcrypt_1.default.hashSync(password, saltRounds);
}
function compareWithHash(password, hash) {
    console.log(password, hash);
    console.log(bcrypt_1.default.compareSync(password, hash));
    return bcrypt_1.default.compareSync(password, hash);
}
