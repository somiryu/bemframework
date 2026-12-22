/* Las siete notas de los drivers: la escala de re mayor, la misma del video.
   Sólo suenan si la persona lo pide. */
const NOTES = [62, 64, 66, 67, 69, 71, 73];
let ctx: AudioContext | undefined;

export function note(i: number, delay = 0) {
	ctx ??= new AudioContext();
	void ctx.resume();
	const t = ctx.currentTime + delay + 0.01;
	const f = 440 * 2 ** ((NOTES[i] + 12 - 69) / 12);
	for (const [mult, gain, decay] of [
		[1, 0.22, 0.9],
		[2, 0.05, 0.4],
		[3.99, 0.06, 0.16]
	]) {
		const o = ctx.createOscillator();
		const g = ctx.createGain();
		o.frequency.value = f * mult;
		g.gain.setValueAtTime(0, t);
		g.gain.linearRampToValueAtTime(gain, t + 0.006);
		g.gain.exponentialRampToValueAtTime(0.0001, t + decay * 1.8);
		o.connect(g).connect(ctx.destination);
		o.start(t);
		o.stop(t + decay * 2);
	}
}
