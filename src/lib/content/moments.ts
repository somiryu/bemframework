/* Los siete momentos: qué hizo la persona, qué driver estuvo en juego y qué
   decisión de diseño hay detrás. `where` es la pista para encontrarlo. */
import type { DriverSlug } from './drivers';
type T = { es: string; en: string };

export const moments: Record<DriverSlug, { did: T; trick: T; clue: T; href: string }> = {
	empowerment: {
		did: { es: 'Decidiste cuándo apagar los premios.', en: 'You decided when to switch the prizes off.' },
		trick: { es: 'Te dejamos el interruptor a ti porque da más gusto apagarlo que ver un video de alguien que lo apaga.', en: 'We left the switch to you because turning it off is more fun than watching a video of someone doing it.' },
		clue: { es: 'Hay un interruptor al comienzo de la portada.', en: 'There is a switch at the top of the home page.' },
		href: ''
	},
	identity: {
		did: { es: 'Escogiste el problema de alguien y te hiciste cargo.', en: 'You picked someone’s problem and took charge of it.' },
		trick: { es: 'Primero te presentamos a la gente y después la tarea, para que supieras por quién la estabas haciendo.', en: 'We introduced the people first and the task second, so that you knew who you were doing it for.' },
		clue: { es: 'Alguien necesita un diseño que llegue al día 90.', en: 'Someone needs a design that makes it to day 90.' },
		href: '#juega'
	},
	efficiency: {
		did: { es: 'Había once piezas, tu presupuesto alcanzaba para tres, y escogiste.', en: 'There were eleven pieces, your budget covered three, and you chose.' },
		trick: { es: 'Con presupuesto infinito habrías marcado todo (todos lo haríamos). Como no alcanzaba, tuviste que decidir.', en: 'With an endless budget you would have ticked everything (we all would). Since it wasn’t enough, you had to decide.' },
		clue: { es: 'En el juego hay un presupuesto que no alcanza para todo.', en: 'In the game there is a budget that doesn’t cover everything.' },
		href: '#juega'
	},
	relatedness: {
		did: { es: 'Te quedaste a escuchar a una persona.', en: 'You stopped to listen to one person.' },
		trick: { es: 'Sesenta círculos en una gráfica nos dejan fríos. Con un nombre y una frase ya es alguien.', en: 'Sixty circles on a chart leave us cold. With a name and a sentence, it is somebody.' },
		clue: { es: 'Detrás de cada círculo del día 90 hay alguien con algo que decir.', en: 'Behind every circle on day 90 there is someone with something to say.' },
		href: '#juega'
	},
	mastery: {
		did: { es: 'Volviste a intentarlo y te salió mejor.', en: 'You tried again and did better.' },
		trick: { es: 'Nadie te felicitó, y no hizo falta. Pudiste comparar un intento con el otro.', en: 'Nobody congratulated you, and there was no need. You could compare one attempt with the next.' },
		clue: { es: 'Mejora un intento propio: en el juego o en el laboratorio de los tres segundos.', en: 'Beat your own attempt: in the game or in the three-second lab.' },
		href: '#laboratorio'
	},
	discovery: {
		did: { es: 'Abriste algo cerrado para ver qué había.', en: 'You opened something sealed to see what was inside.' },
		trick: { es: 'Te dijimos que había un aprendizaje y nos callamos cuál. Lo demás lo hizo tu curiosidad.', en: 'We told you there was a lesson and kept quiet about which one. Your curiosity did the rest.' },
		clue: { es: 'En la parte de los casos hay algo sellado.', en: 'There is something sealed among the cases.' },
		href: '#casos'
	},
	hedonism: {
		did: { es: 'Tocaste la rueda sólo por oír cómo sonaba.', en: 'You played the wheel just to hear what it sounded like.' },
		trick: { es: 'No servía para nada más, y nos parece bien. Un sistema también puede tener cosas que están ahí porque dan gusto.', en: 'It was good for nothing else, and we are fine with that. A system can also have things that are there because they are a pleasure.' },
		clue: { es: 'La rueda de los drivers suena. Tócala.', en: 'The driver wheel makes music. Play it.' },
		href: '#drivers'
	}
};

/* Los mismos drivers, movidos desde un ejercicio de la guía: el aviso cuenta lo
   que la persona hizo ahí. La clave es el tema de la guía. */
export const guideMoments: Record<string, { did: T; trick: T }> = {
	goals: {
		did: { es: 'Escogiste qué palancas mover y cuáles dejar quietas.', en: 'You chose which levers to move and which to leave alone.' },
		trick: { es: 'Había más de una combinación que servía, y poder llegar por caminos distintos te da control.', en: 'More than one combination worked, and being able to get there by different routes gives you control.' }
	},
	feedback: {
		did: { es: 'Lanzaste el mismo dado tres veces.', en: 'You rolled the same die three times.' },
		trick: { es: 'La probabilidad siempre fue la misma. Lo que cambiamos fue la espera, y con ella tus ganas de ver el número.', en: 'The odds were always the same. What we changed was the wait, and with it how much you wanted to see the number.' }
	},
	loops: {
		did: { es: 'Resolviste el último caso en un solo paso.', en: 'You solved the last case in a single step.' },
		trick: { es: 'Lo que ganaste antes te ahorró trabajo después. Haz la prueba de pedirle eso a una medalla.', en: 'What you won earlier saved you work later. Try asking a medal to do that.' }
	},
	points: {
		did: { es: 'Moviste el puntaje hasta ver qué pasaba.', en: 'You moved the score until you saw what happened.' },
		trick: { es: 'No te dijimos qué iba a cambiar. Cuando hay un control que se puede mover, a uno le dan ganas de moverlo.', en: 'We didn’t tell you what would change. When there is a control you can move, you want to move it.' }
	},
	incentives: {
		did: { es: 'Decidiste si una acción se puede premiar.', en: 'You decided whether an action can be given a prize.' },
		trick: { es: 'Respondiste como quien diseña el premio. Prueba ahora a responder como quien lo recibe, que se ven otras cosas.', en: 'You answered as the person who designs the prize. Now try answering as the person who gets it, because you see different things.' }
	},
	competition: {
		did: { es: 'Te mediste con cuatro personas y con doscientas.', en: 'You measured yourself against four people and against two hundred.' },
		trick: { es: 'De cuatro nombres te acuerdas. ¿Y quién se acuerda del puesto 206?', en: 'You can remember four names. Who remembers number 206?' }
	},
	failure: {
		did: { es: 'Fallaste y volviste a intentarlo.', en: 'You failed and tried again.' },
		trick: { es: 'La segunda vez ya sabías algo que en la primera no, y para eso sirve fallar.', en: 'The second time you already knew something you didn’t know the first, and that is what failing is good for.' }
	},
	onboarding: {
		did: { es: 'Cambiaste una respuesta para ver qué entrada salía.', en: 'You changed an answer to see which entrance came out.' },
		trick: { es: 'Las preguntas eran cortas y el resultado salía de inmediato, así que daban ganas de probar otra combinación.', en: 'The questions were short and the result came straight away, so you felt like trying another combination.' }
	},
	learning: {
		did: { es: 'Completaste una vuelta del ciclo.', en: 'You completed one turn of the cycle.' },
		trick: { es: 'Al final sabías algo que no sabías al comienzo, y eso vale más que un aplauso.', en: 'By the end you knew something you didn’t know at the start, and that is worth more than applause.' }
	},
	metrics: {
		did: { es: 'Llegaste al final del mes para ver cuánto se separaban las líneas.', en: 'You went to the end of the month to see how far apart the lines would drift.' },
		trick: { es: 'Al principio las dos líneas decían lo mismo. La diferencia apareció porque la fuiste a buscar.', en: 'At first both lines said the same thing. The difference appeared because you went looking for it.' }
	},
	'ai-adoption': {
		did: { es: 'Decidiste cómo presentar la herramienta.', en: 'You decided how to introduce the tool.' },
		trick: { es: 'Cada opción traía una consecuencia distinta, y la podías ver. Así da gusto decidir.', en: 'Each option brought a different consequence, and you could see it. That makes deciding a pleasure.' }
	}
};

/** El texto que corresponde a donde ocurrió. */
export const momentOf = (d: DriverSlug, from?: string) => (from && guideMoments[from]) || moments[d];
