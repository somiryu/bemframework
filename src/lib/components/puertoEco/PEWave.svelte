<!-- Ola lenta de fondo: el agua de Puerto Eco. Decorativa. -->
<div class="wave" aria-hidden="true">
	<svg viewBox="0 0 2400 60" preserveAspectRatio="none">
		<path
			d="M0 30 Q 75 0 150 30 T 300 30 T 450 30 T 600 30 T 750 30 T 900 30 T 1050 30 T 1200 30 T 1350 30 T 1500 30 T 1650 30 T 1800 30 T 1950 30 T 2100 30 T 2250 30 T 2400 30 V60 H0 Z"
		/>
	</svg>
</div>

<style>
	.wave {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 5%;
		overflow: hidden;
		pointer-events: none;
		opacity: 0.18;
	}
	svg {
		width: 200%;
		max-width: none;
		display: block;
		height: 100%;
		fill: var(--steel);
		animation: slide 14s linear infinite;
	}
	@keyframes slide {
		to {
			transform: translateX(-50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		svg {
			animation: none;
		}
	}
</style>
