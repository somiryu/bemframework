import type { Component } from 'svelte';
import type { GuideSlug } from '$lib/content/guide';
import GoalsLab from './GoalsLab.svelte';
import DiceLab from './DiceLab.svelte';
import LoopsLab from './LoopsLab.svelte';
import PointsLab from './PointsLab.svelte';
import IncentivesLab from './IncentivesLab.svelte';
import FailureLab from './FailureLab.svelte';
import OnboardingLab from './OnboardingLab.svelte';
import LearningLab from './LearningLab.svelte';
import CompetitionLab from './CompetitionLab.svelte';
import MetricsLab from './MetricsLab.svelte';
import AiLab from './AiLab.svelte';

export const labs: Record<GuideSlug, Component<{ lang: 'es' | 'en'; ondone?: () => void }>> = {
	goals: GoalsLab,
	feedback: DiceLab,
	loops: LoopsLab,
	points: PointsLab,
	incentives: IncentivesLab,
	failure: FailureLab,
	onboarding: OnboardingLab,
	learning: LearningLab,
	competition: CompetitionLab,
	metrics: MetricsLab,
	'ai-adoption': AiLab
};
