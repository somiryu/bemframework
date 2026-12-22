/* Guía de diseño BEM: tipos compartidos por los dos idiomas. */
export type GuideSlug =
	| 'goals'
	| 'feedback'
	| 'loops'
	| 'points'
	| 'incentives'
	| 'failure'
	| 'onboarding'
	| 'learning'
	| 'competition'
	| 'metrics'
	| 'ai-adoption';

export interface GuideSection {
	/** La subpregunta, como la haría alguien. */
	q: string;
	/** Respuesta autocontenida. */
	body: string;
	points?: { term: string; text: string }[];
	table?: { head: string[]; rows: string[][] };
}

export interface GuideText {
	/** Nombre corto: navegación, migas, tarjetas. */
	nav: string;
	/** H1: la pregunta. */
	title: string;
	desc: string;
	/** Respuesta citable de 40–60 palabras. */
	answer: string;
	/** Encabezado del ejercicio interactivo. */
	lab: { title: string; intro: string };
	sections: GuideSection[];
	/** Preguntas para revisar un diseño propio. */
	check: string[];
	faq: { q: string; a: string }[];
}
