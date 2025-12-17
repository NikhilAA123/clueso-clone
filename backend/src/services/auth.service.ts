import { User } from "../models/user.model";
import { randomUUID } from "crypto";

const users: User[] = [];

export const registerUser = ({ email, password }: any): User => {
  const user: User = {
    id: randomUUID(),
    email,
    password,
  };
  users.push(user);
  return user;
};

export const loginUser = ({ email, password }: any): User | null => {
  return (
    users.find((u) => u.email === email && u.password === password) || null
  );
};
