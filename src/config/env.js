require("dotenv").config();

function required(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT || "3000", 10),

  demoUser: process.env.DEMO_USER || "admin",
  demoPass: process.env.DEMO_PASS || "admin123",
  jwtSecret: required("JWT_SECRET"),

  db: {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    name: process.env.DB_NAME || "appointments",
    user: process.env.DB_USER || "appuser",
    password: process.env.DB_PASSWORD || "apppass",
  },
};

module.exports = { env };