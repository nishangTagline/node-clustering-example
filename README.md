# Node.js Clustering Example

A comprehensive demonstration of Node.js clustering capabilities using the built-in `cluster` module to improve server performance and resource utilization.

## 🚀 What This Project Demonstrates

This project showcases the power of Node.js clustering by comparing two server implementations:

- **Simple Server**: Single-threaded Express server (traditional approach)
- **Clustered Server**: Multi-process server utilizing all CPU cores

### Key Benefits of Clustering

- **Better Performance**: Utilizes multiple CPU cores simultaneously
- **Improved Throughput**: Handles more concurrent requests
- **Resource Efficiency**: Maximizes server hardware capabilities
- **Fault Tolerance**: Worker processes can restart independently

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone this repository:

```bash
git clone <your-repo-url>
cd node-clustering-example
```

2. Install dependencies:

```bash
npm install
```

## 🏗️ Project Structure

```
node-clustering-example/
├── cluster-node.js          # Clustered server implementation
├── simple-server.js         # Simple server implementation
├── LOAD_TESTING.md          # Comprehensive load testing guide
├── package.json             # Project configuration and scripts
├── .gitignore              # Git ignore rules
└── .prettierrc             # Code formatting configuration
```

## 🚀 Usage

### Running the Simple Server

```bash
npm run simple
```

This starts a single-threaded Express server on port 3000.

### Running the Clustered Server

```bash
npm start
```

This starts a clustered server that automatically spawns worker processes equal to your CPU core count.

### Load Testing

For detailed load testing instructions and performance comparisons, see [LOAD_TESTING.md](./LOAD_TESTING.md).

Quick load test commands:

```bash
# Test simple server
npm run test:load:simple

# Test clustered server
npm run test:load:cluster
```

## 🔍 Code Explanation

### Simple Server (`simple-server.js`)

```javascript
import express from "express";

const app = express();
const port = 3000;

app.get("/", async (req, res) => {
  return res.send("Hello World!");
});

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
```

A basic Express server that handles all requests in a single process.

### Clustered Server (`cluster-node.js`)

```javascript
import cluster from "node:cluster";
import { availableParallelism } from "node:os";
import process from "node:process";
import express from "express";

const numCPUs = availableParallelism();

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`, numCPUs);

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Handle worker messages and exits
  for (const id in cluster.workers) {
    cluster.workers[id].on("message", (message) => {
      console.log(`Message received from worker ${id}:`, message);
    });
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`worker ${worker.process.pid} died`);
  });
} else {
  // Worker process
  const app = express();
  const port = 3000;

  app.get("/", async (req, res) => {
    process.send({ message: "notifyRequest" });
    return res.send("Hello World!");
  });

  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
  console.log(`Worker ${process.pid} started`);
}
```

The clustered implementation:

1. **Primary Process**: Manages worker processes and load distribution
2. **Worker Processes**: Handle actual HTTP requests
3. **Inter-process Communication**: Workers can send messages to the primary process

## 📊 Performance Comparison

| Metric              | Simple Server | Clustered Server | Improvement               |
| ------------------- | ------------- | ---------------- | ------------------------- |
| CPU Utilization     | 1 core        | All cores        | ~100% better              |
| Concurrent Requests | Limited       | Much higher      | 2-3x better               |
| Memory Usage        | Lower         | Higher           | Trade-off for performance |
| Fault Tolerance     | Single point  | Resilient        | Better reliability        |

## 🔧 Available Scripts

- `npm start` - Start the clustered server
- `npm run simple` - Start the simple server
- `npm run test:load` - Run load test (requires running server)
- `npm run test:load:simple` - Automated test of simple server
- `npm run test:load:cluster` - Automated test of clustered server

## 🎯 When to Use Clustering

### ✅ Use Clustering When:

- High-traffic applications
- CPU-intensive workloads
- Maximizing server resources
- Building scalable APIs
- Running on multi-core servers

### ❌ Avoid Clustering When:

- Low-traffic applications
- Memory-constrained environments
- Simple development servers
- Applications with shared state dependencies

## 🧪 Testing

This project includes comprehensive load testing using [autocannon](https://github.com/mcollina/autocannon), a fast HTTP benchmarking tool.

See [LOAD_TESTING.md](./LOAD_TESTING.md) for detailed testing procedures and expected results.

## 📚 Learn More

- [Node.js Cluster Documentation](https://nodejs.org/api/cluster.html)
- [Express.js](https://expressjs.com/)
- [Autocannon - HTTP Load Testing](https://github.com/mcollina/autocannon)

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.
