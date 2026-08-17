const express = require('express');
const os = require('os'); // for os utility methods
const cors = require('cors');
const path = require('path');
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

// Client side routing (regex to catch all)
app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
});