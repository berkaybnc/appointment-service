const crypto = require("crypto");
const { Appointment } = require("../../domain/entities/Appointment");

class CreateAppointment {
  constructor(repository) {
    this.repository = repository;
  }

  async execute({ providerId, customerId, startTime, endTime, notes }) {
    // overlap check before creating
    const overlap = await this.repository.hasOverlap(providerId, startTime, endTime);
    if (overlap) {
      const err = new Error("Appointment time slot is not available");
      err.code = "OVERLAP";
      throw err;
    }

    const appointment = new Appointment({
      id: crypto.randomUUID(),
      providerId,
      customerId,
      startTime,
      endTime,
      status: "BOOKED",
      notes,
    });

    return this.repository.create(appointment);
  }
}

module.exports = { CreateAppointment };