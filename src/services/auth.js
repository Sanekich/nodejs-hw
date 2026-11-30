import crypto from 'node:crypto';
import { Session } from '../models/session.js';
import { FIFTEEN_MINUTES, ONE_DAY } from '../constants/time.js';

const createToken = () => crypto.randomBytes(32).toString('hex');

export const createSession = async (userId) => {
  const now = Date.now();
  return Session.create({
    userId,
    accessToken: createToken(),
    refreshToken: createToken(),
    accessTokenValidUntil: new Date(now + FIFTEEN_MINUTES),
    refreshTokenValidUntil: new Date(now + ONE_DAY),
  });
};

const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'none',
};

export const setSessionCookies = (res, session) => {
  res.cookie('accessToken', session.accessToken, {
    ...cookieOptions,
    maxAge: FIFTEEN_MINUTES,
  });
  res.cookie('refreshToken', session.refreshToken, {
    ...cookieOptions,
    maxAge: ONE_DAY,
  });
  res.cookie('sessionId', session._id.toString(), {
    ...cookieOptions,
    maxAge: ONE_DAY,
  });
};

export const sessionCookieOptions = cookieOptions;

export const clearSessionCookies = (res) => {
  res.clearCookie('sessionId', sessionCookieOptions);
  res.clearCookie('accessToken', sessionCookieOptions);
  res.clearCookie('refreshToken', sessionCookieOptions);
};
