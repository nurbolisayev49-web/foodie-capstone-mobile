import * as Crypto from 'expo-crypto';
import { localStore } from './localStore';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const toHex = (bytes) => Array.from(bytes).map((byte) => byte.toString(16).padStart(2, '0')).join('');

async function passwordDigest(salt, password) {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${salt}:${password}`);
}

export async function register({ username, email, password }) {
  const cleanName = username.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (cleanName.length < 2) throw new Error('Enter a username with at least 2 characters.');
  if (!emailPattern.test(cleanEmail)) throw new Error('Enter a valid email address.');
  if (password.length < 8) throw new Error('Use a password with at least 8 characters.');
  const users = await localStore.getUsers();
  if (users.some((user) => user.email === cleanEmail)) throw new Error('An account already exists for this email. Please sign in.');
  const salt = toHex(await Crypto.getRandomBytesAsync(16));
  const user = { id: `u-${Date.now()}`, username: cleanName, email: cleanEmail, salt, passwordHash: await passwordDigest(salt, password) };
  await localStore.saveUsers([...users, user]);
  const session = { id: user.id, username: user.username, email: user.email };
  await localStore.saveSession(session);
  return session;
}

export async function signIn({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  if (!emailPattern.test(cleanEmail) || !password) throw new Error('Enter your email and password.');
  const users = await localStore.getUsers();
  const user = users.find((item) => item.email === cleanEmail);
  if (!user || await passwordDigest(user.salt, password) !== user.passwordHash) throw new Error('Email or password is incorrect. Try again.');
  const session = { id: user.id, username: user.username, email: user.email };
  await localStore.saveSession(session);
  return session;
}
