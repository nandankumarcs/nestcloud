import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function getTypeOrmConfig(): TypeOrmModuleOptions {
  // DATABASE_URL is simplest; you can also return host/user/pass/etc.
  return {
    type: 'postgres',
    url: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false
    },
    autoLoadEntities: true, // loads entities registered via forFeature()
    synchronize: false,     // IMPORTANT: use migrations in real apps
    logging: ['error', 'warn'],
  };
}
