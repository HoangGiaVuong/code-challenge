import { Router } from 'express';

import {
  createUser,
  listUsers,
  getUser,
  updateUser,
  deleteUser,
  getUsersByFirstChar,
} from '../controllers/userController/userController';
import { validate, firstCharSchema } from '../middlewares/validate';
import {
  createUserSchema,
  queryUserSchema,
  updateUserSchema,
} from '../validators/userValidator';



const router = Router();

router.post('/', validate(createUserSchema), createUser);
router.get('/', validate(queryUserSchema, 'query'), listUsers);
router.get('/:id', getUser);
router.put('/:id', validate(updateUserSchema), updateUser);
router.delete('/:id', deleteUser);
router.post('/by-first-char', validate(firstCharSchema),getUsersByFirstChar);

export default router;
