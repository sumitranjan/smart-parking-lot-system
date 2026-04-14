class ParkingSpotRepository {
  constructor(spots = []) {
    this.spots = spots;
  }

  getAll() {
    return [...this.spots];
  }

  findById(id) {
    return this.spots.find((spot) => spot.id === id) || null;
  }

  save(spot) {
    const index = this.spots.findIndex((item) => item.id === spot.id);
    if (index === -1) {
      this.spots.push(spot);
      return spot;
    }

    this.spots[index] = spot;
    return spot;
  }
}

module.exports = ParkingSpotRepository;
