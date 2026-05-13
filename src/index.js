const { authRoutes } = require("./interfaces/http/routes/authRoutes");
const { appointmentRoutes } = require("./interfaces/http/routes/appointmentRoutes");
const express = require("express");
const pinoHttp = require("pino-http");
const { env } = require("./config/env");
const { logger } = require("./infrastructure/observability/logger");
const { checkDb } = require("./infrastructure/db/knex");

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use(
  pinoHttp({
    logger,
    genReqId: (req) => req.headers["x-request-id"] || undefined,
  })
);

// Health: app up
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "appointment-service" });
});

// Ready: DB reachable
app.get("/ready", async (req, res) => {
  try {
    await checkDb();
    res.json({ status: "ready" });
  } catch (err) {
    req.log.error({ err }, "DB not ready");
    res.status(503).json({ status: "not_ready" });
  }
});

// Simple root
app.get("/", (req, res) => {
  res.json({
    message: "Appointment Service is running",
    endpoints: ["/health", "/ready"],
  });
});
app.use("/api/v1", appointmentRoutes);
app.use("/api/v1", authRoutes);
app.use((err, req, res, next) => {
  req.log.error({ err }, "Unhandled error");
  res.status(500).json({ error: "internal_error" });
});

app.listen(env.port, () => {
  logger.info({ port: env.port, env: env.nodeEnv }, "Server started");
});