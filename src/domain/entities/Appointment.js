class Appointment {
  constructor({ id, providerId, customerId, startTime, endTime, status, notes }) {
    if (!providerId || !customerId) throw new Error("providerId and customerId are required");

    const s = new Date(startTime);
    const e = new Date(endTime);

    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
      throw new Error("startTime/endTime must be valid ISO dates");
    }
    if (s >= e) throw new Error("startTime must be before endTime");

    this.id = id;
    this.providerId = providerId;
    this.customerId = customerId;
    this.startTime = s.toISOString();
    this.endTime = e.toISOString();
    this.status = status;
    this.notes = notes ?? null;
  }
}

module.exports = { Appointment };