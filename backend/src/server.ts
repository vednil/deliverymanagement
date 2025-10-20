import { app } from './index';
import { logger } from './app';

const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.listen(port, () => {
  logger.info(`Backend listening on http://localhost:${port}`);
});


