const { SpotType, VehicleType } = require("../constants");

class SpotAllocator {
  constructor(spotRepository) {
    this.spotRepository = spotRepository;
  }

  allocate(vehicle) {
    const compatibleSpotTypes = this.getCompatibleSpotTypes(vehicle.type);
    const spots = this.spotRepository.getAll();

    const availableSpot = spots
      .filter((spot) => spot.isAvailable() && compatibleSpotTypes.includes(spot.type))
      .sort((left, right) => {
        const leftPriority = compatibleSpotTypes.indexOf(left.type);
        const rightPriority = compatibleSpotTypes.indexOf(right.type);

        if (leftPriority !== rightPriority) {
          return leftPriority - rightPriority;
        }

        if (left.floorNumber !== right.floorNumber) {
          return left.floorNumber - right.floorNumber;
        }

        return left.spotNumber.localeCompare(right.spotNumber);
      })[0];

    if (!availableSpot) {
      throw new Error(`No parking spot available for vehicle type ${vehicle.type}`);
    }

    return availableSpot;
  }

  getCompatibleSpotTypes(vehicleType) {
    switch (vehicleType) {
      case VehicleType.MOTORCYCLE:
        return [SpotType.MOTORCYCLE, SpotType.COMPACT, SpotType.LARGE];
      case VehicleType.CAR:
        return [SpotType.COMPACT, SpotType.LARGE];
      case VehicleType.BUS:
        return [SpotType.LARGE];
      default:
        throw new Error(`Unsupported vehicle type: ${vehicleType}`);
    }
  }
}

module.exports = SpotAllocator;
