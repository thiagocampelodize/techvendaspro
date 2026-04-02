import Fastify from 'fastify';
import cors from '@fastify/cors';
import { registerHealthRoutes } from './modules/health/health.routes';

export async function createServer() {
  const app = Fastify({
    logger: true
  });

  await app.register(cors, {
    origin: true
  });

  await registerHealthRoutes(app);

  app.get('/api', async () => ({
    name: 'Tech Vendas Pro API',
    status: 'ok'
  }));

  return app;
}

const port = Number(process.env.PORT ?? 3333);
const app = await createServer();

try {
  await app.listen({ port, host: '0.0.0.0' });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
