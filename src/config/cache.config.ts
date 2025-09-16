import { registerAs } from '@nestjs/config';

export default registerAs('cache', () => ({
  store: 'memory',
  ttl: parseInt(process.env.CACHE_TTL || '300', 10),
  max: parseInt(process.env.CACHE_MAX || '100', 10),
}));
