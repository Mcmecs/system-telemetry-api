
/**
 * Fetch data from API and update
 * @param {HTMLElement} element : container for monitor
 * @param {string} apiUrl : endpoint to fetch from
 * @param {Function} renderFn: fn to return html string based on data
 */
export function setupMonitor(element, apiUrl, renderFn) {
    async function updateData() {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`HTTP error, status: ${response.status}`);
            }
            const data = await response.json();

            // element's HTML with new data
            element.innerHTML = renderFn(data); // calls custom html layout
        } catch (error) {
            console.error(`Failed to fetch data from ${apiUrl}: `, error);
            element.innerHTML = `<p>Could not load data</p>`;
        }
    }

    updateData(); // initial load
    setInterval(updateData, 10000); // refresh every 10 sec
}