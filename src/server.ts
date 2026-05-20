import { app } from './app';
import { connectDatabase } from './config/database';
import './models/contact.model';

const PORT = Number(process.env.PORT) || 3000;

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API running at http://localhost:${PORT}`);
      console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
