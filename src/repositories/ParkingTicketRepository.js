class ParkingTicketRepository {
  constructor() {
    this.tickets = [];
  }

  save(ticket) {
    const index = this.tickets.findIndex((item) => item.id === ticket.id);
    if (index === -1) {
      this.tickets.push(ticket);
      return ticket;
    }

    this.tickets[index] = ticket;
    return ticket;
  }

  findActiveByVehicleRegistrationNumber(registrationNumber) {
    return (
      this.tickets.find(
        (ticket) =>
          ticket.vehicleRegistrationNumber === registrationNumber &&
          ticket.status === "ACTIVE"
      ) || null
    );
  }

  getAll() {
    return [...this.tickets];
  }
}

module.exports = ParkingTicketRepository;
