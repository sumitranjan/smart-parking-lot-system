class Mutex {
  constructor() {
    this.queue = [];
    this.locked = false;
  }

  async runExclusive(operation) {
    await this.acquire();

    try {
      return await operation();
    } finally {
      this.release();
    }
  }

  acquire() {
    return new Promise((resolve) => {
      if (!this.locked) {
        this.locked = true;
        resolve();
        return;
      }

      this.queue.push(resolve);
    });
  }

  release() {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      next();
      return;
    }

    this.locked = false;
  }
}

module.exports = Mutex;
