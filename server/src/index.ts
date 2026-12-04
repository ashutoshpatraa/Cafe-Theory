import fs from 'fs';
import path from 'path';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './routes/auth';
import productRoutes from './routes/products';
import categoryRoutes from './routes/categories';
import offerRoutes from './routes/offers';
import cartRoutes from './routes/cart';
import orderRoutes from './routes/orders';
import profileRoutes from './routes/profile';
import adminRoutes from './routes/admin';
import favoritesRoutes from './routes/favorites';

const app = express();

// Trust Render / reverse proxy headers for secure cookies in production
app.set('trust proxy', 1);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      const normalizedOrigin = origin.replace(/\/+$/, '');
      if (config.allowedOrigins.includes(normalizedOrigin)) {
        callback(null, true);
        return;
      }
      // Omit CORS headers instead of throwing: same-origin requests proxied through
      // the Vercel /api rewrite still succeed, while cross-origin browsers are blocked.
      callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/admin', adminRoutes);

function healthHandler(_req: Request, res: Response): void {
  res.json({ status: 'ok', service: 'cup-theory-api', timestamp: new Date().toISOString() });
}

// Health check endpoints
app.get('/health', healthHandler);
app.get('/api/health', healthHandler);

// Unknown /api/* routes must return JSON 404, never index.html
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// Serve built React + Vite frontend from client/dist
const clientDistPath = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));

  // SPA fallback for React Router routes (/, /explore, /admin, etc.)
  // Never intercept /api, /health, /assets/*, or requests for static file extensions
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (
      req.method === 'GET' &&
      !req.path.startsWith('/api') &&
      req.path !== '/health' &&
      !req.path.startsWith('/assets/') &&
      !path.extname(req.path)
    ) {
      res.sendFile(path.join(clientDistPath, 'index.html'));
      return;
    }
    next();
  });
}

// Centralized error handler
app.use(errorHandler);

app.listen(config.port, '0.0.0.0', () => {
  console.log(`☕ Cup Theory API running on http://0.0.0.0:${config.port}`);
});

export default app;
