const API_URL = 'http://localhost:3000/api/memory'; // endpoint in server's index.js

/*
 * Fetch data from API
 * @param {HTMLElement} element : container for RAM monitor
 */
async function updateRamUsage(element) {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error, status: ${response.status}`);
        }
        const data = await response.json();

        // element's HTML with new data
        element.innerHTML = `
        <div class="ram-info">
         <span>RAM Usage: ${data.used}GB / ${data.total}GB</span>
        </div>
        <div class="progress-bar-container">
         <div class="progress-bar" style="width: ${data.usedPercentage}%;"></div>
        </div>
        <p>${data.usedPercentage}% used</p>
        `;
    } catch (error) {
        console.error('Failed to fetch data: ', error);
        element.innerHTML = `<p>Could not load RAM data</p>`;
    }
}

/*
 * Periodically update the monitor
 * @param {HTMLElement} element : container for RAM monitor
 */
export function setupRamMonitor(element) {
    updateRamUsage(element);
    setInterval(() => updateRamUsage(element), 10000); // update freq
}