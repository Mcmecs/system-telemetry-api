import './style.css'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { setupMonitor } from './gen-monitor.js'

document.querySelector('#app').innerHTML = `
<section id="center">
<div>
    <h1>System Telemetry API</h1>
  </div>
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
    <img src="${viteLogo}" class="vite" alt="Vite logo" />
  </div>
  <div id="ram-monitor"></div>
  <div id="cpu-monitor"></div>
  
</section>

<div class="ticks"></div>
<div style="height: 200px;"></div>
<section id="next-steps">
  <div id="docs">
  <h2> Default Vite Links Below</h2>
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${viteLogo}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
          <img class="button-icon" src="${javascriptLogo}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`

// Initialize RAM Monitor
setupMonitor(
  document.querySelector('#ram-monitor'),
  'http://localhost:3000/api/memory',
  (data) => `
        <div class="ram-info">
         <span>RAM Usage: ${data.used}GB / ${data.total}GB</span>
        </div>
        <div class="progress-bar-container">
         <div class="progress-bar" style="width: ${data.usedPercentage}%;"></div>
        </div>
        <p>${data.usedPercentage}% used</p>
    `
);

// Initialize CPU Monitor
setupMonitor(
  document.querySelector('#cpu-monitor'),
  'http://localhost:3000/api/cpu',
  (data) => `
        <div class="cpu-info">
         <span>CPU Load: ${data.cpuLoadPercentage}%</span>
         <span>Cores: ${data.cores}</span>
        </div>
        <div class="progress-bar-container">
         <div class="progress-bar" style="width: ${data.cpuLoadPercentage}%;"></div>
        </div>
        <p>Uptime: ${data.uptime.formatted}</p>
    `
);

// Fetch function
async function checkApiStatus() {
  try {
    const response = await fetch('http://localhost:3000/api/status');
    if (!response.ok) { // check status code is ok / 200
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json(); // parse JSON data
    console.log('API Status OK:', data);
  } catch (error) {
    console.error('Failed to fetch API status:', error);
  }
}

checkApiStatus();
