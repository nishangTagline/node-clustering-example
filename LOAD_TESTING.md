# Node.js Clustering Load Testing

This project demonstrates the performance difference between a simple Express server and a clustered Node.js server using the built-in `cluster` module.

## Server Types

### Simple Server (`simple-server.js`)

- Single-threaded Express server
- Handles requests in a single process
- Limited by Node.js single-threaded nature
- Good for development and low-traffic applications

### Clustered Server (`cluster-node.js`)

- Multi-process server using Node.js `cluster` module
- Forks worker processes equal to the number of CPU cores
- Distributes load across multiple processes
- Better utilization of multi-core systems
- Improved performance under high load

## Load Testing with Autocannon

Autocannon is a fast HTTP/1.1 benchmarking tool written in Node.js.

### Test Command

```bash
autocannon -c3000 -d3 http://localhost:3000
```

**Parameters:**

- `-c3000`: 3000 concurrent connections
- `-d3`: Test duration of 3 seconds
- `http://localhost:3000`: Target URL

### Running Tests

#### Test Simple Server

```bash
# Terminal 1: Start simple server
npm run simple

# Terminal 2: Run load test
npm run test:load
```

#### Test Clustered Server

```bash
# Terminal 1: Start clustered server
npm start

# Terminal 2: Run load test
npm run test:load
```

#### Automated Tests

```bash
# Test simple server automatically
npm run test:load:simple

# Test clustered server automatically
npm run test:load:cluster
```

## Expected Results

### Simple Server Results (Typical)

```
Running 3s test @ http://localhost:3000
3000 connections

┌─────────┬────────┬────────┬────────┬────────┬───────────┬──────────┬────────┐
│ Stat    │ 2.5%   │ 50%    │ 97.5%  │ 99%    │ Avg       │ Stdev    │ Max    │
├─────────┼────────┼────────┼────────┼────────┼───────────┼──────────┼────────┤
│ Latency │ 190 ms │ 225 ms │ 673 ms │ 682 ms │ 265.27 ms │ 108.2 ms │ 899 ms │
└─────────┴────────┴────────┴────────┴────────┴───────────┴──────────┴────────┘
┌───────────┬─────────┬─────────┬─────────┬─────────┬──────────┬──────────┬─────────┐
│ Stat      │ 1%      │ 2.5%    │ 50%     │ 97.5%   │ Avg      │ Stdev    │ Min     │
├───────────┼─────────┼─────────┼─────────┼─────────┼──────────┼──────────┼─────────┤
│ Req/Sec   │ 4,391   │ 4,391   │ 7,675   │ 7,699   │ 6,587.34 │ 1,553.79 │ 4,389   │
├───────────┼─────────┼─────────┼─────────┼─────────┼──────────┼──────────┼─────────┤
│ Bytes/Sec │ 1.05 MB │ 1.05 MB │ 1.84 MB │ 1.84 MB │ 1.57 MB  │ 371 kB   │ 1.05 MB │
└───────────┴─────────┴─────────┴─────────┴─────────┴──────────┴──────────┴─────────┘

```

### Clustered Server Results (Typical)

```
Running 3s test @ http://localhost:3000
3000 connections

┌─────────┬───────┬────────┬────────┬────────┬───────────┬──────────┬────────┐
│ Stat    │ 2.5%  │ 50%    │ 97.5%  │ 99%    │ Avg       │ Stdev    │ Max    │
├─────────┼───────┼────────┼────────┼────────┼───────────┼──────────┼────────┤
│ Latency │ 83 ms │ 101 ms │ 161 ms │ 472 ms │ 109.31 ms │ 54.81 ms │ 549 ms │
└─────────┴───────┴────────┴────────┴────────┴───────────┴──────────┴────────┘
┌───────────┬─────────┬─────────┬─────────┬─────────┬─────────┬────────┬─────────┐
│ Stat      │ 1%      │ 2.5%    │ 50%     │ 97.5%   │ Avg     │ Stdev  │ Min     │
├───────────┼─────────┼─────────┼─────────┼─────────┼─────────┼────────┼─────────┤
│ Req/Sec   │ 48,223  │ 48,223  │ 48,223  │ 49,151  │ 48,672  │ 464    │ 48,210  │
├───────────┼─────────┼─────────┼─────────┼─────────┼─────────┼────────┼─────────┤
│ Bytes/Sec │ 11.5 MB │ 11.5 MB │ 11.5 MB │ 11.7 MB │ 11.6 MB │ 111 kB │ 11.5 MB │
└───────────┴─────────┴─────────┴─────────┴─────────┴─────────┴────────┴─────────┘

```

## Key Performance Differences

1. **Throughput**: Clustered server typically handles 1.5-2x more requests per second
2. **Latency**: Clustered server shows lower average and percentile latencies
3. **CPU Utilization**: Clustered server better utilizes multi-core systems
4. **Scalability**: Clustered server scales better with increasing load

## Architecture Comparison

### Simple Server

```
┌─────────────────┐
│   Node Process  │
│   ┌─────────┐   │
│   │ Express │   │
│   │ Server  │   │
│   └─────────┘   │
└─────────────────┘
```

### Clustered Server

```
┌─────────────────┐
│   Primary       │
│   Process       │
│                 │
│  ┌────────────┐ │
│  │ Load       │ │
│  │ Balancer   │ │
│  └────────────┘ │
└─────────────────┘
        │
    ┌───┼───┐
    │   │   │
┌───▼───┼───▼───┐
│Worker │   │Worker │
│Process│   │Process│
│ ┌─────┴───┐ ┌─────┴───┐ │
│ │Express  │ │Express  │ │
│ │Server   │ │Server   │ │
│ └─────────┘ └─────────┘ │
└─────────────────────────┘
```

## When to Use Clustering

- High-traffic applications
- CPU-intensive workloads
- Applications requiring high availability
- When you need to maximize server resources

## When Simple Server Suffices

- Development environments
- Low-traffic applications
- Memory-intensive applications (clustering increases memory usage)
- Simple APIs with fast response times
