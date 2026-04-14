const ParkingTicket = require("../domain/ParkingTicket");
const Mutex = require("../utils/Mutex");

class ParkingLotService {
  constructor({ parkingLot, spotRepository, ticketRepository, spotAllocator, feeCalculator }) {
    this.parkingLot = parkingLot;
    this.spotRepository = spotRepository;
    this.ticketRepository = ticketRepository;
    this.spotAllocator = spotAllocator;
    this.feeCalculator = feeCalculator;
    this.mutex = new Mutex();
    this.ticketSequence = 1;
  }

  async checkIn(vehicle, entryTime = new Date()) {
    return this.mutex.runExclusive(async () => {
      const activeTicket = this.ticketRepository.findActiveByVehicleRegistrationNumber(
        vehicle.registrationNumber
      );

      if (activeTicket) {
        throw new Error(`Vehicle ${vehicle.registrationNumber} is already parked`);
      }

      const spot = this.spotAllocator.allocate(vehicle);
      spot.assignVehicle(vehicle);
      this.spotRepository.save(spot);

      const ticket = new ParkingTicket({
        id: `TICKET-${this.ticketSequence++}`,
        vehicle,
        spotId: spot.id,
        entryTime
      });

      this.ticketRepository.save(ticket);

      return {
        ticketId: ticket.id,
        spotId: spot.id,
        floorNumber: spot.floorNumber,
        spotNumber: spot.spotNumber,
        vehicleRegistrationNumber: vehicle.registrationNumber,
        entryTime: ticket.entryTime
      };
    });
  }

  async checkOut(registrationNumber, exitTime = new Date()) {
    return this.mutex.runExclusive(async () => {
      const ticket = this.ticketRepository.findActiveByVehicleRegistrationNumber(registrationNumber);

      if (!ticket) {
        throw new Error(`No active ticket found for vehicle ${registrationNumber}`);
      }

      const spot = this.spotRepository.findById(ticket.spotId);
      const fee = this.feeCalculator.calculate(ticket.vehicleType, ticket.entryTime, exitTime);

      ticket.close(exitTime, fee);
      this.ticketRepository.save(ticket);

      spot.release();
      this.spotRepository.save(spot);

      return {
        ticketId: ticket.id,
        vehicleRegistrationNumber: registrationNumber,
        fee,
        entryTime: ticket.entryTime,
        exitTime,
        spotId: spot.id
      };
    });
  }

  getAvailability() {
    const spots = this.spotRepository.getAll();

    return spots.reduce((summary, spot) => {
      if (!summary[spot.floorNumber]) {
        summary[spot.floorNumber] = {
          total: 0,
          available: 0,
          occupied: 0
        };
      }

      summary[spot.floorNumber].total += 1;

      if (spot.isAvailable()) {
        summary[spot.floorNumber].available += 1;
      } else {
        summary[spot.floorNumber].occupied += 1;
      }

      return summary;
    }, {});
  }
}

module.exports = ParkingLotService;
