/* Aparición suave al entrar en pantalla. Sólo oculta el elemento con JS
   activo, si aún no se ve y si la persona no pidió menos movimiento: el
   HTML servido siempre es visible (buscadores, motores de respuesta). */
export function reveal(node: HTMLElement, delay = 0) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	if (node.getBoundingClientRect().top < innerHeight) return;
	node.classList.add('rv');
	node.style.transitionDelay = `${delay}ms`;
	const io = new IntersectionObserver(
		([e]) => {
			if (!e.isIntersecting) return;
			node.classList.add('rv-in');
			io.disconnect();
			setTimeout(() => {
				node.classList.remove('rv', 'rv-in');
				node.style.transitionDelay = '';
			}, 900 + delay);
		},
		{ rootMargin: '0px 0px -12% 0px' }
	);
	io.observe(node);
	return { destroy: () => io.disconnect() };
}

/** Llama a `fn(true|false)` cuando el nodo entra o sale de pantalla. */
export function inView(node: HTMLElement, fn: (v: boolean) => void) {
	const io = new IntersectionObserver(([e]) => fn(e.isIntersecting), { threshold: 0.25 });
	io.observe(node);
	return { destroy: () => io.disconnect() };
}
