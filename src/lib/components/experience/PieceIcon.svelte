<!-- Íconos de las once piezas del juego «Día 90». -->
<script lang="ts">
	import type { PieceId } from '$lib/content/dayNinety';
	let { id, size = 28 }: { id: PieceId; size?: number } = $props();
	const d: Record<PieceId, string> = {
		points: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 8v8M8 12h8',
		ranking: 'M4 21v-7h5v7M9.5 21V8h5v13M15 21v-9h5v9M3 21h18M12 2.5v2.5',
		prize: 'M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4c0 3 1 4.5 3.4 5M17 6h3c0 3-1 4.5-3.4 5M12 14v4M8 21h8M9.5 18h5',
		choose: 'M12 21v-6M12 15c0-4-6-3-6-9M12 15c0-4 6-3 6-9M12 15V4M4 8l2-3 2 3M16 8l2-3 2 3M10 6l2-3 2 3',
		info: 'M3 12h12M12 8l4 4-4 4M19 4v16M22 4v16',
		grow: 'M3 21h5v-4h5v-5h4V7h4M17 3h4v4',
		mission: 'M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.400-7 10-7 10ZM12 2v2M3 5l1.500 1.300M21 5l-1.500 1.300',
		team: 'M4 4h7v3.500a1.800 1.800 0 1 1 0 3.600V15H4ZM20 20h-7v-3.500M20 9v11M14.800 9H20M13 20v-5',
		surprise: 'M4 10h16v10H4ZM3 7h18v3H3ZM12 7v13M12 7c-5 0-6-4-3.500-4.500S12 7 12 7ZM12 7c5 0 6-4 3.500-4.500S12 7 12 7Z',
		fewer: 'M4 6h4M4 12h4M4 18h4M12 12h8M17 8.500l3.500 3.500-3.500 3.500',
		craft: 'M4 20c2-6 7-12 15-16-3 8-9 13-15 16ZM4 20l7-8M14 15l3 1M15 4l5 5'
	};
</script>

<svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
	<path d={d[id]} />
</svg>
