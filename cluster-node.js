import cluster from "node:cluster";
import { availableParallelism } from "node:os";
import process from "node:process";
import express from "express";
const numCPUs = availableParallelism();

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running: number of CPUs ${numCPUs}`);

  // Fork workers.
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  for (const id in cluster.workers) {
    cluster.workers[id].on("message", (message) => {
      //! Uncomment this to see the message from the worker
      // console.log(`Message received from worker ${id}:`, message);
    });
  }
  cluster.on("exit", (worker, code, signal) => {
    console.log(`worker ${worker.process.pid} died`);
  });
} else {
  const app = express();
  const port = 3000;

  app.get("/", async (req, res) => {
    process.send({ message: "notifyRequest" });
    return res.send("Hello World!");
  });
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));

  console.log(`Worker ${process.pid} started`);
}
