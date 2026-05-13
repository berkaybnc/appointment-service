const knex = require("knex");
const { env } = require("../../config/env");

const db = knex({
  client: "pg",
  connection: {
    host: env.db.host,
    port: env.db.port,
    database: env.db.name,
    user: env.db.user,
    password: env.db.password,
  },
  pool: { min: 0, max: 10 },
});

async function checkDb() {
  await db.raw("select 1 as ok");
  return true;
}

module.exports = { db, checkDb };
db.migrate = {
  directory: __dirname + "/migrations",
};