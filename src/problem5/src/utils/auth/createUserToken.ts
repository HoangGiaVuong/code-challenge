import { User } from '../../models/user.model';
import * as dotenv from "dotenv";
import jwt, { SignOptions } from "jsonwebtoken";

dotenv.config();
const secret = process.env.JWT_SECRET!;
const expiresIn : string = process.env.JWT_EXPIRES_IN || '1d';

/**
 * Creates a token containing the user information for future authorization.
 * @param user User information to create the token
 * @returns the token created
 */
export default function createUserToken(user: User) {
  if (!secret)
    throw new Error("JWT_SECRET missing in environment.");
  const tokenObject = { user: { username: user.username, email: user.email } };
  const options: SignOptions = { expiresIn: expiresIn as any };
  const token = jwt.sign(tokenObject, secret, options);
  return token;
}