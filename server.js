import config from './config/config.js';
import app from './server/express.js';
import mongoose from 'mongoose';

try {
  await mongoose.connect(config.mongoUri);
  console.log('Connected to the Portfolio database.');
  app.listen(config.port, () => console.info(`Server started on port ${config.port}.`));
} catch (err) {
  console.error('Database connection failed:', err.message);
  process.exit(1);
}
export default app;
