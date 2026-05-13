require("dotenv").config();

module.exports = {
  client: "pg",
  connection: {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    database: process.env.DB_NAME || "appointments",
    user: process.env.DB_USER || "appuser",
    password: process.env.DB_PASSWORD || "apppass",
  },
  migrations: {
    directory: "./src/infrastructure/db/migrations",
  },
};