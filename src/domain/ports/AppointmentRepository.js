class AppointmentRepository {
  async create(appointment) {
    throw new Error("Not implemented");
  }

  async hasOverlap(providerId, startTime, endTime) {
    throw new Error("Not implemented");
  }
  async list(filters) {
  throw new Error("Not implemented");
    }
}

module.exports = { AppointmentRepository };

