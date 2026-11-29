import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';

const jwtSecret = process.env.JWT_SECRET || (isProduction ? '' : 'cup-theory-dev-secret-key-2024');
if (!jwtSecret) {
  throw new Error('JWT_SECRET environment variable is required in production');
}

const rawClientUrls = process.env.CLIENT_URL || 'http://localhost:5173';
const allowedOrigins = Array.from(
  new Set(
    [
      ...rawClientUrls.split(','),
      process.env.RENDER_EXTERNAL_URL || '',
    ]
      .map((url) => url.trim().replace(/\/+$/, ''))
      .filter(Boolean)
  )
);

export const config = {
  nodeEnv,
  isProduction,
  port: Number(process.env.PORT) || 3001,
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: allowedOrigins[0] || 'http://localhost:5173',
  allowedOrigins,
  cookieName: 'cup-theory-token',
  adminCookieName: 'cup-theory-admin-token',
};

export const authCookieBaseOptions = {
  httpOnly: true,
  secure: config.isProduction,
  sameSite: (config.isProduction ? 'none' : 'lax') as 'none' | 'lax',
  path: '/',
};

export const authCookieOptions = {
  ...authCookieBaseOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};
