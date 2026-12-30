import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/zot_commercial',
  entities: [
    './models/seller.js',
    './models/seller-subscription.js',
    './models/subscription-plan.js',
  ],
  migrations: ['./migrations/*.js'],
  synchronize: false,
});
