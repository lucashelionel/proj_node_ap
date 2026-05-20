import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite',
  logging: false,
});

export async function connectDatabase(): Promise<void> {
  await sequelize.authenticate();
  await sequelize.sync();
}
