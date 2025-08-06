import { User } from '../models/user.model';

export default function userViewer(user: User, token: string) {
  const userView = {
    user: {
      email: user.email,
      token: token,
      username: user.username
    },
  };
  return userView;
}