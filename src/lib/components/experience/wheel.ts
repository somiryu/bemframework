/* Geometría compartida de la rueda de drivers. El orden es el de la
   infografía oficial de BEM, en sentido horario desde arriba. */
import type { DriverSlug } from '$lib/content/drivers';

export const RING = ['identity', 'empowerment', 'relatedness', 'hedonism', 'efficiency', 'mastery', 'discovery'] as DriverSlug[];

export const R = 190;
export const r = 98;
const GAP = 0.018;

export const arc = (i: number) => {
	const s = -Math.PI / 2 - Math.PI / 7 + (i * 2 * Math.PI) / 7 + GAP;
	const e = s + (2 * Math.PI) / 7 - 2 * GAP;
	const p = (rad: number, a: number) => `${(rad * Math.cos(a)).toFixed(2)} ${(rad * Math.sin(a)).toFixed(2)}`;
	return `M ${p(R, s)} A ${R} ${R} 0 0 1 ${p(R, e)} L ${p(r, e)} A ${r} ${r} 0 0 0 ${p(r, s)} Z`;
};

export const mid = (i: number, rad: number) => {
	const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
	return { x: +(rad * Math.cos(a)).toFixed(2), y: +(rad * Math.sin(a)).toFixed(2) };
};
