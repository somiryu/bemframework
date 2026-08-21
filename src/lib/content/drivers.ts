/* =========================================================================
   Los siete drivers — nombres canónicos
   =========================================================================
   Fuente: bem-mcp/bem-brain/wiki_brain/02_drivers/*.md (el título H1 de
   cada nota es la forma oficial del nombre).

   Antes de este módulo, el mismo driver aparecía con hasta tres nombres
   distintos según la página — "Discovery & Creativity" en un sitio,
   "Discovery & Curiosity" en otro, "Efficiency & Productivity" /
   "Efficiency & Resources" / "Efficiency & Optimization" en un tercero
   (auditoría INF-05). Cualquier página que muestre el nombre de un driver
   debe importarlo de aquí, no escribirlo de nuevo.

   El slug es el mismo que usan las rutas /drivers/[slug] existentes.
   ========================================================================= */

export type DriverSlug =
	| 'identity'
	| 'discovery'
	| 'empowerment'
	| 'mastery'
	| 'relatedness'
	| 'efficiency'
	| 'hedonism';

export interface Driver {
	slug: DriverSlug;
	name: { es: string; en: string };
	/** Token de color de tokens.css — ver --c-dr-* */
	colorVar: string;
}

export const drivers: Driver[] = [
	{
		slug: 'identity',
		name: { es: 'Identidad Épica y Propósito', en: 'Epic Identity & Purpose' },
		colorVar: '--c-dr-identity'
	},
	{
		slug: 'discovery',
		name: { es: 'Descubrimiento y Creatividad', en: 'Discovery & Creativity' },
		colorVar: '--c-dr-discovery'
	},
	{
		slug: 'empowerment',
		name: { es: 'Empoderamiento y Control', en: 'Empowerment & Control' },
		colorVar: '--c-dr-empowerment'
	},
	{
		slug: 'mastery',
		name: { es: 'Maestría y Progreso', en: 'Mastery & Progress' },
		colorVar: '--c-dr-mastery'
	},
	{
		slug: 'relatedness',
		name: { es: 'Relacionamiento y Empatía', en: 'Relatedness & Empathy' },
		colorVar: '--c-dr-relatedness'
	},
	{
		slug: 'efficiency',
		name: { es: 'Eficiencia y Productividad', en: 'Efficiency & Economic Productivity' },
		colorVar: '--c-dr-efficiency'
	},
	{
		slug: 'hedonism',
		name: { es: 'Hedonismo y Estética', en: 'Hedonism & Aesthetic Pleasure' },
		colorVar: '--c-dr-hedonism'
	}
];

export function driverName(slug: DriverSlug, lang: 'es' | 'en'): string {
	return drivers.find((d) => d.slug === slug)?.name[lang] ?? slug;
}
