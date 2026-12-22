// Compone la música y los efectos del explicador y los mezcla en
// static/media/bem-explicado-{es,en}.mp4 (el video se copia sin recomprimir).
// Uso: node scripts/explainer/sound.mjs [es] [en]
// Todo es síntesis propia: no hay muestras ni licencias de terceros.
// Los tiempos siguen los de scene.html; si cambian allá, cambian acá.
import { execFileSync, spawnSync } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['es', 'en'];
const SR = 44100, DUR = 46.5, N = Math.round(SR * DUR), TAU = Math.PI * 2;
const TARGET = -19; // LUFS: discreto, deja espacio para una voz
const dry = [new Float32Array(N), new Float32Array(N)];
const wet = [new Float32Array(N), new Float32Array(N)];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function add(t0, len, fn, { g = 0.2, pan = 0, rev = 0.3 } = {}) {
	const s0 = Math.round(t0 * SR), n = Math.round(len * SR);
	const L = Math.cos(((pan + 1) * Math.PI) / 4) * g, R = Math.sin(((pan + 1) * Math.PI) / 4) * g;
	for (let i = 0; i < n && s0 + i < N; i++) {
		if (s0 + i < 0) continue;
		const v = fn(i / SR);
		dry[0][s0 + i] += v * L; dry[1][s0 + i] += v * R;
		wet[0][s0 + i] += v * L * rev; wet[1][s0 + i] += v * R * rev;
	}
}
/* Marimba suave: fundamental más dos parciales que se apagan antes. */
const pluck = (t, m, o = {}) => {
	const f = hz(m), d = o.d ?? 0.55;
	add(t, d * 5, (x) => Math.min(1, x / 0.004) * (Math.sin(TAU * f * x) * Math.exp(-x / d) + 0.28 * Math.sin(TAU * f * 3.99 * x) * Math.exp(-x / (d * 0.18)) + 0.18 * Math.sin(TAU * f * 2 * x) * Math.exp(-x / (d * 0.5))), o);
};
/* Colchón: armónicos desafinados con entrada y salida lentas. */
const pad = (t, len, notes, { g = 0.05, a = 0.8, r = 1, rev = 0.5, bright = 1 } = {}) => {
	for (const [k, m] of notes.entries()) for (const det of [-0.06, 0.06]) {
		const f = hz(m + det), ph = rnd() * TAU;
		add(t, len, (x) => {
			const e = Math.min(1, x / a) * Math.min(1, (len - x) / r);
			return e * e * (Math.sin(TAU * f * x + ph) + 0.35 * bright * Math.sin(TAU * 2 * f * x + ph) + 0.14 * bright * Math.sin(TAU * 3 * f * x));
		}, { g, pan: det * 9 * (k % 2 ? 1 : -1), rev });
	}
};
const bass = (t, m, len = 0.45, g = 0.2) => add(t, len, (x) => Math.min(1, x / 0.008) * Math.exp(-x / (len * 0.45)) * (Math.sin(TAU * hz(m) * x) + 0.2 * Math.sin(TAU * 2 * hz(m) * x)), { g, rev: 0.05 });
const thump = (t, g = 0.4) => add(t, 0.5, (x) => Math.sin(TAU * (48 * x + 5 * (1 - Math.exp(-x * 26)))) * Math.exp(-x / 0.13), { g, rev: 0.12 });
/* Aire: ruido filtrado que sube y baja. */
const air = (t, len, { g = 0.1, from = 400, to = 2500, pan = 0, peak = 0.6 } = {}) => {
	let lo = 0, bp = 0;
	add(t, len, (x) => {
		const k = x / len, f = from * (to / from) ** k, c = 2 * Math.sin((Math.PI * f) / SR);
		lo += c * bp; const hi = rnd() * 2 - 1 - lo - 0.7 * bp; bp += c * hi;
		return bp * (k < peak ? (k / peak) ** 2 : ((1 - k) / (1 - peak)) ** 2);
	}, { g, pan, rev: 0.4 });
};
const hat = (t, g = 0.025) => { let p = 0; add(t, 0.06, (x) => { const n = rnd() * 2 - 1, v = n - p; p = n; return v * Math.exp(-x / 0.014); }, { g, pan: 0.25, rev: 0.1 }); };

/* 1 · Puntos (0–6,6): cada nota cae cuando sale un «+10» en pantalla.
   Mismo generador y semilla que scene.html. */
{
	let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
	const P = Array.from({ length: 90 }, () => { const a = r() * 6.283; r(); const d = r(); r(); r(); r(); return { a, d, l: r() }; });
	const hits = [];
	for (const p of P) for (let k = 0; k < 6; k++) {
		const t = (k * 3 - ((p.l * 9) % 3)) / 0.55;
		if (t > 0.3 + p.d * 3.4 + 1.17 && t < 6.5) hits.push([t, p.a]);
	}
	hits.sort((a, b) => a[0] - b[0]);
	const scale = [74, 76, 78, 81, 83, 86, 88, 90]; let last = -1;
	for (const [t, a] of hits) { if (t - last < 0.115) continue; last = t; pluck(t, scale[Math.floor(rnd() * 8)], { g: 0.075, d: 0.16, pan: Math.cos(a) * 0.6, rev: 0.35 }); }
	air(0, 1.6, { g: 0.07, peak: 0.8 }); thump(0.45, 0.3);
	pad(0.2, 6.6, [50, 57, 62, 66], { g: 0.028, a: 1.2, r: 0.35 });
	for (let t = 0.6, i = 0; t < 6.5; t += 0.5, i++) { bass(t, i % 8 < 4 ? 38 : 43, 0.4, 0.17); if (t > 2) hat(t + 0.25); }
}
/* 2 · Se apagan (6,6–13): caída de tono, aire que se va, casi nada. */
add(6.6, 1.5, (x) => Math.sin(TAU * (300 * 0.42 * (1 - Math.exp(-x / 0.42)) + 38 * x)) * Math.exp(-x / 0.5), { g: 0.26, rev: 0.4 });
for (let i = 0; i < 5; i++) air(7.3 + i * 0.95, 1.7, { g: 0.05 - i * 0.007, from: 1500, to: 300, pan: i % 2 ? 0.7 : -0.7, peak: 0.3 });
pad(7, 6, [47, 54], { g: 0.028, a: 1.5, r: 1.8, bright: 0.3 });
[[8, 74], [9.4, 71], [10.9, 66]].forEach(([t, m], i) => pluck(t, m, { g: 0.09 - i * 0.02, d: 0.7, rev: 0.9 }));
/* 3 · «El problema no eran los puntos» (13–17,8). */
pluck(13.3, 47, { g: 0.2, d: 1.1, rev: 0.7 });
pluck(14.7, 55, { g: 0.16, d: 1, rev: 0.7 }); pluck(14.7, 62, { g: 0.12, d: 1, rev: 0.7 });
pad(14.7, 3.3, [43, 50, 57], { g: 0.03, a: 1.4, r: 0.4 });
air(16.3, 1.6, { g: 0.11, peak: 0.9 });
/* 4 · B, E, M (17,8–28): un golpe y un acorde por letra. */
[[[38, 50, 57, 62, 66], 17.8], [[35, 47, 54, 62, 66], 21.2], [[43, 50, 55, 62, 71], 24.6]].forEach(([ch, t]) => {
	thump(t + 0.05, 0.5); bass(t + 0.05, ch[0], 1.4, 0.22);
	pad(t, 3.6, ch.slice(1), { g: 0.026, a: 0.35, r: 0.5 });
	ch.slice(1).forEach((m, i) => pluck(t + 0.08 + i * 0.06, m + 12, { g: 0.1, d: 0.7, pan: i * 0.3 - 0.45, rev: 0.5 }));
	pluck(t + 0.6, ch[3] + 12, { g: 0.08, d: 0.6, rev: 0.6 });
	for (let k = 2; k < 6; k++) { bass(t + k * 0.55, ch[0], 0.35, 0.11); hat(t + k * 0.55 + 0.275, 0.02); }
	air(t + 2.6, 0.85, { g: 0.05, peak: 0.85 });
});
/* 5 · Meta, feedback y recompensa (28–35,6): arpegio que gira con el ciclo. */
[28.25, 28.45, 28.65].forEach((t, i) => pluck(t, [74, 78, 81][i], { g: 0.12, d: 0.35, pan: i * 0.4 - 0.4 }));
[[29, [50, 57, 62, 66], 38], [31, [52, 59, 64, 67], 40], [33, [55, 59, 62, 66], 43]].forEach(([t, ch, b], s) => {
	thump(t, 0.32); pluck(t, ch[3] + 12, { g: 0.13, d: 0.8, rev: 0.6 });
	pad(t - 0.1, s === 2 ? 2.8 : 2.2, ch, { g: 0.024, a: 0.3, r: 0.4 });
	for (let k = 0; k < 8; k++) { pluck(t + k * 0.25, ch[[0, 1, 2, 3, 2, 3, 1, 2][k]] + 12, { g: 0.055, d: 0.22, pan: Math.sin((k / 8) * TAU) * 0.6 }); if (k % 2 === 0) bass(t + k * 0.25, b, 0.35, 0.14); else hat(t + k * 0.25, 0.02); }
});
/* 6 · Siete drivers (35,6–42): una nota de la escala de re por driver; la
   séptima (do sostenido) queda pidiendo el re, que llega con el logo. */
const RE = [62, 64, 66, 67, 69, 71, 73];
RE.forEach((m, i) => pluck(35.85 + i * 0.17, m, { g: 0.07, d: 0.2, pan: Math.sin((i / 7) * TAU) * 0.6 }));
RE.forEach((m, i) => {
	const t = 37.8 + i * 0.5, o = { pan: Math.sin((i / 7) * TAU) * 0.6, rev: 0.5 };
	pluck(t, m + 12, { g: 0.17, d: 0.6, ...o }); pluck(t, m, { g: 0.09, d: 0.5, ...o });
	bass(t, [38, 38, 43, 43, 45, 45, 45][i], 0.4, 0.16); hat(t + 0.25, 0.022);
});
pad(35.6, 2.3, [50, 57, 62], { g: 0.024, a: 0.4, r: 0.4 });
pad(37.7, 2.1, [50, 55, 62], { g: 0.024, a: 0.3, r: 0.4 });
pad(39.6, 3, [45, 52, 57, 61], { g: 0.028, a: 0.4, r: 0.35 });
/* 7 · Logo (42–46,5): resolución. */
air(41.5, 1.35, { g: 0.13, peak: 0.92 });
thump(42.8, 0.5); bass(42.8, 38, 2.4, 0.24);
pad(42.75, 3.7, [50, 57, 62, 66, 69], { g: 0.03, a: 0.15, r: 2.6 });
[62, 66, 69, 74, 78, 81].forEach((m, i) => pluck(42.8 + i * 0.07, m, { g: 0.13, d: 1.1, pan: i * 0.25 - 0.6, rev: 0.7 }));
pluck(43.9, 86, { g: 0.06, d: 1, rev: 0.9 });

/* Reverberación (peines más pasa-todo) y mezcla. */
function reverb(x, off) {
	const out = new Float32Array(N);
	for (const d0 of [1557, 1617, 1491, 1422, 1277, 1356]) {
		const d = d0 + off, b = new Float32Array(d); let lp = 0;
		for (let i = 0, j = 0; i < N; i++, j = (j + 1) % d) { const y = b[j]; lp = y * 0.65 + lp * 0.35; b[j] = x[i] + lp * 0.83; out[i] += y / 6; }
	}
	for (const d0 of [556, 225]) {
		const d = d0 + off, b = new Float32Array(d);
		for (let i = 0, j = 0; i < N; i++, j = (j + 1) % d) { const y = b[j], v = out[i] + y * 0.5; b[j] = v; out[i] = y - v * 0.5; }
	}
	return out;
}
const rv = [reverb(wet[0], 0), reverb(wet[1], 23)];
const buf = Buffer.alloc(44 + N * 8);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 8, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(3, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 8, 28); buf.writeUInt16LE(8, 32); buf.writeUInt16LE(32, 34);
buf.write('data', 36); buf.writeUInt32LE(N * 8, 40);
for (let i = 0; i < N; i++) {
	const end = Math.min(1, (N - i) / (SR * 0.5));
	for (const c of [0, 1]) buf.writeFloatLE((dry[c][i] + rv[c][i]) * end, 44 + i * 8 + c * 4);
}
const tmp = mkdtempSync(join(tmpdir(), 'bem-snd-')), wav = join(tmp, 'mix.wav');
writeFileSync(wav, buf);
const rep = spawnSync('ffmpeg', ['-hide_banner', '-i', wav, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const lufs = Number([...rep.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()[1]);
for (const lang of langs) {
	const f = join(root, `static/media/bem-explicado-${lang}.mp4`), o = join(tmp, `${lang}.mp4`);
	execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', `volume=${(TARGET - lufs).toFixed(2)}dB,alimiter=limit=0.8:level=false`, '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-movflags', '+faststart', o], { stdio: 'inherit' });
	execFileSync('cp', [o, f]);
	console.log(`${lang}: mezcla ${lufs} LUFS → ${TARGET}`);
}
rmSync(tmp, { recursive: true });
