/* Los siete momentos: qué hizo la persona, qué driver estuvo en juego y qué
   decisión de diseño hay detrás. `where` es la pista para encontrarlo. */
import type { DriverSlug } from './drivers';
type T = { es: string; en: string };

export const moments: Record<DriverSlug, { did: T; trick: T; clue: T; href: string }> = {
	empowerment: {
		did: { es: 'Decidiste tú cuándo apagar los premios.', en: 'You decided when to switch the prizes off.' },
		trick: { es: 'Un interruptor con consecuencia visible da control. Un video de lo mismo no lo habría dado.', en: 'A switch with a visible consequence gives control. A video of the same thing would not.' },
		clue: { es: 'Hay un interruptor al comienzo de la portada.', en: 'There is a switch at the top of the home page.' },
		href: ''
	},
	identity: {
		did: { es: 'Elegiste el problema de alguien y te hiciste cargo.', en: 'You picked someone’s problem and took charge of it.' },
		trick: { es: 'Primero apareció la gente y después la tarea. En ese orden, la tarea tiene para qué.', en: 'The people came first and the task second. In that order, the task has a why.' },
		clue: { es: 'Alguien necesita un diseño que llegue al día 90.', en: 'Someone needs a design that makes it to day 90.' },
		href: '#juega'
	},
	efficiency: {
		did: { es: 'Había once piezas y tu presupuesto alcanzaba para tres. Escogiste.', en: 'There were eleven pieces and your budget covered three. You chose.' },
		trick: { es: 'La escasez convirtió una lista en una decisión. Con presupuesto infinito habrías marcado todo.', en: 'Scarcity turned a list into a decision. With an endless budget you would have ticked everything.' },
		clue: { es: 'El presupuesto no alcanza para todo.', en: 'The budget does not cover everything.' },
		href: '#juega'
	},
	relatedness: {
		did: { es: 'Te detuviste a escuchar a una persona.', en: 'You stopped to listen to one person.' },
		trick: { es: 'Sesenta puntos en una gráfica no conmueven. Un nombre y una frase, sí.', en: 'Sixty dots on a chart do not move anyone. A name and a sentence do.' },
		clue: { es: 'Cada círculo del día 90 es alguien con algo que decir.', en: 'Every circle on day 90 is someone with something to say.' },
		href: '#juega'
	},
	mastery: {
		did: { es: 'Volviste a intentarlo y te salió mejor.', en: 'You tried again and did better.' },
		trick: { es: 'Nadie te felicitó. Viste la diferencia entre un intento y el otro, y eso bastó.', en: 'Nobody congratulated you. You saw the difference between one attempt and the next, and that was enough.' },
		clue: { es: 'Mejora un intento propio: en el juego o en el laboratorio de los tres segundos.', en: 'Beat your own attempt: in the game or in the three-second lab.' },
		href: '#laboratorio'
	},
	discovery: {
		did: { es: 'Abriste algo cerrado para ver qué había.', en: 'You opened something sealed to see what was inside.' },
		trick: { es: 'Dijimos que había un aprendizaje y no cuál. La curiosidad hizo el resto.', en: 'We said there was a lesson, not which one. Curiosity did the rest.' },
		clue: { es: 'En los casos hay algo sellado.', en: 'Something in the cases is sealed.' },
		href: '#casos'
	},
	hedonism: {
		did: { es: 'Tocaste la rueda por el gusto de oírla.', en: 'You played the wheel for the pleasure of hearing it.' },
		trick: { es: 'No servía para nada más. Un sistema también puede tener momentos que valen por sí mismos.', en: 'It was good for nothing else. A system can also have moments that are worth it in themselves.' },
		clue: { es: 'La rueda de los drivers suena.', en: 'The driver wheel makes music.' },
		href: '#drivers'
	}
};
