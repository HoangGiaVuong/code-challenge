import { NextFunction, Request, Response, RequestHandler } from "express";

import { firstCharSchema } from '../../middlewares/validate';
import userService from '../../services/userService';
import { hashPassword } from "../../utils/hashPasswords";
import createUserToken from "../../utils/auth/createUserToken";
import userViewer from "../../view/userView";


export const createUser: RequestHandler = async (req, res, next) => {
  const { email, password, username } = req.body;
  try {
    // Hash password
    const hashed = hashPassword(password);

    // Create the new user on the database
    const user = await userService.create(username, email, hashed);

    // Create the authentication token for future use
    const token = createUserToken(user);

    // Create the user view with the authentication token
    const userView = userViewer(user, token);

    return res.status(201).json(userView);
  } catch (error) {
    return next(error);
  }
};
/**
 * Get list of users with optional filters
 */
export const listUsers: RequestHandler = async (req, res, next) => {
  try {
    const users = await userService.getAll(req.query);
    res.json(users);
  } catch (error: any) {
    next(error);
  }
};

/**
 * Get single user by ID
 */
export const getUser: RequestHandler = async (req, res, next) => {
  try {
    const user = await userService.getById(Number(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    next(error);
  }
};

/**
 * Update user by ID
 */
export const updateUser: RequestHandler = async (req, res, next) => {
  try {
    const updated = await userService.update(Number(req.params.id), req.body);
    res.json(updated);
  } catch (error: any) {
    if (error.message === 'Not found') {
      res.status(404).json({ message: 'User not found' });
    } else {
      next(error);
    }
  }
};

/**
 * Delete user by ID
 */
export const deleteUser: RequestHandler = async (req, res, next) => {
  try {
    await userService.remove(Number(req.params.id));
    res.sendStatus(204);
  } catch (error: any) {
    if (error.message === 'Not found') {
      res.status(404).json({ message: 'User not found' });
    } else {
      next(error);
    }
  }
};

export const getUsersByFirstChar: RequestHandler = async (req, res, next) => {
  try {
    const { error, value } = firstCharSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const users = await userService.getByFirstCharacter(value.char);
    res.json(users);
  } catch (err) {
    next(err);
  }
};
