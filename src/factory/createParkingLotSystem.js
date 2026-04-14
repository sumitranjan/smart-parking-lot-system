const { SpotType } = require("../constants");
const ParkingLot = require("../domain/ParkingLot");
const ParkingSpot = require("../domain/ParkingSpot");
const ParkingSpotRepository = require("../repositories/ParkingSpotRepository");
const ParkingTicketRepository = require("../repositories/ParkingTicketRepository");
const FeeCalculator = require("../services/FeeCalculator");
const ParkingLotService = require("../services/ParkingLotService");
const SpotAllocator = require("../services/SpotAllocator");

function createParkingLotSystem() {
  const parkingLot = new ParkingLot({
    id: "LOT-1",
    name: "Downtown Smart Parking",
    floors: 2
  });

  const spots = [
    new ParkingSpot({ id: "F1-M1", floorNumber: 1, spotNumber: "M1", type: SpotType.MOTORCYCLE }),
    new ParkingSpot({ id: "F1-C1", floorNumber: 1, spotNumber: "C1", type: SpotType.COMPACT }),
    new ParkingSpot({ id: "F1-L1", floorNumber: 1, spotNumber: "L1", type: SpotType.LARGE }),
    new ParkingSpot({ id: "F2-C1", floorNumber: 2, spotNumber: "C1", type: SpotType.COMPACT }),
    new ParkingSpot({ id: "F2-L1", floorNumber: 2, spotNumber: "L1", type: SpotType.LARGE })
  ];

  const spotRepository = new ParkingSpotRepository(spots);
  const ticketRepository = new ParkingTicketRepository();
  const feeCalculator = new FeeCalculator();
  const spotAllocator = new SpotAllocator(spotRepository);

  const parkingLotService = new ParkingLotService({
    parkingLot,
    spotRepository,
    ticketRepository,
    spotAllocator,
    feeCalculator
  });

  return {
    parkingLot,
    parkingLotService,
    repositories: {
      spotRepository,
      ticketRepository
    }
  };
}

module.exports = createParkingLotSystem;
