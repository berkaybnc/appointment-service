const { AppointmentRepository } = require("../../domain/ports/AppointmentRepository");
const { db } = require("../db/knex");

class PostgresAppointmentRepository extends AppointmentRepository {
  async hasOverlap(providerId, startTime, endTime) {
    // Overlap rule:
    // Existing.start < New.end AND Existing.end > New.start  (for BOOKED)
    const row = await db("appointments")
      .where({ provider_id: providerId, status: "BOOKED" })
      .andWhere("start_time", "<", endTime)
      .andWhere("end_time", ">", startTime)
      .first();

    return !!row;
  }

  async create(appointment) {
    await db("appointments").insert({
      id: appointment.id,
      provider_id: appointment.providerId,
      customer_id: appointment.customerId,
      start_time: appointment.startTime,
      end_time: appointment.endTime,
      status: appointment.status,
      notes: appointment.notes,
    });

    return appointment;
  }
  async list({ providerId, status, from, to, limit = 50, offset = 0 }) {
  const q = db("appointments").select(
    "id",
    "provider_id as providerId",
    "customer_id as customerId",
    "start_time as startTime",
    "end_time as endTime",
    "status",
    "notes"
  );

  if (providerId) q.where("provider_id", providerId);
  if (status) q.where("status", status);

  if (from) q.andWhere("start_time", ">=", from);
  if (to) q.andWhere("end_time", "<=", to);

  q.orderBy("start_time", "asc").limit(limit).offset(offset);

  return q;
    }
  
}

module.exports = { PostgresAppointmentRepository };