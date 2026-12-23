export * from './types';
export { courseMethod } from './course';
import type { DomainPage, DomainSlug } from './types';
import type { GuideSlug } from '../guide/types';
import { domainEs } from './es';
import { domainEn } from './en';

/** Fecha de la última revisión de estas páginas contra el BEM Brain. */
export const DOMAIN_REVIEWED_AT = '2026-12-22';
/** Páginas revisadas después de esa fecha. */
const reviewed: Partial<Record<DomainSlug, string>> = { formacion: '2026-12-23' };
export const domainReviewedAt = (s: DomainSlug) => reviewed[s] ?? DOMAIN_REVIEWED_AT;

export const domainPages: Record<'es' | 'en', Record<DomainSlug, DomainPage>> = { es: domainEs, en: domainEn };
export const domainOrder: DomainSlug[] = ['producto-saas', 'rrhh', 'formacion', 'eventos', 'marketing', 'lealtad', 'webinars'];

/** Notas del BEM Brain, temas de la guía y artículos para seguir. */
export const domainMeta: Record<DomainSlug, { brain: string[]; topics: GuideSlug[]; posts: string[] }> = {
	'producto-saas': { brain: ['metodologia_producto_digital_saas'], topics: ['loops', 'onboarding', 'metrics'], posts: ['designing-playful-core-loops', 'systems-that-work-as-long-as-nobody-questions-them'] },
	rrhh: { brain: ['metodologia_rrhh_bem'], topics: ['competition', 'incentives', 'ai-adoption'], posts: ['bem-hygiene-factors-in-game-design-and-gamification', 'bem-gamification-emergent-vs-pushed-behaviors'] },
	formacion: { brain: ['metodologia_clases_gamificadas'], topics: ['learning', 'failure', 'feedback'], posts: ['roblox-vs-gamification-misunderstood-purpose-gamified-learning', 'gamified-approach-to-learning-in-ai-age', 'bem-gamification-trivia-for-education-and-learning'] },
	eventos: { brain: ['gamified_events_methodology'], topics: ['goals', 'competition', 'onboarding'], posts: ['gamifying-events-experience-agency-roleplaying', 'gamifying-events-experience-agency-roleplaying-part2'] },
	marketing: { brain: ['metodologia_mercadeo_bem'], topics: ['incentives', 'loops', 'metrics'], posts: ['bem-gamification-rewards-not-yours-to-give', 'the-toilet-paper-scarcity-effect'] },
	lealtad: { brain: ['metodologia_lealtad_bem'], topics: ['points', 'incentives', 'goals'], posts: ['bem-gamification-rewards-not-yours-to-give', 'lazy-gamification-vs-bem'] },
	webinars: { brain: ['gamified_webinars_methodology'], topics: ['feedback', 'learning', 'goals'], posts: ['bem-gamification-trivia-for-education-and-learning', 'bem-feedback-its-all-about-interaction'] }
};
