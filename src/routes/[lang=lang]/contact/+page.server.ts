import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { createLead } from '$lib/server/leads';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE = 4000;

export const load: PageServerLoad = async ({ params }) => {
	return { lang: params.lang };
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const lang = params.lang === 'en' ? 'en' : 'es';
		const form = await request.formData();

		const name = ((form.get('name') as string) || '').trim();
		const email = ((form.get('email') as string) || '').trim();
		const company = ((form.get('company') as string) || '').trim();
		const domain = ((form.get('domain') as string) || '').trim();
		const message = ((form.get('message') as string) || '').trim();
		const consent = form.get('consent');
		const honeypot = ((form.get('website') as string) || '').trim();

		// Devolvemos siempre los valores para no obligar a reescribir el formulario.
		const values = { name, email, company, domain, message };

		const t =
			lang === 'en'
				? {
						name: 'Please tell me your name.',
						email: 'That email address does not look valid.',
						message: 'Tell me a little about the situation — two lines are enough.',
						long: 'That message is too long. Could you summarise it?',
						consent: 'I need your consent to store and reply to your message.',
						failed: 'Something broke on my side and the message was not saved. Write to javier@f2p.co and it reaches me directly.'
					}
				: {
						name: 'Dime cómo te llamas.',
						email: 'Ese correo no parece válido.',
						message: 'Cuéntame algo de la situación — con dos líneas basta.',
						long: 'El mensaje es demasiado largo. ¿Puedes resumirlo?',
						consent: 'Necesito tu consentimiento para guardar el mensaje y responderte.',
						failed: 'Algo falló de mi lado y el mensaje no se guardó. Escríbeme a javier@f2p.co y me llega directo.'
					};

		// El honeypot está oculto: si viene relleno es un bot. Fingimos éxito
		// para no darle señal de que fue detectado, pero no guardamos nada.
		if (honeypot) {
			console.warn('[contact] honeypot activado, solicitud descartada');
			return { success: true, values: { name: '', email: '', company: '', domain: '', message: '' } };
		}

		const errors: Record<string, string> = {};
		if (!name) errors.name = t.name;
		if (!email || !EMAIL_RE.test(email)) errors.email = t.email;
		if (!message) errors.message = t.message;
		else if (message.length > MAX_MESSAGE) errors.message = t.long;
		if (!consent) errors.consent = t.consent;

		if (Object.keys(errors).length > 0) {
			return fail(400, { success: false, errors, values });
		}

		const result = await createLead({ name, email, company, domain, message, lang });

		if (!result.success) {
			return fail(500, { success: false, errors: { form: t.failed }, values });
		}

		return {
			success: true,
			values: { name: '', email: '', company: '', domain: '', message: '' }
		};
	}
};
