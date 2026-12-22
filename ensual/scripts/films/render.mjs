// Renders the site films frame by frame. Needs ffmpeg, Edge and: npm i playwright-core
// node render.mjs <films.html> <outDir> <hero|launch|beauty|quick> [--sheet]
import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { pathToFileURL } from 'node:url'
const [html, out, name, sheet] = process.argv.slice(2)
const FPS = 30, N = sheet ? 1 : 4
const b = await chromium.launch({ channel: 'msedge' })
const open = async () => { const p = await b.newPage(); await p.goto(pathToFileURL(html).href + '?film=' + name); await p.evaluate(() => window.ready); const f = await p.evaluate(() => window.film); await p.setViewportSize({ width: f.w, height: f.h }); return [p, f] }
const pages = await Promise.all(Array.from({ length: N }, open)); const f = pages[0][1]
const shot = async (p, t) => { await p.evaluate((t) => window.seek(t), t); return p.screenshot({ type: 'jpeg', quality: 95 }) }
const times = sheet ? Array.from({ length: 12 }, (_, i) => (i + .5) * f.dur / 12) : Array.from({ length: f.dur * FPS }, (_, i) => i / FPS)
const args = sheet ? ['-vf', `scale=${f.w > 1000 ? 640 : 360}:-1,tile=${f.w > 1000 ? '3x4' : '6x2'}`, '-frames:v', '1', `${out}/${name}.png`] : ['-vf', 'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', `${out}/${name}-master.mp4`]
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', ...args], { stdio: ['pipe', 'inherit', 'inherit'] })
const t0 = Date.now()
for (let i = 0; i < times.length; i += N) { const s = await Promise.all(pages.map(([p], k) => times[i + k] === undefined ? null : shot(p, times[i + k]))); for (const x of s) if (x && !ff.stdin.write(x)) await new Promise(r => ff.stdin.once('drain', r)) }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log(name, times.length, 'frames', (Date.now() - t0) / 1000, 's')
