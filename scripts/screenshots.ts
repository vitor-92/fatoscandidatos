/**
 * Capturas de página inteira de todas as rotas em 390 px e 1440 px, temas claro e escuro.
 * Lança um Chrome headless próprio (CDP via WebSocket nativo do Node 22).
 * Uso: npm run screenshots [-- --base http://localhost:5055 --rotas /,/lula --larguras 390]
 * Saída: qa/screenshots/<rota>-<largura>-<tema>.png
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { ROTAS } from './rotas';

const arg = (n: string) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const BASE = arg('base') ?? 'http://localhost:5055';
const rotas = arg('rotas')?.split(',') ?? ROTAS;
const larguras = (arg('larguras') ?? '390,1440').split(',').map(Number);
const temas = (arg('temas') ?? 'light,dark').split(',') as ('light' | 'dark')[];
const OUT = join(import.meta.dirname, '..', 'qa', 'screenshots');
const MAX_ALTURA = 16000;

function chromePath(): string {
  const c = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean) as string[];
  const p = c.find((x) => existsSync(x));
  if (!p) throw new Error('Chrome não encontrado; defina CHROME_PATH');
  return p;
}

class Cdp {
  private id = 0;
  private pend = new Map<number, (v: { result?: unknown; error?: unknown }) => void>();
  private ws: WebSocket;
  constructor(ws: WebSocket) {
    this.ws = ws;
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(String(ev.data));
      if (m.id && this.pend.has(m.id)) {
        this.pend.get(m.id)!(m);
        this.pend.delete(m.id);
      }
    });
  }
  send<T = Record<string, unknown>>(method: string, params: Record<string, unknown> = {}, sessionId?: string): Promise<T> {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pend.set(id, (m) => (m.error ? rej(new Error(`${method}: ${JSON.stringify(m.error)}`)) : res(m.result as T)));
      this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  mkdirSync(OUT, { recursive: true });
  const userDir = mkdtempSync(join(tmpdir(), 'fc-chrome-'));
  const chrome = spawn(chromePath(), ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${userDir}`, 'about:blank'], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  const wsUrl: string = await new Promise((res, rej) => {
    let buf = '';
    chrome.stderr!.on('data', (d) => {
      buf += String(d);
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) res(m[1]!);
    });
    setTimeout(() => rej(new Error('Chrome não iniciou')), 20000);
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  const cdp = new Cdp(ws);
  const { targetId } = await cdp.send<{ targetId: string }>('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send<{ sessionId: string }>('Target.attachToTarget', { targetId, flatten: true });
  const s = <T = Record<string, unknown>>(m: string, p: Record<string, unknown> = {}) => cdp.send<T>(m, p, sessionId);
  await s('Page.enable');
  await s('Runtime.enable');

  const falhas: string[] = [];
  for (const rota of rotas) {
    for (const largura of larguras) {
      for (const tema of temas) {
        const nome = `${rota === '/' ? 'home' : rota.replace(/^\//, '').replace(/\//g, '_')}-${largura}-${tema === 'light' ? 'claro' : 'escuro'}`;
        try {
          await s('Emulation.setDeviceMetricsOverride', { width: largura, height: 900, deviceScaleFactor: 1, mobile: largura < 600 });
          await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: tema }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
          await s('Page.navigate', { url: `${BASE}${rota}` });
          // espera carregar
          for (let i = 0; i < 60; i++) {
            const r = await s<{ result: { value: string } }>('Runtime.evaluate', { expression: 'document.readyState', returnByValue: true });
            if (r.result.value === 'complete') break;
            await sleep(250);
          }
          // força tema (o script do site respeita localStorage; limpar para seguir a mídia emulada)
          await s('Runtime.evaluate', {
            expression: `try{localStorage.removeItem('theme')}catch(e){};document.documentElement.dataset.theme='${tema}';`,
          });
          // rola a página para disparar ilhas client:visible
          const altura0 = await s<{ result: { value: number } }>('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true });
          for (let y = 0; y < altura0.result.value; y += 700) {
            await s('Runtime.evaluate', { expression: `window.scrollTo(0, ${y})` });
            await sleep(60);
          }
          await s('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
          await sleep(800);
          const alt = await s<{ result: { value: number } }>('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true });
          const altura = Math.min(alt.result.value, MAX_ALTURA);
          await s('Emulation.setDeviceMetricsOverride', { width: largura, height: altura, deviceScaleFactor: 1, mobile: largura < 600 });
          await sleep(500);
          const shot = await s<{ data: string }>('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: largura, height: altura, scale: 1 } });
          writeFileSync(join(OUT, `${nome}.png`), Buffer.from(shot.data, 'base64'));
          // overflow horizontal?
          const ov = await s<{ result: { value: number } }>('Runtime.evaluate', { expression: 'document.documentElement.scrollWidth - window.innerWidth', returnByValue: true });
          console.log(`ok  ${nome}.png (${largura}x${alt.result.value}${alt.result.value > MAX_ALTURA ? ', cortado' : ''})${ov.result.value > 1 ? `  ⚠ overflow horizontal ${ov.result.value}px` : ''}`);
        } catch (e) {
          falhas.push(nome);
          console.error(`FALHA ${nome}: ${(e as Error).message}`);
        }
      }
    }
  }
  ws.close();
  chrome.kill();
  if (falhas.length) process.exitCode = 1;
}

main();
