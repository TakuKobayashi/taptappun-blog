import { Hono } from 'hono';

const api = new Hono().basePath('/api');

api.notFound((context) => context.json({ error: 'Not Found' }, 404));

export default api;
