import type { GuideSlug } from '../guide/types';

export type DomainSlug = 'producto-saas' | 'rrhh' | 'formacion' | 'eventos' | 'marketing' | 'lealtad' | 'webinars';

export interface DomainOption {
	/** Lo que la persona reconoce de su situación. */
	label: string;
	/** La recomendación, en una frase. */
	head: string;
	text: string;
	/** Dos o tres decisiones concretas. */
	do: string[];
	/** Tema de la guía donde se profundiza. */
	topic: GuideSlug;
}

export interface DomainPage {
	title: string;
	desc: string;
	answer: string;
	/** Aviso de estado, si la metodología todavía se está construyendo. */
	status?: string;
	choice: { title: string; intro: string; options: DomainOption[] };
	phasesTitle: string;
	phases: { name: string; text: string }[];
	avoid: { term: string; text: string }[];
	faq: { q: string; a: string }[];
}
