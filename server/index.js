const express = require('express');
const app = express();
const PORT = 3000;

// Test route
app.get('/', (req, res) => {
    res.send(`System Telemetry API Server is Running`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
});