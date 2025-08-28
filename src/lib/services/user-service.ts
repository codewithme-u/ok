import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { User, Role } from '@/lib/types';

// In-memory store for users for now.
// In a real app, this would be a database.
const users: User[] = [];

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key-that-is-long-and-secure';
if (JWT_SECRET === 'your-super-secret-key-that-is-long-and-secure') {
  console.warn('Warning: JWT_SECRET is not set. Using default insecure key.');
}

// --- User Service Functions ---

/**
 * Creates a new user, hashes their password, and saves them.
 */
export const createUser = async (
  userData: Omit<User, 'id' | 'avatar' | 'name' | 'password'> & {
    password: string,
    firstName: string,
    lastName: string,
    role: Role,
  }
): Promise<User> => {
  if (users.find(u => u.email === userData.email)) {
    throw new Error('User with this email already exists.');
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const newUser: User = {
    id: String(users.length + 1),
    name: `${userData.firstName} ${userData.lastName}`,
    email: userData.email,
    password: hashedPassword,
    role: userData.role,
    avatar: `https://picsum.photos/seed/user${users.length + 1}/100/100`,
  };

  users.push(newUser);
  console.log('Registered new user:', newUser.email);
  return newUser;
};

/**
 * Finds a user by email and verifies their password.
 * @returns The user object if credentials are valid, otherwise null.
 */
export const verifyUser = async (email: string, password_raw: string): Promise<User | null> => {
  const user = users.find(u => u.email === email);
  if (!user) {
    return null;
  }

  const isMatch = await bcrypt.compare(password_raw, user.password);
  if (!isMatch) {
    return null;
  }

  return user;
};

/**
 * Generates a JWT for a given user.
 */
export const generateAuthToken = (user: User): string => {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d', // Token expires in 7 days
  });
};

/**
 * Verifies a JWT and returns the decoded payload.
 */
export const verifyAuthToken = (token: string): any => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null; // Token is invalid or expired
  }
};
