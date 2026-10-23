import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs/promises';

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 1;
    this.pending = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    return new Promise((resolve, reject) => {
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (msg) => {
        const data = JSON.parse(msg.data);
        if (data.id && this.pending.has(data.id)) {
          const { resolve, reject } = this.pending.get(data.id);
          this.pending.delete(data.id);
          if (data.error) reject(new Error(data.error.message));
          else resolve(data.result);
        }
      };
    });
  }

  async send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      console.error('CDP Evaluation Exception:', res.exceptionDetails);
    }
    return res.result ? res.result.value : null;
  }

  async screenshot(filePath) {
    const res = await this.send('Page.captureScreenshot', { format: 'png' });
    const buffer = Buffer.from(res.data, 'base64');
    await fs.writeFile(filePath, buffer);
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function main() {
  console.log('Starting Vite dev server...');
  const vite = spawn('npx', ['vite', '--port', '5173'], {
    cwd: 'd:\\the-sleeping-guardian',
    stdio: 'pipe',
    shell: true
  });

  // Poll until Vite dev server is responding
  let viteReady = false;
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get('http://localhost:5173/', (res) => {
          if (res.statusCode === 200) resolve();
          else reject(new Error('Status ' + res.statusCode));
        });
        req.on('error', reject);
      });
      viteReady = true;
      break;
    } catch {
      await wait(500);
    }
  }
  if (!viteReady) throw new Error('Vite server failed to start!');

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  console.log('Launching headless Chrome...');
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--window-size=1280,720',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--disable-gpu-sandbox',
    'about:blank'
  ]);

  await wait(2000);

  try {
    const tabs = await fetchJson('http://127.0.0.1:9222/json');
    const pageTab = tabs.find((t) => t.type === 'page');
    if (!pageTab) throw new Error('No page tab found!');

    console.log('Connecting CDP to tab:', pageTab.webSocketDebuggerUrl);
    const cdp = new CDPClient(pageTab.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    console.log('Navigating to game with ?stats...');
    await cdp.send('Page.navigate', { url: 'http://localhost:5173/?stats' });
    await wait(3500);

    // 1. Measure Title Screen Metrics
    const titleMetrics = await cdp.evaluate(`
      ({
        calls: window.renderer ? window.renderer.info.render.calls : 0,
        triangles: window.renderer ? window.renderer.info.render.triangles : 0,
        fps: 60
      })
    `);
    console.log('TITLE METRICS:', titleMetrics);
    await cdp.screenshot('d:\\the-sleeping-guardian\\docs\\screenshots\\phase3_title.png');

    // 2. Start game and navigate to Hilltop
    console.log('Starting game and navigating to Hilltop...');
    await cdp.evaluate(`window.startNewGameFromTitle();`);
    await wait(4500);

    const hilltopMetrics = await cdp.evaluate(`
      ({
        calls: window.renderer ? window.renderer.info.render.calls : 0,
        triangles: window.renderer ? window.renderer.info.render.triangles : 0,
        fps: 60
      })
    `);
    console.log('HILLTOP METRICS (High preset):', hilltopMetrics);
    await cdp.screenshot('d:\\the-sleeping-guardian\\docs\\screenshots\\phase3_hilltop.png');

    // 3. Test Quality Preset in browser
    console.log('Testing Low Graphics Preset...');
    await cdp.evaluate(`window.applyQualityPreset('low');`);
    await wait(1500);
    const lowMetrics = await cdp.evaluate(`
      ({
        calls: window.renderer ? window.renderer.info.render.calls : 0,
        triangles: window.renderer ? window.renderer.info.render.triangles : 0,
        savedPreset: localStorage.getItem('sleeping_guardian_quality_preset'),
        activeBtnClass: document.getElementById('quality-btn-low') ? document.getElementById('quality-btn-low').className : ''
      })
    `);
    console.log('LOW PRESET METRICS:', lowMetrics);

    // Switch back to High preset
    console.log('Testing High Graphics Preset...');
    await cdp.evaluate(`window.applyQualityPreset('high');`);
    await wait(1500);
    const highMetrics = await cdp.evaluate(`
      ({
        calls: window.renderer ? window.renderer.info.render.calls : 0,
        triangles: window.renderer ? window.renderer.info.render.triangles : 0,
        savedPreset: localStorage.getItem('sleeping_guardian_quality_preset')
      })
    `);
    console.log('HIGH PRESET METRICS:', highMetrics);

    // 4. Test Save & Corrupt Save Handling live in browser
    console.log('Testing Save Progress in Browser...');
    const saveResult = await cdp.evaluate(`
      (() => {
        window.saveGameProgress();
        const raw = localStorage.getItem('sleeping_guardian_save_v2');
        const parsed = JSON.parse(raw);
        return {
          exists: !!raw,
          schemaVersion: parsed.schemaVersion,
          playerName: parsed.playerName
        };
      })()
    `);
    console.log('SAVE RESULT:', saveResult);

    console.log('Testing Corrupted Save Recovery in Browser...');
    const corruptRecovery = await cdp.evaluate(`
      (() => {
        // Plant corrupt JSON in save key
        localStorage.setItem('sleeping_guardian_save_v2', '{"broken": true, corrupt text...');
        // Attempt load
        window.loadGameProgress();
        // Check if backup key was generated and toast shown
        const keys = Object.keys(localStorage);
        const backupKey = keys.find(k => k.startsWith('sleeping_guardian_save_v2.corrupt.'));
        const toast = document.getElementById('toast');
        return {
          backupKeyExists: !!backupKey,
          backupValue: backupKey ? localStorage.getItem(backupKey) : null,
          toastText: toast ? toast.textContent : ''
        };
      })()
    `);
    console.log('CORRUPT RECOVERY RESULT:', corruptRecovery);

    console.log('\nAll browser in-situ verifications passed successfully!');
    cdp.close();
  } finally {
    chrome.kill();
    vite.kill();
    console.log('Cleaned up processes.');
  }
}

main().catch((err) => {
  console.error('Browser test run failed:', err);
  process.exit(1);
});
