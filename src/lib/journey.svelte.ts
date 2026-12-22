/* =========================================================================
   Lo que te movió — la capa de juego del sitio
   =========================================================================
   El sitio usa los siete drivers con quien lo visita y, cuando uno entra en
   juego por algo que la persona HIZO, se lo muestra y le explica la decisión
   de diseño. No hay puntos ni niveles: cada momento es información.

   Vive sólo en este navegador (localStorage). No se envía nada.
   ========================================================================= */
import { browser } from '$app/environment';
import type { DriverSlug } from '$lib/content/drivers';

const KEY = 'bem-movio-v1';

class Journey {
	seen = $state<DriverSlug[]>([]);
	/** El que la persona dice que la hizo seguir. Lo decide ella. */
	mine = $state<DriverSlug | null>(null);
	off = $state(false);
	/** En qué tema de la guía ocurrió (vacío si fue en la portada). */
	from = $state<Partial<Record<DriverSlug, string>>>({});
	/** Momentos recién ocurridos que aún no se han avisado. */
	queue = $state<DriverSlug[]>([]);
	/** La persona está en medio de algo: los avisos esperan. */
	busy = $state(false);
	/** El aviso que toca mostrar ahora. */
	fresh = $derived<DriverSlug | null>(this.busy ? null : (this.queue[0] ?? null));
	/** Otra pieza pide abrir el panel. */
	open = $state(false);
	ready = $state(false);

	load() {
		if (!browser || this.ready) return;
		try {
			const d = JSON.parse(localStorage.getItem(KEY) ?? '{}');
			this.seen = Array.isArray(d.seen) ? d.seen : [];
			this.mine = d.mine ?? null;
			this.from = d.from && typeof d.from === 'object' ? d.from : {};
			this.off = !!d.off;
		} catch {
			/* sin almacenamiento, la capa funciona sólo en esta visita */
		}
		this.ready = true;
	}
	save() {
		try {
			localStorage.setItem(KEY, JSON.stringify({ seen: this.seen, mine: this.mine, from: this.from, off: this.off }));
		} catch {
			/* ídem */
		}
	}
	moved(d: DriverSlug, from?: string) {
		this.load();
		if (this.off || this.seen.includes(d)) return;
		this.seen = [...this.seen, d];
		if (from) this.from = { ...this.from, [d]: from };
		this.queue = [...this.queue, d];
		this.save();
	}
	/** Marca si los avisos esperan. Al soltarlos queda sólo el último. */
	hold(on: boolean) {
		if (this.busy === on) return;
		this.busy = on;
		if (!on) this.queue = this.queue.slice(-1);
	}
	/** Cierra el aviso visible y pasa al siguiente. */
	next() {
		this.queue = this.queue.slice(1);
	}
	choose(d: DriverSlug) {
		this.mine = d;
		this.save();
	}
	toggle() {
		this.off = !this.off;
		this.queue = [];
		this.save();
	}
	clear() {
		this.seen = [];
		this.from = {};
		this.mine = null;
		this.queue = [];
		this.save();
	}
}
export const journey = new Journey();
