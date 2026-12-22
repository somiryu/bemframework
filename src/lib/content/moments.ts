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

/* Los mismos drivers, movidos desde un ejercicio de la guía: el aviso cuenta lo
   que la persona hizo ahí. La clave es el tema de la guía. */
export const guideMoments: Record<string, { did: T; trick: T }> = {
	goals: {
		did: { es: 'Escogiste qué palancas mover y cuáles dejar quietas.', en: 'You chose which levers to move and which to leave alone.' },
		trick: { es: 'Había más de una combinación que servía. Poder llegar por caminos distintos da control.', en: 'More than one combination worked. Being able to get there by different routes gives control.' }
	},
	feedback: {
		did: { es: 'Lanzaste el mismo dado tres veces.', en: 'You rolled the same die three times.' },
		trick: { es: 'La probabilidad era idéntica. Lo que cambió fue la espera, y con ella las ganas de ver el número.', en: 'The odds were identical. What changed was the wait, and with it how much you wanted to see the number.' }
	},
	loops: {
		did: { es: 'Resolviste el último caso en un solo paso.', en: 'You solved the last case in a single step.' },
		trick: { es: 'Lo que ganaste antes te ahorró trabajo después. Una medalla no hace eso.', en: 'What you won earlier saved you work later. A medal doesn’t do that.' }
	},
	points: {
		did: { es: 'Moviste el puntaje hasta ver qué pasaba.', en: 'You moved the score until you saw what happened.' },
		trick: { es: 'No dijimos qué iba a cambiar. Un control que se puede tocar despierta las ganas de averiguarlo.', en: 'We didn’t say what would change. A control you can touch makes you want to find out.' }
	},
	incentives: {
		did: { es: 'Decidiste si una acción se puede premiar.', en: 'You decided whether an action can be given a prize.' },
		trick: { es: 'Respondiste como quien diseña el premio y no como quien lo recibe. El papel cambia lo que uno mira.', en: 'You answered as the person designing the prize, not receiving it. The role changes what you look at.' }
	},
	competition: {
		did: { es: 'Te mediste con cuatro personas y con doscientas.', en: 'You measured yourself against four people and against two hundred.' },
		trick: { es: 'Cuatro nombres se recuerdan. Un puesto 206 no tiene con quién conversar.', en: 'You can remember four names. Number 206 has nobody to talk to.' }
	},
	failure: {
		did: { es: 'Fallaste y volviste a intentarlo.', en: 'You failed and tried again.' },
		trick: { es: 'La segunda vez sabías algo que la primera no. Fallar sirve cuando deja algo para el siguiente intento.', en: 'The second time you knew something you didn’t know the first. Failing helps when it leaves something for the next attempt.' }
	},
	onboarding: {
		did: { es: 'Cambiaste una respuesta para ver qué entrada salía.', en: 'You changed an answer to see which entrance came out.' },
		trick: { es: 'Preguntas cortas y un resultado inmediato invitan a probar otra combinación.', en: 'Short questions and an immediate result invite you to try another combination.' }
	},
	learning: {
		did: { es: 'Completaste una vuelta del ciclo.', en: 'You completed one turn of the cycle.' },
		trick: { es: 'Al final sabías algo que no sabías al comienzo. Ese cambio pesa más que un aplauso.', en: 'By the end you knew something you didn’t know at the start. That change weighs more than applause.' }
	},
	metrics: {
		did: { es: 'Llegaste al final del mes para ver cuánto se separaban las líneas.', en: 'You went to the end of the month to see how far apart the lines would drift.' },
		trick: { es: 'Al principio decían lo mismo. La diferencia apareció porque la buscaste.', en: 'At first they said the same thing. The difference appeared because you looked for it.' }
	},
	'ai-adoption': {
		did: { es: 'Decidiste cómo presentar la herramienta.', en: 'You decided how to introduce the tool.' },
		trick: { es: 'Cada opción tenía una consecuencia distinta y visible. Así se siente decidir de verdad.', en: 'Each option had a different, visible consequence. That is what a real decision feels like.' }
	}
};

/** El texto que corresponde a donde ocurrió. */
export const momentOf = (d: DriverSlug, from?: string) => (from && guideMoments[from]) || moments[d];
