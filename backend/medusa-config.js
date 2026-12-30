export default {
  projectName: 'zot-commercial',
  database: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/zot_commercial',
    database_directory: './db',
  },
  server: {
    port: 9000,
  },
};
