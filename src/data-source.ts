import { DataSource } from 'typeorm';
import { Animal } from './animals/entities/animal.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'admin', 
  database: 'api_animales',
  synchronize: false,
  logging: true,
  entities: [Animal],
  migrations: ['src/migrations/*.ts'],
});