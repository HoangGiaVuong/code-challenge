"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = userViewer;
function userViewer(user, token) {
    const userView = {
        user: {
            email: user.email,
            token: token,
            username: user.username
        },
    };
    return userView;
}
