const { PostgresAppointmentRepository } = require("../../../infrastructure/repositories/PostgresAppointmentRepository");
const { CreateAppointment } = require("../../../application/usecases/CreateAppointment");

const repo = new PostgresAppointmentRepository();
const createAppointmentUC = new CreateAppointment(repo);

async function createAppointment(req, res, next) {
  try {
    const created = await createAppointmentUC.execute(req.body);
    return res.status(201).json(created);
  } catch (err) {
    if (err.code === "OVERLAP") return res.status(409).json({ error: err.message });
    if (err.message?.includes("required") || err.message?.includes("valid ISO") || err.message?.includes("before")) {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
}
const { ListAppointments } = require("../../../application/usecases/ListAppointments");
const listAppointmentsUC = new ListAppointments(repo);

async function listAppointments(req, res, next) {
  try {
    const { providerId, status, from, to, limit, offset } = req.query;

    const data = await listAppointmentsUC.execute({
      providerId,
      status,
      from,
      to,
      limit: limit ? parseInt(limit, 10) : 50,
      offset: offset ? parseInt(offset, 10) : 0,
    });

    const items = Array.isArray(data) ? data : (data?.rows ?? []);
    return res.json({ items });
  } catch (err) {
    return next(err);
  }
}
module.exports = { createAppointment, listAppointments };