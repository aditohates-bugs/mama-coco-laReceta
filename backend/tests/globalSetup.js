const { MongoMemoryServer } = require('mongodb-memory-server');
const fs = require('fs');
const os = require('os');
const path = require('path');

const MONGOD_CONFIG_PATH = path.join(os.tmpdir(), 'jest-mongod-config.json');

module.exports = async () => {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  // Persist the URI for test files (via env) and the instanceInfo for teardown (via file)
  process.env.MONGO_TEST_URI = uri;

  // globalTeardown runs in a fresh context — write instance info to a tmp file
  fs.writeFileSync(
    MONGOD_CONFIG_PATH,
    JSON.stringify({ uri, port: mongod.instanceInfo?.port })
  );

  // Keep reference for --runInBand single-process runs
  global.__MONGOD__ = mongod;
};
