const { MongoMemoryServer } = require('mongodb-memory-server');
const fs = require('fs');
const os = require('os');
const path = require('path');

const MONGOD_CONFIG_PATH = path.join(os.tmpdir(), 'jest-mongod-config.json');

module.exports = async () => {
  // --runInBand: use the global reference directly
  if (global.__MONGOD__) {
    await global.__MONGOD__.stop();
    return;
  }

  // Parallel/separate context: reconstruct from tmp file
  if (fs.existsSync(MONGOD_CONFIG_PATH)) {
    try {
      const config = JSON.parse(fs.readFileSync(MONGOD_CONFIG_PATH, 'utf8'));
      const mongod = new MongoMemoryServer({ instance: { port: config.port } });
      await mongod.stop();
    } catch (_) {
      // best-effort teardown
    } finally {
      fs.unlinkSync(MONGOD_CONFIG_PATH);
    }
  }
};
