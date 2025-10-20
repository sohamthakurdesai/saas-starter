import { DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
config();

const ormconfig: DataSourceOptions = {
  type: 'postgres',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: +(process.env.POSTGRES_PORT || 5432),
  username: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  database: process.env.POSTGRES_DB || 'saas',
  entities: [__dirname + '/../**/*.entity.{ts,js}'],
  synchronize: false, // use migrations in real envs
  logging: true,
};

export default ormconfig;
