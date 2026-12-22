<script lang="ts">
	import PostCover from '$lib/components/experience/PostCover.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import NewsletterSubscription from '$lib/components/NewsletterSubscription.svelte';
	import { onMount } from 'svelte';
	import { CREDENTIALS, type Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const post = $derived(data.post);
	const lang = $derived(data.lang as Lang);

	let scrollPercent = $state(0);

	onMount(() => {
		const handleScroll = () => {
			const scrollTop = window.scrollY;
			const docHeight = document.documentElement.scrollHeight - window.innerHeight;
			scrollPercent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});

	const shareUrl = $derived(
		typeof window !== 'undefined' ? window.location.href : ''
	);
	let copied = $state(false);
	function copyLink() {
		if (typeof navigator === 'undefined') return;
		navigator.clipboard.writeText(shareUrl).then(() => {
			copied = true;
			setTimeout(() => (copied = false), 2000);
		});
	}

	const t = $derived(
		{
			en: {
				back: 'Back to articles',
				by: 'By',
				founderTitle: 'Founder of the BEM Framework',
				shareLabel: 'Share',
				shareLinkedin: 'Share on LinkedIn',
				copyLink: 'Copy link',
				linkCopied: 'Copied',
				ctaTitle: 'Recognise this in your own system?',
				ctaLede: 'A 45-minute diagnosis is the fastest way to find out where it breaks.',
				ctaButton: 'Book a diagnosis'
			},
			es: {
				back: 'Volver a artículos',
				by: 'Por',
				founderTitle: 'Fundador del Framework BEM',
				shareLabel: 'Compartir',
				shareLinkedin: 'Compartir en LinkedIn',
				copyLink: 'Copiar enlace',
				linkCopied: 'Copiado',
				ctaTitle: '¿Reconoces esto en tu propio sistema?',
				ctaLede: 'Un diagnóstico de 45 minutos es la forma más rápida de saber dónde se rompe.',
				ctaButton: 'Agenda un diagnóstico'
			}
		}[lang]
	);

	const linkedinShareUrl = $derived(
		`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
	);
</script>

<SEO title={`${post.title} | BEM`} description={post.excerpt} {lang} faq={post.faq} ogType="article" />

<div class="progress" style={`width:${scrollPercent}%`}></div>

<article class="post">
	<div class="container container--text">
		<a href={`/${lang}/blog`} class="article-back">{t.back}</a>

		<header class="post__head">
			<div class="post__meta">
				<span class="u-label u-label--system">{post.category}</span>
				<span class="post__date u-mono">{post.date}</span>
				<span class="post__time u-mono">{post.readTime} min</span>
			</div>
			<h1 class="post__title">{post.title}</h1>

			<a
				href={CREDENTIALS.linkedin}
				target="_blank"
				rel="noopener noreferrer"
				class="author"
			>
				<img src="/Javier Velasquez.jpeg" alt="" width="44" height="44" />
				<span class="author__text">
					<span class="author__name">{t.by} {post.author}</span>
					<span class="author__title">{t.founderTitle}</span>
				</span>
			</a>
		</header>

		<div class="pic post__cover"><PostCover slug={post.slug} category={post.category} /></div>

		<div class="prose">
			{@html post.content}
		</div>

		<div class="share">
			<span class="u-label">{t.shareLabel}</span>
			<a href={linkedinShareUrl} target="_blank" rel="noopener noreferrer" class="share__btn">
				{t.shareLinkedin}
			</a>
			<button class="share__btn" onclick={copyLink}>
				{copied ? t.linkCopied : t.copyLink}
			</button>
		</div>

		<NewsletterSubscription {lang} />
	</div>
</article>

<section class="on-deep close">
	<div class="container close__inner">
		<h2 class="close__title">{t.ctaTitle}</h2>
		<p class="close__lede">{t.ctaLede}</p>
		<a href={`/${lang}/contact`} class="btn btn--primary btn--lg">{t.ctaButton}</a>
	</div>
</section>

<style>
	.progress {
		position: fixed;
		top: 0;
		left: 0;
		height: 3px;
		background-color: var(--c-ember);
		z-index: 1200;
		transition: width 80ms linear;
	}

	.post {
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(3rem, 6vw, 5rem);
	}

	.post__head {
		margin-top: var(--s-md);
		margin-bottom: var(--s-xl);
		display: flex;
		flex-direction: column;
		gap: var(--s-md);
	}

	.post__meta {
		display: flex;
		align-items: baseline;
		gap: var(--s-sm);
	}
	.post__date,
	.post__time {
		font-size: 0.7rem;
		color: var(--c-ink-soft);
	}

	.post__title {
		font-size: var(--t-3xl);
		max-width: 20ch;
	}

	.author {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		padding-top: var(--s-sm);
		border-top: 1px solid var(--c-rule);
	}
	.author img {
		border-radius: 50%;
		object-fit: cover;
	}
	.author__text {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}
	.author__name {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-sm);
		color: var(--c-ink);
	}
	.author__title {
		font-size: 0.75rem;
		color: var(--c-ink-soft);
	}

	.share {
		margin-top: var(--s-xl);
		padding-top: var(--s-md);
		border-top: 1px solid var(--c-rule);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s-sm);
	}
	.share__btn {
		font-family: var(--f-display);
		font-size: var(--t-sm);
		font-weight: 600;
		color: var(--c-ink);
		padding: 0.5rem 0.9rem;
		border: 1px solid var(--c-rule);
		border-radius: var(--r-pill);
		transition:
			border-color var(--d-fast) var(--e-out),
			color var(--d-fast) var(--e-out);
	}
	.share__btn:hover {
		border-color: var(--c-ember);
		color: var(--c-ember);
	}

	.post :global(.newsletter-subscription-box) {
		margin-top: var(--s-2xl);
	}

	.close {
		padding-block: clamp(3.5rem, 7vw, 6rem);
	}
	.close__inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--s-sm);
	}
	.close__title {
		font-size: var(--t-2xl);
		max-width: 20ch;
	}
	.close__lede {
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-on-deep-mid);
		max-width: 46ch;
		margin-bottom: var(--s-2xs);
	}

	.post__cover {
		aspect-ratio: 12 / 5;
		margin-block: 1.8rem;
	}
</style>
