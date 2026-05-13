const pino = require("pino");

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  base: undefined, // removes pid/hostname clutter in some setups
  timestamp: pino.stdTimeFunctions.isoTime,
});

module.exports = { logger };