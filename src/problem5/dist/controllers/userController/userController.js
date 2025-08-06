"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsersByFirstChar = exports.deleteUser = exports.updateUser = exports.getUser = exports.listUsers = exports.createUser = void 0;
const validate_1 = require("../../middlewares/validate");
const userService_1 = __importDefault(require("../../services/userService"));
const hashPasswords_1 = require("../../utils/hashPasswords");
const createUserToken_1 = __importDefault(require("../../utils/auth/createUserToken"));
const userView_1 = __importDefault(require("../../view/userView"));
const createUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password, username } = req.body;
    try {
        // Hash password
        const hashed = (0, hashPasswords_1.hashPassword)(password);
        // Create the new user on the database
        const user = yield userService_1.default.create(username, email, hashed);
        // Create the authentication token for future use
        const token = (0, createUserToken_1.default)(user);
        // Create the user view with the authentication token
        const userView = (0, userView_1.default)(user, token);
        return res.status(201).json(userView);
    }
    catch (error) {
        return next(error);
    }
});
exports.createUser = createUser;
/**
 * Get list of users with optional filters
 */
const listUsers = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield userService_1.default.getAll(req.query);
        res.json(users);
    }
    catch (error) {
        next(error);
    }
});
exports.listUsers = listUsers;
/**
 * Get single user by ID
 */
const getUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield userService_1.default.getById(Number(req.params.id));
        if (!user)
            return res.status(404).json({ message: 'User not found' });
        res.json(user);
    }
    catch (error) {
        next(error);
    }
});
exports.getUser = getUser;
/**
 * Update user by ID
 */
const updateUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const updated = yield userService_1.default.update(Number(req.params.id), req.body);
        res.json(updated);
    }
    catch (error) {
        if (error.message === 'Not found') {
            res.status(404).json({ message: 'User not found' });
        }
        else {
            next(error);
        }
    }
});
exports.updateUser = updateUser;
/**
 * Delete user by ID
 */
const deleteUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield userService_1.default.remove(Number(req.params.id));
        res.sendStatus(204);
    }
    catch (error) {
        if (error.message === 'Not found') {
            res.status(404).json({ message: 'User not found' });
        }
        else {
            next(error);
        }
    }
});
exports.deleteUser = deleteUser;
const getUsersByFirstChar = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { error, value } = validate_1.firstCharSchema.validate(req.body);
        if (error)
            return res.status(400).json({ message: error.message });
        const users = yield userService_1.default.getByFirstCharacter(value.char);
        res.json(users);
    }
    catch (err) {
        next(err);
    }
});
exports.getUsersByFirstChar = getUsersByFirstChar;
