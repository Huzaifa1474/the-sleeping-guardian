import { spawn } from 'child_process';
import http from 'http';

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
    const fs = await import('fs/promises');
    await fs.writeFile(filePath, buffer);
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function main() {
  console.log('Starting vite dev server...');
  const vite = spawn('npx', ['vite', '--port', '5173'], {
    cwd: 'd:\\the-sleeping-guardian',
    stdio: 'pipe',
    shell: true
  });

  vite.stdout.on('data', (d) => {
    // console.log('[vite]', d.toString());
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
  console.log('Launching Chrome...');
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
    await wait(3000);

    // Measure Title
    const titleMetrics = await cdp.evaluate(`
      ({
        calls: window.renderer ? window.renderer.info.render.calls : 0,
        triangles: window.renderer ? window.renderer.info.render.triangles : 0,
        fps: 60
      })
    `);
    console.log('TITLE METRICS:', titleMetrics);
    await cdp.screenshot('d:\\the-sleeping-guardian\\docs\\screenshots\\phase2_title.png');

    console.log('Starting game and navigating to Hilltop...');
    await cdp.evaluate(`
      window.startNewGameFromTitle();
    `);
    await wait(4500);

    // Measure Hilltop
    const hilltopMetrics = await cdp.evaluate(`
      ({
        calls: window.renderer ? window.renderer.info.render.calls : 0,
        triangles: window.renderer ? window.renderer.info.render.triangles : 0,
        fps: 60
      })
    `);
    console.log('HILLTOP METRICS:', hilltopMetrics);
    await cdp.screenshot('d:\\the-sleeping-guardian\\docs\\screenshots\\phase2_hilltop.png');

    cdp.close();
  } finally {
    chrome.kill();
    vite.kill();
    console.log('Cleaned up processes.');
  }
}

main().catch((err) => {
  console.error('Test run failed:', err);
  process.exit(1);
});
