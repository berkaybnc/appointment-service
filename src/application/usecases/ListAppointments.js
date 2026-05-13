class ListAppointments {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(filters) {
    return this.repository.list(filters);
  }
}

module.exports = { ListAppointments };