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
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../models/user.model");
const sequelize_1 = require("sequelize");
const create = (username, email, password) => __awaiter(void 0, void 0, void 0, function* () {
    return yield user_model_1.User.create({ username, email, password });
});
const getAll = (filters) => __awaiter(void 0, void 0, void 0, function* () {
    const whereClause = {};
    if (filters.username) {
        whereClause.username = filters.username;
    }
    return yield user_model_1.User.findAll({ where: whereClause });
});
const getById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield user_model_1.User.findByPk(id);
});
const update = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.User.findByPk(id);
    if (!user)
        throw new Error('Not found');
    return yield user.update(data);
});
const remove = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.User.findByPk(id);
    if (!user)
        throw new Error('Not found');
    return yield user.destroy();
});
function getByFirstCharacter(char) {
    return __awaiter(this, void 0, void 0, function* () {
        return yield user_model_1.User.findAll({
            where: {
                username: {
                    [sequelize_1.Op.iLike]: `${char}%`, // case-insensitive starts with
                },
            },
            order: [['username', 'ASC']],
        });
    });
}
exports.default = {
    create,
    getAll,
    getById,
    update,
    remove,
    getByFirstCharacter
};
