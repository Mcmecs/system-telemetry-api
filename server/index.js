const express = require('express');
const os = require('os'); // for os utility methods
const cors = require('cors'); // needed for cross-origin requests
const path = require('path');
const { uptime } = require('process');
const app = express();
const PORT = 3000;

app.use(cors()); // enable CORS for requests from Vite

// Serve static files from the Vite build output directory
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDistPath));

// Test route
app.get('/', (req, res) => {
    res.send(`System Telemetry API Server is Running`);
});

// Endpoint to check API status
app.get('/api/status', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'API is running' });
});

// Endpoint for memory stats
// http://localhost:3000/api/memory
app.get('/api/memory', (req, res) => {
    // RAM stats:
    const totalMemory = os.totalmem()
    const freeMemory = os.freemem()
    const usedMemory = totalMemory - freeMemory;
    const usedPercent = (usedMemory / totalMemory) * 100;

    const memoryData = {
        total: (totalMemory / (1024 ** 3)).toFixed(1), // in GB
        free: (freeMemory / (1024 ** 3)).toFixed(1),
        used: (usedMemory / (1024 ** 3)).toFixed(1),
        usedPercentage: parseFloat(usedPercent.toFixed(1))
    };

    res.status(200).json(memoryData); // send the data as JSON response
})

// Helper function to calculate total and idle CPU times
function getCpuAverage() {
    const cpus = os.cpus();
    let idleMs = 0;
    let totalMs = 0;

    cpus.forEach(core => {
        for (let type in core.times) {
            totalMs += core.times[type];
        }
        idleMs += core.times.idle;
    });

    return { idle: idleMs, total: totalMs };
}

//Endpoint for CPU info
// http://localhost:3000/api/cpu
app.get('/api/cpu', async (req, res) => { //add async since we have await
    // for load stats
    const startCalc = getCpuAverage();
    await new Promise(resolve => setTimeout(resolve, 100));
    const endCalc = getCpuAverage();
    const idleDiff = endCalc.idle - startCalc.idle;
    const totalDiff = endCalc.total - startCalc.total;
    const usedPercentage = 100 - (100 * idleDiff / totalDiff);

    // get cpu stats
    const uptimeSeconds = os.uptime();
    const loadAvg = os.loadavg(); // returns array of 1, 5, & 15 min load avgs
    const cpuCores = os.cpus().length;

    // reformat uptime
    const days = Math.floor(uptimeSeconds / (3600 * 24));
    const hours = Math.floor((uptimeSeconds % (3600 * 24)) / 3600);
    const mins = Math.floor((uptimeSeconds % 3600) / 60);

    const cpuData = {
        uptime: {
            seconds: uptimeSeconds,
            formatted: `${days}d ${hours}h ${mins}m`
        },
        cpuLoadPercentage: parseFloat(usedPercentage.toFixed(1)),
        cores: cpuCores
    };

    res.status(200).json(cpuData);

})

// Client side routing (regex to catch all)
app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
});