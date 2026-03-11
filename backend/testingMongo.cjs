const { MongoClient, ServerApiVersion } = require("mongodb");
require("dotenv").config();


const uri = process.env.MONGO_URI;
// Example:
// mongodb+srv://USER:PASSWORD@cluster0.tpp225g.mongodb.net/proshop?retryWrites=true&w=majority&appName=Cluster0

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Ping OK - Connected to Atlas");
  } catch (e) {
    console.error("Ping FAILED:", e);
    process.exitCode = 1;
  } finally {
    await client.close().catch(() => {});
  }
}

run();
