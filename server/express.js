import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import compress from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import contactRoutes from './routes/contact.routes.js';
import projectRoutes from './routes/project.routes.js';
import qualificationRoutes from './routes/qualification.routes.js';
import userRoutes from './routes/user.routes.js';
import authRoutes from './routes/auth.routes.js';
const app = express();
app.use(helmet());
app.use(cors({ origin: true }));
app.use(bodyParser.json({ limit: '1mb' }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/', authRoutes);
app.use('/', contactRoutes);
app.use('/', projectRoutes);
app.use('/', qualificationRoutes);
app.use('/', userRoutes);

// Serve the built React app (client/dist) in production
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, '../client/dist');
app.use(express.static(distPath, { maxAge: '7d', index: false }));
// Send index.html for any non-API route so React Router can handle it
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/auth')) return next();
  res.sendFile(path.join(distPath, 'index.html'), { maxAge: 0 });
});
app.use((err, _req, res, _next) => {
  if (err.name === 'UnauthorizedError') return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  console.error(err);
  return res.status(err.status || 500).json({ error: err.message || 'Internal server error.' });
});
export default app;
